/**
 * ============================================================
 *  FitMetal — pedometer.js (v5)
 *  Telefon Adım Sensörü Entegrasyonu (Native + Simülasyon)
 * ============================================================
 *  @capgo/capacitor-pedometer kullanır (Android/iOS native).
 *  Plugin, numberOfSteps'i SESSION-RELATIVE verir (0'dan başlar).
 *  Bu yüzden biz sadece delta farkını bugünkü adıma ekliyoruz.
 *  Tarayıcıda otomatik olarak simülasyon moduna geçer.
 * ============================================================
 */

// ── Durum değişkenleri ──────────────────────────────────────
let _pedometerAvailable  = false;
let _isTracking          = false;
let _simulationInterval  = null;
let _simulatedTotalSteps = 0;
let _isSimulationMode    = false;

// Plugin session başındaki adım değerini takip eder
// (önceki oturumlarda kaydedilen adımları korumak için)
let _stepsAtSessionStart = 0;   // session başında store'daki adım
let _lastPluginSteps     = 0;   // plugin'den gelen son değer

// ── Native ortam kontrolü ───────────────────────────────────
function isNativePlatform() {
  try {
    return !!(
      window.Capacitor &&
      window.Capacitor.isNativePlatform &&
      window.Capacitor.isNativePlatform()
    );
  } catch (e) {
    return false;
  }
}

// ── Plugin referansı ────────────────────────────────────────
function getPedometerPlugin() {
  try {
    return window?.Capacitor?.Plugins?.CapacitorPedometer || null;
  } catch (e) {
    return null;
  }
}

// ────────────────────────────────────────────────────────────
//  INIT — Uygulama açılışında çağrılır
// ────────────────────────────────────────────────────────────
async function initPedometer() {
  if (!isNativePlatform()) {
    console.log('[Pedometer] Native ortam değil → Simülasyon modu aktif.');
    _isSimulationMode   = true;
    _pedometerAvailable = true;
    _showPedometerButton();
    return;
  }

  const plugin = getPedometerPlugin();
  if (!plugin) {
    console.warn('[Pedometer] Plugin yüklü değil!');
    return;
  }

  _pedometerAvailable = true;

  try {
    // requestPermissions: izin varsa hemen resolve eder, yoksa diyalog açar
    const res = await plugin.requestPermissions();
    console.log('[Pedometer] İzin durumu:', res);

    const isGranted =
      res.activityRecognition === 'granted' ||
      res.activityRecognition === 'GRANTED';

    if (isGranted) {
      await startStepTracking();
    }

    _showPedometerButton();
  } catch (err) {
    console.warn('[Pedometer] İzin kontrolü başarısız:', err);
    _showPedometerButton();
  }
}

// ── Butonu göster ve tıklama olayını bağla ──────────────────
function _showPedometerButton() {
  const pedoBtn = document.getElementById('btn-start-pedometer');
  if (!pedoBtn) return;

  _updatePedometerButtonUI();
  pedoBtn.style.display = 'inline-flex';

  // Eski listener'ı temizle
  const newBtn = pedoBtn.cloneNode(true);
  pedoBtn.parentNode.replaceChild(newBtn, pedoBtn);

  document.getElementById('btn-start-pedometer').addEventListener('click', async () => {
    if (_isTracking) {
      if (_isSimulationMode) {
        stopSimulation();
      } else {
        await stopStepTracking();
      }
    } else {
      if (_isSimulationMode) {
        startSimulation();
      } else {
        await requestPedometerPermission();
      }
    }
    _updatePedometerButtonUI();
  });
}

