/**
 * ============================================================
 *  FitMetal — app.js (Ana Uygulama Kontrolcüsü)
 *  Modülleri birleştirir, UI etkileşimlerini yönetir.
 * ============================================================
 */

// Globals are accessed directly without imports

// ===========================================================
//  Başlatma (Initialization)
// ===========================================================
document.addEventListener('DOMContentLoaded', () => {
  // State'i localStorage'dan yükle
  loadState();

  // İlk render
  renderDashboard();
  renderMealSection();
  renderActivitySection();
  renderCalculatorDefaults();
  setupNavigation();
  setupMealTabs();
  setupFoodSearch();
  setupExerciseForm();
  setupStepInput();
  setupCalculatorForm();
  setupWaterTracker();
  setupWeightInput();
  setupCustomFoodForm();
  setupResetButton();

  // State değiştiğinde UI'ı güncelle
  subscribe(() => {
    renderActivitySection();
    renderMealSection();
    renderDashboard();
  });

  // Lucide ikonları oluştur
  lucide.createIcons();
});

// ===========================================================
//  NAVİGASYON
// ===========================================================
let chartsRendered = false;

function setupNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  const views = document.querySelectorAll('.view');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navItems.forEach(nav => nav.classList.remove('active'));
      views.forEach(v => v.classList.remove('active'));
      item.classList.add('active');

      const targetId = item.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');

      // Sayfa değiştiğinde scroll'u sıfırla
      document.getElementById('main-content').scrollTop = 0;

      // İstatistik sekmesine geçince grafikleri render et
      if (targetId === 'view-stats') {
        setTimeout(() => renderAllCharts(), 100);
        chartsRendered = true;
      }

      lucide.createIcons();
    });
  });
}

// ===========================================================
//  DASHBOARD RENDER
// ===========================================================
function renderDashboard() {
  const state = getState();
  const summary = getTodaySummary();
  const calc = state.calculated;
  const goal = calc.dailyCalorieGoal;

  // — Kalan bütçe
  const remaining = calculateRemainingBudget(
    goal, summary.caloriesIn, summary.exerciseCalories, summary.stepCalories
  );

  // — Dairesel progress
  const caloriesLeftEl = document.getElementById('calories-left');
  const caloriesGoalEl = document.getElementById('calories-goal');
  const caloriesEatenEl = document.getElementById('calories-eaten');
  const calProgress = document.getElementById('calorie-progress');

  if (caloriesLeftEl) caloriesLeftEl.innerText = Math.max(0, remaining).toLocaleString('tr-TR');
  if (caloriesGoalEl) caloriesGoalEl.innerText = goal.toLocaleString('tr-TR');
  if (caloriesEatenEl) caloriesEatenEl.innerText = summary.caloriesIn.toLocaleString('tr-TR');

  // Progress ring hesaplama (628 = 2πr, r=100)
  if (calProgress) {
    let percent = summary.caloriesIn / goal;
    if (percent > 1) percent = 1;
    const offset = 628 - (percent * 628);
    // Aşım durumunda renk değiştir
    if (summary.caloriesIn > goal) {
      calProgress.setAttribute('stroke', '#ff3366');
      calProgress.setAttribute('filter', 'drop-shadow(0 0 6px #ff3366)');
    } else {
      calProgress.setAttribute('stroke', '#00e5ff');
      calProgress.setAttribute('filter', 'drop-shadow(0 0 6px #00e5ff)');
    }
    setTimeout(() => { calProgress.style.strokeDashoffset = offset; }, 50);
  }

  // — Makro barları
  updateMacroBar('.macro-carbs', summary.carbs, calc.goalCarbs);
  updateMacroBar('.macro-protein', summary.protein, calc.goalProtein);
  updateMacroBar('.macro-fat', summary.fat, calc.goalFat);

  // Makro metinleri
  const carbText = document.getElementById('carb-text');
  const proText = document.getElementById('pro-text');
  const fatText = document.getElementById('fat-text');
  if (carbText) carbText.innerText = `${summary.carbs} / ${calc.goalCarbs}g`;
  if (proText) proText.innerText = `${summary.protein} / ${calc.goalProtein}g`;
  if (fatText) fatText.innerText = `${summary.fat} / ${calc.goalFat}g`;

  // — Kalori denklemi kartı
  const burnedEl = document.getElementById('burned-total');
  const burnedEqEl = document.getElementById('burned-total-eq');
  const exerciseEl = document.getElementById('burned-exercise');
  const stepsBurnedEl = document.getElementById('burned-steps');
  if (burnedEl) burnedEl.innerText = `${summary.caloriesOut} kcal`;
  if (burnedEqEl) burnedEqEl.innerText = `${summary.caloriesOut} kcal`;
  if (exerciseEl) exerciseEl.innerText = `${summary.exerciseCalories} kcal`;
  if (stepsBurnedEl) stepsBurnedEl.innerText = `${summary.stepCalories} kcal`;

  // — İstatistik sekmesi özeti
  const statCalIn = document.getElementById('stat-cal-in');
  const statCalOut = document.getElementById('stat-cal-out');
  const statNet = document.getElementById('stat-net');
  if (statCalIn) statCalIn.innerText = `${summary.caloriesIn} kcal`;
  if (statCalOut) statCalOut.innerText = `${summary.caloriesOut} kcal`;
  const netVal = summary.caloriesIn - summary.caloriesOut;
  if (statNet) {
    statNet.innerText = `${netVal} kcal`;
    statNet.style.color = netVal > 0 ? '#ffcc00' : '#4ade80';
  }

  // — Su & Adım
  const waterCount = document.getElementById('water-count');
  const stepCount = document.getElementById('step-count');
  if (waterCount) waterCount.innerText = `${(summary.water * 0.25).toFixed(2)} / 3 L`;
  if (stepCount) stepCount.innerText = summary.steps.toLocaleString('tr-TR');

  lucide.createIcons();
}

