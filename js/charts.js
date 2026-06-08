/**
 * ============================================================
 *  FitMetal — charts.js
 *  Chart.js ile Grafik Render Fonksiyonları
 * ============================================================
 *  İki ana grafik:
 *  1. Haftalık/Aylık Kalori Dengesi (Çizgi Grafik)
 *  2. Ağırlık Değişim Trendi (Çizgi Grafik)
 * ============================================================
 */

// Globals are accessed directly without imports

// Chart instance referansları (yeniden render için yok edilir)
let calorieChart = null;
let weightChart = null;

// Aktif zaman aralığı: '7' veya '30'
let activeChartRange = '7';

/**
 * Zaman aralığı toggle butonlarını kur
 */
function setupChartRangeToggle() {
  const btns = document.querySelectorAll('.chart-range-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => {
        b.classList.remove('active');
        b.style.background = 'rgba(255,255,255,0.03)';
        b.style.borderColor = 'rgba(255,255,255,0.06)';
        b.style.color = 'var(--text-muted)';
      });
      btn.classList.add('active');
      btn.style.background = 'rgba(0,229,255,0.1)';
      btn.style.borderColor = 'rgba(0,229,255,0.3)';
      btn.style.color = '#00e5ff';
      activeChartRange = btn.getAttribute('data-range');

      // Grafik başlığını güncelle
      const titleEl = document.getElementById('calorie-chart-title');
      if (titleEl) titleEl.innerText = activeChartRange === '30' ? '30 Günlük Kalori Dengesi' : '7 Günlük Kalori Dengesi';

      renderAllCharts();
    });
  });
}

/**
 * Haftalık/Aylık Kalori Dengesi Grafiği
 * X: Son 7 veya 30 gün, Y: Kalori
 */
function renderCalorieChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  if (calorieChart) calorieChart.destroy();

  const days = activeChartRange === '30' ? getLast30Days() : getLast7Days();
  const state = getState();
  const goal = state.calculated.dailyCalorieGoal;
  const is30 = activeChartRange === '30';

  Chart.defaults.color = '#8e9eab';
  Chart.defaults.font.family = 'Inter';

  calorieChart = new Chart(ctx.getContext('2d'), {
    type: 'line',
    data: {
      labels: days.map(d => d.dayName),
      datasets: [
        {
          label: 'Alınan Kalori',
          data: days.map(d => d.totalCaloriesIn),
          borderColor: '#00e5ff',
          backgroundColor: 'rgba(0, 229, 255, 0.12)',
          borderWidth: is30 ? 2 : 2.5,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#0d0f12',
          pointBorderColor: '#00e5ff',
          pointBorderWidth: 2,
          pointRadius: is30 ? 2 : 4,
          pointHoverRadius: is30 ? 4 : 6
        },
        {
          label: 'Hedef',
          data: days.map(() => goal),
          borderColor: '#ff3366',
          borderWidth: 1.5,
          borderDash: [8, 4],
          tension: 0,
          fill: false,
          pointRadius: 0,
          pointHoverRadius: 0
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: { boxWidth: 12, padding: 15, font: { size: 11 } }
        },
        tooltip: {
          backgroundColor: '#1a1c23',
          borderColor: '#00e5ff',
          borderWidth: 1,
          titleColor: '#eef2f3',
          bodyColor: '#8e9eab',
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y} kcal`
          }
        }
      },
      scales: {
        y: {
          grid: { color: 'rgba(255,255,255,0.05)' },
          suggestedMin: 0,
          suggestedMax: goal + 500,
          ticks: { font: { size: 10 } }
        },
        x: {
          grid: { display: false },
          ticks: {
            font: { size: is30 ? 9 : 11 },
            maxRotation: is30 ? 45 : 0,
            autoSkip: is30,
            maxTicksLimit: is30 ? 10 : 7
          }
        }
      }
    }
  });
}

/**
 * Ağırlık Değişim Trendi Grafiği
 * X: Son 7 veya 30 gün, Y: Kilo (kg)
 */
function renderWeightChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  if (weightChart) weightChart.destroy();

  const state = getState();
  const weightLog = state.weightLog || [];

  const numDays = activeChartRange === '30' ? 30 : 7;
  const is30 = numDays === 30;
  const days = [];
  const today = new Date();
  const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

  for (let i = numDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const label = is30
      ? `${d.getDate()}/${d.getMonth() + 1}`
      : dayNames[d.getDay()];

    const entry = weightLog.find(w => w.date === dateStr);
    days.push({ label, weight: entry ? entry.weight : null });
  }

  const weights = days.map(d => d.weight);
  const filledWeights = fillNulls(weights, state.profile.weight);

  Chart.defaults.color = '#8e9eab';
  Chart.defaults.font.family = 'Inter';

  weightChart = new Chart(ctx.getContext('2d'), {
    type: 'line',
    data: {
      labels: days.map(d => d.label),
      datasets: [{
        label: 'Kilo (kg)',
        data: filledWeights,
        borderColor: '#4ade80',
        backgroundColor: 'rgba(74, 222, 128, 0.12)',
        borderWidth: is30 ? 2 : 2.5,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#0d0f12',
        pointBorderColor: '#4ade80',
        pointBorderWidth: 2,
        pointRadius: is30 ? 2 : 4,
        pointHoverRadius: is30 ? 4 : 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1a1c23',
          borderColor: '#4ade80',
          borderWidth: 1,
          titleColor: '#eef2f3',
          bodyColor: '#8e9eab',
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => ` ${ctx.parsed.y.toFixed(1)} kg`
          }
        }
      },
      scales: {
        y: {
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: {
            font: { size: 10 },
            callback: (val) => val.toFixed(1) + ' kg'
          }
        },
        x: {
          grid: { display: false },
          ticks: {
            font: { size: is30 ? 9 : 11 },
            maxRotation: is30 ? 45 : 0,
            autoSkip: is30,
            maxTicksLimit: is30 ? 10 : 7
          }
        }
      }
    }
  });
}

/**
 * Null değerleri en yakın geçerli değerle veya varsayılanla doldur
 */
function fillNulls(arr, defaultVal) {
  const result = [...arr];
  for (let i = 0; i < result.length; i++) {
    if (result[i] === null) {
      result[i] = i > 0 ? result[i - 1] : defaultVal;
    }
  }
  return result;
}

/** Tüm grafikleri yeniden render et */
function renderAllCharts() {
  renderCalorieChart('calorieChart');
  renderWeightChart('weightChart');
}

// No exports - functions are declared globally in non-module scope
