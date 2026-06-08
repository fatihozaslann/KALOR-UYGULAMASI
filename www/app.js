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
  renderDiarySection();
  renderCalculatorDefaults();
  renderProfileView();
  setupNavigation();
  setupProfileNavigation();
  setupMealTabs();
  setupFoodSearch();
  setupExerciseForm();
  setupStepInput();
  setupCalculatorForm();
  setupWaterTracker();
  setupWeightInput();
  setupCustomFoodForm();
  setupResetButton();
  setupPortionSelector();
  setupBarcodeScanner();
  setupProfileForm();
  setupChartRangeToggle();

  // Native Adım Sensörünü Başlat (Simülasyon + Native otomatik yönetim)
  if (typeof initPedometer === 'function') {
    initPedometer().catch(err => {
      console.warn('[App] Pedometer init hatası:', err);
    });
  }

  // State değiştiğinde UI'ı güncelle
  subscribe(() => {
    renderActivitySection();
    renderMealSection();
    renderDashboard();
    renderDiarySection();
    renderProfileView();
    if (typeof renderAllCharts === 'function' && typeof chartsRendered !== 'undefined' && chartsRendered) {
      setTimeout(() => renderAllCharts(), 100);
    }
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

      if (targetId === 'view-diary') {
        renderDiarySection();
      }

      lucide.createIcons();
    });
  });
}

function setupProfileNavigation() {
  const profilePic = document.querySelector('.profile-pic');
  if (!profilePic) return;

  profilePic.addEventListener('click', () => {
    // Tüm navigasyon elemanlarının active sınıfını kaldır
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(nav => nav.classList.remove('active'));

    // Tüm view elemanlarının active sınıfını kaldır
    const views = document.querySelectorAll('.view');
    views.forEach(v => v.classList.remove('active'));

    // Profil view'ını aktif et
    const profileView = document.getElementById('view-profile');
    if (profileView) {
      profileView.classList.add('active');
    }

    // Scroll'u sıfırla
    document.getElementById('main-content').scrollTop = 0;

    lucide.createIcons();
  });
}