function updateMacroBar(selector, current, goal) {
  const bar = document.querySelector(selector);
  if (bar) {
    bar.style.width = `${Math.min(100, (current / goal) * 100)}%`;
  }
}

// ===========================================================
//  SU TAKİPÇİSİ
// ===========================================================
function setupWaterTracker() {
  const btnWater = document.getElementById('btn-water');
  if (!btnWater) return;
  btnWater.addEventListener('click', () => {
    const state = getState();
    state.today.water = (state.today.water >= 12) ? 0 : state.today.water + 1;
    updateState({ today: state.today });
  });
}

// ===========================================================
//  ÖZEL YEMEK EKLEME & SIFIRLAMA
// ===========================================================
function setupCustomFoodForm() {
  const toggleBtn = document.getElementById('btn-toggle-custom-food');
  const card = document.getElementById('custom-food-card');
  const addBtn = document.getElementById('btn-add-custom-food');

  if (!toggleBtn || !card || !addBtn) return;

  toggleBtn.addEventListener('click', () => {
    const isHidden = card.style.display === 'none';
    card.style.display = isHidden ? 'block' : 'none';
    toggleBtn.innerHTML = isHidden ? '<i data-lucide="x"></i> Kapat' : '<i data-lucide="plus"></i> Özel Ekle';
    lucide.createIcons();
  });

  addBtn.addEventListener('click', () => {
    const nameInput = document.getElementById('custom-food-name');
    const calsInput = document.getElementById('custom-food-cals');
    const pInput = document.getElementById('custom-food-p');
    const cInput = document.getElementById('custom-food-c');
    const fInput = document.getElementById('custom-food-f');

    const name = nameInput.value.trim();
    const cals = parseInt(calsInput.value);
    const p = parseInt(pInput.value) || 0;
    const c = parseInt(cInput.value) || 0;
    const f = parseInt(fInput.value) || 0;

    if (!name) {
      showToast('Lütfen yemek adı girin');
      return;
    }
    if (isNaN(cals) || cals < 0) {
      showToast('Lütfen geçerli bir kalori girin');
      return;
    }

    const foodItem = {
      id: Date.now(),
      name: name,
      cals: cals,
      p: p,
      c: c,
      f: f,
      desc: 'Özel Yemek'
    };

    // YEREL BARKOD KAYDI (İnternetsiz kullanım için)
    const barcode = nameInput.dataset.barcode;
    if (barcode) {
      try {
        const customStr = localStorage.getItem('fitmetal_barcodes');
        const customDB = customStr ? JSON.parse(customStr) : {};
        customDB[barcode] = { name: name, cals: cals, p: p, c: c, f: f, weight: 100 };
        localStorage.setItem('fitmetal_barcodes', JSON.stringify(customDB));
      } catch(e) {}
      delete nameInput.dataset.barcode; // Temizle
    }

    addFoodToMeal(activeMealType, foodItem);

    // Formu temizle ve kapat
    nameInput.value = '';
    calsInput.value = '';
    pInput.value = '';
    cInput.value = '';
    fInput.value = '';
    card.style.display = 'none';
    toggleBtn.innerHTML = '<i data-lucide="plus"></i> Özel Ekle';
    lucide.createIcons();

    showToast(`${name} başarıyla eklendi!`);
  });
}

