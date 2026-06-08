/**
 * ============================================================
 *  FitMetal — calculator.js
 *  BMR, TDEE, BMI ve Makro Hesaplama Motoru
 * ============================================================
 *  Bu modül tüm beslenme/kalori hesaplamalarını içerir.
 *  Saf (pure) fonksiyonlar kullanılır — yan etki yoktur.
 *
 *  Kullanılan Formüller:
 *  ● BMR  → Mifflin-St Jeor Denklemi (1990)
 *  ● TDEE → BMR × Physical Activity Level (PAL)
 *  ● BMI  → Kilo(kg) / Boy(m)²
 *  ● MET  → Metabolic Equivalent of Task (egzersiz)
 * ============================================================
 */

// ===========================================================
//  1. BMR — Bazal Metabolizma Hızı (Mifflin-St Jeor)
// ===========================================================
/**
 * Mifflin-St Jeor Denklemi:
 * Erkek:  BMR = (10 × kilo) + (6.25 × boy) - (5 × yaş) + 5
 * Kadın:  BMR = (10 × kilo) + (6.25 × boy) - (5 × yaş) - 161
 *
 * @param {string} gender  - 'male' veya 'female'
 * @param {number} weight  - Kilogram
 * @param {number} height  - Santimetre
 * @param {number} age     - Yaş
 * @returns {number} BMR (kcal/gün)
 */
function calculateBMR(gender, weight, height, age) {
  const base = (10 * weight) + (6.25 * height) - (5 * age);
  return gender === 'male' ? base + 5 : base - 161;
}

// ===========================================================
//  2. TDEE — Toplam Günlük Enerji Harcaması
// ===========================================================
/**
 * TDEE = BMR × Aktivite Çarpanı (PAL)
 *
 * Aktivite Seviyeleri:
 * ┌──────────────────────────┬───────────┐
 * │ Seviye                   │ PAL       │
 * ├──────────────────────────┼───────────┤
 * │ Masa başı (Hareketsiz)   │ 1.2       │
 * │ Hafif Egzersiz (1-3 gün) │ 1.375     │
 * │ Orta Egzersiz (3-5 gün)  │ 1.55      │
 * │ Ağır Egzersiz (6-7 gün)  │ 1.725     │
 * │ Çok Ağır / Sporcu        │ 1.9       │
 * └──────────────────────────┴───────────┘
 *
 * @param {number} bmr           - Bazal metabolizma hızı
 * @param {number} activityLevel - PAL çarpanı (1.2 - 1.9)
 * @returns {number} TDEE (kcal/gün)
 */
function calculateTDEE(bmr, activityLevel) {
  return Math.round(bmr * activityLevel);
}

// ===========================================================
//  3. BMI — Vücut Kitle İndeksi
// ===========================================================
/**
 * BMI = Kilo(kg) / Boy(m)²
 *
 * Kategoriler:
 * ┌──────────────┬──────────┐
 * │ Durum        │ BMI      │
 * ├──────────────┼──────────┤
 * │ Zayıf        │ < 18.5   │
 * │ Normal       │ 18.5-24.9│
 * │ Fazla Kilolu │ 25.0-29.9│
 * │ Obez         │ ≥ 30.0   │
 * └──────────────┴──────────┘
 *
 * @param {number} weight - Kilogram
 * @param {number} height - Santimetre
 * @returns {number} BMI değeri
 */
function calculateBMI(weight, height) {
  const heightM = height / 100;
  return weight / (heightM * heightM);
}

/**
 * BMI kategorisini Türkçe metin olarak döndürür.
 *
 * @param {number} bmi
 * @returns {string} Kategori adı
 */
function getBMICategory(bmi) {
  if (bmi < 18.5) return 'Zayıf';
  if (bmi < 25)   return 'Normal';
  if (bmi < 30)   return 'Fazla Kilolu';
  return 'Obez';
}

// ===========================================================
//  4. Günlük Kalori Hedefi
// ===========================================================
/**
 * Günlük kalori hedefi = TDEE + kalori açığı
 * Açık negatifse (kilo vermek), pozitifse (kilo almak)
 *
 * @param {number} tdee    - Toplam günlük enerji harcaması
 * @param {number} deficit - Kalori açığı (negatif = kilo ver)
 * @returns {number} Günlük hedef kalori
 */
function calculateDailyGoal(tdee, deficit) {
  return Math.max(1200, Math.round(tdee + deficit)); // minimum 1200 kcal güvenlik sınırı
}

// ===========================================================
//  5. Makro Hedefleri
// ===========================================================
/**
 * Makro besin dağılımı hesaplar.
 * Varsayılan oran: %40 Karbonhidrat, %30 Protein, %30 Yağ
 *
 * Enerji yoğunlukları:
 * • Protein:     4 kcal/g
 * • Karbonhidrat: 4 kcal/g
 * • Yağ:          9 kcal/g
 *
 * @param {number} dailyGoal - Günlük kalori hedefi
 * @returns {{ protein: number, carbs: number, fat: number }} gram cinsinden
 */