// ===========================================================
//  DASHBOARD RENDER
// ===========================================================
function renderDashboard() {
  const state = getState();
  const summary = getTodaySummary();
  const calc = state.calculated;
  
  // Güvenlik sınırları (NaN ve eski verilerle uyumluluk için)
  const goal = calc.dailyCalorieGoal && calc.dailyCalorieGoal > 0 ? calc.dailyCalorieGoal : 2593;
  const goalProtein = calc.goalProtein || Math.round((goal * 0.3) / 4);
  const goalCarbs = calc.goalCarbs || Math.round((goal * 0.4) / 4);
  const goalFat = calc.goalFat || Math.round((goal * 0.3) / 9);

  // — Kalan bütçe
  const remaining = calculateRemainingBudget(
    goal, summary.caloriesIn, summary.exerciseCalories, summary.stepCalories
  );

  // — Dairesel progress
  const caloriesLeftEl = document.getElementById('calories-left');
  const caloriesGoalEl = document.getElementById('calories-goal');
  const caloriesEatenEl = document.getElementById('calories-eaten');
  const calProgress = document.getElementById('calorie-progress');

  if (caloriesLeftEl) {
    if (remaining < 0) {
      caloriesLeftEl.innerText = Math.abs(remaining).toLocaleString('tr-TR');
      const remainingLabel = caloriesLeftEl.nextElementSibling;
      if (remainingLabel) {
        remainingLabel.innerText = 'Kcal Aşıldı';
        remainingLabel.style.color = 'var(--accent-pink)';
      }
      caloriesLeftEl.style.color = 'var(--accent-pink)';
    } else {
      caloriesLeftEl.innerText = remaining.toLocaleString('tr-TR');
      const remainingLabel = caloriesLeftEl.nextElementSibling;
      if (remainingLabel) {
        remainingLabel.innerText = 'Kcal Kaldı';
        remainingLabel.style.color = 'var(--text-muted)';
      }
      caloriesLeftEl.style.color = ''; // Varsayılan renk
    }
  }
  if (caloriesGoalEl) caloriesGoalEl.innerText = goal.toLocaleString('tr-TR');
  if (caloriesEatenEl) caloriesEatenEl.innerText = summary.caloriesIn.toLocaleString('tr-TR');

  // Progress ring hesaplama (628 = 2πr, r=100)
  if (calProgress) {
    let percent = goal > 0 ? summary.caloriesIn / goal : 0;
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

  // — Bilimsel Kilo Etkisi durum güncellemesi
  const scientificBadge = document.getElementById('scientific-status-badge');
  const scientificDesc = document.getElementById('scientific-status-desc');
  
  if (scientificBadge && scientificDesc) {
    const tdeeValue = calc.tdee || 2500;
    const totalOut = summary.caloriesOut + tdeeValue; // BMR * Aktivite + Egzersiz + Adım
    const weight = state.profile.weight || 70;
    
    if (summary.caloriesIn <= goal) {
      scientificBadge.className = 'status-badge status-green';
      scientificBadge.innerText = 'YAĞ YAKIMI';
      scientificDesc.innerHTML = `Kilonuz <strong>${weight} kg</strong> için zayıflama limitiniz <strong>${goal} kcal</strong>'dir. Şu an kalori açığındasınız, vücudunuz yağ depolarını eritiyor!`;
    } else if (summary.caloriesIn <= totalOut) {
      scientificBadge.className = 'status-badge status-yellow';
      scientificBadge.innerText = 'KİLO KORUMA';
      scientificDesc.innerHTML = `Kilonuz <strong>${weight} kg</strong> için zayıflama limitini (${goal} kcal) aştınız ancak toplam harcamanızın (<strong>${totalOut} kcal</strong>) altındasınız. Kilonuz dengede kalır.`;
    } else {
      scientificBadge.className = 'status-badge status-red';
      scientificBadge.innerText = 'KİLO ALMA';
      scientificDesc.innerHTML = `Toplam günlük enerji harcamanızı (<strong>${totalOut} kcal</strong>) aştınız! Fazla enerji vücudunuzda yağ olarak depolanıyor.`;
    }
  }

  // — Makro barları
  updateMacroBar('.macro-carbs', summary.carbs, goalCarbs);
  updateMacroBar('.macro-protein', summary.protein, goalProtein);
  updateMacroBar('.macro-fat', summary.fat, goalFat);

  // Makro metinleri
  const carbText = document.getElementById('carb-text');
  const proText = document.getElementById('pro-text');
  const fatText = document.getElementById('fat-text');
  if (carbText) carbText.innerText = `${summary.carbs} / ${goalCarbs}g`;
  if (proText) proText.innerText = `${summary.protein} / ${goalProtein}g`;
  if (fatText) fatText.innerText = `${summary.fat} / ${goalFat}g`;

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
  if (waterCount) {
    waterCount.innerText = `${(summary.water * 0.25).toFixed(2)} / 3 L`;
    
    // Şişe doluluk oranına göre SVG rect "y" koordinatını güncelle (boş: 150, dolu: 32)
    const waterLiquid = document.getElementById('water-liquid');
    const waterBottleCard = document.getElementById('btn-water');
    if (waterLiquid) {
      let pct = summary.water / 12; // 12 bardak = 3L (hedef)
      if (pct > 1) pct = 1;
      const yVal = 150 - (pct * 118); // 118px max height
      waterLiquid.setAttribute('y', yVal.toString());
      
      if (pct >= 1) {
        waterBottleCard.classList.add('full');
      } else {
        waterBottleCard.classList.remove('full');
      }
    }
  }
  if (stepCount) stepCount.innerText = summary.steps.toLocaleString('tr-TR');

  // — Makro donut çemberi güncelleme
  updateMacroDonut(summary.carbs, summary.protein, summary.fat, goalCarbs, goalProtein, goalFat);

  // — Başarı rozetlerini güncelle
  updateAchievements(summary, goal, goalProtein);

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
  const unitTypeSelect = document.getElementById('custom-food-unit-type');
  const amountLabel = document.getElementById('custom-food-amount-label');

  if (!toggleBtn || !card || !addBtn) return;

  // Dinamik etiket güncelleme
  if (unitTypeSelect && amountLabel) {
    unitTypeSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      amountLabel.innerText = val === 'gram' ? 'Miktar (Gram)' : 'Miktar (Adet)';
    });
  }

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
    const amountInput = document.getElementById('custom-food-amount');
    const saveDbCheck = document.getElementById('custom-food-save-db');

    const name = nameInput.value.trim();
    const cals = parseInt(calsInput.value);
    const p = parseInt(pInput.value) || 0;
    const c = parseInt(cInput.value) || 0;
    const f = parseInt(fInput.value) || 0;
    const amount = amountInput ? parseFloat(amountInput.value) : 1;

    if (!name) {
      showToast('Lütfen yemek adı girin');
      return;
    }
    if (isNaN(cals) || cals < 0) {
      showToast('Lütfen geçerli bir kalori girin');
      return;
    }
    if (isNaN(amount) || amount <= 0) {
      showToast('Lütfen geçerli bir miktar girin');
      return;
    }

    const unitType = unitTypeSelect ? unitTypeSelect.value : 'adet';
    let multiplier = 1;
    let desc = '';
    let weightValue = 100;

    if (unitType === 'gram') {
      multiplier = amount / 100;
      desc = `${amount}g ${name}`;
      weightValue = 100;
    } else {
      multiplier = amount;
      desc = amount !== 1 ? `${amount} adet ${name}` : name;
      weightValue = 100; // Varsayılan adet ağırlığı
    }

    // Yemek nesnesi oluştur
    const foodItem = {
      id: Date.now(),
      name: name,
      cals: cals,
      p: p,
      c: c,
      f: f,
      desc: unitType === 'gram' ? '100g' : '1 Adet',
      weight: weightValue
    };

    // Eğer veritabanına kaydet işaretliyse
    if (saveDbCheck && saveDbCheck.checked) {
      addCustomFoodToDb(foodItem);
      showToast(`${name} kütüphanenize kalıcı olarak kaydedildi!`);
    }

    // Öğüne ekle
    addFoodToMeal(activeMealType, foodItem, multiplier, desc);

    // Formu temizle ve kapat
    nameInput.value = '';
    calsInput.value = '';
    pInput.value = '';
    cInput.value = '';
    fInput.value = '';
    if (amountInput) amountInput.value = '1';
    if (unitTypeSelect) unitTypeSelect.value = 'adet';
    if (amountLabel) amountLabel.innerText = 'Miktar (Adet)';
    if (saveDbCheck) saveDbCheck.checked = false;
    
    card.style.display = 'none';
    toggleBtn.innerHTML = '<i data-lucide="plus"></i> Özel Ekle';
    lucide.createIcons();

    showToast(`${name} başarıyla öğüne eklendi!`);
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

