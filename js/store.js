/**
 * ============================================================
 *  FitMetal — store.js
 *  Merkezi State Yönetimi & LocalStorage Kalıcılığı
 * ============================================================
 *  Bu modül uygulamanın tüm verisini tek bir "state" nesnesi
 *  üzerinden yönetir. Her değişiklikte localStorage'a yazılır
 *  ve sayfa yenilendiğinde oradan okunur.
 *
 *  Kullanılan Tasarım Deseni: Observer (Pub/Sub) Pattern
 *  — State değiştiğinde kayıtlı dinleyiciler (listeners)
 *    otomatik olarak bilgilendirilir.
 * ============================================================
 */

const STORAGE_KEY = 'fitmetal_state_v2';

// ----------------------------------------------------------
//  Varsayılan State Yapısı
//  Uygulama ilk açıldığında veya localStorage boşsa
//  bu yapı kullanılır.
// ----------------------------------------------------------
function getDefaultState() {
  const today = getTodayStr();
  return {
    // ─── Kullanıcı Profili ────────────────────────────
    profile: {
      name: 'Siber Sporcu',
      gender: 'male',       // 'male' | 'female'
      age: 25,
      height: 175,           // cm
      weight: 70,            // kg
      activityLevel: 1.55,   // PAL çarpanı
      goalType: 'maintain',  // 'lose' | 'maintain' | 'gain'
      calorieDeficit: 0      // -1000 ile +1000 arası
    },

    // ─── Hesaplanmış Hedefler ─────────────────────────
    calculated: {
      bmr: 1673,
      tdee: 2593,
      dailyCalorieGoal: 2593,
      goalProtein: 194,      // gram (30% / 4 kcal)
      goalCarbs: 259,        // gram (40% / 4 kcal)
      goalFat: 86            // gram (30% / 9 kcal)
    },

    // ─── Bugünün Verileri ─────────────────────────────
    today: {
      date: today,
      meals: {
        breakfast: [],  // { id, name, cals, p, c, f, amount, desc }
        lunch: [],
        dinner: [],
        snack: []
      },
      exercises: [],    // { id, name, duration, caloriesBurned, met }
      steps: 0,
      stepCalories: 0,
      water: 0          // bardak sayısı (her biri 250ml)
    },

    // ─── Son 7 Günlük Tarihçe ────────────────────────
    history: [],
    // Her eleman: { date, totalCaloriesIn, totalCaloriesOut,
    //               weight, steps, protein, carbs, fat }

    // ─── Ağırlık Günlüğü ─────────────────────────────
    weightLog: [],
    // Her eleman: { date, weight }

    // ─── Kişisel Yemek Kütüphanesi ───────────────────
    customFoods: [] // Kullanıcının persistent kaydettiği yemekler
  };
}

// ----------------------------------------------------------
//  Yardımcı: Bugünün tarihini YYYY-MM-DD formatında döndür
// ----------------------------------------------------------
function getTodayStr() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

// ----------------------------------------------------------
//  State Nesnesi (uygulama boyunca tek instance)
// ----------------------------------------------------------
let _state = null;

// Observer listesi — state değiştiğinde çağrılır
const _listeners = [];

// ----------------------------------------------------------
//  loadState()
//  localStorage'dan state'i yükler. Eğer yoksa veya
//  bozuksa varsayılan state kullanılır.
//  Gün değişikliği kontrolü de burada yapılır.
// ----------------------------------------------------------
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      _state = JSON.parse(saved);

      // Eksik alanları varsayılanlarla tamamla (güncelleme uyumluluğu)
      const defaults = getDefaultState();
      _state.profile   = { ...defaults.profile,   ...(_state.profile || {}) };
      _state.calculated = { ...defaults.calculated, ...(_state.calculated || {}) };
      _state.today     = { ...defaults.today,     ...(_state.today || {}) };
      _state.today.meals = {
        breakfast: [],
        lunch: [],
        dinner: [],
        snack: [],
        ...(_state.today.meals || {})
      };
      if (!_state.history)   _state.history = [];
      if (!_state.weightLog) _state.weightLog = [];
      if (!_state.customFoods) _state.customFoods = [];

      // ─── Demo veri enjeksiyonu (sadece history boşsa) ───
      if (_state.history.length === 0) {
        const demo = generateDemoData();
        _state.history = demo.history;
        _state.weightLog = demo.weightLog;
        _state.profile.startingWeight = demo.startingWeight;
        saveState();
      }

      // ─── Gün değişikliği kontrolü ───
      checkDayRollover();
    } else {
      _state = getDefaultState();
      // İlk açılışta demo veri yükle
      const demo = generateDemoData();
      _state.history = demo.history;
      _state.weightLog = demo.weightLog;
      _state.profile.startingWeight = demo.startingWeight;
    }
  } catch (e) {
    console.warn('State yüklenirken hata:', e);
    _state = getDefaultState();
  }
  return _state;
}