// ── Buton UI güncelleme ──────────────────────────────────────
function _updatePedometerButtonUI() {
  const btn = document.getElementById('btn-start-pedometer');
  if (!btn) return;

  if (_isTracking) {
    btn.innerHTML = '<i data-lucide="pause" style="width:12px;height:12px;"></i> Durdur';
    btn.style.borderColor = 'rgba(255,51,102,0.5)';
    btn.style.color       = '#ff3366';
  } else {
    const label = _isSimulationMode ? 'Simülasyon' : 'Otomatik Say';
    btn.innerHTML = `<i data-lucide="play" style="width:12px;height:12px;"></i> ${label}`;
    btn.style.borderColor = '';
    btn.style.color       = '';
  }

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

// ────────────────────────────────────────────────────────────
//  İZİN İSTE — Native mod (manuel buton tıklamasında)
// ────────────────────────────────────────────────────────────
async function requestPedometerPermission() {
  if (!_pedometerAvailable) {
    if (typeof showToast === 'function') {
      showToast('Adım sensörü bu cihazda desteklenmiyor.');
    }
    return false;
  }

  const plugin = getPedometerPlugin();
  if (!plugin) return false;

  try {
    const res = await plugin.requestPermissions();
    console.log('[Pedometer] İzin sonucu:', res);

    const isGranted =
      res.activityRecognition === 'granted' ||
      res.activityRecognition === 'GRANTED';

    if (isGranted) {
      if (typeof showToast === 'function') {
        showToast('✅ Adım sayar izni verildi!');
      }
      await startStepTracking();
      return true;
    } else {
      if (typeof showToast === 'function') {
        showToast('❌ İzin verilmedi. Ayarlar > Uygulamalar > FitMetal > İzinler yolunu deneyin.');
      }
      return false;
    }
  } catch (err) {
    console.error('[Pedometer] İzin isteği hatası:', err);
    if (typeof showToast === 'function') {
      showToast('İzin isteği gönderilemedi.');
    }
    return false;
  }
}

// ────────────────────────────────────────────────────────────
//  NATIVE TRACKING — Başlat / Durdur
// ────────────────────────────────────────────────────────────
async function startStepTracking() {
  const plugin = getPedometerPlugin();
  if (!plugin || _isTracking) return;

  try {
    await plugin.removeAllListeners();

    // Session başındaki store adımını kaydet
    const state = typeof getState === 'function' ? getState() : null;
    _stepsAtSessionStart = state?.today?.steps || 0;
    _lastPluginSteps     = 0;

    // "measurement" olayını dinle
    await plugin.addListener('measurement', (data) => {
      handleStepUpdate(data);
    });

    await plugin.startMeasurementUpdates();
    _isTracking = true;

    console.log('[Pedometer] ✅ Sensör takibi başlatıldı. Session start steps:', _stepsAtSessionStart);

    if (typeof showToast === 'function') {
      showToast('📱 Adım sayar aktif!');
    }

    _setupLifecycleHandlers();
  } catch (err) {
    console.error('[Pedometer] Başlatılamadı:', err);
    if (typeof showToast === 'function') {
      showToast('Adım sayar başlatılamadı: ' + err.message);
    }
  }
}

async function stopStepTracking() {
  const plugin = getPedometerPlugin();
  if (!plugin || !_isTracking) return;

  try {
    await plugin.stopMeasurementUpdates();
    _isTracking = false;
    console.log('[Pedometer] Sensör takibi durduruldu.');
    if (typeof showToast === 'function') {
      showToast('⏹ Adım sayar durduruldu.');
    }
  } catch (err) {
    console.warn('[Pedometer] Durdurma hatası:', err);
  }
}

// ────────────────────────────────────────────────────────────
//  SİMÜLASYON MODU — Tarayıcıda gerçekçi adım simülasyonu
// ────────────────────────────────────────────────────────────
function startSimulation() {
  if (_isTracking || _simulationInterval) return;

  const state = typeof getState === 'function' ? getState() : null;
  _stepsAtSessionStart = state?.today?.steps || 0;
  _simulatedTotalSteps = 0; // Plugin gibi 0'dan başlar
  _isTracking = true;

  console.log('[Pedometer] 🎭 Simülasyon başlatıldı. Mevcut adım:', _stepsAtSessionStart);
  if (typeof showToast === 'function') {
    showToast('🎭 Simülasyon modu: Adımlar artıyor...');
  }

  // Her 2 saniyede 8-25 arası rastgele adım ekle
  _simulationInterval = setInterval(() => {
    const stepsPerInterval = Math.floor(Math.random() * 18) + 8;
    _simulatedTotalSteps += stepsPerInterval;
    handleStepUpdate({ numberOfSteps: _simulatedTotalSteps });
  }, 2000);

  _updatePedometerButtonUI();
}

function stopSimulation() {
  if (_simulationInterval) {
    clearInterval(_simulationInterval);
    _simulationInterval = null;
  }
  _isTracking = false;
  console.log('[Pedometer] 🎭 Simülasyon durduruldu.');
  if (typeof showToast === 'function') {
    showToast('⏹ Simülasyon durduruldu.');
  }
  _updatePedometerButtonUI();
}

// DevTools'dan çağrılabilir test fonksiyonu
function simulateSteps(count = 1000) {
  _simulatedTotalSteps += count;
  handleStepUpdate({ numberOfSteps: _simulatedTotalSteps });
  console.log(`[Pedometer] 🎭 ${count} adım simüle edildi. Plugin toplam:`, _simulatedTotalSteps);
}

// ────────────────────────────────────────────────────────────
//  ADIM GÜNCELLEME — Hem native hem simülasyon buraya gelir
//
//  Plugin numberOfSteps'i SESSION-RELATIVE verir:
//  • startMeasurementUpdates çağrıldığında 0'dan başlar
//  • Her event'te o session'dan itibaren kaç adım atıldığını verir
//
//  Bizim yapacağımız:
//  • todaySteps = _stepsAtSessionStart + pluginSteps
// ────────────────────────────────────────────────────────────
function handleStepUpdate(data) {
  const pluginSteps = data.numberOfSteps || 0;
  _lastPluginSteps  = pluginSteps;

  // Bugünkü toplam adım = session öncesi adım + plugin'in session adımı
  const todaySteps = _stepsAtSessionStart + pluginSteps;

  // Kalori hesapla
  const state  = typeof getState  === 'function' ? getState()  : null;
  const weight = state?.profile?.weight || 70;

  const stepCals = typeof calculateStepCalories === 'function'
    ? calculateStepCalories(todaySteps, weight)
    : Math.round(todaySteps * 0.04 * (weight / 70));

  // Store'u güncelle (bu aynı zamanda UI'yi de tetikler)
  if (state && typeof updateState === 'function') {
    state.today.steps        = todaySteps;
    state.today.stepCalories = stepCals;
    updateState({ today: state.today });
  }

  console.log(`[Pedometer] pluginSteps=${pluginSteps}, sessionStart=${_stepsAtSessionStart}, todaySteps=${todaySteps}`);
}

// ────────────────────────────────────────────────────────────
//  YARDIMCI FONKSİYONLAR
// ────────────────────────────────────────────────────────────
function resetPedometerBaseline() {
  _stepsAtSessionStart = 0;
  _lastPluginSteps     = 0;
  console.log('[Pedometer] Session baseline sıfırlandı (yeni gün).');
}

// ── Lifecycle Handlers ───────────────────────────────────────
let _lifecycleSetup = false;
function _setupLifecycleHandlers() {
  if (_lifecycleSetup) return;
  _lifecycleSetup = true;

  if (window.Capacitor?.Plugins?.App) {
    window.Capacitor.Plugins.App.addListener('appStateChange', async (appState) => {
      if (appState.isActive) {
        // Ön plana gelince native modda yeniden başlat
        if (!_isTracking && !_isSimulationMode) {
          // Önceki adımları koru, yeni session başlat
          const state = typeof getState === 'function' ? getState() : null;
          _stepsAtSessionStart = state?.today?.steps || 0;
          _lastPluginSteps     = 0;
          await startStepTracking();
        }
      }
      // Not: Arka planda da saymaya devam etmesi için stopMeasurementUpdates() çağırmıyoruz.
    });
  }
}

// ── Durum Sorgulama ──────────────────────────────────────────
function isPedometerActive() {
  return _isTracking;
}

function isPedometerSimulation() {
  return _isSimulationMode;
}