function showPortionSelector(food) {
  const card = document.getElementById('portion-selector-card');
  const nameEl = document.getElementById('portion-food-name');
  const descEl = document.getElementById('portion-food-desc');
  const typeSelect = document.getElementById('portion-type-select');
  const amountInput = document.getElementById('portion-amount-input');

  if (!card || !nameEl || !descEl || !typeSelect || !amountInput) return;

  // Geçici değişkende sakla
  window._selectedFoodItem = food;

  // Değerleri güncelle
  nameEl.innerHTML = `<i data-lucide="scale" style="width:18px;height:18px;color:#00e5ff;vertical-align:middle;margin-right:4px;"></i> ${food.name}`;
  descEl.innerText = `${food.desc} = ${food.cals} kcal`;
  typeSelect.value = 'adet';
  amountInput.value = '1';
  document.getElementById('portion-amount-label').innerText = 'Miktar (Adet)';

  // Paneli göster, arama sonuçlarını temizle
  card.style.display = 'block';
  document.getElementById('search-results').innerHTML = '';
  document.getElementById('search-input').value = '';
  
  lucide.createIcons();
}

function setupPortionSelector() {
  const typeSelect = document.getElementById('portion-type-select');
  const amountLabel = document.getElementById('portion-amount-label');
  const cancelBtn = document.getElementById('btn-cancel-portion');
  const confirmBtn = document.getElementById('btn-confirm-portion');
  const card = document.getElementById('portion-selector-card');

  if (!typeSelect || !amountLabel || !cancelBtn || !confirmBtn || !card) return;

  // Dropdown değiştiğinde label'ı güncelle
  typeSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    amountLabel.innerText = val === 'gram' ? 'Miktar (Gram)' : 'Miktar (Adet)';
  });

  // İptal butonu
  cancelBtn.addEventListener('click', () => {
    card.style.display = 'none';
    window._selectedFoodItem = null;
  });

  // Onay butonu
  confirmBtn.addEventListener('click', () => {
    const food = window._selectedFoodItem;
    if (!food) return;

    const amountInput = document.getElementById('portion-amount-input');
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
      showToast('Lütfen geçerli bir miktar girin');
      return;
    }

    const type = typeSelect.value;
    let multiplier = 1;
    let desc = '';

    if (type === 'gram') {
      multiplier = amount / food.weight;
      desc = `${amount}g ${food.name}`;
    } else {
      multiplier = amount;
      desc = amount !== 1 ? `${amount} adet ${food.name}` : food.desc;
    }

    // Yemek ekle
    addFoodToMeal(activeMealType, food, multiplier, desc);

    // Temizle ve Kapat
    card.style.display = 'none';
    window._selectedFoodItem = null;
    showToast(`${food.name} ${getMealName(activeMealType)} öğününe eklendi!`);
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
        showPortionSelector(food);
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

      // ─── Sonuçları göster ───────────────────────────────────
      document.getElementById('res-bmi').innerText = `${results.bmi} (${results.bmiCategory})`;
      document.getElementById('res-lbm').innerText = `${results.lbm} kg`;
      document.getElementById('res-bmr').innerText = `${results.bmr} kcal`;
      
      const formulaEl = document.getElementById('res-formula');
      if (formulaEl) formulaEl.innerText = results.formulaUsed || 'Mifflin-St Jeor';
      
      document.getElementById('res-tdee').innerText = `${results.tdee} kcal`;
      document.getElementById('res-goal').innerText = `${results.dailyCalorieGoal} kcal`;
      document.getElementById('res-macros').innerText =
        `P: ${results.goalProtein}g | K: ${results.goalCarbs}g | Y: ${results.goalFat}g`;

      // İdeal kilo
      const idealEl = document.getElementById('res-ideal-weight');
      if (idealEl && results.idealWeight) {
        idealEl.innerText = `${results.idealWeight.min} – ${results.idealWeight.max} kg (İdeal: ${results.idealWeight.ideal} kg)`;
      }

      // Haftalık / aylık projeksiyon
      const weeklyEl  = document.getElementById('res-weekly');
      const monthlyEl = document.getElementById('res-monthly');
      if (weeklyEl) {
        const wKg = results.weeklyWeightChange;
        if (wKg < 0) {
          weeklyEl.innerText = `${Math.abs(wKg)} kg kayıp`;
          weeklyEl.style.color = '#4ade80';
        } else if (wKg > 0) {
          weeklyEl.innerText = `+${wKg} kg artış`;
          weeklyEl.style.color = '#ffcc00';
        } else {
          weeklyEl.innerText = 'Kilo değişimi yok';
          weeklyEl.style.color = 'var(--text-muted)';
        }
      }
      if (monthlyEl) {
        const mKg = results.monthlyWeightChange;
        if (mKg < 0) {
          monthlyEl.innerText = `≈ ${Math.abs(mKg)} kg kayıp`;
          monthlyEl.style.color = '#4ade80';
        } else if (mKg > 0) {
          monthlyEl.innerText = `≈ +${mKg} kg artış`;
          monthlyEl.style.color = '#ffcc00';
        } else {
          monthlyEl.innerText = 'Değişim yok';
          monthlyEl.style.color = 'var(--text-muted)';
        }
      }

      document.getElementById('calc-results').classList.add('visible');

      // Sonuçları geçici olarak sakla
      window._tempCalcResults = { profile, results };

      // === OTOMATİK UYGULA: Hesaplama anında state'e kaydet ===
      const currentProfile = getState().profile;
      const startingWeightValue = currentProfile.startingWeight || profile.weight;

      updateState({
        profile: { ...currentProfile, ...profile, startingWeight: startingWeightValue },
        calculated: {
          bmr: results.bmr,
          tdee: results.tdee,
          dailyCalorieGoal: results.dailyCalorieGoal,
          goalProtein: results.goalProtein,
          goalCarbs: results.goalCarbs,
          goalFat: results.goalFat
        }
      });

      showToast(`✅ Günlük hedef: ${results.dailyCalorieGoal} kcal olarak ayarlandı!`);
    });
  }

  if (btnApply) {
    btnApply.addEventListener('click', () => {
      // Hesaplama zaten Hesapla butonunda otomatik kaydedildi.
      // Bu buton sadece ana sayfaya yönlendiriyor.
      const homeNav = document.querySelector('.nav-item[data-target="view-home"]');
      if (homeNav) homeNav.click();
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

// ===========================================================
//  INTERAKTIF MAKRO DONUT GRAFİĞİ
// ===========================================================
let currentHighlightedMacro = 'carbs';

function updateMacroDonut(carbs, protein, fat, goalCarbs, goalProtein, goalFat) {
  const carbCals = carbs * 4;
  const proCals = protein * 4;
  const fatCals = fat * 9;
  const totalCals = carbCals + proCals + fatCals;

  const pctCarbs = totalCals > 0 ? Math.round((carbCals / totalCals) * 100) : 0;
  const pctPro = totalCals > 0 ? Math.round((proCals / totalCals) * 100) : 0;
  const pctFat = totalCals > 0 ? Math.round((fatCals / totalCals) * 100) : 0;

  // Ekrana yüzdeleri yaz
  const carbPctEl = document.getElementById('donut-carb-pct');
  const proPctEl = document.getElementById('donut-pro-pct');
  const fatPctEl = document.getElementById('donut-fat-pct');
  if (carbPctEl) carbPctEl.innerText = `${pctCarbs}%`;
  if (proPctEl) proPctEl.innerText = `${pctPro}%`;
  if (fatPctEl) fatPctEl.innerText = `${pctFat}%`;

  // Center text güncelle
  updateDonutCenterText(pctCarbs, pctPro, pctFat);

  // SVG halkalarını güncelle (Çevre = 2 * π * r = 2 * 3.1415 * 50 = 314.15)
  const circleCarbs = document.getElementById('donut-carbs');
  const circleProtein = document.getElementById('donut-protein');
  const circleFat = document.getElementById('donut-fat');

  if (circleCarbs && circleProtein && circleFat) {
    // Karbonhidrat halkası
    const carbOffset = 314.15 - (pctCarbs / 100) * 314.15;
    circleCarbs.style.strokeDashoffset = carbOffset;
    
    // Protein halkası
    const proOffset = 314.15 - (pctPro / 100) * 314.15;
    circleProtein.style.strokeDashoffset = proOffset;
    circleProtein.style.transform = `rotate(${-90 + (pctCarbs * 3.6)}deg)`;

    // Yağ halkası
    const fatOffset = 314.15 - (pctFat / 100) * 314.15;
    circleFat.style.strokeDashoffset = fatOffset;
    circleFat.style.transform = `rotate(${-90 + ((pctCarbs + pctPro) * 3.6)}deg)`;
  }
}

function updateDonutCenterText(carbPct, proPct, fatPct) {
  const valEl = document.getElementById('donut-macro-val');
  const labelEl = document.getElementById('donut-macro-label');
  if (!valEl || !labelEl) return;

  if (currentHighlightedMacro === 'carbs') {
    valEl.innerText = `${carbPct}%`;
    labelEl.innerText = 'Karbonh.';
    valEl.style.color = '#4ade80';
  } else if (currentHighlightedMacro === 'protein') {
    valEl.innerText = `${proPct}%`;
    labelEl.innerText = 'Protein';
    valEl.style.color = '#ffcc00';
  } else {
    valEl.innerText = `${fatPct}%`;
    labelEl.innerText = 'Yağ';
    valEl.style.color = '#ff3366';
  }
}

function highlightDonutSegment(macroType) {
  currentHighlightedMacro = macroType;
  const state = getState();
  const summary = getTodaySummary();
  const calc = state.calculated;
  const goal = calc.dailyCalorieGoal || 2593;
  const goalProtein = calc.goalProtein || Math.round((goal * 0.3) / 4);
  const goalCarbs = calc.goalCarbs || Math.round((goal * 0.4) / 4);
  const goalFat = calc.goalFat || Math.round((goal * 0.3) / 9);

  const carbCals = summary.carbs * 4;
  const proCals = summary.protein * 4;
  const fatCals = summary.fat * 9;
  const totalCals = carbCals + proCals + fatCals;

  const pctCarbs = totalCals > 0 ? Math.round((carbCals / totalCals) * 100) : 0;
  const pctPro = totalCals > 0 ? Math.round((proCals / totalCals) * 100) : 0;
  const pctFat = totalCals > 0 ? Math.round((fatCals / totalCals) * 100) : 0;

  updateDonutCenterText(pctCarbs, pctPro, pctFat);
}

// ===========================================================
//  SİBER BAŞARIMLAR VE MADALYALAR
// ===========================================================
function updateAchievements(summary, goal, goalProtein) {
  const badgePro = document.getElementById('badge-protein');
  const badgeBurn = document.getElementById('badge-burn');
  const badgeSteps = document.getElementById('badge-steps');
  const badgeWater = document.getElementById('badge-water');

  if (!badgePro) return; // Tab değiştiğinde elementler olmayabilir

  // 1. Protein Muhafızı: Protein hedefine ulaşma
  if (summary.protein >= goalProtein && goalProtein > 0) {
    unlockBadge(badgePro, 'AÇILDI');
  } else {
    lockBadge(badgePro);
  }

  // 2. Süper Yakım: Alınan kalori <= Hedef kalori ve alınan > 0
  if (summary.caloriesIn <= goal && summary.caloriesIn > 0) {
    unlockBadge(badgeBurn, 'AÇILDI');
  } else {
    lockBadge(badgeBurn);
  }

  // 3. Neon Gezgin: Adım >= 10,000
  if (summary.steps >= 10000) {
    unlockBadge(badgeSteps, 'AÇILDI');
  } else {
    lockBadge(badgeSteps);
  }

  // 4. Su Elementi: Su >= 8 bardak (2L)
  if (summary.water >= 8) {
    unlockBadge(badgeWater, 'AÇILDI');
  } else {
    lockBadge(badgeWater);
  }
}

function unlockBadge(el, statusText) {
  if (!el) return;
  el.classList.remove('locked');
  el.classList.add('unlocked');
  const statusEl = el.querySelector('.achievement-status');
  if (statusEl) {
    statusEl.innerText = statusText;
  }
}

function lockBadge(el) {
  if (!el) return;
  el.classList.add('locked');
  el.classList.remove('unlocked');
  const statusEl = el.querySelector('.achievement-status');
  if (statusEl) {
    statusEl.innerText = 'Kilitli';
  }
}

// ===========================================================
//  BARKOD TARAYICI KURULUM
//  Android: barcode.js → ML Kit → Open Food Facts API
//  Web: kullanıcıya bilgi ver (simülatör KAPATILDI)
// ===========================================================
function setupBarcodeScanner() {
  const btnScan = document.getElementById('btn-barcode-scan');
  const btnClose = document.getElementById('btn-close-scanner');

  if (btnScan) {
    btnScan.addEventListener('click', () => {
      // barcode.js içindeki scanBarcode() hem native hem web durumunu yönetir
      if (typeof scanBarcode === 'function') {
        scanBarcode();
      } else {
        showToast('📱 Barkod tarama sadece Android uygulamasında çalışır.');
      }
    });
  }

  if (btnClose) {
    btnClose.addEventListener('click', closeBarcodeScanner);
  }
}

// triggerBarcodeScan — SİMÜLATÖR KAPATILDI
// Bu fonksiyon artık çağrılmıyor. Gerçek tarama barcode.js → scanBarcode() ile yapılıyor.
function triggerBarcodeScan() {
  showToast('📱 Barkod tarama sadece Android uygulamasında çalışır.');
}

function closeBarcodeScanner() {
  const modal = document.getElementById('barcode-scanner-modal');
  if (modal) modal.style.display = 'none';
}

// Harici ses dosyası olmadan Web Audio API ile bip/çınlama ses sentezi
function playSynthBeep(delay, frequency, duration) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    
    setTimeout(() => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    }, delay);
  } catch (e) {
    console.warn('Web Audio ses sentezi desteklenmiyor:', e);
  }
}

