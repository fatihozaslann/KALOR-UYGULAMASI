/**
 * ============================================================
 *  FitMetal — barcode.js  (v4 — Production Ready)
 *  Gerçek Barkod Tarayıcı + Open Food Facts API
 * ============================================================
 *
 *  Çalışma mantığı:
 *  1. Android native → @capacitor-mlkit/barcode-scanning
 *     Plugin JS adı: "BarcodeScanner"
 *  2. Web ortamında → kullanıcıya bilgi ver
 * ============================================================
 */

// ─── Yardımcı: Native mi? ────────────────────────────────────────────────────
function isBarcodeNative() {
  try {
    return !!(
      window.Capacitor &&
      typeof window.Capacitor.isNativePlatform === 'function' &&
      window.Capacitor.isNativePlatform()
    );
  } catch (e) {
    return false;
  }
}

// ─── Plugin erişimi ───────────────────────────────────────────────────────────
function getBarcodePlugin() {
  try {
    return window?.Capacitor?.Plugins?.BarcodeScanner ?? null;
  } catch (e) {
    return null;
  }
}

// ─── Kamera iznini kontrol et ve gerekirse iste ───────────────────────────────
async function ensureCameraPermission(plugin) {
  try {
    const permRes = await plugin.checkPermissions();
    if (permRes?.camera === 'granted') return true;
  } catch (_) {}

  try {
    const reqRes = await plugin.requestPermissions();
    if (reqRes?.camera === 'granted') return true;
  } catch (_) {}

  return false;
}

// ─── Google Barcode Scanner Modülünü hazırla ─────────────────────────────────
async function ensureGoogleModule(plugin) {
  // Modül kontrolü — eski plugin sürümlerinde bu metod olmayabilir
  let available = true;
  try {
    const res = await plugin.isGoogleBarcodeScannerModuleAvailable();
    available = res?.available ?? true;
  } catch (_) {
    // Metod yok → eski sürüm → modül zaten dahil kabul et
    return { ok: true };
  }

  if (available) return { ok: true };

  // Modül yok → indir
  showToast('⬇️ Google tarayıcı modülü yükleniyor... (bir kez, ~10sn)');
  try {
    await plugin.installGoogleBarcodeScannerModule();
    // Yükleme async — kullanıcı tekrar basmalı
    showToast('✅ Modül yüklendi! Tekrar tara butonuna basın.');
    return { ok: false, retry: true };
  } catch (err) {
    const msg = err?.message ?? '';
    if (msg.toLowerCase().includes('already')) {
      // Zaten yüklü ama isAvailable yanlış döndü → devam et
      return { ok: true };
    }
    showToast('❌ Modül yüklenemedi. İnternet bağlantısını kontrol edin.');
    return { ok: false, retry: false };
  }
}