// ----------------------------------------------------------
//  saveState()
//  Mevcut state'i localStorage'a kaydeder.
// ----------------------------------------------------------
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(_state));
  } catch (e) {
    console.warn('State kaydedilirken hata:', e);
  }
}

// ----------------------------------------------------------
//  getState()
//  Mevcut state'in bir kopyasını döndürür.
// ----------------------------------------------------------
function getState() {
  if (!_state) loadState();
  return _state;
}

// ----------------------------------------------------------
//  updateState(partialUpdate)
//  State'in belirli bir bölümünü günceller, kaydeder
//  ve tüm dinleyicileri bilgilendirir.
//
//  Örnek: updateState({ 'today.steps': 15000 })
//  veya:  updateState({ profile: { ...state.profile, age: 30 } })
// ----------------------------------------------------------
function updateState(partialUpdate) {
  if (!_state) loadState();
  
  // Shallow merge — üst düzey anahtarlar birleştirilir
  Object.keys(partialUpdate).forEach(key => {
    if (typeof partialUpdate[key] === 'object' && !Array.isArray(partialUpdate[key]) && partialUpdate[key] !== null) {
      _state[key] = { ..._state[key], ...partialUpdate[key] };
    } else {
      _state[key] = partialUpdate[key];
    }
  });

  saveState();
  notifyListeners();
}

// ----------------------------------------------------------
//  subscribe(callback)
//  State değişikliklerini dinlemek için callback kaydeder.
//  Geri dönen fonksiyon ile abonelik iptal edilebilir.
// ----------------------------------------------------------
function subscribe(callback) {
  _listeners.push(callback);
  return () => {
    const idx = _listeners.indexOf(callback);
    if (idx > -1) _listeners.splice(idx, 1);
  };
}

// ----------------------------------------------------------
//  notifyListeners()
//  Tüm kayıtlı dinleyicileri çağırır.
// ----------------------------------------------------------
function notifyListeners() {
  _listeners.forEach(fn => fn(_state));
}

// ----------------------------------------------------------
//  checkDayRollover()
//  Eğer kayıtlı gün bugünden farklıysa:
//  1. Dünün verisini history'ye taşır
//  2. Bugünün verisini sıfırlar
// ----------------------------------------------------------
function checkDayRollover() {
  const today = getTodayStr();

  if (_state.today.date !== today) {
    // Dünün özetini history'ye ekle
    const prevDay = summarizeDay(_state.today);
    _state.history.push(prevDay);

    // Son 30 günü tut (7 gün göstereceğiz ama daha fazla saklayabiliriz)
    if (_state.history.length > 30) {
      _state.history = _state.history.slice(-30);
    }

    // Bugünü sıfırla
    _state.today = {
      date: today,
      meals: { breakfast: [], lunch: [], dinner: [], snack: [] },
      exercises: [],
      steps: 0,
      stepCalories: 0,
      water: 0
    };

    saveState();
  }
}

// ----------------------------------------------------------
//  summarizeDay(dayData)
//  Bir günün verilerinden özet istatistik çıkarır.
// ----------------------------------------------------------
function summarizeDay(dayData) {
  const allFoods = [
    ...dayData.meals.breakfast,
    ...dayData.meals.lunch,
    ...dayData.meals.dinner,
    ...dayData.meals.snack
  ];

  const totalCaloriesIn = allFoods.reduce((sum, f) => sum + f.cals, 0);
  const totalProtein    = allFoods.reduce((sum, f) => sum + f.p, 0);
  const totalCarbs      = allFoods.reduce((sum, f) => sum + f.c, 0);
  const totalFat        = allFoods.reduce((sum, f) => sum + f.f, 0);
  const exerciseCals    = dayData.exercises.reduce((sum, e) => sum + e.caloriesBurned, 0);

  return {
    date: dayData.date,
    totalCaloriesIn,
    totalCaloriesOut: exerciseCals + (dayData.stepCalories || 0),
    weight: _state.profile.weight,
    steps: dayData.steps || 0,
    protein: totalProtein,
    carbs: totalCarbs,
    fat: totalFat,
    water: dayData.water || 0,
    calorieGoal: _state.calculated.dailyCalorieGoal || 2593
  };
}

