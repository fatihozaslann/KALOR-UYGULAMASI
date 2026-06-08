/**
 * ============================================================
 *  FitMetal — pedometer.js
 *  Telefon Adım Sensörü Entegrasyonu
 * ============================================================
 *  @capgo/capacitor-pedometer eklentisini kullanarak
 *  telefonun donanım adım sayacından (Android: TYPE_STEP_COUNTER,
 *  iOS: CMPedometer) gerçek zamanlı veri çeker.
 *
 *  Tarayıcıda veya sensörü olmayan cihazlarda otomatik olarak
 *  "manuel giriş" moduna düşer (fallback).
 * ============================================================
 */

import { getState, updateState } from './store.js';
import { calculateStepCalories } from './calculator.js';

// ----------------------------------------------------------
//  Durum Değişkenleri
// ----------------------------------------------------------
let _isNativeAvailable = false;   // Plugin mevcut mu?
let _isTracking = false;          // Sensör dinleniyor mu?
let _listener = null;             // Event listener referansı
let _baselineSteps = null;        // Gün başı referans adım sayısı
let _CapacitorPedometer = null;   // Plugin referansı (lazy load)
let _onStepUpdate = null;         // Dışarıdan verilen callback

// ----------------------------------------------------------
//  Pedometer durumu
// ----------------------------------------------------------
const PEDOMETER_STATUS = {
  UNAVAILABLE: 'unavailable',   // Plugin yok (tarayıcı)
  NO_PERMISSION: 'no_permission', // İzin verilmedi
  READY: 'ready',               // İzin var, henüz başlamadı
  TRACKING: 'tracking',         // Aktif olarak sayıyor
  ERROR: 'error'                // Hata oluştu
};

let _status = PEDOMETER_STATUS.UNAVAILABLE;

/**
 * Mevcut durumu döndür
 * @returns {string}
 */
function getStatus() {
  return _status;
}

/**
 * Native ortamda mı çalışıyoruz?
 * @returns {boolean}
 */
function isNativeAvailable() {
  return _isNativeAvailable;
}

/**
 * Sensör aktif olarak sayıyor mu?
 * @returns {boolean}
 */
function isTracking() {
  return _isTracking;
}

// ----------------------------------------------------------
//  initPedometer()
//  Plugin'i yüklemeye çalışır, izin kontrolü yapar.
//  Tarayıcıda çalışıyorsa sessizce fallback moduna geçer.
// ----------------------------------------------------------
async function initPedometer(onStepUpdate) {
  _onStepUpdate = onStepUpdate;

  try {
    // Dinamik import — tarayıcıda hata verirse fallback
    const module = await import('https://unpkg.com/@capgo/capacitor-pedometer/dist/esm/index.js')
      .catch(() => null);

    if (!module || !module.CapacitorPedometer) {
      // Capacitor bridge üzerinden dene
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.CapacitorPedometer) {
        _CapacitorPedometer = window.Capacitor.Plugins.CapacitorPedometer;
        _isNativeAvailable = true;
      } else {
        console.log('[Pedometer] Plugin bulunamadı — manuel mod aktif');
        _status = PEDOMETER_STATUS.UNAVAILABLE;
        return false;
      }
    } else {
      _CapacitorPedometer = module.CapacitorPedometer;
      _isNativeAvailable = true;
    }

    // İzin kontrolü
    const permResult = await _CapacitorPedometer.checkPermissions();
    if (permResult.receive === 'granted') {
      _status = PEDOMETER_STATUS.READY;
      // Otomatik başlat
      await startStepTracking();
      return true;
    } else {
      _status = PEDOMETER_STATUS.NO_PERMISSION;
      return false;
    }
  } catch (err) {
    console.log('[Pedometer] Başlatma hatası:', err.message || err);
    _status = PEDOMETER_STATUS.UNAVAILABLE;
    _isNativeAvailable = false;
    return false;
  }
}

// ----------------------------------------------------------
//  requestPermission()
//  Kullanıcıdan adım sensörü izni ister.
// ----------------------------------------------------------
async function requestPermission() {
  if (!_CapacitorPedometer) {
    _status = PEDOMETER_STATUS.UNAVAILABLE;
    return false;
  }

  try {
    const result = await _CapacitorPedometer.requestPermissions();
    if (result.receive === 'granted') {
      _status = PEDOMETER_STATUS.READY;
      return true;
    } else {
      _status = PEDOMETER_STATUS.NO_PERMISSION;
      return false;
    }
  } catch (err) {
    console.warn('[Pedometer] İzin hatası:', err);
    _status = PEDOMETER_STATUS.ERROR;
    return false;
  }
}