// ===========================================================
//  BENİM GÜNLÜĞÜM SEKME YÖNETİMİ
// ===========================================================
function renderDiarySection() {
  const state = getState();
  const profile = state.profile;

  // 1. Başlangıç Kilosu Belirleme (Heuristic)
  let startingWeight = profile.startingWeight;
  if (!startingWeight) {
    if (state.weightLog && state.weightLog.length > 0) {
      const sortedLog = [...state.weightLog].sort((a, b) => new Date(a.date) - new Date(b.date));
      startingWeight = sortedLog[0].weight;
    } else {
      startingWeight = profile.weight;
    }
  }
  startingWeight = parseFloat(startingWeight) || 70;
  const currentWeight = parseFloat(profile.weight) || 70;
  const weightDiff = startingWeight - currentWeight;

  // UI Elementlerini Güncelle
  const startWeightEl = document.getElementById('journey-start-weight');
  const currentWeightEl = document.getElementById('journey-current-weight');
  const changeValEl = document.getElementById('journey-change-val');
  const changeDescEl = document.getElementById('journey-change-desc');
  const statusBadgeEl = document.getElementById('journey-status-badge');

  if (startWeightEl) startWeightEl.innerText = `${startingWeight.toFixed(1)} kg`;
  if (currentWeightEl) currentWeightEl.innerText = `${currentWeight.toFixed(1)} kg`;

  const goalIsGain = (profile.calorieDeficit || 0) > 0;
  const isSuccess = goalIsGain ? (weightDiff < 0) : (weightDiff > 0);

  if (changeValEl) {
    if (weightDiff > 0) {
      changeValEl.innerText = `Tebrikler! Bugüne kadar ${weightDiff.toFixed(1)} kg verdiniz.`;
      if (goalIsGain) {
        changeValEl.style.color = 'var(--accent-pink)';
        changeValEl.style.textShadow = '0 0 8px rgba(255, 51, 102, 0.4)';
      } else {
        changeValEl.style.color = '#4ade80';
        changeValEl.style.textShadow = '0 0 8px rgba(74, 222, 128, 0.4)';
      }
    } else if (weightDiff < 0) {
      changeValEl.innerText = `Bugüne kadar ${Math.abs(weightDiff).toFixed(1)} kg aldınız.`;
      if (goalIsGain) {
        changeValEl.style.color = '#4ade80';
        changeValEl.style.textShadow = '0 0 8px rgba(74, 222, 128, 0.4)';
      } else {
        changeValEl.style.color = 'var(--accent-pink)';
        changeValEl.style.textShadow = '0 0 8px rgba(255, 51, 102, 0.4)';
      }
    } else {
      changeValEl.innerText = `Kilo değişimi henüz kaydedilmedi.`;
      changeValEl.style.color = 'var(--text-muted)';
      changeValEl.style.textShadow = 'none';
    }
  }

  if (changeDescEl) {
    if (weightDiff > 0) {
      if (goalIsGain) {
        changeDescEl.innerText = 'Hedefiniz kilo almak ancak kilo kaybettiniz. Kalorinizi artırmayı deneyin! 💪';
      } else {
        changeDescEl.innerText = 'Harika gidiyorsunuz! Hedefinize doğru mükemmel bir adım attınız. 🚀';
      }
    } else if (weightDiff < 0) {
      if (goalIsGain) {
        changeDescEl.innerText = 'Muhteşem! Kilo alma ve kas kütlesi kazanma hedefiniz başarıyla ilerliyor. ⚡';
      } else {
        changeDescEl.innerText = 'Kilo aldınız. Günlük kalori bütçenizi aşmamaya özen gösterin, başarabilirsiniz! 🔥';
      }
    } else {
      changeDescEl.innerText = 'BMR hedefinizi uygulayın ve ilerledikçe kilo durumunuzu günlüğe kaydedin! 🎯';
    }
  }

  if (statusBadgeEl) {
    if (weightDiff !== 0) {
      statusBadgeEl.innerText = isSuccess ? 'İLERLEME' : 'GELİŞMEKTE';
      statusBadgeEl.className = isSuccess ? 'status-badge status-green' : 'status-badge status-yellow';
    } else {
      statusBadgeEl.innerText = 'BAŞLADI';
      statusBadgeEl.className = 'status-badge status-yellow';
    }
  }

  // 2. Günlük Geçmişi Listesi Render
  const listEl = document.getElementById('diary-history-list');
  if (!listEl) return;

  const summary = getTodaySummary();
  const todayItem = {
    date: state.today.date,
    totalCaloriesIn: summary.caloriesIn,
    totalCaloriesOut: summary.caloriesOut,
    weight: state.profile.weight,
    steps: summary.steps,
    water: summary.water,
    protein: summary.protein,
    carbs: summary.carbs,
    fat: summary.fat,
    calorieGoal: state.calculated.dailyCalorieGoal || 2593,
    isToday: true
  };

  const allDiaryEntries = [todayItem, ...[...state.history].reverse()];

  if (allDiaryEntries.length === 1 && allDiaryEntries[0].totalCaloriesIn === 0 && allDiaryEntries[0].water === 0 && allDiaryEntries[0].steps === 0) {
    listEl.innerHTML = `<div class="text-muted" style="padding: 15px 0;">Henüz geçmiş gün kaydı bulunmamaktadır. Günler geçtikçe burada listelenecektir!</div>`;
    return;
  }

  listEl.innerHTML = '';

  allDiaryEntries.forEach(entry => {
    // Boş geçmiş günleri listelemeyelim (isToday değilse ve verileri sıfırsa)
    if (!entry.isToday && entry.totalCaloriesIn === 0 && (entry.water || 0) === 0 && (entry.steps || 0) === 0) {
      return;
    }

    const dateLabel = entry.isToday ? 'Bugün (Devam Ediyor)' : formatDiaryDate(entry.date);
    const goalVal = entry.calorieGoal || state.calculated.dailyCalorieGoal || 2593;
    const exceeded = entry.totalCaloriesIn > goalVal;
    const badgeClass = exceeded ? 'diary-badge-red' : 'diary-badge-green';
    const badgeText = exceeded ? 'LİMİT AŞIMI' : 'DİYET UYUMLU';

    const weightText = entry.weight ? `${entry.weight.toFixed(1)} kg` : '-';
    const waterText = `${entry.water || 0} Bardak (${((entry.water || 0) * 0.25).toFixed(2)} L)`;
    const stepsText = `${(entry.steps || 0).toLocaleString('tr-TR')} Adım`;

    const card = document.createElement('div');
    card.className = 'diary-entry-card';
    if (entry.isToday) {
      card.style.border = '1px solid rgba(0, 229, 255, 0.15)';
      card.style.background = 'rgba(0, 229, 255, 0.02)';
    }

    card.innerHTML = `
      <div class="diary-entry-header">
        <div class="diary-entry-title">${dateLabel}</div>
        <span class="${badgeClass}">${badgeText}</span>
      </div>
      <div class="diary-entry-details">
        <div class="diary-detail-item"><i data-lucide="scale" style="width:14px;height:14px;color:#8e9eab;"></i> ${weightText}</div>
        <div class="diary-detail-item"><i data-lucide="utensils" style="width:14px;height:14px;color:#8e9eab;"></i> ${entry.totalCaloriesIn} / ${goalVal} kcal</div>
      </div>
      <div class="diary-entry-details" style="margin-top: 8px; border-top: 1px solid rgba(255,255,255,0.03); padding-top: 8px;">
        <div class="diary-detail-item"><i data-lucide="droplet" style="width:14px;height:14px;color:#00e5ff;"></i> ${waterText}</div>
        <div class="diary-detail-item"><i data-lucide="footprints" style="width:14px;height:14px;color:#ffcc00;"></i> ${stepsText}</div>
      </div>
    `;
    listEl.appendChild(card);
  });

  lucide.createIcons();
}

function formatDiaryDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  if (isNaN(d.getTime())) return dateStr;
  const opts = { day: 'numeric', month: 'long', weekday: 'long' };
  return d.toLocaleDateString('tr-TR', opts);
}

// ===========================================================
//  SİBER PROFİL SEKME YÖNETİMİ & KALİBRASYON
// ===========================================================
function renderProfileView() {
  const state = getState();
  const p = state.profile;

  const nameEl = document.getElementById('profile-name-input');
  const genderEl = document.getElementById('profile-gender');
  const ageEl = document.getElementById('profile-age');
  const heightEl = document.getElementById('profile-height');
  const weightEl = document.getElementById('profile-weight');
  const activityEl = document.getElementById('profile-activity');
  const deficitSlider = document.getElementById('profile-deficit');
  const deficitLabel = document.getElementById('profile-deficit-label');

  if (!nameEl) return; // View henüz yüklenmemişse

  // Sadece ilk defa veya aktif olarak odaklanılmamışsa doldur (odaklanmışken silinmesin)
  if (document.activeElement !== nameEl) nameEl.value = p.name || 'Siber Sporcu';
  if (document.activeElement !== genderEl) genderEl.value = p.gender || 'male';
  if (document.activeElement !== ageEl) ageEl.value = p.age || 25;
  if (document.activeElement !== heightEl) heightEl.value = p.height || 175;
  if (document.activeElement !== weightEl) weightEl.value = p.weight || 70;
  if (document.activeElement !== activityEl) activityEl.value = p.activityLevel || 1.55;
  if (document.activeElement !== deficitSlider) {
    deficitSlider.value = p.calorieDeficit || 0;
    if (deficitLabel) updateDeficitLabel(p.calorieDeficit || 0, deficitLabel);
  }

  // Canlı Matris Sonuçlarını Göster (ilk yüklemede de hedefleri görsünler)
  updateProfileMatrisResults();
}