// ─── Ana Tarama Fonksiyonu ────────────────────────────────────────────────────
async function scanBarcode() {

  // 1. Native ortam kontrolü
  if (!isBarcodeNative()) {
    showToast('📱 Barkod tarama sadece Android uygulamasında çalışır.');
    return;
  }

  // 2. Plugin kontrolü
  const plugin = getBarcodePlugin();
  if (!plugin) {
    showToast('⚠️ Barkod modülü yüklenemedi. Uygulamayı yeniden başlatın.');
    return;
  }

  // 3. Google Barcode Scanner Modülü hazırlığı
  const moduleResult = await ensureGoogleModule(plugin);
  if (!moduleResult.ok) return; // retry gerekiyor veya hata var

  // 4. Kamera izni
  const hasCameraPermission = await ensureCameraPermission(plugin);
  if (!hasCameraPermission) {
    showToast('📷 Kamera izni verilmedi. Ayarlar > Uygulama İzinleri\'nden açın.');
    return;
  }

  // 5. Tarama başlat
  showToast('📷 Kamera açılıyor...');

  let scanResult;
  try {
    scanResult = await plugin.scan({
      formats: ['EAN_13', 'EAN_8', 'UPC_A', 'UPC_E', 'CODE_128', 'CODE_39', 'QR_CODE']
    });
  } catch (scanErr) {
    const msg = (scanErr?.message ?? '').toLowerCase();
    // Kullanıcı iptal etti → sessizce çık
    if (
      msg.includes('cancel') ||
      msg.includes('dismiss') ||
      msg.includes('abort') ||
      msg === 'scan canceled.'
    ) {
      return;
    }
    // Gerçek hata
    console.error('[Barcode] Tarama hatası:', scanErr);
    showToast('Tarama başarısız: ' + (scanErr?.message ?? 'Bilinmeyen hata'));
    return;
  }

  // 6. Sonucu işle
  const barcodes = scanResult?.barcodes ?? [];
  if (!barcodes.length) {
    showToast('Barkod okunamadı. Tekrar deneyin.');
    return;
  }

  const barcodeValue = barcodes[0]?.rawValue || barcodes[0]?.displayValue;
  if (!barcodeValue) {
    showToast('Barkod değeri alınamadı. Tekrar deneyin.');
    return;
  }

  console.log('[Barcode] ✅ Okunan barkod:', barcodeValue);

  // 7. Open Food Facts API
  await fetchAndShowProduct(barcodeValue);
}

// ─── İnternet bağlantısı var mı? ─────────────────────────────────────────────
async function checkOnline() {
  if (!navigator.onLine) return false;
  try {
    // Hızlı ping — Open Food Facts favicon
    const r = await fetch('https://world.openfoodfacts.org/favicon.ico', {
      method: 'HEAD', signal: AbortSignal.timeout(4000), cache: 'no-store'
    });
    return r.ok || r.status < 500;
  } catch (_) { return false; }
}

// ─── Yerel Barkod Veritabanı (İnternetsiz) ──────────────────────────────────
const LOCAL_BARCODE_DB = {
  // Çikolatalar & Bisküviler
  "8690504008129": { name: "Eti Canga", cals: 520, p: 9.3, c: 53, f: 30, weight: 100 },
  "8690624101344": { name: "Ülker Çikolatalı Gofret", cals: 536, p: 5, c: 61, f: 30, weight: 100 },
  "8690840040188": { name: "Ülker Dido", cals: 531, p: 6, c: 60, f: 29, weight: 100 },
  "8690504443180": { name: "Eti Burçak", cals: 462, p: 7.2, c: 61, f: 20, weight: 100 },
  "5000159461122": { name: "Snickers", cals: 481, p: 8.6, c: 60, f: 22.5, weight: 100 },
  "5000159459228": { name: "Twix", cals: 495, p: 4.5, c: 64, f: 23, weight: 100 },
  "8000500110127": { name: "Nutella (Kavanoz)", cals: 539, p: 6.3, c: 57, f: 30, weight: 100 },
  "8000500043814": { name: "Kinder Bueno", cals: 572, p: 8.6, c: 49, f: 37, weight: 100 },
  "8690624030132": { name: "Ülker Albeni", cals: 512, p: 5, c: 61, f: 27, weight: 100 },
  "8690624021024": { name: "Ülker Biskrem", cals: 480, p: 5.5, c: 63, f: 22, weight: 100 },

  // İçecekler
  "5449000000996": { name: "Coca Cola Kutu (330ml)", cals: 42, p: 0, c: 10.6, f: 0, weight: 100 },
  "5449000131805": { name: "Coca Cola Zero Kutu", cals: 0, p: 0, c: 0, f: 0, weight: 100 },
  "9002490100070": { name: "Red Bull Enerji İçeceği", cals: 46, p: 0, c: 11, f: 0, weight: 100 },
  "8690624200016": { name: "Lipton Ice Tea Şeftali", cals: 30, p: 0, c: 7.5, f: 0, weight: 100 },

  // Dondurmalar
  "8690685601135": { name: "Magnum Classic", cals: 300, p: 3, c: 28, f: 19, weight: 100 },
  "8690685002130": { name: "Cornetto Disc", cals: 280, p: 4, c: 35, f: 14, weight: 100 },
  "8690685012306": { name: "Twister", cals: 110, p: 0, c: 25, f: 1, weight: 100 },

  // Cipsler & Kuruyemiş
  "8690624200023": { name: "Lays Klasik Cips", cals: 535, p: 6, c: 53, f: 33, weight: 100 },
  "8690624200030": { name: "Ruffles Ketçaplı", cals: 540, p: 6.5, c: 54, f: 33, weight: 100 },
  "8690624200047": { name: "Doritos Taco", cals: 498, p: 7, c: 60, f: 25, weight: 100 },
  "8690504021258": { name: "Eti Crax Peynirli", cals: 430, p: 9, c: 65, f: 14, weight: 100 },
  "8690553011309": { name: "Tadım Kavrulmuş Fındık", cals: 650, p: 15, c: 16, f: 60, weight: 100 }
};

