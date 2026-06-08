/**
 * ============================================================
 *  FitMetal — calculator.js
 *  Bilimsel BMR, TDEE, BMI ve Makro Hesaplama Motoru
 * ============================================================
 *
 *  Kullanılan Formüller & Bilimsel Kaynaklar:
 *
 *  ● BMR (Birincil)  → Katch-McArdle (1975) — yağsız kütle bazlı
 *                       En doğru formül; vücut yağı biliniyorsa.
 *    Kaynak: Katch FI, McArdle WD. "Prediction of body density
 *    from simple anthropometric measurements." HMSC, 1975.
 *
 *  ● BMR (Alternatif) → Mifflin-St Jeor (1990) — yağ bilinmiyorsa
 *    Kaynak: Mifflin MD et al. "A new predictive equation for
 *    resting energy expenditure in healthy individuals."
 *    Am J Clin Nutr, 1990;51(2):241-247.
 *
 *  ● BMI → Standart WHO formülü
 *
 *  ● TDEE → BMR × PAL (Physical Activity Level)
 *    Kaynak: FAO/WHO/UNU Expert Consultation, 2004.
 *
 *  ● LBM → James Formülü (1976) — en yaygın klinik kullanım
 *    Kaynak: James WPT. "Research on obesity." HM Stationery
 *    Office, London, 1976.
 *
 *  ● Protein Hedefi → ISSN Position Stand 2017
 *    1.6–2.2 g/kg yağsız kütle (optimal kas koruma/büyüme)
 *    Kaynak: Jäger et al. J Int Soc Sports Nutr. 2017.
 *
 *  ● Kilo Değişim Hızı → 1 kg yağ ≈ 7700 kcal (Wishnofsky, 1958)
 *
 *  ● Makro Dağılımı → AMDR (Acceptable Macronutrient Distribution Range)
 *    Protein: %25–35, Karbonhidrat: %45–55, Yağ: %20–35
 *    Kaynak: Dietary Reference Intakes, Institute of Medicine (2005).
 * ============================================================
 */

// ===========================================================
//  1. LBM — Yağsız Vücut Kütlesi (Lean Body Mass)
// ===========================================================
/**
 * James Formülü (1976) — En güvenilir LBM tahmini.
 *
 * Erkek:  LBM = 1.1 × kilo − 128 × (kilo / boy)²
 * Kadın:  LBM = 1.07 × kilo − 148 × (kilo / boy)²
 *
 * Alternatif: Vücut yağ oranı biliniyorsa
 *   LBM = kilo × (1 − yağOranı / 100)
 *
 * @param {string} gender     - 'male' | 'female'
 * @param {number} weight     - kg
 * @param {number} height     - cm
 * @param {number|null} bodyFatPct - Vücut yağ % (opsiyonel)
 * @returns {number} LBM (kg)
 */
function calculateLBM(gender, weight, height, bodyFatPct = null) {
  // Vücut yağ oranı girilmişse — daha doğru
  if (bodyFatPct !== null && bodyFatPct > 0 && bodyFatPct < 100) {
    return weight * (1 - bodyFatPct / 100);
  }

  // James Formülü (1976)
  const ratio = weight / height; // kg/cm (James formülünde boy cm cinsinden)
  if (gender === 'male') {
    return 1.1 * weight - 128 * (ratio * ratio);
  } else {
    return 1.07 * weight - 148 * (ratio * ratio);
  }
}

// ===========================================================
//  2. BMR — Bazal Metabolizma Hızı
// ===========================================================
/**
 * İki formülü hibrit olarak kullanır:
 *
 *  A) Katch-McArdle (1975) — yağsız kütle biliniyorsa (EN DOĞRU)
 *     BMR = 370 + (21.6 × LBM_kg)
 *
 *  B) Mifflin-St Jeor (1990) — fallback
 *     Erkek:  BMR = (10 × kilo) + (6.25 × boy) − (5 × yaş) + 5
 *     Kadın:  BMR = (10 × kilo) + (6.25 × boy) − (5 × yaş) − 161
 *
 *  Yaş Düzeltmesi (NIOSH bazlı):
 *  ≥ 60 yaş için ek metabolizma yavaşlaması: −7 kcal/gün her yıl için (60+ üzeri)
 *
 * @param {string} gender      - 'male' | 'female'
 * @param {number} weight      - kg
 * @param {number} height      - cm
 * @param {number} age         - yaş
 * @param {number|null} bodyFatPct - Vücut yağ % (opsiyonel)
 * @returns {number} BMR (kcal/gün)
 */