function updateProfileMatrisResults() {
  const nameEl = document.getElementById('profile-name-input');
  const genderEl = document.getElementById('profile-gender');
  const ageEl = document.getElementById('profile-age');
  const heightEl = document.getElementById('profile-height');
  const weightEl = document.getElementById('profile-weight');
  const activityEl = document.getElementById('profile-activity');
  const deficitSlider = document.getElementById('profile-deficit');

  if (!nameEl) return;

  const age = parseInt(ageEl.value) || 25;
  const height = parseInt(heightEl.value) || 175;
  const weight = parseFloat(weightEl.value) || 70;
  const gender = genderEl.value;
  const activityLevel = parseFloat(activityEl.value);
  const calorieDeficit = parseInt(deficitSlider.value) || 0;

  const tempProfile = {
    gender,
    age,
    height,
    weight,
    activityLevel,
    calorieDeficit
  };

  const results = calculateAll(tempProfile);

  // Ekrana canli yaz
  document.getElementById('prof-res-bmi').innerText = `${results.bmi} (${results.bmiCategory})`;
  document.getElementById('prof-res-bmr').innerText = `${results.bmr} kcal`;
  document.getElementById('prof-res-tdee').innerText = `${results.tdee} kcal`;
  document.getElementById('prof-res-goal').innerText = `${results.dailyCalorieGoal} kcal`;
  document.getElementById('prof-res-macros').innerText =
    `P: ${results.goalProtein}g | K: ${results.goalCarbs}g | Y: ${results.goalFat}g`;

  // LBM ve kullanılan formülü göster (varsa elementler)
  const profLbmEl = document.getElementById('prof-res-lbm');
  const profFormulaEl = document.getElementById('prof-res-formula');
  if (profLbmEl) profLbmEl.innerText = `${results.lbm} kg`;
  if (profFormulaEl) profFormulaEl.innerText = results.formulaUsed || 'Mifflin-St Jeor';
}

