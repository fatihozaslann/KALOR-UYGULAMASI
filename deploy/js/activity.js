/**
 * ============================================================
 *  FitMetal — activity.js
 *  Egzersiz & Adım Sayar Modülü
 * ============================================================
 *  MET (Metabolic Equivalent of Task) değerleri kullanılarak
 *  egzersiz kalori hesaplama ve adım→kalori dönüşümü.
 * ============================================================
 */

// Globals are accessed directly without imports

// ===========================================================
//  Egzersiz Veritabanı (MET Değerleri)
//  Kaynak: Compendium of Physical Activities (Ainsworth, 2011)
// ===========================================================
const EXERCISE_DATABASE = [
  { id: 1,  name: "Yürüyüş (Normal)",       met: 3.5,  icon: "footprints" },
  { id: 2,  name: "Yürüyüş (Hızlı)",        met: 4.5,  icon: "footprints" },
  { id: 3,  name: "Koşu (Hafif)",            met: 7.0,  icon: "zap" },
  { id: 4,  name: "Koşu (Hızlı)",            met: 10.0, icon: "zap" },
  { id: 5,  name: "Bisiklet",                 met: 6.0,  icon: "bike" },
  { id: 6,  name: "Yüzme",                    met: 6.0,  icon: "waves" },
  { id: 7,  name: "Ağırlık Antrenmanı",      met: 5.0,  icon: "dumbbell" },
  { id: 8,  name: "HIIT",                     met: 8.0,  icon: "flame" },
  { id: 9,  name: "Yoga",                     met: 2.5,  icon: "heart" },
  { id: 10, name: "Pilates",                  met: 3.0,  icon: "sparkles" },
  { id: 11, name: "İp Atlama",               met: 8.8,  icon: "activity" },
  { id: 12, name: "Dans",                     met: 5.5,  icon: "music" },
  { id: 13, name: "Basketbol",                met: 6.5,  icon: "circle-dot" },
  { id: 14, name: "Futbol",                   met: 7.0,  icon: "circle" },
  { id: 15, name: "Merdiven Çıkma",          met: 4.0,  icon: "trending-up" }
];

/**
 * Egzersiz ekle — MET × kilo × süre(saat) formülü
 * @param {Object} exercise - Egzersiz objesi (veritabanından)
 * @param {number} duration - Süre (dakika)
 */
function addExercise(exercise, duration) {
  const state = getState();
  const weight = state.profile.weight;
  const burned = calculateExerciseCalories(exercise.met, weight, duration);

  const entry = {
    id: Date.now(),
    name: exercise.name,
    duration: duration,
    caloriesBurned: burned,
    met: exercise.met,
    icon: exercise.icon
  };

  state.today.exercises.push(entry);
  updateState({ today: state.today });
}

/**
 * Egzersiz sil
 * @param {number} entryId - Silinecek egzersizin ID'si
 */
function removeExercise(entryId) {
  const state = getState();
  state.today.exercises = state.today.exercises.filter(e => e.id !== entryId);
  updateState({ today: state.today });
}

/**
 * Adım sayısını güncelle ve kalori hesapla
 * @param {number} steps - Toplam adım sayısı
 */
function updateSteps(steps) {
  const state = getState();
  const weight = state.profile.weight;
  const stepCals = calculateStepCalories(steps, weight);

  state.today.steps = steps;
  state.today.stepCalories = stepCals;
  updateState({ today: state.today });
}

/**
 * Günlük toplam yakılan kalori (egzersiz + adım)
 * @returns {number}
 */
function getTotalBurned() {
  const state = getState();
  const exerciseCals = state.today.exercises.reduce((sum, e) => sum + e.caloriesBurned, 0);
  return exerciseCals + (state.today.stepCalories || 0);
}

// No exports - functions are declared globally in non-module scope