// ----------------------------------------------------------
//  getTodaySummary()
//  Bugünün anlık toplam değerlerini hesaplar.
// ----------------------------------------------------------
function getTodaySummary() {
  const s = getState();
  const meals = s.today.meals;
  const allFoods = [
    ...meals.breakfast,
    ...meals.lunch,
    ...meals.dinner,
    ...meals.snack
  ];

  const totalCals    = allFoods.reduce((sum, f) => sum + f.cals, 0);
  const totalProtein = allFoods.reduce((sum, f) => sum + f.p, 0);
  const totalCarbs   = allFoods.reduce((sum, f) => sum + f.c, 0);
  const totalFat     = allFoods.reduce((sum, f) => sum + f.f, 0);
  const exerciseCals = s.today.exercises.reduce((sum, e) => sum + e.caloriesBurned, 0);
  const stepCals     = s.today.stepCalories || 0;

  return {
    caloriesIn: totalCals,
    caloriesOut: exerciseCals + stepCals,
    exerciseCalories: exerciseCals,
    stepCalories: stepCals,
    protein: totalProtein,
    carbs: totalCarbs,
    fat: totalFat,
    water: s.today.water,
    steps: s.today.steps
  };
}

// ----------------------------------------------------------
//  getLast7Days()
//  Grafik için son 7 günün tarihçesini döndürür.
//  Eksik günler varsayılan değerlerle doldurulur.
// ----------------------------------------------------------
function getLast7Days() {
  const result = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
    const dayName = dayNames[d.getDay()];

    // Tarihçede bu günün verisini ara
    const histEntry = _state.history.find(h => h.date === dateStr);

    if (i === 0) {
      // Bugün — canlı veri
      const summary = getTodaySummary();
      result.push({
        date: dateStr,
        dayName,
        totalCaloriesIn: summary.caloriesIn,
        totalCaloriesOut: summary.caloriesOut,
        weight: _state.profile.weight,
        steps: summary.steps,
        protein: summary.protein,
        carbs: summary.carbs,
        fat: summary.fat
      });
    } else if (histEntry) {
      result.push({ ...histEntry, dayName });
    } else {
      // Veri yok — boş gün
      result.push({
        date: dateStr,
        dayName,
        totalCaloriesIn: 0,
        totalCaloriesOut: 0,
        weight: null,
        steps: 0,
        protein: 0,
        carbs: 0,
        fat: 0
      });
    }
  }
  return result;
}

// ----------------------------------------------------------
//  getLast30Days()
//  Grafik için son 30 günün tarihçesini döndürür.
// ----------------------------------------------------------
function getLast30Days() {
  const result = [];
  const today = new Date();

  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
    const dayName = dayNames[d.getDay()];
    const shortDate = `${d.getDate()}/${d.getMonth() + 1}`;

    const histEntry = _state.history.find(h => h.date === dateStr);

    if (i === 0) {
      const summary = getTodaySummary();
      result.push({
        date: dateStr,
        dayName: shortDate,
        totalCaloriesIn: summary.caloriesIn,
        totalCaloriesOut: summary.caloriesOut,
        weight: _state.profile.weight,
        steps: summary.steps,
        protein: summary.protein,
        carbs: summary.carbs,
        fat: summary.fat
      });
    } else if (histEntry) {
      result.push({ ...histEntry, dayName: shortDate });
    } else {
      result.push({
        date: dateStr,
        dayName: shortDate,
        totalCaloriesIn: 0,
        totalCaloriesOut: 0,
        weight: null,
        steps: 0,
        protein: 0,
        carbs: 0,
        fat: 0
      });
    }
  }
  return result;
}