function setupResetButton() {
  const btn = document.getElementById('btn-reset-today');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (confirm('Bugünün tüm verilerini sıfırlamak istediğinize emin misiniz?')) {
      resetTodayData();
      showToast('Bugünün verileri sıfırlandı');
      
      // Grafikleri de yenile
      setTimeout(() => renderAllCharts(), 200);
    }
  });
}

// ===========================================================
//  ÖĞÜN TABS & YEMEK ARAMA
// ===========================================================
let activeMealType = 'breakfast';

function setupMealTabs() {
  const tabs = document.querySelectorAll('.food-tabs .tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeMealType = tab.getAttribute('data-meal');
      renderMealSection();
    });
  });
}

function setupFoodSearch() {
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  if (!searchInput || !searchResults) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value;
    searchResults.innerHTML = '';

    const results = searchFood(query);
    results.forEach(food => {
      const el = document.createElement('div');
      el.className = 'food-item metal-card';
      el.innerHTML = `
        <div class="food-info">
          <h4>${food.name}</h4>
          <div class="text-muted">${food.desc}</div>
          <div class="text-muted" style="font-size:0.8em;">P: ${food.p}g | K: ${food.c}g | Y: ${food.f}g</div>
        </div>
        <div class="food-cal text-cyan font-bold">+${food.cals} kcal</div>
      `;
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        addFoodToMeal(activeMealType, food);
        searchInput.value = '';
        searchResults.innerHTML = '';
        showToast(`${food.name} ${getMealName(activeMealType)} öğününe eklendi!`);
      });
      searchResults.appendChild(el);
    });
  });
}

function renderMealSection() {
  const container = document.getElementById('meal-entries');
  if (!container) return;

  const state = getState();
  const meals = state.today.meals;
  container.innerHTML = '';

  // Her öğünü ayrı bölüm olarak göster
  ['breakfast', 'lunch', 'dinner', 'snack'].forEach(mealType => {
    const foods = meals[mealType] || [];
    const summary = getMealSummary(mealType);

    const section = document.createElement('div');
    section.className = 'meal-section';
    section.innerHTML = `
      <div class="meal-header">
        <div class="meal-header-left">
          <i data-lucide="${getMealIcon(mealType)}" style="width:18px;height:18px;"></i>
          <span class="font-bold">${getMealName(mealType)}</span>
        </div>
        <span class="text-muted">${summary.cals} kcal | P: ${summary.p}g</span>
      </div>
    `;

    if (foods.length === 0) {
      section.innerHTML += `<div class="text-muted" style="padding:8px 0;font-size:0.85rem;">Henüz yemek eklenmedi</div>`;
    }

    foods.forEach(food => {
      const item = document.createElement('div');
      item.className = 'food-entry';
      item.innerHTML = `
        <div class="food-entry-info">
          <span>${food.name}</span>
          <span class="text-muted" style="font-size:0.8em;">P:${food.p}g K:${food.c}g Y:${food.f}g</span>
        </div>
        <div class="food-entry-right">
          <span class="text-cyan">${food.cals} kcal</span>
          <button class="btn-remove" data-meal="${mealType}" data-id="${food.id}">
            <i data-lucide="x" style="width:14px;height:14px;"></i>
          </button>
        </div>
      `;
      section.appendChild(item);
    });

    container.appendChild(section);
  });

  // Silme butonları event listener
  container.querySelectorAll('.btn-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const meal = btn.getAttribute('data-meal');
      const id = parseInt(btn.getAttribute('data-id'));
      removeFoodFromMeal(meal, id);
      showToast('Yemek silindi');
    });
  });

  lucide.createIcons();
}