function getLocalBarcodeItem(barcode) {
  // 1. Önce sabit yerel listede ara
  if (LOCAL_BARCODE_DB[barcode]) {
    const item = LOCAL_BARCODE_DB[barcode];
    return {
      id: Date.now(),
      name: item.name,
      cals: item.cals,
      p: item.p,
      c: item.c,
      f: item.f,
      desc: '100g',
      weight: item.weight,
      source: 'local_barcode'
    };
  }

  // 2. Kullanıcının daha önce okutup kendi eklediği barkodlara bak
  try {
    const customStr = localStorage.getItem('fitmetal_barcodes');
    if (customStr) {
      const customDB = JSON.parse(customStr);
      if (customDB[barcode]) {
         return { ...customDB[barcode], id: Date.now(), source: 'custom_barcode' };
      }
    }
  } catch(e) {}
  
  return null;
}

// ─── Open Food Facts API — Birden fazla endpoint dener ───────────────────────
async function fetchAndShowProduct(barcode) {
  const toastEl = showLoadingToast('🔍 Barkod okunuyor...');

  // YEREL KONTROL (İnternetsiz çalışması için)
  const localItem = getLocalBarcodeItem(barcode);
  if (localItem) {
    dismissLoadingToast(toastEl);
    showToast(`✅ ${localItem.name} bulundu!`);
    showPortionSelector(localItem);
    return;
  }

  // İnternet var mı?
  if (!navigator.onLine) {
    dismissLoadingToast(toastEl);
    showToast('📡 İnternet bağlantısı yok. Ürünü manuel ekleyebilirsin.');
    showBarcodeNotFound(barcode);
    return;
  }

  // Denenecek endpointler (sırayla, ilk başarılı sonuçta dur)
  const endpoints = [
    // v2 — standart
    `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(barcode)}.json`
      + `?fields=product_name,product_name_tr,brands,nutriments,serving_size,quantity`,
    // v0 — bazen v2'nin görmediği ürünleri bulur
    `https://world.openfoodfacts.org/api/v0/product/${encodeURIComponent(barcode)}.json`,
    // tr subdomain — Türk ürünleri için
    `https://tr.openfoodfacts.org/api/v0/product/${encodeURIComponent(barcode)}.json`,
  ];

  let lastStatus = 'unknown';

  for (const url of endpoints) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(15000),
        headers: { 'User-Agent': 'FitMetal-Android/4.0 (open-source fitness tracker)' }
      });

      if (!response.ok) { lastStatus = 'http_error'; continue; }

      const data = await response.json();
      const status = data?.status ?? 1;
      if (status === 0 || (!data.product && !data.code)) {
        lastStatus = 'not_found'; continue;
      }

      const product = data.product || data;
      const food = parseFoodFromProduct(product, barcode);
      if (!food) { lastStatus = 'no_calories'; continue; }

      dismissLoadingToast(toastEl);
      showToast('✅ ' + food.name + ' bulundu!');
      showPortionSelector(food);
      return;

    } catch (err) {
      if (err.name === 'TimeoutError' || err.name === 'AbortError') {
        lastStatus = 'timeout';
      } else {
        lastStatus = 'error';
      }
      console.warn('[Barcode] Endpoint hatası:', err.message);
    }
  }

  // Hiçbir endpoint çalışmadı
  dismissLoadingToast(toastEl);

  if (lastStatus === 'not_found') {
    showToast('❌ Bu barkod veritabanında kayıtlı değil. Manuel ekle.');
  } else if (lastStatus === 'no_calories') {
    showToast('⚠️ Ürün bulundu ama besin değerleri eksik. Manuel ekle.');
  } else if (lastStatus === 'timeout') {
    showToast('⏱️ Bağlantı zaman aşımı. İnterneti kontrol et ve tekrar dene.');
  } else {
    showToast('❌ Ürün bulunamadı. Bağlantını kontrol et veya manuel ekle.');
  }

  showBarcodeNotFound(barcode);
}