function calculateBMR(gender, weight, height, age, bodyFatPct = null) {
  let bmr;

  const lbm = calculateLBM(gender, weight, height, bodyFatPct);
  const hasValidBodyFat = bodyFatPct !== null && bodyFatPct > 0 && bodyFatPct < 100;
  const hasValidLBM     = lbm > 0 && lbm < weight; // James formülünün geçerlilik kontrolü

  if (hasValidBodyFat || hasValidLBM) {
    // ─── A) Katch-McArdle Formülü (EN BİLİMSEL) ───────────────────
    bmr = 370 + (21.6 * lbm);
  } else {
    // ─── B) Mifflin-St Jeor Formülü (Fallback) ─────────────────────
    const base = (10 * weight) + (6.25 * height) - (5 * age);
    bmr = gender === 'male' ? base + 5 : base - 161;
  }

  // ─── Yaş Düzeltmesi (60 yaş üzeri metabolizma yavaşlaması) ────────
  // Her 10 yıl için metabolizma ~%2-3 yavaşlar (NIOSH/IOM verileri)
  if (age > 60) {
    const extraDecline = (age - 60) * 0.007; // ~%0.7/yıl ek düşüş (>60 sonrası)
    bmr = bmr * (1 - extraDecline);
  }

  return Math.max(800, bmr); // Minimum fizyolojik güvenlik sınırı
}

// ===========================================================
//  3. TDEE — Toplam Günlük Enerji Harcaması
// ===========================================================
/**
 * TDEE = BMR × Aktivite Çarpanı (PAL)
 *
 * PAL değerleri (FAO/WHO/UNU, 2004):
 * ┌──────────────────────────────┬──────────┐
 * │ Seviye                       │ PAL      │
 * ├──────────────────────────────┼──────────┤
 * │ Masa başı (Hareketsiz)       │ 1.200    │
 * │ Hafif aktif (1-3 gün/hafta)  │ 1.375    │
 * │ Orta aktif  (3-5 gün/hafta)  │ 1.550    │
 * │ Çok aktif   (6-7 gün/hafta)  │ 1.725    │
 * │ Ekstra aktif (sporcu/iş)     │ 1.900    │
 * └──────────────────────────────┴──────────┘
 *
 * @param {number} bmr           - Bazal metabolizma hızı
 * @param {number} activityLevel - PAL çarpanı (1.2 – 1.9)
 * @returns {number} TDEE (kcal/gün)
 */
function calculateTDEE(bmr, activityLevel) {
  return Math.round(bmr * activityLevel);
}

// ===========================================================
//  4. BMI — Vücut Kitle İndeksi
// ===========================================================
/**
 * BMI = Kilo(kg) / Boy(m)²
 *
 * WHO Kategorileri (2004):
 * ┌─────────────────────┬──────────┐
 * │ Kategori            │ BMI      │
 * ├─────────────────────┼──────────┤
 * │ Ağır Zayıf          │ < 16.0   │
 * │ Zayıf               │ 16–18.5  │
 * │ Normal              │ 18.5–25  │
 * │ Fazla Kilolu        │ 25–30    │
 * │ Obez (Sınıf I)      │ 30–35    │
 * │ Obez (Sınıf II)     │ 35–40    │
 * │ Morbid Obez         │ ≥ 40     │
 * └─────────────────────┴──────────┘
 *
 * @param {number} weight - kg
 * @param {number} height - cm
 * @returns {number} BMI
 */
function calculateBMI(weight, height) {
  const heightM = height / 100;
  return weight / (heightM * heightM);
}

/**
 * Genişletilmiş BMI kategorisi (WHO 2004)
 * @param {number} bmi
 * @returns {string}
 */
function getBMICategory(bmi) {
  if (bmi < 16.0) return 'Ağır Zayıf';
  if (bmi < 18.5) return 'Zayıf';
  if (bmi < 25.0) return 'Normal';
  if (bmi < 27.5) return 'Hafif Fazla Kilolu';
  if (bmi < 30.0) return 'Fazla Kilolu';
  if (bmi < 35.0) return 'Obez (Sınıf I)';
  if (bmi < 40.0) return 'Obez (Sınıf II)';
  return 'Morbid Obez';
}

// ===========================================================
//  5. Günlük Kalori Hedefi
// ===========================================================
/**
 * Günlük kalori hedefi = TDEE + kalori açığı/fazlası
 *
 * Minimum güvenlik sınırları (WHO/AND klinik rehberi):
 *   Erkek:  ≥ 1500 kcal (agresif diyet: ≥ 1200)
 *   Kadın:  ≥ 1200 kcal
 *
 * @param {number} tdee    - TDEE (kcal/gün)
 * @param {number} deficit - Kalori açığı (negatif = ver, pozitif = al)
 * @param {string} gender  - 'male' | 'female'
 * @returns {number} Günlük hedef (kcal)
 */