// ===========================================================
//  AKTİVİTE & EGZERSİZ
// ===========================================================
function setupExerciseForm() {
  const btn = document.getElementById('btn-add-exercise');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const select = document.getElementById('exercise-select');
    const durationInput = document.getElementById('exercise-duration');
    if (!select || !durationInput) return;

    const exerciseId = parseInt(select.value);
    const duration = parseInt(durationInput.value);

    if (!duration || duration <= 0) {
      showToast('Lütfen geçerli bir süre girin');
      return;
    }

    const exercise = EXERCISE_DATABASE.find(e => e.id === exerciseId);
    if (exercise) {
      addExercise(exercise, duration);
      durationInput.value = '';
      showToast(`${exercise.name} (${duration} dk) eklendi!`);
    }
  });
}

function setupStepInput() {
  const btn = document.getElementById('btn-update-steps');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const input = document.getElementById('step-input');
    if (!input) return;

    const steps = parseInt(input.value);
    if (isNaN(steps) || steps < 0) {
      showToast('Lütfen geçerli bir adım sayısı girin');
      return;
    }

    updateSteps(steps);
    showToast(`${steps.toLocaleString('tr-TR')} adım kaydedildi!`);
  });
}

function renderActivitySection() {
  const container = document.getElementById('exercise-list');
  if (!container) return;

  const state = getState();
  const exercises = state.today.exercises || [];
  container.innerHTML = '';

  if (exercises.length === 0) {
    container.innerHTML = '<div class="text-muted" style="padding:10px 0;">Bugün henüz egzersiz eklenmedi</div>';
  }

  exercises.forEach(ex => {
    const item = document.createElement('div');
    item.className = 'exercise-entry';
    item.innerHTML = `
      <div class="exercise-entry-info">
        <i data-lucide="${ex.icon || 'activity'}" style="width:18px;height:18px;color:#00e5ff;"></i>
        <div>
          <span class="font-bold">${ex.name}</span>
          <span class="text-muted" style="font-size:0.8em;display:block;">${ex.duration} dakika</span>
        </div>
      </div>
      <div class="exercise-entry-right">
        <span class="text-cyan font-bold">-${ex.caloriesBurned} kcal</span>
        <button class="btn-remove" data-exid="${ex.id}">
          <i data-lucide="x" style="width:14px;height:14px;"></i>
        </button>
      </div>
    `;
    container.appendChild(item);
  });

  // Toplam yakılan güncelle
  const totalEl = document.getElementById('total-exercise-burned');
  const totalBurned = getTotalBurned();
  if (totalEl) totalEl.innerText = `${totalBurned} kcal`;

  // Adım bilgisi güncelle
  const stepDisplay = document.getElementById('step-display');
  if (stepDisplay) {
    stepDisplay.innerText = `${state.today.steps.toLocaleString('tr-TR')} adım → ${state.today.stepCalories} kcal`;
  }

  // Silme event listener
  container.querySelectorAll('.btn-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-exid'));
      removeExercise(id);
      showToast('Egzersiz silindi');
    });
  });

  lucide.createIcons();
}

// ===========================================================
//  HESAPLAMA FORMU (BMR/TDEE)
// ===========================================================
function renderCalculatorDefaults() {
  const state = getState();
  const p = state.profile;

  const genderEl = document.getElementById('calc-gender');
  const ageEl = document.getElementById('calc-age');
  const heightEl = document.getElementById('calc-height');
  const weightEl = document.getElementById('calc-weight');
  const activityEl = document.getElementById('calc-activity');
  const deficitSlider = document.getElementById('calc-deficit');
  const deficitLabel = document.getElementById('deficit-label');

  if (genderEl) genderEl.value = p.gender;
  if (ageEl) ageEl.value = p.age;
  if (heightEl) heightEl.value = p.height;
  if (weightEl) weightEl.value = p.weight;
  if (activityEl) activityEl.value = p.activityLevel;
  if (deficitSlider) {
    deficitSlider.value = p.calorieDeficit;
    if (deficitLabel) updateDeficitLabel(p.calorieDeficit, deficitLabel);
  }
}

