/**
 * ============================================================
 *  FitMetal — food.js
 *  Yemek Veritabanı & Öğün Yönetimi
 *  ~650+ Türkçe yemek, içecek ve hazır gıda
 * ============================================================
 */

// ===========================================================
//  Türkçe Yemek Veritabanı (650+ ürün)
// ===========================================================
const FOOD_DATABASE = [

  // ═══════════════════════════════════════════════════════════
  //  KAHVALTILIK & EKMEK ÇEŞİTLERİ
  // ═══════════════════════════════════════════════════════════
  { id: 1,   name: "Haşlanmış Yumurta",              cals: 75,  p: 6.3, c: 0.6,  f: 5,    desc: "1 Adet Büyük (50g)",        weight: 50  },
  { id: 2,   name: "Sahanda Yumurta",                 cals: 185, p: 12,  c: 1,    f: 14,   desc: "2 Adet + Tereyağı",         weight: 120 },
  { id: 3,   name: "Omlet (Sade)",                    cals: 200, p: 14,  c: 1,    f: 15,   desc: "2 Yumurtalı (120g)",        weight: 120 },
  { id: 4,   name: "Omlet (Kaşarlı)",                 cals: 280, p: 18,  c: 2,    f: 22,   desc: "2 Yumurta + Kaşar",         weight: 150 },
  { id: 5,   name: "Menemen (Yağlı)",                 cals: 240, p: 12,  c: 10,   f: 16,   desc: "1 Porsiyon (150g)",         weight: 150 },
  { id: 6,   name: "Menemen (Az Yağlı)",              cals: 155, p: 11,  c: 9,    f: 7,    desc: "1 Porsiyon (150g)",         weight: 150 },
  { id: 7,   name: "Çılbır (Yoğurtlu Yumurta)",      cals: 230, p: 14,  c: 6,    f: 16,   desc: "2 Yumurta + Yoğurt",        weight: 200 },
  { id: 8,   name: "Yumurta Akı",                     cals: 17,  p: 3.6, c: 0.2,  f: 0.1,  desc: "1 Adet (33g)",              weight: 33  },
  { id: 9,   name: "Yulaf Ezmesi (Su ile)",           cals: 150, p: 5,   c: 27,   f: 2.5,  desc: "1 Porsiyon (40g kuru)",     weight: 40  },
  { id: 10,  name: "Yulaf Ezmesi (Süt ile)",          cals: 210, p: 8,   c: 32,   f: 5,    desc: "1 Porsiyon (200ml süt)",    weight: 200 },
  { id: 11,  name: "Müsli (Meyveli)",                 cals: 380, p: 10,  c: 65,   f: 8,    desc: "100g",                      weight: 100 },
  { id: 12,  name: "Granola",                          cals: 450, p: 10,  c: 65,   f: 18,   desc: "100g",                      weight: 100 },
  { id: 13,  name: "Tam Buğday Ekmeği",               cals: 75,  p: 3,   c: 14,   f: 1,    desc: "1 Dilim (30g)",             weight: 30  },
  { id: 14,  name: "Beyaz Ekmek",                     cals: 80,  p: 2.5, c: 15,   f: 1,    desc: "1 Dilim (30g)",             weight: 30  },
  { id: 15,  name: "Çavdar Ekmeği",                   cals: 65,  p: 2.5, c: 12,   f: 0.8,  desc: "1 Dilim (28g)",             weight: 28  },
  { id: 16,  name: "Kepekli Ekmek",                   cals: 70,  p: 2.8, c: 13,   f: 0.9,  desc: "1 Dilim (30g)",             weight: 30  },
  { id: 17,  name: "Lavaş (Büyük)",                   cals: 180, p: 5,   c: 35,   f: 2,    desc: "1 Adet (60g)",              weight: 60  },
  { id: 18,  name: "Pide Ekmeği",                     cals: 240, p: 7,   c: 48,   f: 2,    desc: "1/2 Pide (80g)",            weight: 80  },
  { id: 19,  name: "Sade Simit",                      cals: 275, p: 8,   c: 45,   f: 5,    desc: "1 Adet (100g)",             weight: 100 },
  { id: 20,  name: "Susamlı Simit",                   cals: 285, p: 9,   c: 44,   f: 6,    desc: "1 Adet (100g)",             weight: 100 },
  { id: 21,  name: "Kaşarlı Poğaça",                  cals: 320, p: 6,   c: 30,   f: 20,   desc: "1 Adet (80g)",              weight: 80  },
  { id: 22,  name: "Zeytinli Poğaça",                 cals: 290, p: 5,   c: 32,   f: 16,   desc: "1 Adet (80g)",              weight: 80  },
  { id: 23,  name: "Sade Açma",                       cals: 350, p: 6,   c: 35,   f: 22,   desc: "1 Adet (90g)",              weight: 90  },
  { id: 24,  name: "Boyoz (İzmir)",                   cals: 380, p: 7,   c: 38,   f: 22,   desc: "1 Adet (100g)",             weight: 100 },
  { id: 25,  name: "Katmer (Fıstıklı)",               cals: 520, p: 8,   c: 55,   f: 30,   desc: "1 Adet (130g)",             weight: 130 },
  { id: 26,  name: "Puf Böreği (Peynirli)",           cals: 150, p: 4,   c: 15,   f: 9,    desc: "1 Adet (50g)",              weight: 50  },
  { id: 27,  name: "Zeytinyağı",                      cals: 120, p: 0,   c: 0,    f: 14,   desc: "1 Yemek Kaşığı (15ml)",    weight: 15  },
  { id: 28,  name: "Tereyağı",                        cals: 110, p: 0.1, c: 0,    f: 12,   desc: "1 Yemek Kaşığı (15g)",     weight: 15  },
  { id: 29,  name: "Margarin",                        cals: 105, p: 0.1, c: 0,    f: 12,   desc: "1 Yemek Kaşığı (15g)",     weight: 15  },
  { id: 30,  name: "Beyaz Peynir (Tam Yağlı)",        cals: 300, p: 14,  c: 2,    f: 26,   desc: "100g",                      weight: 100 },
  { id: 31,  name: "Beyaz Peynir (Yarım Yağlı)",      cals: 190, p: 18,  c: 2,    f: 12,   desc: "100g",                      weight: 100 },
  { id: 32,  name: "Kaşar Peyniri",                   cals: 350, p: 26,  c: 2,    f: 27,   desc: "100g",                      weight: 100 },
  { id: 33,  name: "Tulum Peyniri",                   cals: 320, p: 22,  c: 1,    f: 26,   desc: "100g",                      weight: 100 },
  { id: 34,  name: "Çökelek Peyniri",                 cals: 100, p: 16,  c: 2,    f: 3,    desc: "100g",                      weight: 100 },
  { id: 35,  name: "Ezine Peyniri",                   cals: 280, p: 18,  c: 2,    f: 23,   desc: "100g",                      weight: 100 },
  { id: 36,  name: "Otlu Peynir",                     cals: 290, p: 17,  c: 2,    f: 24,   desc: "100g",                      weight: 100 },
  { id: 37,  name: "Siyah Zeytin",                    cals: 35,  p: 0.3, c: 0.5,  f: 3.5,  desc: "5 Adet (15g)",              weight: 15  },
  { id: 38,  name: "Yeşil Zeytin",                    cals: 40,  p: 0.4, c: 0.5,  f: 4,    desc: "5 Adet (15g)",              weight: 15  },
  { id: 39,  name: "Bal",                             cals: 60,  p: 0,   c: 17,   f: 0,    desc: "1 Yemek Kaşığı (20g)",     weight: 20  },
  { id: 40,  name: "Kaymak",                          cals: 180, p: 2.5, c: 3,    f: 18,   desc: "2 Yemek Kaşığı (40g)",     weight: 40  },
  { id: 41,  name: "Reçel (Çilek)",                   cals: 55,  p: 0.1, c: 14,   f: 0,    desc: "1 Yemek Kaşığı (20g)",     weight: 20  },
  { id: 42,  name: "Tahin",                           cals: 170, p: 5,   c: 6,    f: 15,   desc: "2 Yemek Kaşığı (30g)",     weight: 30  },
  { id: 43,  name: "Tahin Pekmez",                    cals: 100, p: 2,   c: 16,   f: 4,    desc: "2 Yemek Kaşığı (30g)",     weight: 30  },
  { id: 44,  name: "Sucuk (Dilimli)",                 cals: 360, p: 16,  c: 1,    f: 33,   desc: "100g (6-7 dilim)",          weight: 100 },
  { id: 45,  name: "Pastırma",                        cals: 290, p: 25,  c: 1,    f: 20,   desc: "100g",                      weight: 100 },
  { id: 46,  name: "Sosis",                           cals: 300, p: 12,  c: 4,    f: 26,   desc: "2 Adet (80g)",              weight: 80  },
  { id: 47,  name: "Kavurmalı Yumurta",               cals: 350, p: 18,  c: 2,    f: 30,   desc: "2 Yumurta + Kavurma",       weight: 180 },
  { id: 48,  name: "Sucuklu Yumurta",                 cals: 420, p: 22,  c: 2,    f: 36,   desc: "2 Yumurta + Sucuk",         weight: 180 },
  { id: 49,  name: "Domates (Dilimlenmiş)",           cals: 25,  p: 1,   c: 5,    f: 0.2,  desc: "1 Orta Boy (120g)",         weight: 120 },
  { id: 50,  name: "Salatalık (Dilimlenmiş)",         cals: 16,  p: 0.7, c: 3.5,  f: 0.1,  desc: "1 Orta Boy (120g)",         weight: 120 },
  { id: 51,  name: "Taze Nane",                       cals: 5,   p: 0.4, c: 0.9,  f: 0.1,  desc: "Avuç dolusu (10g)",         weight: 10  },
  { id: 52,  name: "Doğal Yoğurt (Tam Yağlı)",       cals: 100, p: 6,   c: 7,    f: 5,    desc: "100g",                      weight: 100 },
  { id: 53,  name: "Doğal Yoğurt (Yarım Yağlı)",     cals: 65,  p: 6,   c: 7,    f: 1.5,  desc: "100g",                      weight: 100 },
  { id: 54,  name: "Süzme Yoğurt (Tam Yağlı)",       cals: 115, p: 9,   c: 4.5,  f: 6.5,  desc: "100g",                      weight: 100 },
  { id: 55,  name: "Süzme Yoğurt (Az Yağlı)",        cals: 75,  p: 10,  c: 4,    f: 1.5,  desc: "100g",                      weight: 100 },
  { id: 56,  name: "Kremalı Peynir (Labne)",          cals: 290, p: 10,  c: 3,    f: 27,   desc: "100g",                      weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  ET, TAVUK & SPORCU PROTEİNLERİ
  // ═══════════════════════════════════════════════════════════
  { id: 101, name: "Çiğ Tavuk Göğsü",                cals: 110, p: 23,  c: 0,    f: 1.2,  desc: "100g",                      weight: 100 },
  { id: 102, name: "Izgara Tavuk Göğsü",              cals: 165, p: 31,  c: 0,    f: 3.6,  desc: "100g pişmiş",               weight: 100 },
  { id: 103, name: "Haşlama Tavuk Göğsü",            cals: 150, p: 30,  c: 0,    f: 2.5,  desc: "100g pişmiş",               weight: 100 },
  { id: 104, name: "Fırın Tavuk Göğsü",              cals: 160, p: 30,  c: 0,    f: 3.5,  desc: "100g pişmiş",               weight: 100 },
  { id: 105, name: "Tavuk Baget (Kemiksiz)",          cals: 200, p: 26,  c: 0,    f: 10,   desc: "100g pişmiş",               weight: 100 },
  { id: 106, name: "Tavuk Kanat (Izgara)",            cals: 230, p: 25,  c: 0,    f: 14,   desc: "3 Adet (150g)",             weight: 150 },
  { id: 107, name: "Tavuk Şiş (Izgara)",              cals: 280, p: 40,  c: 0,    f: 12,   desc: "1 Şiş (150g)",              weight: 150 },
  { id: 108, name: "Tavuk Nugget",                    cals: 290, p: 16,  c: 22,   f: 15,   desc: "6 Adet (100g)",             weight: 100 },
  { id: 109, name: "Hindi Göğüs Söğüş",              cals: 105, p: 24,  c: 0,    f: 1,    desc: "100g",                      weight: 100 },
  { id: 110, name: "Dana Antrikot Izgara",            cals: 250, p: 22,  c: 0,    f: 18,   desc: "100g pişmiş",               weight: 100 },
  { id: 111, name: "Yağsız Dana Kıyma",              cals: 140, p: 21,  c: 0,    f: 5,    desc: "100g çiğ",                  weight: 100 },
  { id: 112, name: "Dana Bonfile Izgara",             cals: 180, p: 26,  c: 0,    f: 8,    desc: "100g pişmiş",               weight: 100 },
  { id: 113, name: "Dana Kuşbaşı Kavurma",            cals: 220, p: 22,  c: 2,    f: 14,   desc: "100g pişmiş",               weight: 100 },
  { id: 114, name: "Kuzu Pirzola Izgara",             cals: 280, p: 28,  c: 0,    f: 18,   desc: "2 Adet (150g)",             weight: 150 },
  { id: 115, name: "Kuzu Şiş Izgara",                cals: 300, p: 30,  c: 0,    f: 20,   desc: "1 Şiş (150g)",              weight: 150 },
  { id: 116, name: "Köfte (Izgara)",                  cals: 260, p: 18,  c: 5,    f: 18,   desc: "3 Adet (100g)",             weight: 100 },
  { id: 117, name: "Köfte (Haşlama)",                cals: 220, p: 18,  c: 5,    f: 14,   desc: "3 Adet (100g)",             weight: 100 },
  { id: 118, name: "İzmir Köfte",                    cals: 350, p: 18,  c: 20,   f: 22,   desc: "1 Porsiyon (250g)",         weight: 250 },
  { id: 119, name: "Çiğ Köfte (Baharatlı Et)",       cals: 180, p: 15,  c: 10,   f: 9,    desc: "100g pişmiş",               weight: 100 },
  { id: 120, name: "Ton Balığı (Konserve, Suyu Süz.)",cals: 115, p: 25,  c: 0,    f: 1,    desc: "100g süzülmüş",             weight: 100 },
  { id: 121, name: "Ton Balığı (Yağlı Konserve)",    cals: 200, p: 22,  c: 0,    f: 12,   desc: "100g süzülmüş",             weight: 100 },
  { id: 122, name: "Izgara Somon Balığı",             cals: 200, p: 20,  c: 0,    f: 13,   desc: "100g pişmiş",               weight: 100 },
  { id: 123, name: "Hamsi Tava",                     cals: 210, p: 18,  c: 5,    f: 14,   desc: "100g kılçıklı",             weight: 100 },
  { id: 124, name: "Levrek Izgara",                  cals: 140, p: 24,  c: 0,    f: 4,    desc: "100g pişmiş",               weight: 100 },
  { id: 125, name: "Çipura Izgara",                  cals: 150, p: 22,  c: 0,    f: 6,    desc: "100g pişmiş",               weight: 100 },
  { id: 126, name: "Palamut Fırın",                  cals: 190, p: 22,  c: 0,    f: 11,   desc: "100g pişmiş",               weight: 100 },
  { id: 127, name: "Uskumru (Tava)",                 cals: 220, p: 18,  c: 3,    f: 15,   desc: "100g pişmiş",               weight: 100 },
  { id: 128, name: "Karidesler (Haşlanmış)",         cals: 99,  p: 21,  c: 0.9,  f: 1.1,  desc: "100g pişmiş",               weight: 100 },
  { id: 129, name: "Ahtapot (Haşlanmış)",            cals: 82,  p: 15,  c: 2,    f: 1,    desc: "100g",                      weight: 100 },
  { id: 130, name: "Lor Peyniri (Az Yağlı)",         cals: 85,  p: 16,  c: 3,    f: 1.5,  desc: "100g",                      weight: 100 },
  { id: 131, name: "Whey Protein Tozu",              cals: 115, p: 24,  c: 2,    f: 1.5,  desc: "1 Ölçek (30g)",             weight: 30  },
  { id: 132, name: "Kazein Protein Tozu",            cals: 110, p: 23,  c: 3,    f: 1,    desc: "1 Ölçek (30g)",             weight: 30  },
  { id: 133, name: "Fıstık Ezmesi (Şekersiz)",       cals: 580, p: 25,  c: 20,   f: 50,   desc: "100g",                      weight: 100 },
  { id: 134, name: "Fıstık Ezmesi (Smooth)",         cals: 580, p: 25,  c: 20,   f: 48,   desc: "100g",                      weight: 100 },
  { id: 135, name: "Badem Ezmesi",                   cals: 615, p: 21,  c: 20,   f: 54,   desc: "100g",                      weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  SALATALAR
  // ═══════════════════════════════════════════════════════════
  { id: 200, name: "Çoban Salatası",                 cals: 80,  p: 2,   c: 8,    f: 4,    desc: "1 Kase (200g)",             weight: 200 },
  { id: 201, name: "Mevsim Salatası",                cals: 60,  p: 1.5, c: 7,    f: 3,    desc: "1 Kase (150g)",             weight: 150 },
  { id: 202, name: "Roka Salatası (Parmesan ile)",   cals: 120, p: 4,   c: 4,    f: 9,    desc: "1 Kase (150g)",             weight: 150 },
  { id: 203, name: "Sezar Salatası (Tavuklu)",       cals: 250, p: 18,  c: 12,   f: 14,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 204, name: "Sezar Salatası (Soslu)",         cals: 200, p: 8,   c: 14,   f: 13,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 205, name: "Taboule Salatası",               cals: 145, p: 4,   c: 22,   f: 5,    desc: "1 Kase (200g)",             weight: 200 },
  { id: 206, name: "Ton Balıklı Salata",             cals: 180, p: 18,  c: 6,    f: 8,    desc: "1 Kase (200g)",             weight: 200 },
  { id: 207, name: "Yeşil Mercimek Salatası",        cals: 180, p: 9,   c: 24,   f: 5,    desc: "1 Kase (200g)",             weight: 200 },
  { id: 208, name: "Nohut Salatası",                 cals: 200, p: 10,  c: 26,   f: 6,    desc: "1 Kase (200g)",             weight: 200 },
  { id: 209, name: "Piyaz (Zeytinyağlı Fasulye)",    cals: 200, p: 8,   c: 22,   f: 9,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 210, name: "Haydari",                        cals: 120, p: 5,   c: 5,    f: 9,    desc: "1 Kase (100g)",             weight: 100 },
  { id: 211, name: "Cacık",                          cals: 75,  p: 4,   c: 6,    f: 3.5,  desc: "1 Kase (150g)",             weight: 150 },
  { id: 212, name: "Közlenmiş Patlıcan Salatası",    cals: 100, p: 2,   c: 10,   f: 6,    desc: "1 Kase (150g)",             weight: 150 },
  { id: 213, name: "Kisir (Bulgur Salatası)",        cals: 160, p: 4,   c: 28,   f: 4,    desc: "1 Kase (200g)",             weight: 200 },

  // ═══════════════════════════════════════════════════════════
  //  TENCERE YEMEKLERİ
  // ═══════════════════════════════════════════════════════════
  { id: 301, name: "Tavuklu Pirinç Pilavı",          cals: 330, p: 18,  c: 44,   f: 8.5,  desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 302, name: "Tereyağlı Pirinç Pilavı",        cals: 360, p: 5,   c: 60,   f: 11,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 303, name: "Pirinç Pilavı (Sade)",           cals: 280, p: 4.5, c: 56,   f: 5,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 304, name: "Bulgur Pilavı",                  cals: 280, p: 8,   c: 52,   f: 4.5,  desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 305, name: "Nohutlu Pilav",                  cals: 320, p: 10,  c: 56,   f: 7,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 306, name: "Arpa Şehriyeli Pilav",           cals: 295, p: 7,   c: 55,   f: 6,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 307, name: "Etli Kuru Fasulye",              cals: 340, p: 18,  c: 38,   f: 12,   desc: "1 Porsiyon (250g)",         weight: 250 },
  { id: 308, name: "Zeytinyağlı Kuru Fasulye",       cals: 230, p: 12,  c: 35,   f: 5,    desc: "1 Porsiyon (250g)",         weight: 250 },
  { id: 309, name: "Zeytinyağlı Taze Fasulye",       cals: 120, p: 4,   c: 15,   f: 6,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 310, name: "Etli Taze Fasulye",              cals: 200, p: 12,  c: 15,   f: 10,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 311, name: "Karnıyarık",                     cals: 270, p: 12,  c: 15,   f: 18,   desc: "1 Adet Orta (170g)",        weight: 170 },
  { id: 312, name: "Patlıcan Musakka",               cals: 300, p: 12,  c: 18,   f: 20,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 313, name: "Zeytinyağlı Patlıcan",           cals: 150, p: 2,   c: 12,   f: 10,   desc: "1 Porsiyon (150g)",         weight: 150 },
  { id: 314, name: "Biber Dolması (Etli)",            cals: 180, p: 8,   c: 18,   f: 9,    desc: "1 Adet (150g)",             weight: 150 },
  { id: 315, name: "Zeytinyağlı Yaprak Sarma",       cals: 175, p: 3,   c: 25,   f: 8,    desc: "5 Adet (75g)",              weight: 75  },
  { id: 316, name: "Etli Yaprak Sarma",              cals: 220, p: 10,  c: 20,   f: 12,   desc: "5 Adet (100g)",             weight: 100 },
  { id: 317, name: "Tepsi Böreği (Ispanaklı)",       cals: 320, p: 10,  c: 30,   f: 18,   desc: "1 Dilim (150g)",            weight: 150 },
  { id: 318, name: "Su Böreği",                      cals: 420, p: 12,  c: 40,   f: 22,   desc: "1 Dilim (150g)",            weight: 150 },
  { id: 319, name: "Sigara Böreği (Peynirli)",       cals: 120, p: 3.5, c: 12,   f: 7,    desc: "1 Adet (40g)",              weight: 40  },
  { id: 320, name: "Mantı (Yoğurtlu)",               cals: 450, p: 18,  c: 55,   f: 15,   desc: "1 Porsiyon (250g)",         weight: 250 },
  { id: 321, name: "Fırın Makarna (Beşamelli)",      cals: 450, p: 16,  c: 50,   f: 20,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 322, name: "Makarna (Domates Soslu)",        cals: 320, p: 10,  c: 55,   f: 6,    desc: "1 Porsiyon (200g pişmiş)",  weight: 200 },
  { id: 323, name: "Makarna (Bolonez)",              cals: 420, p: 20,  c: 50,   f: 14,   desc: "1 Porsiyon (250g pişmiş)",  weight: 250 },
  { id: 324, name: "Spaghetti Aglio e Olio",         cals: 380, p: 9,   c: 55,   f: 14,   desc: "1 Porsiyon (200g pişmiş)",  weight: 200 },
  { id: 325, name: "Nohut Yemeği (Zeytinyağlı)",     cals: 210, p: 9,   c: 30,   f: 5,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 326, name: "Barbunya Pilaki",                cals: 190, p: 8,   c: 25,   f: 6,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 327, name: "Mercimek Yemeği",                cals: 180, p: 10,  c: 28,   f: 3,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 328, name: "Zeytinyağlı Enginar",            cals: 130, p: 3,   c: 15,   f: 6,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 329, name: "Etli Ispanak",                   cals: 200, p: 14,  c: 10,   f: 11,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 330, name: "Zeytinyağlı Kereviz",            cals: 110, p: 2,   c: 12,   f: 6,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 331, name: "Kabak Yemeği (Zeytinyağlı)",     cals: 90,  p: 2,   c: 12,   f: 4,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 332, name: "Etli Kabak",                     cals: 160, p: 10,  c: 12,   f: 8,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 333, name: "Patates Oturtma",                cals: 280, p: 10,  c: 30,   f: 14,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 334, name: "Kızartma Patates (Ev Yapımı)",   cals: 250, p: 3,   c: 35,   f: 12,   desc: "1 Porsiyon (150g)",         weight: 150 },
  { id: 335, name: "Zeytinyağlı Pirasa",             cals: 110, p: 2.5, c: 14,   f: 5,    desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 336, name: "Etli Bezelye",                   cals: 210, p: 12,  c: 18,   f: 10,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 337, name: "Tavuklu Güveç",                  cals: 280, p: 22,  c: 18,   f: 12,   desc: "1 Porsiyon (250g)",         weight: 250 },
  { id: 338, name: "Kuzu Kapama",                    cals: 380, p: 28,  c: 10,   f: 26,   desc: "1 Porsiyon (250g)",         weight: 250 },

  // ═══════════════════════════════════════════════════════════
  //  ÇORBALAR
  // ═══════════════════════════════════════════════════════════
  { id: 401, name: "Mercimek Çorbası",               cals: 140, p: 7.5, c: 20,   f: 3.2,  desc: "1 Kase (250ml)",            weight: 250 },
  { id: 402, name: "Ezogelin Çorbası",               cals: 150, p: 6,   c: 22,   f: 4,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 403, name: "Tavuk Suyu Çorbası",             cals: 110, p: 8,   c: 10,   f: 4,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 404, name: "Kelle Paça Çorbası",             cals: 280, p: 20,  c: 10,   f: 18,   desc: "1 Kase (250ml)",            weight: 250 },
  { id: 405, name: "İşkembe Çorbası",                cals: 250, p: 18,  c: 8,    f: 16,   desc: "1 Kase (250ml)",            weight: 250 },
  { id: 406, name: "Domates Çorbası (Kremalı)",      cals: 130, p: 2,   c: 15,   f: 7,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 407, name: "Domates Çorbası (Sade)",         cals: 80,  p: 2,   c: 14,   f: 1.5,  desc: "1 Kase (250ml)",            weight: 250 },
  { id: 408, name: "Yayla Çorbası (Yoğurtlu)",       cals: 120, p: 5,   c: 14,   f: 5,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 409, name: "Tarhana Çorbası",                cals: 130, p: 5,   c: 18,   f: 4,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 410, name: "Şehriye Çorbası",                cals: 115, p: 4,   c: 18,   f: 3,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 411, name: "Sebze Çorbası",                  cals: 90,  p: 3,   c: 14,   f: 2,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 412, name: "Soğan Çorbası",                  cals: 110, p: 3,   c: 16,   f: 4,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 413, name: "Balkabağı Çorbası",              cals: 100, p: 2,   c: 18,   f: 2.5,  desc: "1 Kase (250ml)",            weight: 250 },
  { id: 414, name: "Ispanak Çorbası",                cals: 90,  p: 3,   c: 10,   f: 4,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 415, name: "Brokoli Çorbası (Kremalı)",      cals: 150, p: 4,   c: 12,   f: 9,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 416, name: "Mantar Çorbası",                 cals: 120, p: 3.5, c: 12,   f: 6,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 417, name: "Nohut Çorbası",                  cals: 160, p: 7,   c: 22,   f: 4,    desc: "1 Kase (250ml)",            weight: 250 },
  { id: 418, name: "Fasulye Çorbası",                cals: 150, p: 7,   c: 20,   f: 3.5,  desc: "1 Kase (250ml)",            weight: 250 },

  // ═══════════════════════════════════════════════════════════
  //  FAST FOOD & SOKAK LEZZETLERİ
  // ═══════════════════════════════════════════════════════════
  { id: 501, name: "Etsiz Çiğköfte Dürüm",           cals: 350, p: 7.5, c: 62,   f: 8,    desc: "Lavaşlı (150g)",            weight: 150 },
  { id: 502, name: "Etsiz Çiğköfte Porsiyon",        cals: 250, p: 5,   c: 45,   f: 5,    desc: "100g",                      weight: 100 },
  { id: 503, name: "Tavuk Döner Yarım Ekmek",        cals: 480, p: 30,  c: 55,   f: 15,   desc: "Yarım Ekmek (150g)",        weight: 150 },
  { id: 504, name: "Tavuk Döner Dürüm",              cals: 380, p: 25,  c: 40,   f: 12,   desc: "Lavaşlı (100g)",            weight: 100 },
  { id: 505, name: "Et Döner Yarım Ekmek",           cals: 550, p: 35,  c: 50,   f: 25,   desc: "Yarım Ekmek (150g)",        weight: 150 },
  { id: 506, name: "Et Döner Dürüm",                 cals: 420, p: 26,  c: 40,   f: 18,   desc: "Lavaşlı (100g)",            weight: 100 },
  { id: 507, name: "Lahmacun (Orta Boy)",            cals: 220, p: 10,  c: 30,   f: 6.5,  desc: "1 Adet (120g)",             weight: 120 },
  { id: 508, name: "Adana Kebap",                    cals: 300, p: 22,  c: 2,    f: 22,   desc: "1 Porsiyon (150g)",         weight: 150 },
  { id: 509, name: "Adana Kebap Dürüm",              cals: 450, p: 22,  c: 45,   f: 20,   desc: "Lavaşlı (150g)",            weight: 150 },
  { id: 510, name: "Urfa Kebap Dürüm",               cals: 430, p: 22,  c: 45,   f: 18,   desc: "Lavaşlı (150g)",            weight: 150 },
  { id: 511, name: "İskender Kebap",                 cals: 750, p: 35,  c: 55,   f: 40,   desc: "1 Porsiyon Tereyağlı",      weight: 350 },
  { id: 512, name: "Tavuk Şiş Dürüm",               cals: 380, p: 30,  c: 38,   f: 12,   desc: "Lavaşlı (150g)",            weight: 150 },
  { id: 513, name: "Pide (Kaşarlı)",                 cals: 650, p: 24,  c: 65,   f: 30,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 514, name: "Pide (Kıymalı)",                 cals: 580, p: 22,  c: 70,   f: 20,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 515, name: "Pide (Kuşbaşılı)",               cals: 620, p: 26,  c: 68,   f: 22,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 516, name: "Pide (Yumurtalı Kaşarlı)",       cals: 700, p: 28,  c: 68,   f: 32,   desc: "1 Porsiyon (220g)",         weight: 220 },
  { id: 517, name: "Gözleme (Kaşarlı)",              cals: 480, p: 16,  c: 45,   f: 26,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 518, name: "Gözleme (Kıymalı)",              cals: 510, p: 18,  c: 42,   f: 28,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 519, name: "Gözleme (Ispanaklı Peynirli)",   cals: 440, p: 14,  c: 40,   f: 24,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 520, name: "Midye Dolma",                    cals: 15,  p: 1,   c: 2,    f: 0.5,  desc: "1 Adet Orta (20g)",         weight: 20  },
  { id: 521, name: "Balık Ekmek (Uskumru)",          cals: 450, p: 22,  c: 50,   f: 16,   desc: "Yarım Ekmek (250g)",        weight: 250 },
  { id: 522, name: "Kumpir (Karışık)",               cals: 850, p: 15,  c: 90,   f: 45,   desc: "Tam Boy (450g)",            weight: 450 },
  { id: 523, name: "Kokoreç (Yarım Ekmek)",          cals: 520, p: 22,  c: 48,   f: 28,   desc: "Yarım Ekmek (150g)",        weight: 150 },
  { id: 524, name: "Tantuni Dürüm",                  cals: 420, p: 24,  c: 42,   f: 18,   desc: "Lavaşlı (150g)",            weight: 150 },
  { id: 525, name: "Tost (Kaşarlı)",                 cals: 350, p: 14,  c: 35,   f: 18,   desc: "1 Adet (120g)",             weight: 120 },
  { id: 526, name: "Tost (Karışık - Sucuklu)",       cals: 430, p: 16,  c: 34,   f: 26,   desc: "1 Adet (130g)",             weight: 130 },
  { id: 527, name: "Burger King Whopper",            cals: 660, p: 28,  c: 50,   f: 40,   desc: "1 Adet Burger",             weight: 290 },
  { id: 528, name: "Burger King Chicken Royale",     cals: 550, p: 22,  c: 52,   f: 28,   desc: "1 Adet Burger",             weight: 220 },
  { id: 529, name: "Burger King Double Whopper",     cals: 900, p: 52,  c: 52,   f: 56,   desc: "1 Adet Burger",             weight: 375 },
  { id: 530, name: "McDonalds Big Mac",              cals: 540, p: 25,  c: 46,   f: 28,   desc: "1 Adet Burger",             weight: 215 },
  { id: 531, name: "McDonalds Hamburger",            cals: 260, p: 14,  c: 30,   f: 9,    desc: "1 Adet Burger",             weight: 100 },
  { id: 532, name: "McDonalds Cheeseburger",         cals: 300, p: 16,  c: 32,   f: 12,   desc: "1 Adet Burger",             weight: 115 },
  { id: 533, name: "McDonalds McChicken",            cals: 400, p: 16,  c: 40,   f: 18,   desc: "1 Adet Burger",             weight: 165 },
  { id: 534, name: "McDonalds Patates Kızartması",   cals: 340, p: 4,   c: 42,   f: 16,   desc: "Orta Boy (110g)",            weight: 110 },
  { id: 535, name: "McDonalds Patates Kızartması Büyük", cals: 480, p: 6, c: 61,  f: 22,  desc: "Büyük Boy (175g)",           weight: 175 },
  { id: 536, name: "McDonalds McFlurry",             cals: 340, p: 8,   c: 53,   f: 11,   desc: "1 Orta (220g)",             weight: 220 },
  { id: 537, name: "KFC Zinger Burger",              cals: 480, p: 25,  c: 50,   f: 20,   desc: "1 Adet Burger",             weight: 200 },
  { id: 538, name: "KFC Hot Shots",                  cals: 320, p: 18,  c: 20,   f: 18,   desc: "6 Adet (120g)",             weight: 120 },
  { id: 539, name: "KFC Patates Kızartması",         cals: 360, p: 4,   c: 48,   f: 17,   desc: "Orta Boy (120g)",            weight: 120 },
  { id: 540, name: "Dominos Bol Malzemos Pizza",     cals: 240, p: 10,  c: 26,   f: 10,   desc: "1 Dilim (100g)",             weight: 100 },
  { id: 541, name: "Margarita Pizza",                cals: 180, p: 8,   c: 22,   f: 6,    desc: "1 Dilim (80g)",             weight: 80  },
  { id: 542, name: "Pizza (Et Karışık)",             cals: 280, p: 13,  c: 28,   f: 13,   desc: "1 Dilim (100g)",             weight: 100 },
  { id: 543, name: "Pide Pizza (Dürümde)",           cals: 250, p: 11,  c: 28,   f: 10,   desc: "1 Dilim (90g)",             weight: 90  },

  // ═══════════════════════════════════════════════════════════
  //  ABUR CUBUR, ATIŞTIMALIK & ÇİKOLATA
  // ═══════════════════════════════════════════════════════════
  { id: 601, name: "Lays Klasik Cips",               cals: 535, p: 6.5, c: 53,   f: 33,   desc: "100g",                      weight: 100 },
  { id: 602, name: "Lays Ketçaplı Cips",             cals: 520, p: 6,   c: 55,   f: 32,   desc: "100g",                      weight: 100 },
  { id: 603, name: "Ruffles Ketçaplı Cips",          cals: 520, p: 6,   c: 52,   f: 32,   desc: "100g",                      weight: 100 },
  { id: 604, name: "Doritos Taco Cips",              cals: 500, p: 7,   c: 60,   f: 25,   desc: "100g",                      weight: 100 },
  { id: 605, name: "Doritos Nacho Cips",             cals: 490, p: 7,   c: 59,   f: 24,   desc: "100g",                      weight: 100 },
  { id: 606, name: "Çerezza Peynirli Cips",          cals: 490, p: 5,   c: 62,   f: 24,   desc: "100g",                      weight: 100 },
  { id: 607, name: "Eti Hoşbeş Fındıklı",            cals: 505, p: 6.5, c: 65,   f: 24,   desc: "100g",                      weight: 100 },
  { id: 608, name: "Eti Burçak Yulaflı Bisküvi",     cals: 465, p: 7.3, c: 65,   f: 19.3, desc: "100g",                      weight: 100 },
  { id: 609, name: "Ülker Halley",                   cals: 133, p: 1.5, c: 20,   f: 5.1,  desc: "1 Adet (30g)",              weight: 30  },
  { id: 610, name: "Ülker Çubuk Kraker",             cals: 164, p: 4.4, c: 30,   f: 2.5,  desc: "1 Paket (40g)",             weight: 40  },
  { id: 611, name: "Ülker Çizi Peynirli",            cals: 188, p: 3.5, c: 24,   f: 8.5,  desc: "1 Paket (40g)",             weight: 40  },
  { id: 612, name: "Ülker Dido Çikolata",            cals: 185, p: 2.5, c: 21,   f: 10,   desc: "1 Adet (35g)",              weight: 35  },
  { id: 613, name: "Eti Puf Kakaolu",                cals: 78,  p: 1,   c: 13,   f: 2.3,  desc: "1 Adet (18g)",              weight: 18  },
  { id: 614, name: "Eti Popkek Çikolatalı",          cals: 194, p: 2.3, c: 24,   f: 9.6,  desc: "1 Adet (45g)",              weight: 45  },
  { id: 615, name: "Eti Cin Portakallı",             cals: 115, p: 1.2, c: 18,   f: 4,    desc: "1 Adet (25g)",              weight: 25  },
  { id: 616, name: "Eti Crax Çubuk Kraker",          cals: 215, p: 5.5, c: 35,   f: 5,    desc: "1 Paket (50g)",             weight: 50  },
  { id: 617, name: "Eti Karam Gurme",                cals: 268, p: 3.5, c: 26.5, f: 16,   desc: "1 Adet (50g)",              weight: 50  },
  { id: 618, name: "Biskrem Kakaolu",                cals: 480, p: 5.5, c: 65,   f: 22,   desc: "100g",                      weight: 100 },
  { id: 619, name: "Tadelle Çikolata",               cals: 160, p: 2.4, c: 16.5, f: 9.6,  desc: "1 Paket (30g)",             weight: 30  },
  { id: 620, name: "Snickers Çikolata",              cals: 240, p: 4.3, c: 30.1, f: 11.4, desc: "1 Adet (50g)",              weight: 50  },
  { id: 621, name: "Twix Çikolata",                  cals: 248, p: 2.4, c: 32,   f: 12,   desc: "1 Adet (50g)",              weight: 50  },
  { id: 622, name: "Kit Kat Çikolata",               cals: 218, p: 2.5, c: 27,   f: 11,   desc: "1 Paket (42g)",             weight: 42  },
  { id: 623, name: "Bounty Çikolata",                cals: 230, p: 2,   c: 28,   f: 12,   desc: "1 Adet (45g)",              weight: 45  },
  { id: 624, name: "Mars Çikolata",                  cals: 228, p: 2,   c: 36,   f: 9,    desc: "1 Adet (51g)",              weight: 51  },
  { id: 625, name: "Albeni Çikolata",                cals: 195, p: 2,   c: 26,   f: 9,    desc: "1 Adet (40g)",              weight: 40  },
  { id: 626, name: "Metro Çikolata",                 cals: 165, p: 1.5, c: 26,   f: 6,    desc: "1 Adet (36g)",              weight: 36  },
  { id: 627, name: "Ülker Çikolatalı Gofret",        cals: 182, p: 2.2, c: 22,   f: 9.5,  desc: "1 Adet (36g)",              weight: 36  },
  { id: 628, name: "Oreo Bisküvi",                   cals: 480, p: 5,   c: 68,   f: 21,   desc: "100g",                      weight: 100 },
  { id: 629, name: "Milka Çikolata (Alp Sütü)",      cals: 530, p: 6,   c: 59,   f: 29,   desc: "100g",                      weight: 100 },
  { id: 630, name: "Toblerone Çikolata",             cals: 525, p: 5.4, c: 60,   f: 29,   desc: "100g",                      weight: 100 },
  { id: 631, name: "Nutella Çikolata Ezmesi",        cals: 80,  p: 1,   c: 8.5,  f: 4.5,  desc: "1 Yemek Kaşığı (15g)",     weight: 15  },
  { id: 632, name: "Torku Banada Çikolata",          cals: 530, p: 6,   c: 58,   f: 30,   desc: "100g",                      weight: 100 },
  { id: 633, name: "Kinder Bueno",                   cals: 220, p: 4,   c: 23,   f: 13,   desc: "1 Paket (43g)",             weight: 43  },
  { id: 634, name: "Kinder Sürpriz Yumurta",         cals: 75,  p: 1,   c: 9,    f: 4,    desc: "1 Adet (20g)",              weight: 20  },
  { id: 635, name: "Haribo Gümüşçe Şeker",           cals: 350, p: 6.5, c: 77,   f: 0.5,  desc: "100g",                      weight: 100 },
  { id: 636, name: "Lolipop Şeker",                  cals: 60,  p: 0,   c: 15,   f: 0,    desc: "1 Adet (16g)",              weight: 16  },
  { id: 637, name: "Popcorn (Karamelli)",            cals: 375, p: 4,   c: 78,   f: 6,    desc: "100g",                      weight: 100 },
  { id: 638, name: "Popcorn (Tuzlu)",                cals: 375, p: 12,  c: 74,   f: 4.5,  desc: "100g",                      weight: 100 },
  { id: 639, name: "Gummy Bears (Haribo)",           cals: 330, p: 6.5, c: 77,   f: 0,    desc: "100g",                      weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  MEYVELER
  // ═══════════════════════════════════════════════════════════
  { id: 701, name: "Muz",                            cals: 105, p: 1.3, c: 27,   f: 0.3,  desc: "1 Orta Boy (120g)",         weight: 120 },
  { id: 702, name: "Elma",                           cals: 95,  p: 0.5, c: 25,   f: 0.3,  desc: "1 Orta Boy (150g)",         weight: 150 },
  { id: 703, name: "Portakal",                       cals: 60,  p: 1.2, c: 15,   f: 0.2,  desc: "1 Orta Boy (130g)",         weight: 130 },
  { id: 704, name: "Mandalina",                      cals: 53,  p: 0.8, c: 13,   f: 0.3,  desc: "2 Adet (150g)",             weight: 150 },
  { id: 705, name: "Kivi",                           cals: 42,  p: 0.8, c: 10,   f: 0.4,  desc: "1 Adet (75g)",              weight: 75  },
  { id: 706, name: "Çilek",                          cals: 50,  p: 1,   c: 12,   f: 0.5,  desc: "1 Su Bardağı (150g)",       weight: 150 },
  { id: 707, name: "Üzüm",                           cals: 104, p: 1.1, c: 27,   f: 0.2,  desc: "1 Su Bardağı (150g)",       weight: 150 },
  { id: 708, name: "Kayısı",                         cals: 55,  p: 1.4, c: 13,   f: 0.4,  desc: "3 Adet (100g)",             weight: 100 },
  { id: 709, name: "Şeftali",                        cals: 60,  p: 1.4, c: 15,   f: 0.4,  desc: "1 Orta Boy (150g)",         weight: 150 },
  { id: 710, name: "Erik",                           cals: 46,  p: 0.7, c: 11,   f: 0.3,  desc: "3 Adet (100g)",             weight: 100 },
  { id: 711, name: "Kiraz",                          cals: 97,  p: 1.6, c: 25,   f: 0.3,  desc: "1 Su Bardağı (150g)",       weight: 150 },
  { id: 712, name: "Vişne",                          cals: 87,  p: 1.8, c: 22,   f: 0.3,  desc: "1 Su Bardağı (150g)",       weight: 150 },
  { id: 713, name: "Kavun",                          cals: 54,  p: 1.3, c: 13,   f: 0.3,  desc: "1 Dilim (200g)",            weight: 200 },
  { id: 714, name: "Karpuz",                         cals: 60,  p: 1.2, c: 15,   f: 0.3,  desc: "1 Dilim (250g)",            weight: 250 },
  { id: 715, name: "Armut",                          cals: 85,  p: 0.5, c: 23,   f: 0.2,  desc: "1 Orta Boy (150g)",         weight: 150 },
  { id: 716, name: "Nar",                            cals: 105, p: 1.7, c: 26,   f: 1.5,  desc: "1 Orta Boy (200g)",         weight: 200 },
  { id: 717, name: "İncir (Taze)",                   cals: 74,  p: 0.8, c: 19,   f: 0.3,  desc: "2 Adet (100g)",             weight: 100 },
  { id: 718, name: "İncir (Kuru)",                   cals: 249, p: 3.3, c: 64,   f: 1,    desc: "100g",                      weight: 100 },
  { id: 719, name: "Hurma (Medjool)",                cals: 282, p: 2.5, c: 75,   f: 0.4,  desc: "100g (4-5 adet)",           weight: 100 },
  { id: 720, name: "Kuru Kayısı",                    cals: 241, p: 3.4, c: 63,   f: 0.5,  desc: "100g",                      weight: 100 },
  { id: 721, name: "Kuru Üzüm",                      cals: 299, p: 3.1, c: 79,   f: 0.5,  desc: "100g",                      weight: 100 },
  { id: 722, name: "Ananas",                         cals: 82,  p: 0.9, c: 22,   f: 0.2,  desc: "1 Dilim (150g)",            weight: 150 },
  { id: 723, name: "Mango",                          cals: 135, p: 1.1, c: 35,   f: 0.6,  desc: "1/2 Orta Boy (150g)",       weight: 150 },
  { id: 724, name: "Avokado",                        cals: 240, p: 3,   c: 13,   f: 22,   desc: "1 Orta Boy (150g)",         weight: 150 },

  // ═══════════════════════════════════════════════════════════
  //  SEBZELER
  // ═══════════════════════════════════════════════════════════
  { id: 801, name: "Domates",                        cals: 22,  p: 1.1, c: 4.8,  f: 0.2,  desc: "1 Orta Boy (120g)",         weight: 120 },
  { id: 802, name: "Salatalık",                      cals: 16,  p: 0.7, c: 3.8,  f: 0.1,  desc: "1 Orta Boy (120g)",         weight: 120 },
  { id: 803, name: "Haşlanmış Patates",             cals: 87,  p: 1.9, c: 20,   f: 0.1,  desc: "100g",                      weight: 100 },
  { id: 804, name: "Haşlanmış Havuç",               cals: 41,  p: 0.9, c: 10,   f: 0.2,  desc: "100g",                      weight: 100 },
  { id: 805, name: "Çiğ Ispanak",                   cals: 23,  p: 2.9, c: 3.6,  f: 0.4,  desc: "100g",                      weight: 100 },
  { id: 806, name: "Brokoli (Haşlanmış)",           cals: 35,  p: 2.4, c: 7,    f: 0.4,  desc: "100g",                      weight: 100 },
  { id: 807, name: "Karnabahar (Haşlanmış)",        cals: 30,  p: 2.5, c: 5,    f: 0.3,  desc: "100g",                      weight: 100 },
  { id: 808, name: "Patlıcan",                      cals: 25,  p: 1,   c: 6,    f: 0.2,  desc: "100g çiğ",                  weight: 100 },
  { id: 809, name: "Kabak",                         cals: 17,  p: 1.2, c: 3.5,  f: 0.3,  desc: "100g çiğ",                  weight: 100 },
  { id: 810, name: "Biber (Yeşil)",                 cals: 20,  p: 0.9, c: 4.6,  f: 0.2,  desc: "100g çiğ",                  weight: 100 },
  { id: 811, name: "Biber (Kırmızı)",               cals: 31,  p: 1,   c: 6,    f: 0.3,  desc: "100g çiğ",                  weight: 100 },
  { id: 812, name: "Mısır (Konserve)",              cals: 85,  p: 3.2, c: 18,   f: 1,    desc: "100g",                      weight: 100 },
  { id: 813, name: "Bezelye (Haşlanmış)",           cals: 84,  p: 5.4, c: 15,   f: 0.4,  desc: "100g",                      weight: 100 },
  { id: 814, name: "Mantar (Sote)",                 cals: 40,  p: 3,   c: 4,    f: 1,    desc: "100g pişmiş",               weight: 100 },
  { id: 815, name: "Soğan (Çiğ)",                   cals: 40,  p: 1.1, c: 9,    f: 0.1,  desc: "100g",                      weight: 100 },
  { id: 816, name: "Sarımsak",                      cals: 149, p: 6.4, c: 33,   f: 0.5,  desc: "100g (10-12 diş)",          weight: 100 },
  { id: 817, name: "Marul",                         cals: 15,  p: 1.4, c: 2.9,  f: 0.2,  desc: "100g",                      weight: 100 },
  { id: 818, name: "Roka",                          cals: 25,  p: 2.6, c: 3.7,  f: 0.7,  desc: "100g",                      weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  KURUYEMIŞLER & SAĞLIKLI ATIŞTIMALIKLAR
  // ═══════════════════════════════════════════════════════════
  { id: 901, name: "Ceviz İçi",                     cals: 654, p: 15,  c: 14,   f: 65,   desc: "100g",                      weight: 100 },
  { id: 902, name: "Çiğ Badem",                     cals: 575, p: 21,  c: 22,   f: 49,   desc: "100g",                      weight: 100 },
  { id: 903, name: "Kavrulmuş Fındık",              cals: 628, p: 15,  c: 17,   f: 61,   desc: "100g",                      weight: 100 },
  { id: 904, name: "Antep Fıstığı",                 cals: 562, p: 20,  c: 28,   f: 45,   desc: "100g (kabuklu yarım bardak)",weight: 100 },
  { id: 905, name: "Kaju Fıstığı",                  cals: 553, p: 18,  c: 30,   f: 44,   desc: "100g",                      weight: 100 },
  { id: 906, name: "Yer Fıstığı",                   cals: 567, p: 26,  c: 16,   f: 49,   desc: "100g kavrulmuş",            weight: 100 },
  { id: 907, name: "Macadamia Cevizi",              cals: 718, p: 8,   c: 14,   f: 76,   desc: "100g",                      weight: 100 },
  { id: 908, name: "Susam",                         cals: 573, p: 18,  c: 23,   f: 50,   desc: "100g",                      weight: 100 },
  { id: 909, name: "Kabak Çekirdeği",               cals: 541, p: 24,  c: 18,   f: 46,   desc: "100g (çekirdek içi)",       weight: 100 },
  { id: 910, name: "Ayçiçeği Çekirdeği",            cals: 584, p: 21,  c: 20,   f: 51,   desc: "100g (çekirdek içi)",       weight: 100 },
  { id: 911, name: "Keten Tohumu",                  cals: 534, p: 18,  c: 29,   f: 42,   desc: "100g",                      weight: 100 },
  { id: 912, name: "Chia Tohumu",                   cals: 486, p: 17,  c: 42,   f: 31,   desc: "100g",                      weight: 100 },
  { id: 913, name: "Karışık Kuruyemiş",             cals: 600, p: 17,  c: 22,   f: 55,   desc: "100g",                      weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  TATLILAR & PASTANE
  // ═══════════════════════════════════════════════════════════
  { id: 1001, name: "Fıstıklı Baklava",             cals: 280, p: 4,   c: 32,   f: 15,   desc: "1 Dilim (45g)",             weight: 45  },
  { id: 1002, name: "Cevizli Baklava (3 Dilim)",    cals: 420, p: 5,   c: 52,   f: 22,   desc: "1 Porsiyon (120g)",         weight: 120 },
  { id: 1003, name: "Soğuk Baklava (3 Dilim)",      cals: 480, p: 8,   c: 50,   f: 28,   desc: "1 Porsiyon (120g)",         weight: 120 },
  { id: 1004, name: "Künefe (Şerbetli)",             cals: 600, p: 12,  c: 65,   f: 32,   desc: "1 Porsiyon (150g)",         weight: 150 },
  { id: 1005, name: "Kadayıf (Fıstıklı)",           cals: 450, p: 6,   c: 60,   f: 22,   desc: "1 Porsiyon (150g)",         weight: 150 },
  { id: 1006, name: "Profiterol",                   cals: 420, p: 7,   c: 50,   f: 22,   desc: "1 Porsiyon (180g)",         weight: 180 },
  { id: 1007, name: "Magnolia (Muzlu/Çilekli)",     cals: 380, p: 5,   c: 45,   f: 20,   desc: "1 Kase (200g)",             weight: 200 },
  { id: 1008, name: "Trileçe (Karamelli)",           cals: 350, p: 8,   c: 45,   f: 14,   desc: "1 Dilim (150g)",            weight: 150 },
  { id: 1009, name: "Waffle (Bol Malzemeli)",        cals: 850, p: 12,  c: 110,  f: 35,   desc: "1 Adet (300g)",             weight: 300 },
  { id: 1010, name: "San Sebastian Cheesecake",     cals: 480, p: 7,   c: 40,   f: 32,   desc: "1 Dilim (150g)",            weight: 150 },
  { id: 1011, name: "Tiramisu",                     cals: 380, p: 6,   c: 42,   f: 20,   desc: "1 Dilim (150g)",            weight: 150 },
  { id: 1012, name: "Maraş Dondurması",             cals: 210, p: 5,   c: 25,   f: 10,   desc: "2 Top (100g)",              weight: 100 },
  { id: 1013, name: "Magnum Klasik Dondurma",       cals: 260, p: 3,   c: 25,   f: 16,   desc: "1 Adet (86g)",              weight: 86  },
  { id: 1014, name: "Cornetto Dondurma",            cals: 230, p: 3,   c: 30,   f: 11,   desc: "1 Adet (90g)",              weight: 90  },
  { id: 1015, name: "Sütlaç (Fırın)",               cals: 175, p: 6,   c: 28,   f: 4,    desc: "1 Kase (200g)",             weight: 200 },
  { id: 1016, name: "Kazandibi",                    cals: 200, p: 5,   c: 32,   f: 6,    desc: "1 Porsiyon (150g)",         weight: 150 },
  { id: 1017, name: "Muhallebi",                    cals: 165, p: 5,   c: 26,   f: 5,    desc: "1 Kase (150g)",             weight: 150 },
  { id: 1018, name: "Aşure",                        cals: 180, p: 5,   c: 35,   f: 3,    desc: "1 Kase (200g)",             weight: 200 },
  { id: 1019, name: "Helva (Tahin)",                cals: 490, p: 10,  c: 55,   f: 28,   desc: "100g",                      weight: 100 },
  { id: 1020, name: "Lokma (Şerbetli)",             cals: 65,  p: 0.8, c: 10,   f: 2.5,  desc: "1 Adet (20g)",              weight: 20  },
  { id: 1021, name: "Revani (Şerbetli)",            cals: 280, p: 4,   c: 52,   f: 7,    desc: "1 Dilim (120g)",            weight: 120 },
  { id: 1022, name: "Tulumba Tatlısı",              cals: 380, p: 3,   c: 60,   f: 15,   desc: "1 Porsiyon (120g)",         weight: 120 },
  { id: 1023, name: "Brownie (Çikolatalı)",         cals: 430, p: 5,   c: 55,   f: 22,   desc: "1 Kare (80g)",              weight: 80  },
  { id: 1024, name: "Cheesecake (New York)",        cals: 350, p: 6,   c: 30,   f: 23,   desc: "1 Dilim (120g)",            weight: 120 },
  { id: 1025, name: "Muffin (Çikolata Parçalı)",   cals: 440, p: 6,   c: 60,   f: 20,   desc: "1 Adet (130g)",             weight: 130 },
  { id: 1026, name: "Kek (Limonlu)",                cals: 380, p: 5,   c: 55,   f: 16,   desc: "1 Dilim (100g)",            weight: 100 },
  { id: 1027, name: "Kek (Çikolatalı Vişneli)",    cals: 420, p: 5,   c: 58,   f: 19,   desc: "1 Dilim (100g)",            weight: 100 },
  { id: 1028, name: "Tart (Limonlu/Meyveli)",       cals: 310, p: 4,   c: 40,   f: 15,   desc: "1 Dilim (100g)",            weight: 100 },
  { id: 1029, name: "Pasta (Çikolatalı Kremalı)",   cals: 450, p: 6,   c: 55,   f: 24,   desc: "1 Dilim (120g)",            weight: 120 },
  { id: 1030, name: "Şekerpare",                    cals: 220, p: 2,   c: 35,   f: 9,    desc: "1 Adet (60g)",              weight: 60  },

  // ═══════════════════════════════════════════════════════════
  //  İÇECEKLER & KAHVELER
  // ═══════════════════════════════════════════════════════════
  { id: 1101, name: "Su",                           cals: 0,   p: 0,   c: 0,    f: 0,    desc: "1 Bardak (250ml)",           weight: 250 },
  { id: 1102, name: "Coca Cola (Kutu)",             cals: 140, p: 0,   c: 35,   f: 0,    desc: "1 Kutu (330ml)",             weight: 330 },
  { id: 1103, name: "Coca Cola (Şişe 500ml)",       cals: 210, p: 0,   c: 53,   f: 0,    desc: "1 Şişe (500ml)",             weight: 500 },
  { id: 1104, name: "Coca Cola Zero (Kutu)",        cals: 1,   p: 0,   c: 0,    f: 0,    desc: "1 Kutu (330ml)",             weight: 330 },
  { id: 1105, name: "Pepsi (Kutu)",                 cals: 138, p: 0,   c: 35,   f: 0,    desc: "1 Kutu (330ml)",             weight: 330 },
  { id: 1106, name: "Pepsi Max (Kutu)",             cals: 1,   p: 0,   c: 0,    f: 0,    desc: "1 Kutu (330ml)",             weight: 330 },
  { id: 1107, name: "Sprite (Kutu)",                cals: 130, p: 0,   c: 33,   f: 0,    desc: "1 Kutu (330ml)",             weight: 330 },
  { id: 1108, name: "Fanta Portakal (Kutu)",        cals: 145, p: 0,   c: 36,   f: 0,    desc: "1 Kutu (330ml)",             weight: 330 },
  { id: 1109, name: "Gazoz (Türk)",                 cals: 110, p: 0,   c: 28,   f: 0,    desc: "1 Şişe (250ml)",             weight: 250 },
  { id: 1110, name: "Ayran",                        cals: 75,  p: 4,   c: 6,    f: 3.5,  desc: "1 Bardak (200ml)",           weight: 200 },
  { id: 1111, name: "Sütaş Ayran",                  cals: 55,  p: 3.5, c: 4.5,  f: 2,    desc: "1 Kutu (180ml)",             weight: 180 },
  { id: 1112, name: "İçim Yoğurt İçeceği",          cals: 70,  p: 4,   c: 5.5,  f: 2.5,  desc: "1 Şişe (200ml)",             weight: 200 },
  { id: 1113, name: "Red Bull",                     cals: 115, p: 0,   c: 27,   f: 0,    desc: "1 Kutu (250ml)",             weight: 250 },
  { id: 1114, name: "Red Bull Şekersiz",            cals: 5,   p: 0,   c: 0,    f: 0,    desc: "1 Kutu (250ml)",             weight: 250 },
  { id: 1115, name: "Monster Energy",               cals: 190, p: 0,   c: 47,   f: 0,    desc: "1 Kutu (473ml)",             weight: 473 },
  { id: 1116, name: "Monster Ultra (Şekersiz)",     cals: 10,  p: 0,   c: 1,    f: 0,    desc: "1 Kutu (473ml)",             weight: 473 },
  { id: 1117, name: "Filtre Kahve (Sade)",          cals: 5,   p: 0.5, c: 1,    f: 0,    desc: "Orta Boy (350ml)",           weight: 350 },
  { id: 1118, name: "Türk Kahvesi (Sade)",          cals: 5,   p: 0.3, c: 0.5,  f: 0,    desc: "1 Fincan (50ml)",            weight: 50  },
  { id: 1119, name: "Türk Kahvesi (Şekerli)",       cals: 35,  p: 0.3, c: 9,    f: 0,    desc: "1 Fincan (50ml+şeker)",     weight: 60  },
  { id: 1120, name: "Americano",                    cals: 15,  p: 1,   c: 2,    f: 0,    desc: "Orta Boy (350ml)",           weight: 350 },
  { id: 1121, name: "Espresso (Double Shot)",       cals: 10,  p: 0.4, c: 2,    f: 0,    desc: "2 Shot (60ml)",              weight: 60  },
  { id: 1122, name: "Caffe Latte",                  cals: 150, p: 8,   c: 14,   f: 7,    desc: "Orta Boy (350ml)",           weight: 350 },
  { id: 1123, name: "Cappuccino",                   cals: 110, p: 6,   c: 10,   f: 5,    desc: "Orta Boy (350ml)",           weight: 350 },
  { id: 1124, name: "Caramel Macchiato",            cals: 200, p: 8,   c: 25,   f: 7,    desc: "Orta Boy (350ml)",           weight: 350 },
  { id: 1125, name: "White Chocolate Mocha",        cals: 340, p: 10,  c: 40,   f: 15,   desc: "Orta Boy (350ml)",           weight: 350 },
  { id: 1126, name: "Iced Caffe Latte",             cals: 130, p: 7,   c: 12,   f: 6,    desc: "Orta Boy (350ml)",           weight: 350 },
  { id: 1127, name: "Flat White",                   cals: 120, p: 7,   c: 9,    f: 5,    desc: "Orta Boy (220ml)",           weight: 220 },
  { id: 1128, name: "Matcha Latte",                 cals: 130, p: 5,   c: 18,   f: 4,    desc: "Orta Boy (350ml)",           weight: 350 },
  { id: 1129, name: "Cool Lime (Refresha)",         cals: 45,  p: 0,   c: 11,   f: 0,    desc: "Orta Boy (350ml)",           weight: 350 },
  { id: 1130, name: "Sahlep (Tarçınlı)",            cals: 250, p: 6,   c: 45,   f: 5,    desc: "1 Kupa (250ml)",             weight: 250 },
  { id: 1131, name: "Sıcak Çikolata",               cals: 220, p: 5,   c: 32,   f: 9,    desc: "1 Kupa (250ml)",             weight: 250 },
  { id: 1132, name: "Çay (Sade)",                   cals: 2,   p: 0,   c: 0.5,  f: 0,    desc: "1 Bardak (200ml)",           weight: 200 },
  { id: 1133, name: "Çay (Şekerli)",                cals: 30,  p: 0,   c: 8,    f: 0,    desc: "1 Bardak + 1 şeker",        weight: 200 },
  { id: 1134, name: "Bitki Çayı (Sade)",            cals: 3,   p: 0.1, c: 0.7,  f: 0,    desc: "1 Bardak (200ml)",           weight: 200 },
  { id: 1135, name: "Maden Suyu",                   cals: 0,   p: 0,   c: 0,    f: 0,    desc: "1 Şişe (330ml)",             weight: 330 },
  { id: 1136, name: "Soda (Şekersiz)",              cals: 0,   p: 0,   c: 0,    f: 0,    desc: "1 Şişe (200ml)",             weight: 200 },
  { id: 1137, name: "Taze Portakal Suyu",           cals: 110, p: 1.7, c: 26,   f: 0.5,  desc: "1 Bardak (250ml)",           weight: 250 },
  { id: 1138, name: "Taze Sıkma Limonata",          cals: 70,  p: 0.3, c: 18,   f: 0.1,  desc: "1 Bardak (300ml)",           weight: 300 },
  { id: 1139, name: "Kutu Meyve Suyu (Elma)",       cals: 115, p: 0.2, c: 28,   f: 0.3,  desc: "1 Kutu (330ml)",             weight: 330 },
  { id: 1140, name: "Kutu Meyve Suyu (Şeftali)",    cals: 140, p: 0.5, c: 34,   f: 0.1,  desc: "1 Kutu (330ml)",             weight: 330 },
  { id: 1141, name: "Smoothie (Muz-Çilek)",         cals: 190, p: 3,   c: 45,   f: 0.5,  desc: "1 Bardak (300ml)",           weight: 300 },
  { id: 1142, name: "Protein Shake (Hazır)",        cals: 160, p: 25,  c: 10,   f: 2,    desc: "1 Şişe (330ml)",             weight: 330 },
  { id: 1143, name: "Pınar Sütü (Tam Yağlı)",       cals: 130, p: 7,   c: 10,   f: 7,    desc: "1 Bardak (200ml)",           weight: 200 },
  { id: 1144, name: "Pınar Sütü (Yağsız)",          cals: 75,  p: 7.5, c: 10,   f: 0.5,  desc: "1 Bardak (200ml)",           weight: 200 },
  { id: 1145, name: "Badem Sütü (Şekersiz)",        cals: 30,  p: 1,   c: 1.5,  f: 2.5,  desc: "1 Bardak (200ml)",           weight: 200 },
  { id: 1146, name: "Hindistancevizi Sütü",         cals: 145, p: 1.5, c: 3,    f: 15,   desc: "1 Bardak (200ml)",           weight: 200 },
  { id: 1147, name: "Yulaf Sütü",                   cals: 80,  p: 1,   c: 16,   f: 1.5,  desc: "1 Bardak (200ml)",           weight: 200 },
  { id: 1148, name: "Pınar Protein Süt (Kakaolu)",  cals: 255, p: 30,  c: 28,   f: 2.5,  desc: "500ml",                     weight: 500 },
  { id: 1149, name: "İçim Fit Proteinli Süt",       cals: 250, p: 30,  c: 26,   f: 2,    desc: "500ml",                     weight: 500 },
  { id: 1150, name: "Bira (Efes Pilsen)",           cals: 145, p: 1,   c: 12,   f: 0,    desc: "1 Kutu (330ml)",             weight: 330 },
  { id: 1151, name: "Şarap (Kırmızı)",              cals: 125, p: 0.1, c: 4,    f: 0,    desc: "1 Kadeh (150ml)",            weight: 150 },
  { id: 1152, name: "Şarap (Beyaz)",                cals: 121, p: 0.1, c: 4,    f: 0,    desc: "1 Kadeh (150ml)",            weight: 150 },
  { id: 1153, name: "Rakı",                         cals: 175, p: 0,   c: 0,    f: 0,    desc: "1 Kadeh (50ml)",             weight: 50  },
  { id: 1154, name: "Kefir (Sade)",                 cals: 100, p: 6,   c: 10,   f: 3,    desc: "1 Bardak (200ml)",           weight: 200 },
  { id: 1155, name: "Kombucha",                     cals: 30,  p: 0,   c: 7,    f: 0,    desc: "1 Şişe (330ml)",             weight: 330 },

  // ═══════════════════════════════════════════════════════════
  //  HAZIR & PAKETLİ GIDALAR
  // ═══════════════════════════════════════════════════════════
  { id: 1201, name: "Ülker Haylayf Bisküvi",        cals: 470, p: 7,   c: 70,   f: 18,   desc: "100g",                      weight: 100 },
  { id: 1202, name: "Ülker Petit Beurre",           cals: 440, p: 8,   c: 70,   f: 14,   desc: "100g",                      weight: 100 },
  { id: 1203, name: "Pınar Sucuk (İnce Dilim)",     cals: 360, p: 16,  c: 1,    f: 33,   desc: "100g",                      weight: 100 },
  { id: 1204, name: "Sütaş Labne Krem Peynir",      cals: 280, p: 10,  c: 3,    f: 26,   desc: "100g",                      weight: 100 },
  { id: 1205, name: "Danone Activia Yoğurt",        cals: 90,  p: 5,   c: 12,   f: 2,    desc: "1 Adet (125g)",             weight: 125 },
  { id: 1206, name: "Danone Danino Yoğurt",         cals: 100, p: 5,   c: 14,   f: 2,    desc: "1 Adet (100g)",             weight: 100 },
  { id: 1207, name: "Yoplait Meyveli Yoğurt",       cals: 120, p: 4,   c: 18,   f: 3.5,  desc: "1 Adet (125g)",             weight: 125 },
  { id: 1208, name: "Hazır Mercimek Çorbası (Poşet)",cals: 130, p: 5,  c: 20,   f: 3,    desc: "1 Porsiyon pişmiş",         weight: 250 },
  { id: 1209, name: "Hazır Makarna",                cals: 350, p: 10,  c: 65,   f: 5,    desc: "1 Porsiyon pişmiş",         weight: 200 },
  { id: 1210, name: "Knorr Noodle (Tavuklu)",       cals: 320, p: 8,   c: 48,   f: 11,   desc: "1 Paket (65g kuru)",        weight: 65  },
  { id: 1211, name: "Baharat Karışımı Döner Sos",   cals: 25,  p: 0.3, c: 5,    f: 0.5,  desc: "1 Yemek Kaşığı (15g)",     weight: 15  },
  { id: 1212, name: "Ketçap",                       cals: 30,  p: 0.5, c: 7,    f: 0.1,  desc: "2 Yemek Kaşığı (30g)",     weight: 30  },
  { id: 1213, name: "Mayonez",                      cals: 200, p: 0.4, c: 1,    f: 22,   desc: "2 Yemek Kaşığı (30g)",     weight: 30  },
  { id: 1214, name: "Hardal",                       cals: 18,  p: 1,   c: 1.5,  f: 1,    desc: "1 Yemek Kaşığı (15g)",     weight: 15  },
  { id: 1215, name: "Soya Sosu",                    cals: 10,  p: 1,   c: 1.5,  f: 0,    desc: "1 Yemek Kaşığı (15ml)",    weight: 15  },
  { id: 1216, name: "Sriracha Sos",                 cals: 20,  p: 0.5, c: 4,    f: 0.5,  desc: "2 Yemek Kaşığı (30g)",     weight: 30  },
  { id: 1217, name: "Pınar Light Süt",              cals: 50,  p: 5,   c: 7,    f: 0.2,  desc: "1 Bardak (200ml)",          weight: 200 },
  { id: 1218, name: "Ülker Sütlü Çikolata",         cals: 540, p: 6,   c: 60,   f: 30,   desc: "100g",                      weight: 100 },
  { id: 1219, name: "Dondurulmuş Pizza (Hazır)",    cals: 250, p: 10,  c: 30,   f: 10,   desc: "1 Dilim (100g)",            weight: 100 },
  { id: 1220, name: "Dondurulmuş Lazanya",          cals: 280, p: 12,  c: 32,   f: 12,   desc: "1 Porsiyon (300g)",         weight: 300 },

  // ═══════════════════════════════════════════════════════════
  //  DÜNYA MUTFAĞI & ÖZEL YEMEKLER
  // ═══════════════════════════════════════════════════════════
  { id: 1301, name: "Klasik Hamburger",             cals: 420, p: 20,  c: 32,   f: 22,   desc: "1 Porsiyon (150g)",         weight: 150 },
  { id: 1302, name: "Sushi California Roll",        cals: 280, p: 8,   c: 45,   f: 7,    desc: "6 Parça (180g)",            weight: 180 },
  { id: 1303, name: "Sushi Sashimi (Somon)",        cals: 130, p: 18,  c: 0,    f: 6,    desc: "6 Dilim (100g)",            weight: 100 },
  { id: 1304, name: "Falafel (Kızarmış)",           cals: 200, p: 8,   c: 20,   f: 10,   desc: "3 Adet (60g)",              weight: 60  },
  { id: 1305, name: "Humus (Zeytinyağlı)",          cals: 220, p: 7,   c: 15,   f: 15,   desc: "100g",                      weight: 100 },
  { id: 1306, name: "Lasagna (Kıymalı)",            cals: 550, p: 25,  c: 40,   f: 30,   desc: "1 Porsiyon (300g)",         weight: 300 },
  { id: 1307, name: "Risotto (Mantar)",             cals: 380, p: 8,   c: 60,   f: 11,   desc: "1 Porsiyon (300g)",         weight: 300 },
  { id: 1308, name: "Pad Thai",                     cals: 500, p: 20,  c: 65,   f: 16,   desc: "1 Porsiyon (350g)",         weight: 350 },
  { id: 1309, name: "Ramen (Tavuklu)",              cals: 430, p: 22,  c: 55,   f: 12,   desc: "1 Kase (400g)",             weight: 400 },
  { id: 1310, name: "Bibimbap (Kore)",              cals: 450, p: 18,  c: 70,   f: 12,   desc: "1 Porsiyon (350g)",         weight: 350 },
  { id: 1311, name: "Khachapuri (Acaruli)",         cals: 750, p: 30,  c: 70,   f: 35,   desc: "Gürcü Pidesi (300g)",       weight: 300 },
  { id: 1312, name: "Gyros (Yunan Dürüm)",          cals: 420, p: 24,  c: 38,   f: 18,   desc: "1 Porsiyon (200g)",         weight: 200 },
  { id: 1313, name: "Shawarma (Tavuklu)",           cals: 450, p: 28,  c: 40,   f: 18,   desc: "1 Dürüm (200g)",           weight: 200 },
  { id: 1314, name: "Burrito (Et & Fasulye)",       cals: 580, p: 25,  c: 60,   f: 25,   desc: "1 Adet (250g)",             weight: 250 },
  { id: 1315, name: "Nachos (Peynirli)",            cals: 450, p: 10,  c: 55,   f: 22,   desc: "1 Porsiyon (150g)",         weight: 150 },
  { id: 1316, name: "Köttbullar (İsveç Köftesi)",   cals: 400, p: 20,  c: 25,   f: 24,   desc: "1 Porsiyon (250g)",         weight: 250 },
  { id: 1317, name: "Peking Ördek",                 cals: 337, p: 14,  c: 9,    f: 27,   desc: "100g etli kısım",           weight: 100 },
  { id: 1318, name: "Tom Yum Çorbası",              cals: 90,  p: 5,   c: 9,    f: 4,    desc: "1 Kase (300ml)",            weight: 300 },
  { id: 1319, name: "Moussaka (Yunan)",             cals: 380, p: 18,  c: 22,   f: 24,   desc: "1 Porsiyon (250g)",         weight: 250 },
  { id: 1320, name: "Paella (İspanyol Pilavı)",     cals: 450, p: 22,  c: 60,   f: 12,   desc: "1 Porsiyon (300g)",         weight: 300 },

  // ═══════════════════════════════════════════════════════════
  //  TEMEL GIDALAR (HAM)
  // ═══════════════════════════════════════════════════════════
  { id: 1401, name: "Pirinç (Ham)",                 cals: 365, p: 7,   c: 80,   f: 0.7,  desc: "100g kuru",                 weight: 100 },
  { id: 1402, name: "Bulgur (Ham)",                 cals: 342, p: 12,  c: 76,   f: 1.3,  desc: "100g kuru",                 weight: 100 },
  { id: 1403, name: "Makarna (Ham)",                cals: 371, p: 13,  c: 74,   f: 1.5,  desc: "100g kuru",                 weight: 100 },
  { id: 1404, name: "Tam Buğday Unu",               cals: 340, p: 13,  c: 70,   f: 2,    desc: "100g",                      weight: 100 },
  { id: 1405, name: "Beyaz Un",                     cals: 364, p: 10,  c: 76,   f: 1,    desc: "100g",                      weight: 100 },
  { id: 1406, name: "Kuru Mercimek",                cals: 355, p: 25,  c: 60,   f: 1,    desc: "100g kuru",                 weight: 100 },
  { id: 1407, name: "Kuru Nohut",                   cals: 364, p: 19,  c: 61,   f: 6,    desc: "100g kuru",                 weight: 100 },
  { id: 1408, name: "Kuru Fasulye",                 cals: 347, p: 23,  c: 63,   f: 1.2,  desc: "100g kuru",                 weight: 100 },
  { id: 1409, name: "Yulaf (Ham)",                  cals: 389, p: 17,  c: 66,   f: 7,    desc: "100g kuru",                 weight: 100 },
  { id: 1410, name: "Mısır Unu",                    cals: 362, p: 8,   c: 79,   f: 3.5,  desc: "100g",                      weight: 100 },
  { id: 1411, name: "Şeker",                        cals: 400, p: 0,   c: 100,  f: 0,    desc: "100g",                      weight: 100 },
  { id: 1412, name: "Tuz",                          cals: 0,   p: 0,   c: 0,    f: 0,    desc: "1 Çay Kaşığı (5g)",         weight: 5   },
  { id: 1413, name: "Zeytinyağı (Şişe)",            cals: 884, p: 0,   c: 0,    f: 100,  desc: "100ml",                     weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  KEBAPLAR & PORSIYONLAR (Restoran)
  // ═══════════════════════════════════════════════════════════
  { id: 2001, name: "Adana Kebap (Porsiyon)",        cals: 610, p: 34,  c: 2,    f: 52,   desc: "Lavaşsız (180g)",           weight: 180 },
  { id: 2002, name: "Adana Dürüm",                  cals: 760, p: 38,  c: 30,   f: 54,   desc: "Tek Lavaş (230g)",           weight: 230 },
  { id: 2003, name: "Urfa Dürüm",                   cals: 730, p: 37,  c: 30,   f: 51,   desc: "Tek Lavaş (230g)",           weight: 230 },
  { id: 2004, name: "İskender Kebap (Restoran)",     cals: 950, p: 38,  c: 68,   f: 56,   desc: "Sos/Tereyağlı (250g)",       weight: 250 },
  { id: 2005, name: "Tavuk Şiş (Porsiyon)",          cals: 290, p: 38,  c: 1,    f: 14,   desc: "Lavaşsız (180g)",           weight: 180 },
  { id: 2006, name: "Tavuk Şiş Dürüm (Restoran)",   cals: 440, p: 42,  c: 29,   f: 16,   desc: "Tek Lavaş (230g)",           weight: 230 },
  { id: 2007, name: "Tavuk Döner (Lavaş Dürüm)",    cals: 520, p: 32,  c: 48,   f: 22,   desc: "1 Dürüm (~200g)",            weight: 200 },
  { id: 2008, name: "Tavuk Döner (Yarım Ekmek)",    cals: 580, p: 34,  c: 58,   f: 23,   desc: "1 Adet (~250g)",             weight: 250 },
  { id: 2009, name: "Et Döner (Lavaş Dürüm)",       cals: 560, p: 35,  c: 46,   f: 26,   desc: "1 Dürüm (~200g)",            weight: 200 },
  { id: 2010, name: "Et Döner (Yarım Ekmek)",       cals: 620, p: 37,  c: 56,   f: 28,   desc: "1 Adet (~250g)",             weight: 250 },
  { id: 2011, name: "Izgara Köfte (6 Adet)",        cals: 360, p: 28,  c: 4.5,  f: 25,   desc: "1 Porsiyon (160g)",          weight: 160 },
  { id: 2012, name: "Köfte Ekmek",                  cals: 590, p: 30,  c: 56,   f: 26,   desc: "4 Adet Köfte + Yarım Ekmek", weight: 250 },
  { id: 2013, name: "Ali Nazik",                    cals: 425, p: 18,  c: 20,   f: 28,   desc: "1 Porsiyon (Patlıcanlı)",    weight: 250 },
  { id: 2014, name: "Arnavut Ciğeri",               cals: 460, p: 26,  c: 14,   f: 32,   desc: "Unlu Yağda Kızarmış (150g)",weight: 150 },
  { id: 2015, name: "Fırın Tavuk (Derisiz)",        cals: 265, p: 40,  c: 0,    f: 10,   desc: "1 Porsiyon (200g)",          weight: 200 },
  { id: 2016, name: "Ciğer Şiş Dürüm",             cals: 510, p: 29,  c: 31,   f: 28,   desc: "Lavaşlı (200g)",             weight: 200 },
  { id: 2017, name: "Et Tantuni (Dürüm)",           cals: 480, p: 24,  c: 38,   f: 26,   desc: "İnce Somun/Lavaş",           weight: 200 },
  { id: 2018, name: "Tavuk Tantuni (Dürüm)",        cals: 410, p: 26,  c: 38,   f: 17,   desc: "İnce Somun/Lavaş",           weight: 200 },

  // ═══════════════════════════════════════════════════════════
  //  PIDE, LAHMACUN VE DİĞER SOKAK
  // ═══════════════════════════════════════════════════════════
  { id: 2020, name: "Karışık Pide (Restoran)",      cals: 670, p: 28,  c: 68,   f: 31,   desc: "1 Porsiyon (~250g)",          weight: 250 },
  { id: 2021, name: "Kuşbaşılı Pide",               cals: 540, p: 25,  c: 66,   f: 18,   desc: "1 Porsiyon (~220g)",          weight: 220 },
  { id: 2022, name: "Karışık Pizza (Dilim)",        cals: 195, p: 8,   c: 24,   f: 7.5,  desc: "1 Dilim Orta Boy (~80g)",     weight: 80  },
  { id: 2023, name: "Islak Hamburger",              cals: 290, p: 12,  c: 31,   f: 13,   desc: "1 Adet (90g)",               weight: 90  },
  { id: 2024, name: "Klasik Cheeseburger (Restoran)",cals: 420, p: 22,  c: 34,  f: 21,   desc: "Standart Restoran (160g)",   weight: 160 },
  { id: 2025, name: "Goralı / Kumru",               cals: 620, p: 24,  c: 48,   f: 36,   desc: "1 Adet Sandviç (~200g)",     weight: 200 },
  { id: 2026, name: "Midyeci Dolma",                cals: 32,  p: 1.2, c: 5.2,  f: 0.7,  desc: "1 Adet Orta Boy (25g)",      weight: 25  },
  { id: 2027, name: "Patates Kızartması (Dışarıda)",cals: 440, p: 4.5, c: 58,   f: 21,   desc: "1 Porsiyon (150g)",          weight: 150 },
  { id: 2028, name: "Kumpir (Büyük Boy)",           cals: 750, p: 16,  c: 95,   f: 32,   desc: "Tereyağ/Kaşarlı (Büyük)",   weight: 500 },

  // ═══════════════════════════════════════════════════════════
  //  ÇORBALAR (RESTORAN / ÇORBACI)
  // ═══════════════════════════════════════════════════════════
  { id: 2030, name: "Mercimek Çorbası (Restoran)",  cals: 180, p: 9,   c: 22,   f: 6.5,  desc: "Yağlı 1 Kase (250ml)",       weight: 250 },
  { id: 2031, name: "Paça Çorbası",                 cals: 310, p: 24,  c: 3,    f: 22,   desc: "1 Kase (250ml)",              weight: 250 },
  { id: 2032, name: "Beyran Çorbası",               cals: 420, p: 28,  c: 15,   f: 28,   desc: "Etli Pirinçli (300ml)",       weight: 300 },
  { id: 2033, name: "İşkembe Çorbası (Restoran)",   cals: 240, p: 18,  c: 8,    f: 16,   desc: "1 Kase (250ml)",              weight: 250 },

  // ═══════════════════════════════════════════════════════════
  //  POĞAÇA ÇEŞİTLERİ
  // ═══════════════════════════════════════════════════════════
  { id: 2040, name: "Sade Poğaça",                  cals: 340, p: 6,   c: 40,   f: 17,   desc: "1 Adet (90g)",               weight: 90  },
  { id: 2041, name: "Zeytinli Poğaça",              cals: 350, p: 6,   c: 39,   f: 18.5, desc: "1 Adet (90g)",               weight: 90  },
  { id: 2042, name: "Patatesli Poğaça",             cals: 330, p: 5.5, c: 45,   f: 14,   desc: "1 Adet (100g)",              weight: 100 },
  { id: 2043, name: "Kıymalı Poğaça",               cals: 380, p: 9,   c: 38,   f: 21,   desc: "1 Adet (100g)",              weight: 100 },
  { id: 2044, name: "Dereotlu Peynirli Poğaça",     cals: 320, p: 7.5, c: 35,   f: 16,   desc: "1 Adet (90g)",               weight: 90  },

  // ═══════════════════════════════════════════════════════════
  //  BÖREK ÇEŞİTLERİ
  // ═══════════════════════════════════════════════════════════
  { id: 2050, name: "Kıymalı Kol Böreği",           cals: 410, p: 12,  c: 42,   f: 21,   desc: "1 Porsiyon (150g)",          weight: 150 },
  { id: 2051, name: "Ispanaklı Gül Böreği",         cals: 280, p: 7,   c: 33,   f: 13,   desc: "1 Adet (120g)",              weight: 120 },
  { id: 2052, name: "Sigara Böreği (Kızartma)",     cals: 95,  p: 2.5, c: 9,    f: 5.5,  desc: "1 Adet (30g)",               weight: 30  },
  { id: 2053, name: "Patatesli Tepsi Böreği",       cals: 330, p: 6.5, c: 45,   f: 14,   desc: "1 Dilim (150g)",             weight: 150 },

  // ═══════════════════════════════════════════════════════════
  //  YUMURTA ÇEŞİTLERİ
  // ═══════════════════════════════════════════════════════════
  { id: 2060, name: "Sade Omlet (Az Yağlı)",        cals: 95,  p: 6.5, c: 0.8,  f: 7,    desc: "1 Adet (60g)",               weight: 60  },
  { id: 2061, name: "Kaşarlı Omlet",                cals: 180, p: 11,  c: 1.5,  f: 14.5, desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2062, name: "Sucuklu Yumurta",              cals: 260, p: 13,  c: 1,    f: 22,   desc: "1 Porsiyon (120g)",          weight: 120 },

  // ═══════════════════════════════════════════════════════════
  //  PEYNİR ÇEŞİTLERİ (Dilim/Küçük Porsiyon)
  // ═══════════════════════════════════════════════════════════
  { id: 2070, name: "Beyaz Peynir Tam Yağlı (Dilim)",cals: 90, p: 4.5, c: 1,   f: 7.5,  desc: "1 Dilim (30g)",              weight: 30  },
  { id: 2071, name: "Beyaz Peynir Yarım Yağlı (Dilim)",cals: 60,p: 5, c: 1,    f: 4,    desc: "1 Dilim (30g)",              weight: 30  },
  { id: 2072, name: "Taze Kaşar Peyniri (Dilim)",   cals: 70,  p: 5,   c: 0.5,  f: 5.5,  desc: "1 Dilim (20g)",              weight: 20  },
  { id: 2073, name: "Eski Kaşar Peyniri (Dilim)",   cals: 85,  p: 5.5, c: 0.5,  f: 6.5,  desc: "1 Dilim (20g)",              weight: 20  },
  { id: 2074, name: "İzmir Tulum Peyniri",          cals: 100, p: 7,   c: 0.8,  f: 7.5,  desc: "1 Dilim (30g)",              weight: 30  },
  { id: 2075, name: "Çeçil Peyniri",                cals: 95,  p: 8,   c: 0.5,  f: 6.5,  desc: "1 Porsiyon (30g)",           weight: 30  },
  { id: 2076, name: "Lor Peyniri (Tuzsuz)",         cals: 45,  p: 8,   c: 1.5,  f: 0.5,  desc: "3 Yemek Kaşığı (50g)",       weight: 50  },
  { id: 2077, name: "Krem Peynir",                  cals: 35,  p: 0.8, c: 0.4,  f: 3.3,  desc: "1 Tatlı Kaşığı (10g)",       weight: 10  },

  // ═══════════════════════════════════════════════════════════
  //  EKMEK & HAMUR İŞLERİ
  // ═══════════════════════════════════════════════════════════
  { id: 2080, name: "Bazlama",                      cals: 140, p: 4.5, c: 28,   f: 1,    desc: "1 Çeyrek (50g)",             weight: 50  },
  { id: 2081, name: "Lavaş (Dürümlük)",             cals: 145, p: 4,   c: 27,   f: 2,    desc: "1 Adet (50g)",               weight: 50  },

  // ═══════════════════════════════════════════════════════════
  //  ZEYTİN ÇEŞİTLERİ
  // ═══════════════════════════════════════════════════════════
  { id: 2085, name: "Siyah Zeytin (Az Yağlı)",     cals: 23,  p: 0.2, c: 1.2,  f: 2.1,  desc: "5 Adet (20g)",               weight: 20  },
  { id: 2086, name: "Yeşil Kırma Zeytin",           cals: 29,  p: 0.2, c: 0.8,  f: 3,    desc: "5 Adet (20g)",               weight: 20  },
  { id: 2087, name: "Biber Dolgulu Yeşil Zeytin",   cals: 32,  p: 0.3, c: 1.5,  f: 3.2,  desc: "5 Adet (25g)",               weight: 25  },

  // ═══════════════════════════════════════════════════════════
  //  REÇEL, BAL & EZMELER
  // ═══════════════════════════════════════════════════════════
  { id: 2090, name: "Çilek Reçeli",                 cals: 28,  p: 0,   c: 7,    f: 0,    desc: "1 Tatlı Kaşığı (10g)",       weight: 10  },
  { id: 2091, name: "Vişne Reçeli",                 cals: 27,  p: 0,   c: 6.8,  f: 0,    desc: "1 Tatlı Kaşığı (10g)",       weight: 10  },
  { id: 2092, name: "İncir Reçeli",                 cals: 29,  p: 0,   c: 7.2,  f: 0,    desc: "1 Tatlı Kaşığı (10g)",       weight: 10  },
  { id: 2093, name: "Süzme Bal",                    cals: 30,  p: 0,   c: 8.2,  f: 0,    desc: "1 Tatlı Kaşığı (10g)",       weight: 10  },
  { id: 2094, name: "Üzüm Pekmezi",                 cals: 29,  p: 0,   c: 7.5,  f: 0,    desc: "1 Tatlı Kaşığı (10g)",       weight: 10  },
  { id: 2095, name: "Kakaolu Fındık Kreması",       cals: 54,  p: 0.6, c: 5.7,  f: 3.1,  desc: "1 Tatlı Kaşığı (10g)",       weight: 10  },
  { id: 2096, name: "Sarelle Fındık Ezmesi",        cals: 580, p: 12,  c: 45,   f: 40,   desc: "100g",                       weight: 100 },
  { id: 2097, name: "Sarelle Kakaolu Fındık Krema", cals: 540, p: 6,   c: 55,   f: 32,   desc: "100g",                       weight: 100 },
  { id: 2098, name: "Fiskobirlik Nuga",             cals: 545, p: 6.5, c: 56,   f: 32,   desc: "100g",                       weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  ETİ ÜRÜNLERİ — Sağlıklı Serisi
  // ═══════════════════════════════════════════════════════════
  { id: 2100, name: "Eti Lifalif Yulaf Ezmesi",     cals: 356, p: 14.2,c: 60.4, f: 6,    desc: "100g Porsiyon",              weight: 100 },
  { id: 2101, name: "Eti Lifalif Yulaf Bar",        cals: 125, p: 2.5, c: 21,   f: 3.5,  desc: "1 Paket (35g) Kuru Meyveli", weight: 35  },
  { id: 2102, name: "Eti Form Tam Tane Buğdaylı",   cals: 185, p: 5.5, c: 31,   f: 4,    desc: "1 Paket (50g)",              weight: 50  },
  { id: 2103, name: "Eti Form Kepekli Bisküvi",     cals: 175, p: 4.5, c: 30,   f: 3.5,  desc: "1 Paket (45g)",              weight: 45  },
  { id: 2104, name: "Eti Form Çikolata Kaplı",      cals: 225, p: 4,   c: 32,   f: 8.5,  desc: "1 Paket (50g)",              weight: 50  },
  { id: 2105, name: "Eti Form Limonlu Kepekli",     cals: 200, p: 3.5, c: 36,   f: 4.5,  desc: "1 Paket (50g)",              weight: 50  },
  { id: 2106, name: "Eti Form Mısır Pirinç Patlağı",cals: 180, p: 4,   c: 38,   f: 1,    desc: "1 Paket (50g) Sade",         weight: 50  },
  { id: 2107, name: "Eti Form Yulaflı Bar",         cals: 90,  p: 1.5, c: 17,   f: 1.5,  desc: "1 Paket (25g) Meyveli",      weight: 25  },

  // ═══════════════════════════════════════════════════════════
  //  ETİ — Tatlı Bisküviler
  // ═══════════════════════════════════════════════════════════
  { id: 2110, name: "Eti Burçak Yulaflı",           cals: 600, p: 9,   c: 82,   f: 25,   desc: "1 Paket (131g)",             weight: 131 },
  { id: 2111, name: "Eti Burçak Sütlü Çikolatalı",  cals: 560, p: 7.5, c: 70,   f: 27,   desc: "1 Paket (114g)",             weight: 114 },
  { id: 2112, name: "Eti Nero",                     cals: 530, p: 5.5, c: 72,   f: 24,   desc: "1 Paket (110g)",             weight: 110 },
  { id: 2113, name: "Eti Tutku",                    cals: 500, p: 5,   c: 65,   f: 24,   desc: "1 Paket (100g)",             weight: 100 },
  { id: 2114, name: "Eti Cin Portakallı",            cals: 500, p: 5,   c: 75,   f: 20,   desc: "1 Paket (114g)",             weight: 114 },
  { id: 2115, name: "Eti Pötibör Sade",             cals: 440, p: 7,   c: 75,   f: 12,   desc: "100g",                       weight: 100 },
  { id: 2116, name: "Eti Pötibör Kakaolu",          cals: 445, p: 7.5, c: 72,   f: 13,   desc: "100g",                       weight: 100 },
  { id: 2117, name: "Eti Cicibebe",                 cals: 430, p: 5.5, c: 74,   f: 12,   desc: "100g",                       weight: 100 },
  { id: 2118, name: "Eti Kombo",                    cals: 275, p: 3.5, c: 36,   f: 13,   desc: "1 Paket (56g)",              weight: 56  },

  // ═══════════════════════════════════════════════════════════
  //  ETİ — Çikolata & Barlar
  // ═══════════════════════════════════════════════════════════
  { id: 2120, name: "Eti Canga",                    cals: 236, p: 4.7, c: 23,   f: 13.5, desc: "1 Adet (45g)",               weight: 45  },
  { id: 2121, name: "Eti Canga Bitter",             cals: 240, p: 4.5, c: 22,   f: 14.5, desc: "1 Adet (45g)",               weight: 45  },
  { id: 2122, name: "Eti Maximus",                  cals: 185, p: 3.5, c: 20,   f: 10,   desc: "1 Adet (36g) Yer Fıstıklı",  weight: 36  },
  { id: 2123, name: "Eti Karam %70 Bitter",         cals: 335, p: 5.5, c: 20,   f: 25,   desc: "1 Paket (60g)",              weight: 60  },
  { id: 2124, name: "Eti Ahenk Gurme",              cals: 275, p: 4,   c: 27,   f: 16.5, desc: "1 Adet (50g) Sütlü",         weight: 50  },
  { id: 2125, name: "Eti Ahenk Sütlü Kare",        cals: 325, p: 4.5, c: 33,   f: 19,   desc: "1 Paket (60g)",              weight: 60  },
  { id: 2126, name: "Eti Petito Ayıcık",            cals: 85,  p: 1,   c: 9,    f: 5,    desc: "1 Paket (15g)",              weight: 15  },
  { id: 2127, name: "Eti Wanted Bumba",             cals: 160, p: 2,   c: 22,   f: 7,    desc: "1 Adet (32g)",               weight: 32  },

  // ═══════════════════════════════════════════════════════════
  //  ETİ — Gofretler
  // ═══════════════════════════════════════════════════════════
  { id: 2130, name: "Eti Hoşbeş Fındıklı (Paket)",  cals: 200, p: 2.5, c: 26,   f: 10,   desc: "1 Paket (40g)",              weight: 40  },
  { id: 2131, name: "Eti Hoşbeş Kakaolu",           cals: 205, p: 2.2, c: 25,   f: 10.5, desc: "1 Paket (40g)",              weight: 40  },
  { id: 2132, name: "Eti Hoşbeş Çilekli",           cals: 195, p: 1.8, c: 27,   f: 9,    desc: "1 Paket (40g)",              weight: 40  },
  { id: 2133, name: "Eti Hoşbeş Hindistan Cevizli", cals: 210, p: 2,   c: 24,   f: 11.5, desc: "1 Paket (40g)",              weight: 40  },
  { id: 2134, name: "Eti Çikolatalı Gofret",        cals: 175, p: 2,   c: 21,   f: 9,    desc: "1 Adet (34g)",               weight: 34  },
  { id: 2135, name: "Eti Çikolatalı Gofret Bitter", cals: 180, p: 2,   c: 20,   f: 9.5,  desc: "1 Adet (34g)",               weight: 34  },

  // ═══════════════════════════════════════════════════════════
  //  ETİ — Kek Serisi
  // ═══════════════════════════════════════════════════════════
  { id: 2140, name: "Eti Browni Intense",            cals: 235, p: 2.6, c: 27,   f: 13,   desc: "1 Adet (50g)",               weight: 50  },
  { id: 2141, name: "Eti Browni Gold",               cals: 215, p: 2.5, c: 25,   f: 11.5, desc: "1 Adet (45g) Çikolatalı",    weight: 45  },
  { id: 2142, name: "Eti Popkek Kakaolu",            cals: 278, p: 3.2, c: 35,   f: 13,   desc: "1 Adet (60g)",               weight: 60  },
  { id: 2143, name: "Eti Popkek Muzlu",              cals: 275, p: 3,   c: 36,   f: 12.5, desc: "1 Adet (60g)",               weight: 60  },
  { id: 2144, name: "Eti Popkek Limonlu",            cals: 270, p: 3,   c: 37,   f: 12,   desc: "1 Adet (60g)",               weight: 60  },
  { id: 2145, name: "Eti Topkek Meyveli",            cals: 165, p: 2,   c: 22,   f: 7.5,  desc: "1 Adet (40g)",               weight: 40  },
  { id: 2146, name: "Eti Puf Hindistan Cevizli",    cals: 80,  p: 0.8, c: 12.5, f: 2.5,  desc: "1 Adet (18g)",               weight: 18  },
  { id: 2147, name: "Eti Puf Renkli",               cals: 75,  p: 0.6, c: 13.5, f: 2,    desc: "1 Adet (18g)",               weight: 18  },

  // ═══════════════════════════════════════════════════════════
  //  ETİ — Tuzlu Bisküvi & Krakerler
  // ═══════════════════════════════════════════════════════════
  { id: 2150, name: "Eti Crax Sade",                cals: 215, p: 4.5, c: 35,   f: 6,    desc: "1 Paket (50g)",              weight: 50  },
  { id: 2151, name: "Eti Crax Baharatlı",           cals: 230, p: 4,   c: 32,   f: 9,    desc: "1 Paket (50g)",              weight: 50  },
  { id: 2152, name: "Eti Crax Peynirli",            cals: 235, p: 4.5, c: 31,   f: 9.5,  desc: "1 Paket (50g)",              weight: 50  },
  { id: 2153, name: "Eti Balık Kraker",             cals: 180, p: 3.5, c: 28,   f: 6,    desc: "1 Paket (40g)",              weight: 40  },
  { id: 2154, name: "Eti Susamlı Çubuk Kraker",    cals: 240, p: 5.5, c: 30,   f: 10.5, desc: "1 Paket (50g)",              weight: 50  },
  { id: 2155, name: "Eti Pizza Kraker",             cals: 190, p: 3.5, c: 26,   f: 8,    desc: "1 Paket (40g)",              weight: 40  },

  // ═══════════════════════════════════════════════════════════
  //  ÜLKER ÜRÜNLERİ
  // ═══════════════════════════════════════════════════════════
  { id: 2200, name: "Ülker Çikolatalı Gofret",      cals: 185, p: 2,   c: 22,   f: 10,   desc: "1 Adet (36g)",               weight: 36  },
  { id: 2201, name: "Ülker Çikolatalı Gofret Bitter",cals: 188, p: 2.2, c: 20,  f: 10.5, desc: "1 Adet (36g)",               weight: 36  },
  { id: 2202, name: "Ülker Albeni",                 cals: 195, p: 2,   c: 25,   f: 9,    desc: "1 Adet (40g)",               weight: 40  },
  { id: 2203, name: "Ülker Metro",                  cals: 165, p: 1.5, c: 26,   f: 6,    desc: "1 Adet (36g)",               weight: 36  },
  { id: 2204, name: "Ülker Dido",                   cals: 185, p: 2.5, c: 21,   f: 10,   desc: "1 Adet (35g)",               weight: 35  },
  { id: 2205, name: "Ülker Laviva",                 cals: 180, p: 2,   c: 20,   f: 10.5, desc: "1 Adet (35g)",               weight: 35  },
  { id: 2206, name: "Ülker Caramio",                cals: 185, p: 2,   c: 22,   f: 9.5,  desc: "1 Adet (35g)",               weight: 35  },
  { id: 2207, name: "Ülker Çikolata Sütlü Kare",   cals: 325, p: 4.5, c: 34,   f: 19,   desc: "1 Paket (60g)",              weight: 60  },

  // ═══════════════════════════════════════════════════════════
  //  NESTLE ÜRÜNLERİ
  // ═══════════════════════════════════════════════════════════
  { id: 2300, name: "Nestle Damak (Antep Fıstıklı)", cals: 330, p: 5,   c: 30,   f: 20,   desc: "1 Paket (60g) Sütlü",        weight: 60  },
  { id: 2301, name: "Nestle Damak Gece (Bitter)",   cals: 340, p: 5.5, c: 26,   f: 22,   desc: "1 Paket (60g)",              weight: 60  },
  { id: 2302, name: "Nestle Crunch Sütlü",          cals: 170, p: 2.2, c: 21,   f: 8.5,  desc: "1 Adet (33g)",               weight: 33  },
  { id: 2303, name: "Nestle Crunch Patlaklı Bar",   cals: 155, p: 2,   c: 18,   f: 8,    desc: "1 Adet (30g)",               weight: 30  },
  { id: 2304, name: "Nestle 1927 Sütlü Çikolata",   cals: 320, p: 4,   c: 33,   f: 18,   desc: "1 Paket (60g)",              weight: 60  },
  { id: 2305, name: "Nestle 1927 Bitter (%60)",     cals: 330, p: 5,   c: 27,   f: 20,   desc: "1 Paket (60g)",              weight: 60  },
  { id: 2306, name: "Nestle Nesquik Çikolata",      cals: 370, p: 5,   c: 42,   f: 20,   desc: "1 Paket (70g) Sütlü",        weight: 70  },
  { id: 2307, name: "Nestle Classic Sütlü Çikolata",cals: 315, p: 4,   c: 34,   f: 17.5, desc: "1 Paket (60g)",              weight: 60  },
  { id: 2308, name: "Nestle Polo Şeker (Naneli)",   cals: 135, p: 0,   c: 33,   f: 0,    desc: "1 Paket (34g)",              weight: 34  },
  { id: 2310, name: "Nestle Crunch Gofret",         cals: 135, p: 1.5, c: 17,   f: 6.5,  desc: "1 Adet (27g)",               weight: 27  },
  { id: 2311, name: "Nestle Klasik Gofret",         cals: 150, p: 1.5, c: 19,   f: 7.5,  desc: "1 Adet (30g)",               weight: 30  },
  { id: 2312, name: "Nestle Nesfit Bar (Sade)",     cals: 88,  p: 1.5, c: 16,   f: 1.5,  desc: "1 Adet (23g)",               weight: 23  },
  { id: 2313, name: "Nestle Nesfit Bar (Çilekli)",  cals: 85,  p: 1.2, c: 16,   f: 1.5,  desc: "1 Adet (23g)",               weight: 23  },
  { id: 2314, name: "Nestle Nesfit Bar (Çikolatalı)",cals: 90, p: 1.5, c: 15,   f: 2,    desc: "1 Adet (23g)",               weight: 23  },
  { id: 2315, name: "Nestle Nesfit (Tam Tahıllı)",  cals: 110, p: 2.5, c: 22,   f: 0.5,  desc: "1 Porsiyon (30g) Gevrek",    weight: 30  },
  { id: 2316, name: "Nestle Corn Flakes",           cals: 113, p: 2.2, c: 25,   f: 0.3,  desc: "1 Porsiyon (30g)",           weight: 30  },
  { id: 2317, name: "Nestle Chocapic",              cals: 115, p: 2.5, c: 22,   f: 1.5,  desc: "1 Porsiyon (30g) Gevrek",    weight: 30  },
  { id: 2318, name: "Nestle Cheerios (Yulaflı)",    cals: 112, p: 2.5, c: 21,   f: 1,    desc: "1 Porsiyon (30g) Gevrek",    weight: 30  },
  { id: 2319, name: "Nescafe 3'ü 1 Arada Original", cals: 75,  p: 0.3, c: 13,   f: 2,    desc: "1 Paket (17.5g)",            weight: 18  },
  { id: 2320, name: "Nescafe 3'ü 1 Arada Extra",   cals: 70,  p: 0.3, c: 12,   f: 2,    desc: "1 Paket (16.5g)",            weight: 17  },
  { id: 2321, name: "Nescafe 3'ü 1 Arada Sütlü",   cals: 75,  p: 0.5, c: 12.5, f: 2.5,  desc: "1 Paket (17g)",              weight: 17  },
  { id: 2322, name: "Nescafe 2'si 1 Arada",        cals: 45,  p: 0.5, c: 5.5,  f: 2.2,  desc: "1 Paket (10g) Şekersiz",     weight: 10  },
  { id: 2323, name: "Nescafe Xpress Orijinal",      cals: 120, p: 2.5, c: 19,   f: 3.5,  desc: "1 Kutu (250ml)",             weight: 250 },
  { id: 2324, name: "Nescafe Xpress Black",         cals: 45,  p: 0.5, c: 10,   f: 0,    desc: "1 Kutu (250ml) Şekersiz",    weight: 250 },
  { id: 2325, name: "Nestle Nesquik Toz Kakao",     cals: 54,  p: 0.6, c: 11,   f: 0.4,  desc: "2 Tatlı Kaşığı (14g)",       weight: 14  },

  // ═══════════════════════════════════════════════════════════
  //  MAGNUM DONDURMALARI
  // ═══════════════════════════════════════════════════════════
  { id: 2400, name: "Magnum Classic",               cals: 258, p: 2.9, c: 24,   f: 16,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2401, name: "Magnum Badem",                 cals: 275, p: 3.5, c: 24,   f: 18,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2402, name: "Magnum Beyaz",                 cals: 260, p: 3,   c: 25,   f: 16,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2403, name: "Magnum Double Çikolata",       cals: 290, p: 3,   c: 29,   f: 18,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2404, name: "Magnum Double Karamel",        cals: 285, p: 2.8, c: 31,   f: 16,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2405, name: "Magnum Double Fıstık Ezmesi",  cals: 305, p: 4,   c: 27,   f: 20,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2406, name: "Magnum Ruby",                  cals: 265, p: 3.2, c: 26,   f: 16,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2407, name: "Magnum Gold Karamel",          cals: 280, p: 2.8, c: 30,   f: 16,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2408, name: "Magnum Cookie",                cals: 285, p: 3.5, c: 28,   f: 17,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2409, name: "Magnum Antep Fıstıklı",        cals: 280, p: 3.8, c: 25,   f: 18,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2410, name: "Magnum Mini Klasik",           cals: 140, p: 1.5, c: 13,   f: 9,    desc: "1 Adet (45g)",               weight: 45  },
  { id: 2411, name: "Magnum Mini Badem",            cals: 150, p: 1.8, c: 13,   f: 10,   desc: "1 Adet (45g)",               weight: 45  },
  { id: 2412, name: "Magnum Mini Beyaz",            cals: 142, p: 1.6, c: 14,   f: 9,    desc: "1 Adet (45g)",               weight: 45  },

  // ═══════════════════════════════════════════════════════════
  //  CORNETTO DONDURMALARI
  // ═══════════════════════════════════════════════════════════
  { id: 2420, name: "Cornetto Classico Çikolata",   cals: 240, p: 3,   c: 31,   f: 11,   desc: "1 Adet (90g)",               weight: 90  },
  { id: 2421, name: "Cornetto Classico Kaymak",     cals: 230, p: 2.8, c: 32,   f: 10,   desc: "1 Adet (90g)",               weight: 90  },
  { id: 2422, name: "Cornetto Disc Oreo",           cals: 265, p: 3.2, c: 35,   f: 12,   desc: "1 Adet (90g)",               weight: 90  },
  { id: 2423, name: "Cornetto Disc Karamel",        cals: 270, p: 2.5, c: 36,   f: 12,   desc: "1 Adet (90g)",               weight: 90  },
  { id: 2424, name: "Cornetto Disc Antep Fıstığı",  cals: 275, p: 4,   c: 32,   f: 14,   desc: "1 Adet (90g)",               weight: 90  },
  { id: 2425, name: "Cornetto Milka",               cals: 255, p: 3,   c: 34,   f: 11,   desc: "1 Adet (90g)",               weight: 90  },
  { id: 2426, name: "Cornetto Toblerone",           cals: 260, p: 3.2, c: 33,   f: 12,   desc: "1 Adet (90g)",               weight: 90  },
  { id: 2427, name: "Cornetto Mini Çikolata",       cals: 110, p: 1.5, c: 14,   f: 5.5,  desc: "1 Adet (40g)",               weight: 40  },

  // ═══════════════════════════════════════════════════════════
  //  CARTE D'OR DONDURMALARI
  // ═══════════════════════════════════════════════════════════
  { id: 2430, name: "Carte d'Or Vanilya",           cals: 180, p: 2.5, c: 22,   f: 9,    desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2431, name: "Carte d'Or Çikolata",          cals: 190, p: 3,   c: 21,   f: 10,   desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2432, name: "Carte d'Or Çilek",             cals: 170, p: 2,   c: 23,   f: 7,    desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2433, name: "Carte d'Or Antep Fıstığı",     cals: 200, p: 3.5, c: 20,   f: 11,   desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2434, name: "Carte d'Or Light Vanilya",     cals: 110, p: 3,   c: 15,   f: 3,    desc: "1 Porsiyon (100g) Şekersiz", weight: 100 },
  { id: 2435, name: "Carte d'Or Limon Sorbe",       cals: 120, p: 0.5, c: 29,   f: 0.5,  desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2436, name: "Carte d'Or Vişne Sorbe",       cals: 120, p: 0.5, c: 29,   f: 0.5,  desc: "1 Porsiyon (100g)",          weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  GOLF DONDURMALARI
  // ═══════════════════════════════════════════════════════════
  { id: 2440, name: "Golf Bravo Klasik",            cals: 250, p: 2.5, c: 23,   f: 16,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2441, name: "Golf Bravo Badem",             cals: 265, p: 3,   c: 22,   f: 18,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2442, name: "Golf Bravo Double Karamel",    cals: 275, p: 2.5, c: 28,   f: 17,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2443, name: "Golf Roko Çikolata",           cals: 195, p: 2,   c: 21,   f: 11,   desc: "1 Adet (70g)",               weight: 70  },
  { id: 2444, name: "Golf Roko Karamel",            cals: 200, p: 2,   c: 23,   f: 11,   desc: "1 Adet (70g)",               weight: 70  },
  { id: 2445, name: "Golf Fantasia Külah",          cals: 210, p: 2.5, c: 30,   f: 9,    desc: "1 Adet (85g)",               weight: 85  },
  { id: 2446, name: "Golf Royal Çikolata",          cals: 195, p: 3,   c: 22,   f: 10,   desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2447, name: "Golf Maraşım Sade",            cals: 195, p: 3.5, c: 24,   f: 9.5,  desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2448, name: "Golf Maraşım Çikolatalı",     cals: 205, p: 4,   c: 23,   f: 10.5, desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2449, name: "Golf Maraşım Fıstıklı",       cals: 215, p: 4.5, c: 22,   f: 11.5, desc: "1 Porsiyon (100g)",          weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  PANDA & DİĞER DONDURMA MARKALARI
  // ═══════════════════════════════════════════════════════════
  { id: 2450, name: "Panda Magic Klasik",           cals: 245, p: 2.5, c: 24,   f: 15,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2451, name: "Panda Magic Bademli",          cals: 260, p: 3,   c: 23,   f: 17,   desc: "1 Adet (85g)",               weight: 85  },
  { id: 2452, name: "Panda Stix Çikolata",          cals: 185, p: 2,   c: 20,   f: 10,   desc: "1 Adet (70g)",               weight: 70  },
  { id: 2453, name: "Panda Sen&Ben Çikolata Külah", cals: 220, p: 2.5, c: 31,   f: 9,    desc: "1 Adet (85g)",               weight: 85  },
  { id: 2454, name: "Panda Has Maraş",              cals: 195, p: 3.5, c: 24,   f: 9,    desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2455, name: "Algida Maraş Usulü Sade",      cals: 190, p: 3.5, c: 24,   f: 9,    desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2456, name: "Algida Maraş Usulü Çikolatalı",cals: 200, p: 4,   c: 23,   f: 10,   desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2457, name: "Mado Sade Kesme Dondurma",    cals: 210, p: 4.5, c: 25,   f: 10,   desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2458, name: "Mado Fıstıklı Kesme",         cals: 230, p: 5.5, c: 23,   f: 12,   desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2459, name: "Twister Orman Meyveli",        cals: 75,  p: 0.5, c: 17,   f: 0.5,  desc: "1 Adet (50g)",               weight: 50  },
  { id: 2460, name: "Twister Limonlu",              cals: 70,  p: 0.5, c: 16,   f: 0.5,  desc: "1 Adet (50g)",               weight: 50  },
  { id: 2461, name: "Calippo Çilek",               cals: 95,  p: 0.5, c: 23,   f: 0,    desc: "1 Adet (100ml)",             weight: 100 },
  { id: 2462, name: "Nogger Sandwich",              cals: 225, p: 3.5, c: 28,   f: 11,   desc: "1 Adet (145ml) Bisküvili",   weight: 145 },
  { id: 2463, name: "Viennetta Vanilya",            cals: 120, p: 1.5, c: 13,   f: 7,    desc: "1 Dilim (50g)",              weight: 50  },
  { id: 2464, name: "Frigola",                     cals: 160, p: 2,   c: 21,   f: 7,    desc: "1 Adet (70g)",               weight: 70  },

  // ═══════════════════════════════════════════════════════════
  //  TADIM KURUYEMIŞLER
  // ═══════════════════════════════════════════════════════════
  { id: 2500, name: "Tadım Kavrulmuş Fındık",       cals: 690, p: 15,  c: 16.7, f: 62,   desc: "100g",                       weight: 100 },
  { id: 2501, name: "Tadım Çiğ Fındık",             cals: 628, p: 15,  c: 16,   f: 60,   desc: "100g",                       weight: 100 },
  { id: 2502, name: "Tadım Kavrulmuş Badem",        cals: 598, p: 21,  c: 21,   f: 52,   desc: "100g",                       weight: 100 },
  { id: 2503, name: "Tadım Antep Fıstığı",          cals: 560, p: 20,  c: 27,   f: 45,   desc: "100g",                       weight: 100 },
  { id: 2504, name: "Tadım Kavrulmuş Kaju",         cals: 553, p: 18,  c: 30,   f: 43,   desc: "100g",                       weight: 100 },
  { id: 2505, name: "Tadım Ceviz İçi",              cals: 654, p: 15,  c: 13,   f: 65,   desc: "100g",                       weight: 100 },
  { id: 2506, name: "Tadım Yer Fıstığı (Tuzlu)",   cals: 585, p: 25,  c: 16,   f: 49,   desc: "100g",                       weight: 100 },
  { id: 2507, name: "Tadım Ay Çekirdeği (Tuzlu)",   cals: 582, p: 21,  c: 20,   f: 51,   desc: "100g",                       weight: 100 },
  { id: 2508, name: "Tadım Kabak Çekirdeği",        cals: 574, p: 29,  c: 15,   f: 49,   desc: "100g",                       weight: 100 },
  { id: 2509, name: "Tadım Sarı Leblebi",           cals: 368, p: 19,  c: 58,   f: 5,    desc: "100g",                       weight: 100 },
  { id: 2510, name: "Tadım Beyaz Leblebi",          cals: 360, p: 19,  c: 58,   f: 5,    desc: "100g",                       weight: 100 },
  { id: 2511, name: "Tadım Kuru Üzüm",              cals: 302, p: 3,   c: 79,   f: 0.4,  desc: "100g",                       weight: 100 },
  { id: 2512, name: "Tadım Günkurusu Kayısı",       cals: 240, p: 3,   c: 62,   f: 0.5,  desc: "100g",                       weight: 100 },
  { id: 2513, name: "Tadım Kuru İncir",             cals: 250, p: 3.3, c: 63,   f: 0.9,  desc: "100g",                       weight: 100 },
  { id: 2514, name: "Tadım Karışık Kuruyemiş",      cals: 480, p: 14,  c: 35,   f: 33,   desc: "100g Klasik",                weight: 100 },
  { id: 2515, name: "Tadım Festival Karışık",       cals: 495, p: 15,  c: 30,   f: 35,   desc: "100g",                       weight: 100 },
  { id: 2516, name: "Tadım Sportif Karışık",        cals: 420, p: 10,  c: 50,   f: 20,   desc: "100g",                       weight: 100 },
  { id: 2517, name: "Tadım Mısır Çerezi (Soslu)",   cals: 410, p: 6,   c: 70,   f: 12,   desc: "100g",                       weight: 100 },
  { id: 2518, name: "Nutzz Popcorn (Tuzlu)",        cals: 460, p: 9,   c: 55,   f: 23,   desc: "100g",                       weight: 100 },
  { id: 2519, name: "Nutzz Popcorn (Peynirli)",     cals: 485, p: 10,  c: 52,   f: 26,   desc: "100g",                       weight: 100 },
  { id: 2520, name: "Nutzz Popcorn (Karamelli)",    cals: 430, p: 5,   c: 75,   f: 12,   desc: "100g",                       weight: 100 },
  { id: 2521, name: "Peyman Çiğ Ceviz",             cals: 654, p: 15,  c: 13,   f: 65,   desc: "100g",                       weight: 100 },
  { id: 2522, name: "Peyman Çiğ Badem",             cals: 578, p: 21,  c: 21,   f: 50,   desc: "100g",                       weight: 100 },
  { id: 2523, name: "Peyman Bahçeden Karışık",      cals: 520, p: 16,  c: 28,   f: 40,   desc: "100g Çiğ",                   weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  CİPS MARKALARI (100g)
  // ═══════════════════════════════════════════════════════════
  { id: 2600, name: "Lays Klasik (100g)",           cals: 522, p: 6,   c: 51,   f: 33,   desc: "100g",                       weight: 100 },
  { id: 2601, name: "Lays Baharatlı",               cals: 510, p: 6,   c: 52,   f: 31,   desc: "100g",                       weight: 100 },
  { id: 2602, name: "Lays Yoğurt Mevsim Yeşillikleri",cals: 515,p: 6.5, c: 52,  f: 31,   desc: "100g",                       weight: 100 },
  { id: 2603, name: "Lays Tulum Peyniri Zeytin",    cals: 520, p: 6.5, c: 50,   f: 32,   desc: "100g",                       weight: 100 },
  { id: 2604, name: "Lays Fırından (Yoğurtlu)",     cals: 440, p: 6,   c: 70,   f: 14,   desc: "100g Daha Az Yağlı",         weight: 100 },
  { id: 2605, name: "Lays Max",                     cals: 530, p: 5.5, c: 49,   f: 34,   desc: "100g",                       weight: 100 },
  { id: 2606, name: "Ruffles Klasik (100g)",        cals: 525, p: 6,   c: 51,   f: 33,   desc: "100g",                       weight: 100 },
  { id: 2607, name: "Ruffles Peynir ve Soğan",      cals: 518, p: 6.5, c: 52,   f: 31,   desc: "100g",                       weight: 100 },
  { id: 2608, name: "Ruffles Mangal Aromalı",       cals: 518, p: 6,   c: 52,   f: 32,   desc: "100g",                       weight: 100 },
  { id: 2609, name: "Doritos Taco (Baharatlı)",     cals: 498, p: 7,   c: 58,   f: 25,   desc: "100g",                       weight: 100 },
  { id: 2610, name: "Doritos Nacho (Peynirli)",     cals: 502, p: 7.5, c: 57,   f: 26,   desc: "100g",                       weight: 100 },
  { id: 2611, name: "Doritos Hot Corn (Acılı)",     cals: 495, p: 7,   c: 58,   f: 25,   desc: "100g",                       weight: 100 },
  { id: 2612, name: "Doritos Flamin' Hot",          cals: 505, p: 7,   c: 56,   f: 27,   desc: "100g",                       weight: 100 },
  { id: 2613, name: "Cheetos Peynirli",             cals: 490, p: 6,   c: 60,   f: 24,   desc: "100g",                       weight: 100 },
  { id: 2614, name: "Cheetos Fıstıklı",             cals: 495, p: 7,   c: 58,   f: 25,   desc: "100g",                       weight: 100 },
  { id: 2615, name: "Pringles Original",            cals: 514, p: 4,   c: 51,   f: 33,   desc: "100g",                       weight: 100 },
  { id: 2616, name: "Pringles Sour Cream & Onion",  cals: 506, p: 4,   c: 51,   f: 32,   desc: "100g",                       weight: 100 },
  { id: 2617, name: "Pringles Paprika",             cals: 506, p: 4,   c: 51,   f: 31,   desc: "100g",                       weight: 100 },
  { id: 2618, name: "Pringles Texas BBQ",           cals: 505, p: 4.5, c: 52,   f: 31,   desc: "100g",                       weight: 100 },
  { id: 2619, name: "Patos Rolls (Acılı)",          cals: 510, p: 6,   c: 54,   f: 28,   desc: "100g",                       weight: 100 },
  { id: 2620, name: "Cipso Klasik",                 cals: 520, p: 5.5, c: 50,   f: 33,   desc: "100g",                       weight: 100 },
  { id: 2621, name: "Çerezza Süt Mısır",            cals: 480, p: 5,   c: 65,   f: 22,   desc: "100g",                       weight: 100 },
  { id: 2622, name: "Çerezza Peynir Soğan",         cals: 485, p: 6,   c: 64,   f: 23,   desc: "100g",                       weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  GAZLI & SOĞUK İÇECEKLER
  // ═══════════════════════════════════════════════════════════
  { id: 2700, name: "Coca-Cola Orijinal (Kutu)",    cals: 149, p: 0,   c: 37,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2701, name: "Coca-Cola Zero Sugar",         cals: 1,   p: 0,   c: 0,    f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2702, name: "Coca-Cola Light",              cals: 1,   p: 0,   c: 0,    f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2703, name: "Pepsi Orijinal (Kutu)",        cals: 150, p: 0,   c: 38,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2704, name: "Pepsi Max (Kutu)",             cals: 2,   p: 0,   c: 0,    f: 0,    desc: "1 Kutu (330ml) Şekersiz",    weight: 330 },
  { id: 2705, name: "Pepsi Twist (Limonlu)",        cals: 152, p: 0,   c: 38,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2706, name: "Fanta Portakal (Kutu)",        cals: 145, p: 0,   c: 35,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2707, name: "Fanta Limon (Kutu)",           cals: 140, p: 0,   c: 34,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2708, name: "Sprite Orijinal (Kutu)",       cals: 135, p: 0,   c: 32,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2709, name: "Sprite Şekersiz",              cals: 3,   p: 0,   c: 0,    f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2710, name: "Schweppes Tonik",              cals: 125, p: 0,   c: 30,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2711, name: "Schweppes Bitter Limon",       cals: 160, p: 0,   c: 38,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2712, name: "Uludağ Gazoz Orijinal",        cals: 145, p: 0,   c: 35,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2713, name: "Uludağ Gazoz Şekersiz",        cals: 2,   p: 0,   c: 0,    f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2714, name: "Çamlıca Gazoz",                cals: 140, p: 0,   c: 34,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2715, name: "Niğde Gazozu",                 cals: 110, p: 0,   c: 27,   f: 0,    desc: "1 Şişe (250ml)",              weight: 250 },
  { id: 2716, name: "Beypazarı Limonlu Maden Suyu", cals: 60,  p: 0,   c: 14,   f: 0,    desc: "1 Şişe (200ml)",              weight: 200 },
  { id: 2717, name: "Fruko Gazoz",                  cals: 135, p: 0,   c: 32,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2718, name: "Yedigün Portakal",             cals: 150, p: 0,   c: 36,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2719, name: "Lipton Ice Tea Şeftali",       cals: 100, p: 0,   c: 24,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2720, name: "Lipton Ice Tea Limon",         cals: 98,  p: 0,   c: 23.5, f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2721, name: "Lipton Ice Tea Mango",         cals: 105, p: 0,   c: 25,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2722, name: "Lipton Ice Tea Şekersiz",      cals: 3,   p: 0,   c: 0,    f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2723, name: "Fuse Tea Şeftali",             cals: 110, p: 0,   c: 26,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2724, name: "Fuse Tea Limon",               cals: 105, p: 0,   c: 25,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2725, name: "Fuse Tea Karpuz",              cals: 115, p: 0,   c: 27,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2726, name: "Fuse Tea Şekersiz",            cals: 3,   p: 0,   c: 0,    f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2727, name: "Didi Şeftali",                 cals: 120, p: 0,   c: 29,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2728, name: "Cappy Pulpy Portakal",         cals: 155, p: 0.5, c: 37,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2729, name: "Dimes %100 Elma Suyu",         cals: 150, p: 0,   c: 36,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2730, name: "Dimes Vişne Nektarı",          cals: 160, p: 0,   c: 39,   f: 0,    desc: "1 Kutu (330ml)",              weight: 330 },
  { id: 2731, name: "Monster Energy (500ml)",       cals: 237, p: 0,   c: 60,   f: 0,    desc: "1 Kutu (500ml)",              weight: 500 },
  { id: 2732, name: "Monster Ultra Beyaz (500ml)",  cals: 15,  p: 0,   c: 4,    f: 0,    desc: "1 Kutu (500ml) Şekersiz",    weight: 500 },
  { id: 2733, name: "Burn Enerji İçeceği",          cals: 120, p: 0,   c: 29,   f: 0,    desc: "1 Kutu (250ml)",              weight: 250 },
  { id: 2734, name: "Obsesso Latte",                cals: 135, p: 4.5, c: 20,   f: 4,    desc: "1 Kutu (250ml)",              weight: 250 },
  { id: 2735, name: "Obsesso Black (Şekersiz)",     cals: 20,  p: 1,   c: 4,    f: 0,    desc: "1 Kutu (250ml)",              weight: 250 },

  // ═══════════════════════════════════════════════════════════
  //  ŞÖLEN & DİĞER MARKA ÜRÜNLER
  // ═══════════════════════════════════════════════════════════
  { id: 2800, name: "Şölen Biscolata Mood",         cals: 650, p: 7.5, c: 78,   f: 33,   desc: "1 Kutu (125g)",              weight: 125 },
  { id: 2801, name: "Şölen Biscolata Nirvana",      cals: 540, p: 8,   c: 56,   f: 30,   desc: "1 Paket (100g)",             weight: 100 },
  { id: 2802, name: "Şölen Biscolata Pia Çikolatalı",cals: 430, p: 5,   c: 70,  f: 14,   desc: "1 Paket (100g)",             weight: 100 },
  { id: 2803, name: "Şölen Luppo Sandviç Kek",      cals: 105, p: 1.2, c: 14,   f: 5,    desc: "1 Adet (~23g) Kakaolu",      weight: 23  },
  { id: 2804, name: "Şölen Ozmo Cornet",            cals: 130, p: 2,   c: 16,   f: 6.5,  desc: "1 Adet (25g)",               weight: 25  },
  { id: 2805, name: "Şölen Nutymax Fındıklı",       cals: 235, p: 3.5, c: 24,   f: 13.5, desc: "1 Adet (44g)",               weight: 44  },
  { id: 2806, name: "Şölen Nutymax Antep Fıstıklı", cals: 240, p: 4,   c: 23,   f: 14,   desc: "1 Adet (44g)",               weight: 44  },
  { id: 2807, name: "Torku No:1 Çikolatalı Gofret", cals: 180, p: 2.5, c: 21,   f: 9.5,  desc: "1 Adet (35g)",               weight: 35  },
  { id: 2808, name: "Torku Tam Yulaflı Bisküvi",    cals: 460, p: 8,   c: 65,   f: 18,   desc: "1 Paket (100g)",             weight: 100 },
  { id: 2809, name: "Torku Gofret Fındıklı",        cals: 205, p: 2,   c: 26,   f: 10.5, desc: "1 Paket (40g)",              weight: 40  },
  { id: 2810, name: "7Days Kruvasan Çikolatalı",    cals: 275, p: 4,   c: 30,   f: 15,   desc: "1 Adet (60g)",               weight: 60  },
  { id: 2811, name: "7Days Kruvasan Çilekli",       cals: 265, p: 3.5, c: 32,   f: 13.5, desc: "1 Adet (60g)",               weight: 60  },
  { id: 2812, name: "Elvan Today Kruvasan",         cals: 230, p: 3,   c: 26,   f: 12,   desc: "1 Adet (50g)",               weight: 50  },
  { id: 2813, name: "Wasa Sade Gevrek Ekmek",       cals: 35,  p: 1,   c: 6.5,  f: 0.5,  desc: "1 Dilim (10g)",              weight: 10  },
  { id: 2814, name: "Wasa Lifli Gevrek Ekmek",      cals: 32,  p: 1.2, c: 6,    f: 0.4,  desc: "1 Dilim (10g)",              weight: 10  },
  { id: 2815, name: "Tadelle Sütlü Çikolata",       cals: 165, p: 2.5, c: 16,   f: 10,   desc: "1 Adet (30g)",               weight: 30  },
  { id: 2816, name: "Tadelle Bitter Çikolata",      cals: 160, p: 3,   c: 14,   f: 10.5, desc: "1 Adet (30g)",               weight: 30  },

  // ═══════════════════════════════════════════════════════════
  //  TATLILAR — Muhallebici & Sütlü
  // ═══════════════════════════════════════════════════════════
  { id: 2900, name: "Fırın Sütlaç",                 cals: 265, p: 6.5, c: 45,   f: 6,    desc: "1 Kase (200g)",              weight: 200 },
  { id: 2901, name: "Keşkül",                       cals: 275, p: 5.5, c: 38,   f: 11,   desc: "1 Kase (150g)",              weight: 150 },
  { id: 2902, name: "Supangle",                     cals: 245, p: 5,   c: 35,   f: 9,    desc: "1 Kase (150g)",              weight: 150 },
  { id: 2903, name: "Profiterol (Soslu)",            cals: 390, p: 7,   c: 45,   f: 20,   desc: "1 Porsiyon (150g)",          weight: 150 },
  { id: 2904, name: "Tavukgöğsü (Yalancı)",         cals: 200, p: 4,   c: 36,   f: 4,    desc: "1 Dilim (150g)",             weight: 150 },
  { id: 2905, name: "Gerçek Tavukgöğsü",            cals: 225, p: 8,   c: 34,   f: 5.5,  desc: "1 Dilim (150g)",             weight: 150 },
  { id: 2906, name: "Güllaç (Cevizli)",             cals: 290, p: 8.5, c: 42,   f: 9.5,  desc: "1 Dilim (200g)",             weight: 200 },
  { id: 2907, name: "Zerde",                        cals: 165, p: 0.5, c: 40,   f: 0.2,  desc: "1 Kase (150g)",              weight: 150 },
  { id: 2908, name: "Kadayıflı Muhallebi",          cals: 280, p: 5,   c: 42,   f: 10,   desc: "1 Porsiyon (150g)",          weight: 150 },
  { id: 2909, name: "İrmik Tatlısı (Sütlü)",        cals: 230, p: 6,   c: 40,   f: 5,    desc: "1 Dilim (150g)",             weight: 150 },
  { id: 2910, name: "Kıbrıs Tatlısı (Kremalı)",     cals: 380, p: 6.5, c: 52,   f: 16,   desc: "1 Dilim (160g)",             weight: 160 },

  // ═══════════════════════════════════════════════════════════
  //  TATLILAR — Şerbetliler
  // ═══════════════════════════════════════════════════════════
  { id: 2920, name: "Şöbiyet",                      cals: 210, p: 2.5, c: 22,   f: 12,   desc: "1 Adet (50g)",               weight: 50  },
  { id: 2921, name: "Tulumba Tatlısı (3 Adet)",     cals: 300, p: 3.5, c: 48,   f: 10.5, desc: "3 Adet (90g)",               weight: 90  },
  { id: 2922, name: "Halka Tatlısı",                cals: 340, p: 4,   c: 55,   f: 12,   desc: "1 Adet (100g)",              weight: 100 },
  { id: 2923, name: "Lokma Tatlısı",                cals: 310, p: 3,   c: 52,   f: 10,   desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2924, name: "Kemalpaşa Tatlısı",            cals: 270, p: 4.5, c: 45,   f: 8,    desc: "4 Adet (100g)",              weight: 100 },
  { id: 2925, name: "Revani",                       cals: 360, p: 6,   c: 55,   f: 12.5, desc: "1 Dilim (120g)",             weight: 120 },
  { id: 2926, name: "Peynir Tatlısı (Höşmerim)",    cals: 280, p: 8,   c: 42,   f: 9,    desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2927, name: "Kadayıf (Cevizli)",            cals: 410, p: 5,   c: 62,   f: 16,   desc: "1 Dilim (120g)",             weight: 120 },
  { id: 2928, name: "Ekmek Kadayıfı",               cals: 380, p: 6,   c: 85,   f: 2,    desc: "1 Porsiyon (150g) Kaymaksız",weight: 150 },
  { id: 2929, name: "Bülbül Yuvası",                cals: 250, p: 3,   c: 32,   f: 12,   desc: "1 Adet (60g)",               weight: 60  },
  { id: 2930, name: "Kalburabastı",                 cals: 230, p: 2.5, c: 34,   f: 9.5,  desc: "1 Adet (60g)",               weight: 60  },
  { id: 2931, name: "Şekerpare",                    cals: 185, p: 2,   c: 28,   f: 7.5,  desc: "1 Adet (50g)",               weight: 50  },

  // ═══════════════════════════════════════════════════════════
  //  TATLILAR — Meyveli & Helva
  // ═══════════════════════════════════════════════════════════
  { id: 2940, name: "Kabak Tatlısı (Tahin/Cevizli)",cals: 320, p: 5,   c: 45,   f: 14,   desc: "1 Porsiyon (200g)",          weight: 200 },
  { id: 2941, name: "Kabak Tatlısı (Sade)",         cals: 165, p: 1.5, c: 40,   f: 0.5,  desc: "1 Porsiyon (150g)",          weight: 150 },
  { id: 2942, name: "Ayva Tatlısı (Kaymaklı)",      cals: 280, p: 1.5, c: 48,   f: 9,    desc: "Yarım Ayva Porsiyon",        weight: 200 },
  { id: 2943, name: "Aşure",                        cals: 340, p: 8,   c: 65,   f: 5.5,  desc: "1 Kase (200g)",              weight: 200 },
  { id: 2944, name: "İrmik Helvası (Tereyağlı)",    cals: 330, p: 4.5, c: 48,   f: 13,   desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2945, name: "Un Helvası",                   cals: 360, p: 5,   c: 50,   f: 16,   desc: "1 Porsiyon (100g)",          weight: 100 },
  { id: 2946, name: "Pişmaniye",                    cals: 225, p: 1.5, c: 42,   f: 5.5,  desc: "1 Porsiyon (50g)",           weight: 50  },
  { id: 2947, name: "Kakaolu Tahin Helvası",        cals: 255, p: 6,   c: 25,   f: 14.5, desc: "1 Dilim (50g)",              weight: 50  },

  // ═══════════════════════════════════════════════════════════
  //  TATLILAR — Ev Yapımı Kek & Kurabiye
  // ═══════════════════════════════════════════════════════════
  { id: 2950, name: "Anne Keki (Sade)",             cals: 260, p: 4,   c: 38,   f: 10,   desc: "1 Dilim (80g)",              weight: 80  },
  { id: 2951, name: "Kakaolu Islak Kek",            cals: 340, p: 5.5, c: 45,   f: 15,   desc: "1 Dilim (100g)",             weight: 100 },
  { id: 2952, name: "Mozaik Pasta",                 cals: 320, p: 4,   c: 35,   f: 18,   desc: "1 Dilim (80g)",              weight: 80  },
  { id: 2953, name: "Havuçlu Tarçınlı Kek",         cals: 310, p: 4.5, c: 42,   f: 14,   desc: "1 Dilim (90g)",              weight: 90  },
  { id: 2954, name: "Elmalı Kurabiye",              cals: 160, p: 2,   c: 22,   f: 7,    desc: "1 Adet (40g)",               weight: 40  },
  { id: 2955, name: "Un Kurabiyesi",                cals: 185, p: 1.5, c: 20,   f: 11,   desc: "1 Adet (35g)",               weight: 35  },
  { id: 2956, name: "Brownie (Ev Yapımı)",          cals: 380, p: 4.5, c: 42,   f: 22,   desc: "1 Dilim (80g)",              weight: 80  },
  { id: 2957, name: "Köstebek Pasta",               cals: 360, p: 5.5, c: 44,   f: 18,   desc: "1 Porsiyon (130g)",          weight: 130 },

  // ═══════════════════════════════════════════════════════════
  //  TATLILAR — Market Soğuk Dolap
  // ═══════════════════════════════════════════════════════════
  { id: 2960, name: "Eker Supangle",                cals: 225, p: 5,   c: 33,   f: 8,    desc: "1 Paket (150g)",             weight: 150 },
  { id: 2961, name: "Eker Fırın Sütlaç",            cals: 180, p: 4.5, c: 29,   f: 5,    desc: "1 Paket (150g)",             weight: 150 },
  { id: 2962, name: "Eker Profiterol",              cals: 240, p: 4,   c: 31,   f: 11,   desc: "1 Paket (100g)",             weight: 100 },
  { id: 2963, name: "Danette Puding Kakaolu",       cals: 115, p: 3,   c: 18,   f: 3.5,  desc: "1 Kutu (100g)",              weight: 100 },
  { id: 2964, name: "Danette Puding Çilekli",       cals: 110, p: 2.8, c: 19,   f: 2.5,  desc: "1 Kutu (100g)",              weight: 100 },
  { id: 2965, name: "Danette İkili Puding",         cals: 120, p: 3,   c: 18,   f: 4,    desc: "1 Kutu (100g)",              weight: 100 },
  { id: 2966, name: "Danone Tiko Çikolatalı",       cals: 85,  p: 2,   c: 13,   f: 2.5,  desc: "1 Kutu (70g)",               weight: 70  },
  { id: 2967, name: "Pınar Kakaolu Puding",         cals: 118, p: 3.2, c: 19,   f: 3,    desc: "1 Kutu (100g)",              weight: 100 },

  // ═══════════════════════════════════════════════════════════
  //  TATLILAR — Dr. Oetker Hazır Karışım
  // ═══════════════════════════════════════════════════════════
  { id: 2970, name: "Dr. Oetker Puding (Kakaolu)", cals: 145, p: 4.5, c: 24,   f: 3.5,  desc: "1 Kase (150g) hazırlanmış",  weight: 150 },
  { id: 2971, name: "Dr. Oetker Puding (Vanilyalı)",cals: 140, p: 4,   c: 25,   f: 3,    desc: "1 Kase (150g) hazırlanmış",  weight: 150 },
  { id: 2972, name: "Dr. Oetker Supangle",          cals: 165, p: 5,   c: 25,   f: 5,    desc: "1 Kase (150g) hazırlanmış",  weight: 150 },
  { id: 2973, name: "Dr. Oetker Profiterol",        cals: 260, p: 6,   c: 34,   f: 11,   desc: "1 Porsiyon (150g)",          weight: 150 },
  { id: 2974, name: "Dr. Oetker Trileçe",           cals: 280, p: 5.5, c: 42,   f: 10,   desc: "1 Dilim (150g)",             weight: 150 },
  { id: 2975, name: "Dr. Oetker Tiramisu",          cals: 240, p: 5,   c: 32,   f: 10,   desc: "1 Dilim (120g)",             weight: 120 },
  { id: 2976, name: "Dr. Oetker Fırın Sütlaç",      cals: 190, p: 6,   c: 32,   f: 4,    desc: "1 Kase (200g)",              weight: 200 },
  { id: 2977, name: "Dr. Oetker Revani",            cals: 340, p: 5.5, c: 52,   f: 12,   desc: "1 Dilim (120g)",             weight: 120 },

  // ═══════════════════════════════════════════════════════════
  //  TATLILAR — Dondurulmuş & Pastane
  // ═══════════════════════════════════════════════════════════
  { id: 2980, name: "Feast Çikolatalı Sufle",       cals: 360, p: 5,   c: 40,   f: 20,   desc: "1 Adet (90g) Dondurulmuş",   weight: 90  },
  { id: 2981, name: "Feast Cheesecake (Frambuaz)",  cals: 310, p: 4.5, c: 32,   f: 18,   desc: "1 Dilim (100g)",             weight: 100 },
  { id: 2982, name: "Superfresh Çikolatalı Sufle",  cals: 370, p: 5.5, c: 39,   f: 21,   desc: "1 Adet (90g)",               weight: 90  },
  { id: 2983, name: "Superfresh Katmer",            cals: 480, p: 7,   c: 50,   f: 28,   desc: "1 Adet (125g)",              weight: 125 },
  { id: 2984, name: "Mado Dondurulmuş Künefe",      cals: 450, p: 10,  c: 48,   f: 24,   desc: "1 Porsiyon (125g)",          weight: 125 },
  { id: 2985, name: "Ekler Pasta (Çikolatalı)",     cals: 130, p: 2,   c: 15,   f: 7,    desc: "1 Adet (40g)",               weight: 40  },
  { id: 2986, name: "Acıbadem Kurabiyesi",          cals: 220, p: 4,   c: 30,   f: 10,   desc: "1 Adet (50g)",               weight: 50  },
  { id: 2987, name: "Tahinli Çörek",                cals: 480, p: 8,   c: 55,   f: 25,   desc: "1 Adet (120g) Şekerli",      weight: 120 },
  { id: 2988, name: "Macaron",                      cals: 70,  p: 1,   c: 10,   f: 3,    desc: "1 Adet (15g)",               weight: 15  },
  { id: 2989, name: "Ay Çöreği",                    cals: 390, p: 6,   c: 48,   f: 19,   desc: "1 Adet (100g)",              weight: 100 },
];

// ===========================================================
//  ARAMA FONKSİYONU — Türkçe karakter destekli
// ===========================================================

/** Türkçe karakterleri normalize eder */
function normalizeTurkish(str) {
  return str
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c');
}

/**
 * Levenshtein mesafesi — iki string arasındaki düzenleme mesafesini hesaplar.
 * Örn: "yumurta" vs "ymruta" → mesafe 2
 */
function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i-1] === b[j-1]
        ? dp[i-1][j-1]
        : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
    }
  }
  return dp[m][n];
}

/**
 * Subsequence (sıralı karakter) eşleşmesi.
 * Sorgunun tüm karakterleri hedef stringde sırayla geçiyor mu?
 * Örn: "ymrt" → "yumurta" ✓  (y..m..r..t hepsi sırayla var)
 *       "yrmrk" → "haşlanmış yumurta" ✗  (k yok)
 */
function isSubsequence(query, target) {
  let qi = 0;
  for (let ti = 0; ti < target.length && qi < query.length; ti++) {
    if (query[qi] === target[ti]) qi++;
  }
  return qi === query.length;
}

/**
 * Bir kelimenin en iyi fuzzy skorunu bir hedefe karşı hesaplar.
 * Skor ne kadar yüksekse o kadar iyi eşleşme.
 */
function fuzzyScore(query, targetName) {
  // Sorgu ve hedefi normalize et
  const q  = normalizeTurkish(query);
  const t  = normalizeTurkish(targetName);
  const words = t.split(/\s+/);

  // 1. Tam baştan eşleşme (en güçlü)
  if (t.startsWith(q))                       return 100;

  // 2. İçinde tam geçiyor
  if (t.includes(q))                         return 80;

  // 3. Kelimelerden biri tam baştan eşleşiyor
  if (words.some(w => w.startsWith(q)))      return 70;

  // 4. Subsequence eşleşmesi (kısaltma/harf atlama)
  //    Sadece sorgu ≥ 3 karakter ise, aksi hâlde çok gürültülü olur
  if (q.length >= 3 && isSubsequence(q, t))  return 50;

  // 5. Kelime kelime Levenshtein (typo toleransı)
  //    Sorgu uzunluğuna göre tolerans belirle
  const maxDist = q.length <= 4 ? 1 : q.length <= 7 ? 2 : 3;
  for (const w of words) {
    // Sadece benzer uzunluktaki kelimeleri karşılaştır
    if (Math.abs(w.length - q.length) <= maxDist) {
      const dist = levenshtein(q, w);
      if (dist <= maxDist) return 40 - dist * 10;
    }
  }

  // 6. Tüm kelime Levenshtein (daha toleranslı)
  const fullDist = levenshtein(q, t.substring(0, q.length + 3));
  if (fullDist <= maxDist) return 30 - fullDist * 10;

  return 0; // eşleşme yok
}

/** Yemek arama — Fuzzy + Türkçe karakter destekli + relevance sıralamalı */
function searchFood(query) {
  if (!query || query.trim().length < 1) return [];
  const raw = query.toLowerCase().trim();

  // Tüm yemekleri puanla
  const dbResults = FOOD_DATABASE
    .map(food => ({
      food,
      score: fuzzyScore(raw, food.name)
    }))
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30)                 // Maksimum 30 sonuç göster
    .map(r => r.food);

  // Kullanıcının kendi eklediği yemeklerden de ara
  let customResults = [];
  try {
    const state = getState();
    if (state && state.customFoods) {
      customResults = state.customFoods
        .map(food => ({ food, score: fuzzyScore(raw, food.name) }))
        .filter(r => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .map(r => r.food);
    }
  } catch (e) {
    console.warn("Aramada özel yemekler taranırken hata:", e);
  }

  return [...customResults, ...dbResults];
}

// ===========================================================
//  ÖĞÜN YÖNETİMİ
// ===========================================================

/** Öğüne yemek ekleme */
function addFoodToMeal(mealType, food, multiplier = 1, customDesc = null) {
  const state = getState();
  const entry = {
    id: Date.now(),
    name: food.name,
    cals: Math.round(food.cals * multiplier),
    p: Math.round(food.p * multiplier),
    c: Math.round(food.c * multiplier),
    f: Math.round(food.f * multiplier),
    amount: multiplier,
    desc: customDesc || (multiplier !== 1 ? `${multiplier}× ${food.desc}` : food.desc),
    originalId: food.id
  };
  state.today.meals[mealType].push(entry);
  updateState({ today: state.today });
}

/** Öğünden yemek silme */
function removeFoodFromMeal(mealType, entryId) {
  const state = getState();
  state.today.meals[mealType] = state.today.meals[mealType].filter(item => item.id !== entryId);
  updateState({ today: state.today });
}

/** Öğün toplam besin değerleri */
function getMealSummary(mealType) {
  const state = getState();
  const foods = state.today.meals[mealType] || [];
  return {
    cals: foods.reduce((sum, f) => sum + f.cals, 0),
    p: foods.reduce((sum, f) => sum + f.p, 0),
    c: foods.reduce((sum, f) => sum + f.c, 0),
    f: foods.reduce((sum, f) => sum + f.f, 0),
    count: foods.length
  };
}

/** Öğün Türkçe adı */
function getMealName(mealType) {
  const names = { breakfast: 'Kahvaltı', lunch: 'Öğle Yemeği', dinner: 'Akşam Yemeği', snack: 'Ara Öğün' };
  return names[mealType] || mealType;
}

/** Öğün ikonu (Lucide) */
function getMealIcon(mealType) {
  const icons = { breakfast: 'sunrise', lunch: 'sun', dinner: 'moon', snack: 'cookie' };
  return icons[mealType] || 'utensils';
}

// No exports - functions are declared globally in non-module scope