function setupProfileForm() {
  const btnSave = document.getElementById('btn-save-profile');
  const deficitSlider = document.getElementById('profile-deficit');
  const deficitLabel = document.getElementById('profile-deficit-label');

  const genderEl = document.getElementById('profile-gender');
  const ageEl = document.getElementById('profile-age');
  const heightEl = document.getElementById('profile-height');
  const weightEl = document.getElementById('profile-weight');
  const activityEl = document.getElementById('profile-activity');

  if (!deficitSlider) return;

  // Slider canlı güncelleme
  deficitSlider.addEventListener('input', (e) => {
    updateDeficitLabel(parseInt(e.target.value), deficitLabel);
    updateProfileMatrisResults();
  });

  // Diğer alanlarda canlı güncelleme
  [genderEl, ageEl, heightEl, weightEl, activityEl].forEach(el => {
    if (el) {
      el.addEventListener('input', updateProfileMatrisResults);
      el.addEventListener('change', updateProfileMatrisResults);
    }
  });

  if (btnSave) {
    btnSave.addEventListener('click', () => {
      const nameInput = document.getElementById('profile-name-input');
      const ageInput = document.getElementById('profile-age');
      const heightInput = document.getElementById('profile-height');
      const weightInput = document.getElementById('profile-weight');

      const name = nameInput.value.trim();
      const age = parseInt(ageInput.value);
      const height = parseInt(heightInput.value);
      const weight = parseFloat(weightInput.value);

      if (!name) {
        showToast('Lütfen siber kod adınızı girin');
        return;
      }
      if (isNaN(age) || age <= 0 || isNaN(height) || height <= 0 || isNaN(weight) || weight <= 0) {
        showToast('Lütfen geçerli yaş, boy ve kilo girin');
        return;
      }

      const gender = genderEl.value;
      const activityLevel = parseFloat(activityEl.value);
      const calorieDeficit = parseInt(deficitSlider.value);

      const profile = {
        name,
        gender,
        age,
        height,
        weight,
        activityLevel,
        calorieDeficit
      };

      const results = calculateAll(profile);
      const state = getState();

      // Heuristic startingWeight
      const startingWeightValue = state.profile.startingWeight || weight;

      updateState({
        profile: { ...state.profile, ...profile, startingWeight: startingWeightValue },
        calculated: {
          bmr: results.bmr,
          tdee: results.tdee,
          dailyCalorieGoal: results.dailyCalorieGoal,
          goalProtein: results.goalProtein,
          goalCarbs: results.goalCarbs,
          goalFat: results.goalFat
        }
      });

      showToast('Siber profil başarıyla senkronize edildi!');

      // Otomatik olarak Ana Sayfa sekmesine yönlendir
      const homeNav = document.querySelector('.nav-item[data-target="view-home"]');
      if (homeNav) homeNav.click();
    });
  }
}