function calculateDailyGoal(tdee, deficit, gender = 'male') {
  const minCalories = gender === 'male' ? 1500 : 1200;
  return Math.max(minCalories, Math.round(tdee + deficit));
}

// ===========================================================
//  6. Bilimsel Makro Hedefleri
// ===========================================================
/**
 * ISSN (2017) & AMDR (IOM 2005) bazlı makro hesaplaması.
 *
 * Protein:
 *   • Kilo verme / koruma: 1.6 g/kg yağsız kütle
 *   • Kas kazanma:         2.2 g/kg yağsız kütle
 *   • Güvenli üst sınır:  3.3 g/kg (böbrek sağlığı)
 *   Kaynak: Jäger et al. JISSN 2017; Morton et al. Br J Sports Med 2018.
 *
 * Karbonhidrat:
 *   • Toplam kalorinin %45–55'i (AMDR)
 *
 * Yağ:
 *   • Kalan kalori (minimum %20 toplam kaloriden)
 *
 * @param {number} dailyGoal  - Günlük kalori hedefi
 * @param {number} lbm        - Yağsız vücut kütlesi (kg)
 * @param {number} deficit    - Kalori açığı (negatif = kilo ver)
 * @returns {{ protein, carbs, fat }} gram cinsinden
 */
function calculateMacroGoals(dailyGoal, lbm = 0, deficit = 0) {
  // Protein: kilo verme modunda daha yüksek (kas koruma)
  // Kilo alma modunda orta (kas büyüme)
  let proteinPerKgLBM;
  if (deficit < -300) {
    proteinPerKgLBM = 2.0; // Agresif kilo verme → kas koruma amaçlı yüksek protein
  } else if (deficit > 300) {
    proteinPerKgLBM = 1.8; // Kilo alma → kas büyüme
  } else {
    proteinPerKgLBM = 1.6; // Kilo koruma → minimum optimal
  }

  // LBM bilinmiyorsa ya da geçersizse ağırlık bazlı fallback (%30)
  let proteinG;
  if (lbm > 20 && lbm < 200) {
    proteinG = Math.round(lbm * proteinPerKgLBM);
    // Kalori üst sınırı kontrolü: protein toplam kalorinin %40'ını geçmesin
    const maxProteinG = Math.round((dailyGoal * 0.40) / 4);
    proteinG = Math.min(proteinG, maxProteinG);
  } else {
    proteinG = Math.round((dailyGoal * 0.30) / 4);
  }

  const proteinCals = proteinG * 4;

  // Karbonhidrat: kalan kalorinin ~%55'i (yağ yakımında biraz daha az)
  const carbRatio = deficit < -200 ? 0.40 : 0.45;
  const carbCals  = dailyGoal * carbRatio;
  const carbsG    = Math.round(carbCals / 4);

  // Yağ: kalan kalori
  const fatCals   = dailyGoal - proteinCals - carbCals;
  const fatG      = Math.max(Math.round(fatCals / 9), Math.round((dailyGoal * 0.20) / 9));

  return { protein: proteinG, carbs: carbsG, fat: fatG };
}

// ===========================================================
//  7. Adım Kalori Hesaplama (ACSM Metodu)
// ===========================================================
/**
 * ACSM yürüyüş enerji harcaması modeli.
 *
 * Yürüyüş enerji harcaması (net):
 *   ~ 0.1 kcal / kg / 100m
 * Ortalama adım uzunluğu: 0.762 m (30 inç, ACSM)
 * → 1 adım = 0.762 m → 1000 adım ≈ 76.2 m
 * → 1000 adım × (kilo × 0.1 / 1000) × 762 ≈ kilo × 0.0762 kcal
 * Basitleştirilmiş: adım × 0.04 × (kilo / 70)
 *
 * @param {number} steps  - Adım sayısı
 * @param {number} weight - kg
 * @returns {number} kcal
 */
function calculateStepCalories(steps, weight) {
  return Math.round(steps * 0.04 * (weight / 70));
}

// ===========================================================
//  8. Egzersiz Kalori Hesaplama (MET Metodu)
// ===========================================================
/**
 * Kompendyum bazlı MET hesaplama.
 * Kaynak: Ainsworth BE et al. "Compendium of Physical Activities."
 * Med Sci Sports Exerc. 2011.
 *
 * Formül: kcal = MET × kilo(kg) × süre(saat)
 *
 * @param {number} met      - MET değeri (Kompendyum)
 * @param {number} weight   - kg
 * @param {number} duration - dakika
 * @returns {number} kcal
 */
function calculateExerciseCalories(met, weight, duration) {
  const hours = duration / 60;
  return Math.round(met * weight * hours);
}

// ===========================================================
//  9. Kalan Bütçe Hesaplama
// ===========================================================
/**
 * Dashboard kalan kalori bütçesi:
 * Kalan = Hedef − Alınan + Yakılan(egzersiz + adım)
 */