// ─── Ürün Parse ───────────────────────────────────────────────────────────────
function parseFoodFromProduct(product, barcode) {
  try {
    const n = product.nutriments || {};

    let cals100g = parseFloat(n['energy-kcal_100g']);
    if ((!cals100g || cals100g <= 0) && n['energy_100g'])
      cals100g = parseFloat(n['energy_100g']) / 4.184;
    if ((!cals100g || cals100g <= 0) && n['energy-kj_100g'])
      cals100g = parseFloat(n['energy-kj_100g']) / 4.184;

    if (!cals100g || cals100g <= 0 || isNaN(cals100g)) return null;

    let name =
      product.product_name_tr?.trim() ||
      product.product_name?.trim() ||
      null;

    const brand = product.brands ? product.brands.split(',')[0].trim() : '';
    if (!name && brand) name = brand;
    if (!name) name = `Ürün (${barcode})`;

    let displayName = name;
    if (brand && !name.toLowerCase().includes(brand.toLowerCase()) && brand.length > 1)
      displayName = `${name} — ${brand}`;

    return {
      id:     Date.now(),
      name:   displayName,
      cals:   Math.round(cals100g),
      p:      Math.round((parseFloat(n['proteins_100g'])      || 0) * 10) / 10,
      c:      Math.round((parseFloat(n['carbohydrates_100g']) || 0) * 10) / 10,
      f:      Math.round((parseFloat(n['fat_100g'])           || 0) * 10) / 10,
      desc:   '100g',
      weight: 100,
      source: 'barcode'
    };
  } catch (e) {
    console.error('[Barcode] Parse hatası:', e);
    return null;
  }
}

// ─── Ürün Bulunamadı ──────────────────────────────────────────────────────────
function showBarcodeNotFound(barcode) {
  showToast('❌ Ürün veritabanında yok. Manuel ekleyebilirsin.');

  const card      = document.getElementById('custom-food-card');
  const toggleBtn = document.getElementById('btn-toggle-custom-food');

  if (card && toggleBtn) {
    card.style.display = 'block';
    toggleBtn.innerHTML = '<i data-lucide="x"></i> Kapat';
    const nameInput = document.getElementById('custom-food-name');
    if (nameInput && !nameInput.value) {
      nameInput.dataset.barcode = barcode; // Barkodu sakla, kaydederken yerel db'ye yazacağız
      nameInput.placeholder = `Barkod: ${barcode} — Ürün adını girin`;
      nameInput.focus();
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

// ─── Loading Toast ────────────────────────────────────────────────────────────
function showLoadingToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast show';
  toast.style.cssText = 'opacity:1; display:flex; align-items:center; gap:8px;';
  toast.innerHTML = `<span style="animation:spin 1s linear infinite; display:inline-block;">⚡</span> ${message}`;
  document.body.appendChild(toast);
  return toast;
}

function dismissLoadingToast(toastEl) {
  if (toastEl?.parentNode) toastEl.remove();
}