function setupCalculatorForm() {
  const btnCalc = document.getElementById('btn-calculate');
  const btnApply = document.getElementById('btn-apply-goal');
  const deficitSlider = document.getElementById('calc-deficit');
  const deficitLabel = document.getElementById('deficit-label');

  // Slider canlı güncelleme
  if (deficitSlider && deficitLabel) {
    deficitSlider.addEventListener('input', (e) => {
      updateDeficitLabel(parseInt(e.target.value), deficitLabel);
    });
  }

  if (btnCalc) {
    btnCalc.addEventListener('click', () => {
      const ageVal = document.getElementById('calc-age').value;
      const heightVal = document.getElementById('calc-height').value;
      const weightVal = document.getElementById('calc-weight').value;

      const age = parseInt(ageVal);
      const height = parseInt(heightVal);
      const weight = parseFloat(weightVal);

      if (isNaN(age) || age <= 0 || isNaN(height) || height <= 0 || isNaN(weight) || weight <= 0) {
        showToast('Lütfen geçerli yaş, boy ve kilo değerleri girin');
        return;
      }

      const profile = {
        gender: document.getElementById('calc-gender').value,
        age,
        height,
        weight,
        activityLevel: parseFloat(document.getElementById('calc-activity').value),
        calorieDeficit: parseInt(document.getElementById('calc-deficit').value)
      };

      const results = calculateAll(profile);

      // Sonuçları göster
      document.getElementById('res-bmi').innerText = `${results.bmi} (${results.bmiCategory})`;
      document.getElementById('res-bmr').innerText = `${results.bmr} kcal`;
      document.getElementById('res-tdee').innerText = `${results.tdee} kcal`;
      document.getElementById('res-goal').innerText = `${results.dailyCalorieGoal} kcal`;
      document.getElementById('res-macros').innerText =
        `P: ${results.goalProtein}g | K: ${results.goalCarbs}g | Y: ${results.goalFat}g`;

      document.getElementById('calc-results').classList.add('visible');

      // Sonuçları geçici olarak sakla
      window._tempCalcResults = { profile, results };
    });
  }

  if (btnApply) {
    btnApply.addEventListener('click', () => {
      if (!window._tempCalcResults) return;

      const { profile, results } = window._tempCalcResults;

      updateState({
        profile: { ...getState().profile, ...profile },
        calculated: {
          bmr: results.bmr,
          tdee: results.tdee,
          dailyCalorieGoal: results.dailyCalorieGoal,
          goalProtein: results.goalProtein,
          goalCarbs: results.goalCarbs,
          goalFat: results.goalFat
        }
      });

      showToast('Hedefler ana sayfaya uygulandı!');
    });
  }
}

function updateDeficitLabel(value, label) {
  if (value < 0) {
    label.innerText = `Kalori Açığı: ${value} kcal (Kilo Verme)`;
    label.style.color = '#ff3366';
  } else if (value > 0) {
    label.innerText = `Kalori Fazlası: +${value} kcal (Kilo Alma)`;
    label.style.color = '#4ade80';
  } else {
    label.innerText = `Kalori Dengesi: 0 kcal (Kilo Koruma)`;
    label.style.color = '#8e9eab';
  }
}

// ===========================================================
//  AĞIRLIK GİRİŞİ (İstatistik Sekmesi)
// ===========================================================
function setupWeightInput() {
  const btn = document.getElementById('btn-log-weight');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const input = document.getElementById('weight-input');
    if (!input) return;

    const weight = parseFloat(input.value);
    if (!weight || weight < 30 || weight > 300) {
      showToast('Geçerli bir kilo girin (30-300 kg)');
      return;
    }

    const state = getState();
    const today = new Date().toISOString().split('T')[0];

    // Mevcut günün kaydını güncelle veya yeni ekle
    const existingIdx = state.weightLog.findIndex(w => w.date === today);
    if (existingIdx > -1) {
      state.weightLog[existingIdx].weight = weight;
    } else {
      state.weightLog.push({ date: today, weight });
    }

    // Profildeki kiloyu da güncelle
    state.profile.weight = weight;
    updateState({ profile: state.profile, weightLog: state.weightLog });

    showToast(`Kilo kaydedildi: ${weight} kg`);
    input.value = '';

    // Grafikleri yenile
    setTimeout(() => renderAllCharts(), 200);
  });
}

// ===========================================================
//  TOAST BİLDİRİM
// ===========================================================
function showToast(message) {
  // Varsa eskiyi kaldır
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerText = message;
  document.body.appendChild(toast);

  // Animasyon
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}