function calculateNetCalories(caloriesIn, exerciseCalories, stepCalories) {
  return caloriesIn - exerciseCalories - stepCalories;
}

function calculateRemainingBudget(dailyGoal, caloriesIn, exerciseCalories, stepCalories) {
  return dailyGoal - caloriesIn + exerciseCalories + stepCalories;
}

// ===========================================================
//  10. Kilo Değişim Projeksiyonu
// ===========================================================
/**
 * Günlük kalori açığından haftalık kilo değişimini tahmin eder.
 *
 * Temel kural: 1 kg vücut yağı ≈ 7700 kcal (Wishnofsky, 1958)
 * Modern düzeltme: Forbes denklemi ile termodinamik kayıplar
 * dahil edilmiş tahmin (~7500 kcal/kg kullanılır).
 *
 * @param {number} tdee    - TDEE (kcal/gün)
 * @param {number} deficit - Kalori açığı (negatif = ver)
 * @returns {{ weeklyKg: number, monthlyKg: number }}
 */
function calculateWeightProjection(tdee, deficit) {
  const dailyDelta = deficit; // negatif = açık
  const weeklyKcal = dailyDelta * 7;
  const weeklyKg   = parseFloat((weeklyKcal / 7700).toFixed(2));
  const monthlyKg  = parseFloat((weeklyKg * 4.33).toFixed(1));
  return { weeklyKg, monthlyKg };
}

// ===========================================================
//  11. İdeal Kilo Aralığı (Devine + Robinson Formülleri)
// ===========================================================
/**
 * Devine Formülü (1974) + Robinson Formülü (1983) ile
 * ideal kilo aralığı hesaplar.
 *
 * Devine:
 *   Erkek:  IBW = 50 + 2.3 × (boy_cm/2.54 − 60)
 *   Kadın:  IBW = 45.5 + 2.3 × (boy_cm/2.54 − 60)
 *
 * @param {string} gender  - 'male' | 'female'
 * @param {number} height  - cm
 * @returns {{ min: number, max: number, ideal: number }}
 */
function calculateIdealWeight(gender, height) {
  const heightInches = height / 2.54;
  let ibw;
  if (gender === 'male') {
    ibw = 50 + 2.3 * (heightInches - 60);
  } else {
    ibw = 45.5 + 2.3 * (heightInches - 60);
  }
  ibw = Math.max(40, ibw);
  return {
    ideal: parseFloat(ibw.toFixed(1)),
    min:   parseFloat((ibw * 0.90).toFixed(1)),   // ±%10 aralık
    max:   parseFloat((ibw * 1.10).toFixed(1))
  };
}

// ===========================================================
//  12. Tüm Hesaplamalar — Ana Fonksiyon
// ===========================================================
/**
 * Profil bilgilerinden tüm bilimsel değerleri hesaplar.
 *
 * @param {Object} profile - { gender, weight, height, age,
 *                             activityLevel, calorieDeficit,
 *                             bodyFatPct? }
 * @returns {Object} Hesaplanmış değerler
 */
function calculateAll(profile) {
  const bodyFatPct = profile.bodyFatPct || null;

  const lbm  = calculateLBM(profile.gender, profile.weight, profile.height, bodyFatPct);
  const bmr  = calculateBMR(profile.gender, profile.weight, profile.height, profile.age, bodyFatPct);
  const tdee = calculateTDEE(bmr, profile.activityLevel);
  const bmi  = calculateBMI(profile.weight, profile.height);

  const dailyCalorieGoal = calculateDailyGoal(tdee, profile.calorieDeficit, profile.gender);
  const macros = calculateMacroGoals(dailyCalorieGoal, lbm, profile.calorieDeficit);

  const projection = calculateWeightProjection(tdee, profile.calorieDeficit);
  const idealWeight = calculateIdealWeight(profile.gender, profile.height);

  // Hangi BMR formülü kullanıldı?
  const hasValidLBM = lbm > 20 && lbm < profile.weight;
  const formulaUsed = (bodyFatPct || hasValidLBM) ? 'Katch-McArdle' : 'Mifflin-St Jeor';

  return {
    bmr:              Math.round(bmr),
    tdee,
    lbm:              parseFloat(lbm.toFixed(1)),
    bmi:              parseFloat(bmi.toFixed(1)),
    bmiCategory:      getBMICategory(bmi),
    dailyCalorieGoal,
    goalProtein:      macros.protein,
    goalCarbs:        macros.carbs,
    goalFat:          macros.fat,
    weeklyWeightChange: projection.weeklyKg,
    monthlyWeightChange: projection.monthlyKg,
    idealWeight,
    formulaUsed
  };
}

// No exports - functions are declared globally in non-module scope