function calculateMacroGoals(dailyGoal) {
  return {
    protein: Math.round((dailyGoal * 0.30) / 4),  // %30 → gram
    carbs:   Math.round((dailyGoal * 0.40) / 4),   // %40 → gram
    fat:     Math.round((dailyGoal * 0.30) / 9)     // %30 → gram
  };
}

// ===========================================================
//  6. Adım Kalori Hesaplama
// ===========================================================
/**
 * Adım sayısından yakılan kaloriyi tahmin eder.
 *
 * Formül: adım × 0.04 × (kilo / 70)
 * — 70 kg referans kilo; daha ağır kişi daha çok yakar.
 * — Ortalama bir adım yaklaşık 0.04 kcal (70 kg referans)
 *
 * Akademik Kaynak: Approximation based on ACSM guidelines
 *
 * @param {number} steps  - Adım sayısı
 * @param {number} weight - Kullanıcının kilosu (kg)
 * @returns {number} Yakılan kalori (kcal)
 */
function calculateStepCalories(steps, weight) {
  return Math.round(steps * 0.04 * (weight / 70));
}

// ===========================================================
//  7. Egzersiz Kalori Hesaplama (MET Metodu)
// ===========================================================
/**
 * MET (Metabolic Equivalent of Task) kullanarak
 * egzersizde yakılan kaloriyi hesaplar.
 *
 * Formül: Yakılan kcal = MET × kilo(kg) × süre(saat)
 *
 * @param {number} met      - Egzersizin MET değeri
 * @param {number} weight   - Kullanıcının kilosu (kg)
 * @param {number} duration - Süre (dakika)
 * @returns {number} Yakılan kalori (kcal)
 */
function calculateExerciseCalories(met, weight, duration) {
  const hours = duration / 60;
  return Math.round(met * weight * hours);
}

// ===========================================================
//  8. Net Kalori Hesaplama
// ===========================================================
/**
 * Günlük net kalori dengesi:
 * Net = Alınan Kalori - Yakılan Kalori (Egzersiz + Adım)
 *
 * Negatif net = kalori açığı (kilo verme yönünde)
 * Pozitif net = kalori fazlası (kilo alma yönünde)
 *
 * Not: BMR zaten TDEE hesabına dahil olduğu için
 * burada ayrıca çıkarılmaz. Dashboard'daki "kalan bütçe"
 * hesabı farklıdır: Hedef - Alınan + Yakılan(egzersiz+adım)
 *
 * @param {number} caloriesIn       - Alınan toplam kalori
 * @param {number} exerciseCalories - Egzersizle yakılan
 * @param {number} stepCalories     - Adımla yakılan
 * @returns {number} Net kalori
 */
function calculateNetCalories(caloriesIn, exerciseCalories, stepCalories) {
  return caloriesIn - exerciseCalories - stepCalories;
}

/**
 * Dashboard'daki kalan kalori bütçesini hesaplar.
 *
 * Kalan = Günlük Hedef - Alınan + Yakılan(egzersiz + adım)
 *
 * Yani egzersiz yapınca bütçe artar (daha fazla yiyebilirsin),
 * yemek yedikçe bütçe azalır.
 *
 * @param {number} dailyGoal        - Günlük kalori hedefi
 * @param {number} caloriesIn       - Yemeklerden alınan
 * @param {number} exerciseCalories - Egzersizle yakılan
 * @param {number} stepCalories     - Adımla yakılan
 * @returns {number} Kalan bütçe
 */
function calculateRemainingBudget(dailyGoal, caloriesIn, exerciseCalories, stepCalories) {
  return dailyGoal - caloriesIn + exerciseCalories + stepCalories;
}

// ===========================================================
//  9. Tüm Profil Hesaplamalarını Tek Seferde Yap
// ===========================================================
/**
 * Profil bilgilerinden tüm hesaplanmış değerleri üretir.
 * BMR hesaplama sonrası sayfaya uygulanırken bu fonksiyon
 * çağrılır.
 *
 * @param {Object} profile - Kullanıcı profil objesi
 * @returns {Object} Hesaplanmış hedefler
 */
function calculateAll(profile) {
  const bmr  = calculateBMR(profile.gender, profile.weight, profile.height, profile.age);
  const tdee = calculateTDEE(bmr, profile.activityLevel);
  const bmi  = calculateBMI(profile.weight, profile.height);
  const dailyCalorieGoal = calculateDailyGoal(tdee, profile.calorieDeficit);
  const macros = calculateMacroGoals(dailyCalorieGoal);

  return {
    bmr: Math.round(bmr),
    tdee,
    bmi: parseFloat(bmi.toFixed(1)),
    bmiCategory: getBMICategory(bmi),
    dailyCalorieGoal,
    goalProtein: macros.protein,
    goalCarbs: macros.carbs,
    goalFat: macros.fat
  };
}

// No exports - functions are declared globally in non-module scope