// ----------------------------------------------------------
//  startStepTracking()
//  Sensörden gerçek zamanlı adım dinlemeye başlar.
// ----------------------------------------------------------
async function startStepTracking() {
  if (!_CapacitorPedometer || _isTracking) return false;

  try {
    // Listener kaydet
    _listener = await _CapacitorPedometer.addListener('measurement', (result) => {
      handleStepUpdate(result);
    });

    // Ölçüm başlat
    await _CapacitorPedometer.startMeasurementUpdates();
    _isTracking = true;
    _status = PEDOMETER_STATUS.TRACKING;

    // Baseline'ı state'den yükle (gün değişimi desteği)
    loadBaseline();

    console.log('[Pedometer] Adım takibi başlatıldı');
    return true;
  } catch (err) {
    console.warn('[Pedometer] Başlatma hatası:', err);
    _status = PEDOMETER_STATUS.ERROR;
    return false;
  }
}

// ----------------------------------------------------------
//  stopStepTracking()
//  Sensör dinlemeyi durdurur (pil tasarrufu için).
// ----------------------------------------------------------
async function stopStepTracking() {
  if (!_isTracking) return;

  try {
    await _CapacitorPedometer.stopMeasurementUpdates();
    if (_listener) {
      await _listener.remove();
      _listener = null;
    }
    _isTracking = false;
    _status = PEDOMETER_STATUS.READY;
    console.log('[Pedometer] Adım takibi durduruldu');
  } catch (err) {
    console.warn('[Pedometer] Durdurma hatası:', err);
  }
}

// ----------------------------------------------------------
//  handleStepUpdate(result)
//  Sensörden gelen her güncellemeyi işler.
//  Plugin'den gelen 'steps' değeri cihazın son reboot'undan
//  beri toplam adım sayısıdır. Günlük adım = toplam - baseline.
// ----------------------------------------------------------
function handleStepUpdate(result) {
  const totalSensorSteps = result.steps || result.numberOfSteps || 0;

  // İlk veri geldiğinde baseline belirle
  if (_baselineSteps === null) {
    const state = getState();
    const savedBaseline = state.today.sensorBaseline;

    if (savedBaseline !== undefined && savedBaseline !== null) {
      // Daha önce kaydedilmiş baseline var
      _baselineSteps = savedBaseline;
    } else {
      // İlk kez — mevcut sensör değerini baseline olarak kaydet
      // Eğer bugün zaten manuel adım girilmişse, onu korumak için
      // baseline'ı ayarla
      _baselineSteps = totalSensorSteps - (state.today.steps || 0);
      saveBaseline(_baselineSteps);
    }
  }

  // Günlük adım = sensörün toplam değeri - günün başındaki değer
  const todaySteps = Math.max(0, totalSensorSteps - _baselineSteps);

  // Store'u güncelle
  const state = getState();
  const weight = state.profile.weight;
  const stepCals = calculateStepCalories(todaySteps, weight);

  state.today.steps = todaySteps;
  state.today.stepCalories = stepCals;
  updateState({ today: state.today });

  // Dışarıdaki callback'i çağır (UI güncelleme)
  if (_onStepUpdate) {
    _onStepUpdate(todaySteps, stepCals);
  }
}

// ----------------------------------------------------------
//  Baseline Yönetimi
//  Sensör, cihaz reboot'undan beri toplam adım verir.
//  Her yeni güne geçişte baseline güncellenir.
// ----------------------------------------------------------
function loadBaseline() {
  const state = getState();
  if (state.today.sensorBaseline !== undefined && state.today.sensorBaseline !== null) {
    _baselineSteps = state.today.sensorBaseline;
  } else {
    _baselineSteps = null; // İlk güncellemede belirlenecek
  }
}

function saveBaseline(baseline) {
  const state = getState();
  state.today.sensorBaseline = baseline;
  updateState({ today: state.today });
}

/**
 * Gün değiştiğinde baseline'ı sıfırla.
 * store.js'deki checkDayRollover() sonrası çağrılmalı.
 */
function resetBaseline() {
  _baselineSteps = null;
}

// ----------------------------------------------------------
//  App Lifecycle — Arka Plan / Ön Plan
// ----------------------------------------------------------
function setupLifecycleHandlers() {
  document.addEventListener('pause', () => {
    // Uygulama arka plana geçti — pil tasarrufu
    stopStepTracking();
  });

  document.addEventListener('resume', () => {
    // Uygulama tekrar öne geldi
    if (_isNativeAvailable && _status !== PEDOMETER_STATUS.NO_PERMISSION) {
      startStepTracking();
    }
  });

  // Capacitor app lifecycle events
  if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
    const { App } = window.Capacitor.Plugins;
    App.addListener('appStateChange', (state) => {
      if (state.isActive) {
        if (_isNativeAvailable && _status !== PEDOMETER_STATUS.NO_PERMISSION) {
          startStepTracking();
        }
      } else {
        stopStepTracking();
      }
    });
  }
}

// ----------------------------------------------------------
//  Export
// ----------------------------------------------------------
export {
  PEDOMETER_STATUS,
  initPedometer,
  requestPermission,
  startStepTracking,
  stopStepTracking,
  getStatus,
  isNativeAvailable,
  isTracking,
  resetBaseline,
  setupLifecycleHandlers
};