// ----------------------------------------------------------
//  resetTodayData()
//  Bugünün verilerini varsayılan değerlere sıfırlar.
// ----------------------------------------------------------
function resetTodayData() {
  if (!_state) loadState();

  _state.today = {
    date: getTodayStr(),
    meals: {
      breakfast: [],
      lunch: [],
      dinner: [],
      snack: []
    },
    exercises: [],
    steps: 0,
    stepCalories: 0,
    water: 0
  };

  saveState();
  notifyListeners();
}

// ----------------------------------------------------------
//  addCustomFoodToDb(food)
//  Kullanıcının kendi eklediği yemeği kalıcı arama veritabanına kaydeder.
// ----------------------------------------------------------
function addCustomFoodToDb(food) {
  if (!_state) loadState();
  
  // Eğer aynı isimde yemek zaten varsa ekleme (veya güncelle)
  const existingIdx = _state.customFoods.findIndex(f => f.name.toLowerCase() === food.name.toLowerCase());
  if (existingIdx > -1) {
    _state.customFoods[existingIdx] = food;
  } else {
    _state.customFoods.push(food);
  }
  
  saveState();
  notifyListeners();
}

// ----------------------------------------------------------
//  generateDemoData()
//  Son 30 gün için gerçekçi örnek veri üretir.
//  Grafiklerin ve günlüğün dollu görünmesi için kullanılır.
// ----------------------------------------------------------
function generateDemoData() {
  const history = [];
  const weightLog = [];
  const goal = 2200; // demo kalori hedefi
  const today = new Date();

  // Başlangıç kilosu: 30 gün önce 74 kg, her hafta ~0.3 kg düşüş
  const startingWeight = 74.0;

  // Günlük kalori + adım varyasyonları için tohum değerler
  const caloriePatterns = [
    1950, 2050, 2300, 1800, 2150, 2400, 1980,  // 1. hafta
    2100, 1900, 2250, 2050, 1750, 2350, 2000,  // 2. hafta
    2180, 2020, 1870, 2300, 2080, 1960, 2150,  // 3. hafta
    2000, 1850, 2250, 2100, 1920, 2280, 1970,  // 4. hafta
    2050, 1880  // +2 gün
  ];
  const stepPatterns = [
    8200, 11500, 6300, 9800, 12000, 7500, 10200,
    9500, 6800, 11200, 8700, 13000, 7200, 9100,
    10500, 8300, 11800, 7900, 9300, 12500, 8000,
    6500, 10800, 9200, 11000, 7600, 8900, 13200,
    9700, 7100
  ];
  const waterPatterns = [
    7, 9, 6, 10, 8, 5, 9,
    8, 11, 7, 9, 6, 10, 8,
    9, 7, 11, 6, 8, 10, 7,
    6, 9, 8, 10, 7, 9, 11,
    8, 6
  ];

  for (let i = 30; i >= 1; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const idx = 30 - i; // 0..29

    const calIn = caloriePatterns[idx] || 2000;
    const steps = stepPatterns[idx] || 8000;
    const water = waterPatterns[idx] || 7;
    const stepCals = Math.round(steps * 0.04);
    const exCals = Math.round(calIn * 0.08); // ~%8 egzersiz

    // Makro dağılımı: P%25 K%45 Y%30
    const protein = Math.round((calIn * 0.25) / 4);
    const carbs   = Math.round((calIn * 0.45) / 4);
    const fat     = Math.round((calIn * 0.30) / 9);

    // Ağırlık: lineer düşüş + küçük rastgele dalgalanma
    const weekProgress = idx / 30; // 0 → 1
    const weightLoss = weekProgress * 2.5; // 30 günde max 2.5 kg kayıp
    const jitter = (Math.sin(idx * 1.7) * 0.2); // ±0.2 kg dalgalanma
    const dayWeight = parseFloat((startingWeight - weightLoss + jitter).toFixed(1));

    history.push({
      date: dateStr,
      totalCaloriesIn: calIn,
      totalCaloriesOut: exCals + stepCals,
      weight: dayWeight,
      steps,
      protein,
      carbs,
      fat,
      water,
      calorieGoal: goal
    });

    weightLog.push({ date: dateStr, weight: dayWeight });
  }

  return {
    history,
    weightLog,
    startingWeight
  };
}

// No exports - functions are declared globally in non-module scope

