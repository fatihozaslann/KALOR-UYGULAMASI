/**
 * ============================================================
 *  FitMetal — charts.js
 *  Chart.js ile Grafik Render Fonksiyonları
 * ============================================================
 *  İki ana grafik:
 *  1. Haftalık Kalori Dengesi (Çizgi Grafik)
 *  2. Ağırlık Değişim Trendi (Çizgi Grafik)
 * ============================================================
 */

// Globals are accessed directly without imports

// Chart instance referansları (yeniden render için yok edilir)
let calorieChart = null;
let weightChart = null;

/**
 * Haftalık Kalori Dengesi Grafiği
 * X: Son 7 gün, Y: Kalori
 * Datasets: Alınan kalori (cyan) + Hedef çizgisi (kırmızı dashed)
 */
function renderCalorieChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  // Önceki chart'ı temizle
  if (calorieChart) calorieChart.destroy();

  const days = getLast7Days();
  const state = getState();
  const goal = state.calculated.dailyCalorieGoal;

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
          backgroundColor: 'rgba(0, 229, 255, 0.15)',
          borderWidth: 2.5,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#0d0f12',
          pointBorderColor: '#00e5ff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6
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
          ticks: { font: { size: 11 } }
        }
      }
    }
  });
}

/**
 * Ağırlık Değişim Trendi Grafiği
 * X: Son 7 gün, Y: Kilo (kg)
 * Tek dataset: Ağırlık trendi (yeşil)
 */
function renderWeightChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  if (weightChart) weightChart.destroy();

  const state = getState();
  const weightLog = state.weightLog || [];

  // Son 7 gün için tarih oluştur
  const days = [];
  const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const dayName = dayNames[d.getDay()];

    // O günün ağırlık kaydını bul
    const entry = weightLog.find(w => w.date === dateStr);
    days.push({
      dayName,
      weight: entry ? entry.weight : null
    });
  }

  // null değerleri interpolasyon ile doldur (boşluksuz grafik)
  const weights = days.map(d => d.weight);
  const filledWeights = fillNulls(weights, state.profile.weight);

  Chart.defaults.color = '#8e9eab';
  Chart.defaults.font.family = 'Inter';

  weightChart = new Chart(ctx.getContext('2d'), {
    type: 'line',
    data: {
      labels: days.map(d => d.dayName),
      datasets: [{
        label: 'Kilo (kg)',
        data: filledWeights,
        borderColor: '#4ade80',
        backgroundColor: 'rgba(74, 222, 128, 0.15)',
        borderWidth: 2.5,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#0d0f12',
        pointBorderColor: '#4ade80',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6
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
          ticks: { font: { size: 11 } }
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
  // İleri doğru doldur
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
