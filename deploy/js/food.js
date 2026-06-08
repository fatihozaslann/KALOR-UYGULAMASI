/**
 * ============================================================
 *  FitMetal — food.js
 *  Yemek Veritabanı & Öğün Yönetimi
 * ============================================================
 */

// Globals are accessed directly without imports

// ===========================================================
//  Türkçe Yemek Veritabanı (~35 yemek)
// ===========================================================
const FOOD_DATABASE = [
  // ─── Kahvaltılık & Temel Gıdalar ───────────────────
  { id: 1,   name: "Haşlanmış Yumurta",              cals: 75,  p: 6.3, c: 0.6,  f: 5,   desc: "1 Adet Büyük (50g)", weight: 50 },
  { id: 2,   name: "Yumurta Akı",                     cals: 17,  p: 3.6, c: 0.2,  f: 0.1, desc: "1 Adet (33g)", weight: 33 },
  { id: 3,   name: "Yulaf Ezmesi",                    cals: 370, p: 13,  c: 60,   f: 7,   desc: "100g", weight: 100 },
  { id: 4,   name: "Tam Buğday Ekmeği",               cals: 75,  p: 3,   c: 14,   f: 1,   desc: "1 Dilim (30g)", weight: 30 },
  { id: 5,   name: "Beyaz Ekmek",                     cals: 80,  p: 2.5, c: 15,   f: 1,   desc: "1 Dilim (30g)", weight: 30 },
  { id: 6,   name: "Lavaş (Büyük)",                   cals: 180, p: 5,   c: 35,   f: 2,   desc: "1 Adet (60g)", weight: 60 },
  { id: 7,   name: "Sade Simit",                      cals: 275, p: 8,   c: 45,   f: 5,   desc: "1 Adet (100g)", weight: 100 },
  { id: 8,   name: "Kaşarlı Poğaça",                  cals: 320, p: 6,   c: 30,   f: 20,  desc: "1 Adet (80g)", weight: 80 },
  { id: 9,   name: "Sade Açma",                       cals: 350, p: 6,   c: 35,   f: 22,  desc: "1 Adet (90g)", weight: 90 },
  { id: 10,  name: "Zeytinyağı",                      cals: 120, p: 0,   c: 0,    f: 14,  desc: "1 Yemek Kaşığı (15ml)", weight: 15 },
  { id: 11,  name: "Tereyağı",                        cals: 110, p: 0.1, c: 0,    f: 12,  desc: "1 Yemek Kaşığı (15g)", weight: 15 },
  { id: 12,  name: "Beyaz Peynir (Tam Yağlı)",        cals: 300, p: 14,  c: 2,    f: 26,  desc: "100g", weight: 100 },
  { id: 13,  name: "Kaşar Peyniri",                   cals: 350, p: 26,  c: 2,    f: 27,  desc: "100g", weight: 100 },
  { id: 14,  name: "Siyah Zeytin",                    cals: 35,  p: 0.3, c: 0.5,  f: 3.5, desc: "5 Adet (15g)", weight: 15 },
  { id: 15,  name: "Bal",                              cals: 60,  p: 0,   c: 17,   f: 0,   desc: "1 Yemek Kaşığı (20g)", weight: 20 },

  // ─── Et, Tavuk & Sporcu Proteinleri ────────────────
  { id: 16,  name: "Çiğ Tavuk Göğsü",                 cals: 110, p: 23,  c: 0,    f: 1.2, desc: "100g", weight: 100 },
  { id: 17,  name: "Izgara Tavuk Göğsü (Pişmiş)",     cals: 165, p: 31,  c: 0,    f: 3.6, desc: "100g", weight: 100 },
  { id: 18,  name: "Haşlama Tavuk Göğsü",             cals: 150, p: 30,  c: 0,    f: 2.5, desc: "100g", weight: 100 },
  { id: 19,  name: "Hindi Göğüs Söğüş",               cals: 105, p: 24,  c: 0,    f: 1,   desc: "100g", weight: 100 },
  { id: 20,  name: "Dana Antrikot Izgara",            cals: 250, p: 22,  c: 0,    f: 18,  desc: "100g", weight: 100 },
  { id: 21,  name: "Yağsız Dana Kıyma",               cals: 140, p: 21,  c: 0,    f: 5,   desc: "100g", weight: 100 },
  { id: 22,  name: "Ton Balığı (Konserve)",           cals: 115, p: 25,  c: 0,    f: 1,   desc: "Suyu Süzülmüş (100g)", weight: 100 },
  { id: 23,  name: "Izgara Somon Balığı",             cals: 200, p: 20,  c: 0,    f: 13,  desc: "Fırın/Izgara (100g)", weight: 100 },
  { id: 24,  name: "Lor Peyniri (Az Yağlı)",          cals: 85,  p: 16,  c: 3,    f: 1.5, desc: "100g", weight: 100 },
  { id: 25,  name: "Süzme Yoğurt (Tam Yağlı)",        cals: 115, p: 9,   c: 4.5,  f: 6.5, desc: "100g", weight: 100 },
  { id: 26,  name: "Pınar Protein Süt (Kakaolu)",     cals: 255, p: 30,  c: 28,   f: 2.5, desc: "500ml", weight: 500 },
  { id: 27,  name: "İçim Fit Proteinli Süt",          cals: 250, p: 30,  c: 26,   f: 2,   desc: "500ml", weight: 500 },
  { id: 28,  name: "Whey Protein Tozu",               cals: 115, p: 24,  c: 2,    f: 1.5, desc: "1 Ölçek (30g)", weight: 30 },
  { id: 29,  name: "Fıstık Ezmesi (Şekersiz)",        cals: 580, p: 25,  c: 20,   f: 50,  desc: "100g", weight: 100 },
  { id: 30,  name: "Züber Fıstık Ezmesi",             cals: 580, p: 25,  c: 18,   f: 48,  desc: "100g", weight: 100 },

  // ─── Tencere Yemekleri & Çorbalar ──────────────────
  { id: 31,  name: "Tavuklu Pirinç Pilavı",           cals: 330, p: 18,  c: 44,   f: 8.5, desc: "1 Porsiyon (200g)", weight: 200 },
  { id: 32,  name: "Tereyağlı Pirinç Pilavı",         cals: 360, p: 5,   c: 60,   f: 11,  desc: "1 Porsiyon (200g)", weight: 200 },
  { id: 33,  name: "Bulgur Pilavı",                   cals: 280, p: 8,   c: 52,   f: 4.5, desc: "1 Porsiyon (200g)", weight: 200 },
  { id: 34,  name: "Etli Kuru Fasulye",               cals: 340, p: 18,  c: 38,   f: 12,  desc: "1 Porsiyon (250g)", weight: 250 },
  { id: 35,  name: "Zeytinyağlı Taze Fasulye",        cals: 120, p: 4,   c: 15,   f: 6,   desc: "1 Porsiyon (200g)", weight: 200 },
  { id: 36,  name: "Karnıyarık",                      cals: 270, p: 12,  c: 15,   f: 18,  desc: "1 Adet Orta (170g)", weight: 170 },
  { id: 37,  name: "İzmir Köfte",                     cals: 350, p: 18,  c: 20,   f: 22,  desc: "1 Porsiyon (250g)", weight: 250 },
  { id: 38,  name: "Mercimek Çorbası",                cals: 140, p: 7.5, c: 20,   f: 3.2, desc: "1 Kase (250ml)", weight: 250 },
  { id: 39,  name: "Ezogelin Çorbası",                cals: 150, p: 6,   c: 22,   f: 4,   desc: "1 Kase (250ml)", weight: 250 },
  { id: 40,  name: "Tavuk Suyu Çorbası",              cals: 110, p: 8,   c: 10,   f: 4,   desc: "1 Kase (250ml)", weight: 250 },
  { id: 41,  name: "Kelle Paça Çorbası",              cals: 280, p: 20,  c: 10,   f: 18,  desc: "1 Kase (250ml)", weight: 250 },
  { id: 42,  name: "İşkembe Çorbası",                 cals: 250, p: 18,  c: 8,    f: 16,  desc: "1 Kase (250ml)", weight: 250 },
  { id: 43,  name: "Mantı (Yoğurtlu)",                cals: 450, p: 18,  c: 55,   f: 15,  desc: "1 Porsiyon (250g)", weight: 250 },
  { id: 44,  name: "Fırın Makarna (Beşamelli)",       cals: 450, p: 16,  c: 50,   f: 20,  desc: "1 Porsiyon (200g)", weight: 200 },
  { id: 45,  name: "Zeytinyağlı Yaprak Sarma",        cals: 175, p: 3,   c: 25,   f: 8,   desc: "5 Adet (75g)", weight: 75 },
  { id: 46,  name: "Etli Yaprak Sarma",               cals: 220, p: 10,  c: 20,   f: 12,  desc: "5 Adet (100g)", weight: 100 },
  { id: 47,  name: "Biber Dolması (Etli)",            cals: 180, p: 8,   c: 18,   f: 9,   desc: "1 Adet (150g)", weight: 150 },
  { id: 48,  name: "Menemen (Yağlı)",                 cals: 240, p: 12,  c: 10,   f: 16,  desc: "1 Porsiyon (150g)", weight: 150 },

  // ─── Fast Food & Sokak Lezzetleri ──────────────────
  { id: 49,  name: "Etsiz Çiğköfte Dürüm",            cals: 350, p: 7.5, c: 62,   f: 8,   desc: "Lavaşlı (150g)", weight: 150 },
  { id: 50,  name: "Etsiz Çiğköfte Porsiyon",          cals: 250, p: 5,   c: 45,   f: 5,   desc: "100g", weight: 100 },
  { id: 51,  name: "Tavuk Döner Yarım Ekmek",         cals: 480, p: 30,  c: 55,   f: 15,  desc: "Yarım Ekmek (150g)", weight: 150 },
  { id: 52,  name: "Tavuk Döner Dürüm",               cals: 380, p: 25,  c: 40,   f: 12,  desc: "Lavaşlı (100g)", weight: 100 },
  { id: 53,  name: "Et Döner Yarım Ekmek",            cals: 550, p: 35,  c: 50,   f: 25,  desc: "Yarım Ekmek (150g)", weight: 150 },
  { id: 54,  name: "Et Döner Dürüm",                  cals: 420, p: 26,  c: 40,   f: 18,  desc: "Lavaşlı (100g)", weight: 100 },
  { id: 55,  name: "Lahmacun (Orta Boy)",             cals: 220, p: 10,  c: 30,   f: 6.5, desc: "1 Adet (120g)", weight: 120 },
  { id: 56,  name: "Adana Kebap Dürüm",               cals: 450, p: 22,  c: 45,   f: 20,  desc: "Lavaşlı (150g)", weight: 150 },
  { id: 57,  name: "Urfa Kebap Dürüm",                cals: 430, p: 22,  c: 45,   f: 18,  desc: "Lavaşlı (150g)", weight: 150 },
  { id: 58,  name: "İskender Kebap",                  cals: 750, p: 35,  c: 55,   f: 40,  desc: "1 Porsiyon Tereyağlı", weight: 350 },
  { id: 59,  name: "Burger King Whopper",             cals: 660, p: 28,  c: 50,   f: 40,  desc: "1 Adet Burger", weight: 290 },
  { id: 60,  name: "Burger King Chicken Royale",      cals: 550, p: 22,  c: 52,   f: 28,  desc: "1 Adet Burger", weight: 220 },
  { id: 61,  name: "McDonalds Big Mac",               cals: 540, p: 25,  c: 46,   f: 28,  desc: "1 Adet Burger", weight: 215 },
  { id: 62,  name: "McDonalds Patates Kızartması",    cals: 340, p: 4,   c: 42,   f: 16,  desc: "Orta Boy (110g)", weight: 110 },
  { id: 63,  name: "KFC Zinger Burger",               cals: 480, p: 25,  c: 50,   f: 20,  desc: "1 Adet Burger", weight: 200 },
  { id: 64,  name: "KFC Hot Shots",                   cals: 320, p: 18,  c: 20,   f: 18,  desc: "6 Adet (120g)", weight: 120 },
  { id: 65,  name: "Dominos Bol Malzemos Pizza",      cals: 240, p: 10,  c: 26,   f: 10,  desc: "1 Dilim (100g)", weight: 100 },
  { id: 66,  name: "Margarita Pizza",                 cals: 180, p: 8,   c: 22,   f: 6,   desc: "1 Dilim (80g)", weight: 80 },
  { id: 70,  name: "Kumpir (Karışık)",                cals: 850, p: 15,  c: 90,   f: 45,  desc: "Tam Boy (450g)", weight: 450 },
  { id: 71,  name: "Balık Ekmek (Uskumru)",           cals: 450, p: 22,  c: 50,   f: 16,  desc: "Yarım Ekmek (250g)", weight: 250 },
  { id: 72,  name: "Kaşarlı Gözleme",                 cals: 480, p: 16,  c: 45,   f: 26,  desc: "1 Porsiyon (200g)", weight: 200 },
  { id: 73,  name: "Kıymalı Gözleme",                 cals: 510, p: 18,  c: 42,   f: 28,  desc: "1 Porsiyon (200g)", weight: 200 },
  { id: 74,  name: "Midye Dolma",                     cals: 15,  p: 1,   c: 2,    f: 0.5, desc: "1 Adet Orta (20g)", weight: 20 },
  { id: 75,  name: "Kıymalı Pide",                    cals: 580, p: 22,  c: 70,   f: 20,  desc: "1 Porsiyon (200g)", weight: 200 },
  { id: 76,  name: "Kaşarlı Pide",                    cals: 650, p: 24,  c: 65,   f: 30,  desc: "1 Porsiyon (200g)", weight: 200 },
  { id: 77,  name: "Su Böreği",                       cals: 420, p: 12,  c: 40,   f: 22,  desc: "1 Dilim (150g)", weight: 150 },

  // ─── Abur Cubur, Atıştırmalık & Çikolata ───────────
  { id: 78,  name: "Tadelle Çikolata",                cals: 160, p: 2.4, c: 16.5, f: 9.6, desc: "1 Paket (30g)", weight: 30 },
  { id: 79,  name: "Eti Popkek Çikolatalı",           cals: 194, p: 2.3, c: 24,   f: 9.6, desc: "1 Adet (45g)", weight: 45 },
  { id: 80,  name: "Lays Klasik Cips",                cals: 535, p: 6.5, c: 53,   f: 33,  desc: "100g", weight: 100 },
  { id: 81,  name: "Ruffles Ketçaplı Cips",           cals: 520, p: 6,   c: 52,   f: 32,  desc: "100g", weight: 100 },
  { id: 82,  name: "Doritos Taco Cips",               cals: 500, p: 7,   c: 60,   f: 25,  desc: "100g", weight: 100 },
  { id: 83,  name: "Ülker Çikolatalı Gofret",         cals: 182, p: 2.2, c: 22,   f: 9.5, desc: "1 Adet (36g)", weight: 36 },
  { id: 84,  name: "Snickers Çikolata",               cals: 240, p: 4.3, c: 30.1, f: 11.4,desc: "1 Adet (50g)", weight: 50 },
  { id: 85,  name: "Eti Karam Gurme",                 cals: 268, p: 3.5, c: 26.5, f: 16,  desc: "1 Adet (50g)", weight: 50 },
  { id: 86,  name: "Eti Burçak Yulaflı Bisküvi",      cals: 465, p: 7.3, c: 65,   f: 19.3,desc: "100g", weight: 100 },
  { id: 87,  name: "Ülker Halley",                    cals: 133, p: 1.5, c: 20,   f: 5.1, desc: "1 Adet (30g)", weight: 30 },
  { id: 88,  name: "Ülker Çubuk Kraker",              cals: 164, p: 4.4, c: 30,   f: 2.5, desc: "1 Paket (40g)", weight: 40 },
  { id: 89,  name: "Twix Çikolata",                   cals: 248, p: 2.4, c: 32,   f: 12,  desc: "1 Adet (50g)", weight: 50 },
  { id: 90,  name: "Eti Cin Portakallı",              cals: 115, p: 1.2, c: 18,   f: 4,   desc: "1 Adet (25g)", weight: 25 },
  { id: 91,  name: "Eti Puf Kakaolu",                 cals: 78,  p: 1,   c: 13,   f: 2.3, desc: "1 Adet (18g)", weight: 18 },
  { id: 92,  name: "Eti Crax Çubuk Kraker",           cals: 215, p: 5.5, c: 35,   f: 5,   desc: "1 Paket (50g)", weight: 50 },
  { id: 93,  name: "Ülker Çizi Peynirli",             cals: 188, p: 3.5, c: 24,   f: 8.5, desc: "1 Paket (40g)", weight: 40 },
  { id: 94,  name: "Biskrem Kakaolu",                 cals: 480, p: 5.5, c: 65,   f: 22,  desc: "100g", weight: 100 },
  { id: 95,  name: "Çerezza Peynirli Cips",           cals: 490, p: 5,   c: 62,   f: 24,  desc: "100g", weight: 100 },
  { id: 96,  name: "Eti Hoşbeş Fındıklı",             cals: 505, p: 6.5, c: 65,   f: 24,  desc: "100g", weight: 100 },
  { id: 97,  name: "Ülker Dido Çikolata",             cals: 185, p: 2.5, c: 21,   f: 10,  desc: "1 Adet (35g)", weight: 35 },
  { id: 98,  name: "Albeni Çikolata",                 cals: 195, p: 2,   c: 26,   f: 9,   desc: "1 Adet (40g)", weight: 40 },
  { id: 99,  name: "Metro Çikolata",                  cals: 165, p: 1.5, c: 26,   f: 6,   desc: "1 Adet (36g)", weight: 36 },
  { id: 100, name: "Toblerone Çikolata",              cals: 525, p: 5.4, c: 60,   f: 29,  desc: "100g", weight: 100 },
  { id: 101, name: "Oreo Bisküvi",                    cals: 480, p: 5,   c: 68,   f: 21,  desc: "100g", weight: 100 },
  { id: 102, name: "Milka Çikolata (Alp Sütü)",        cals: 530, p: 6,   c: 59,   f: 29,  desc: "100g", weight: 100 },
  { id: 103, name: "Nutella Çikolata Ezmesi",         cals: 80,  p: 1,   c: 8.5,  f: 4.5, desc: "1 Yemek Kaşığı (15g)", weight: 15 },
  { id: 104, name: "Torku Banada Çikolata",           cals: 530, p: 6,   c: 58,   f: 30,  desc: "100g", weight: 100 },

  // ─── Meyveler & Sebzeler ───────────────────────────
  { id: 105, name: "Muz",                             cals: 105, p: 1.3, c: 27,   f: 0.3, desc: "1 Orta Boy (120g)", weight: 120 },
  { id: 106, name: "Elma",                            cals: 95,  p: 0.5, c: 25,   f: 0.3, desc: "1 Orta Boy (150g)", weight: 150 },
  { id: 107, name: "Portakal",                        cals: 60,  p: 1.2, c: 15,   f: 0.2, desc: "1 Orta Boy (130g)", weight: 130 },
  { id: 108, name: "Domates",                         cals: 22,  p: 1.1, c: 4.8,  f: 0.2, desc: "1 Orta Boy (120g)", weight: 120 },
  { id: 109, name: "Salatalık",                       cals: 16,  p: 0.7, c: 3.8,  f: 0.1, desc: "1 Orta Boy (120g)", weight: 120 },
  { id: 110, name: "Haşlanmış Patates",               cals: 87,  p: 1.9, c: 20,   f: 0.1, desc: "100g", weight: 100 },
  { id: 111, name: "Çiğ Ispanak",                     cals: 23,  p: 2.9, c: 3.6,  f: 0.4, desc: "100g", weight: 100 },
  { id: 112, name: "Brokoli (Haşlanmış)",             cals: 35,  p: 2.4, c: 7,    f: 0.4, desc: "100g", weight: 100 },
  { id: 113, name: "Ceviz İçi",                       cals: 654, p: 15,  c: 14,   f: 65,  desc: "100g", weight: 100 },
  { id: 114, name: "Çiğ Badem",                       cals: 575, p: 21,  c: 22,   f: 49,  desc: "100g", weight: 100 },
  { id: 115, name: "Kavrulmuş Fındık",                cals: 628, p: 15,  c: 17,   f: 61,  desc: "100g", weight: 100 },

  // ─── Tatlılar ──────────────────────────────────────
  { id: 116, name: "Fıstıklı Baklava",                cals: 280, p: 4,   c: 32,   f: 15,  desc: "1 Dilim (45g)", weight: 45 },
  { id: 117, name: "Cevizli Baklava (3 Dilim)",       cals: 420, p: 5,   c: 52,   f: 22,  desc: "1 Porsiyon (120g)", weight: 120 },
  { id: 118, name: "Soğuk Baklava (3 Dilim)",         cals: 480, p: 8,   c: 50,   f: 28,  desc: "1 Porsiyon (120g)", weight: 120 },
  { id: 119, name: "Künefe (Şerbetli)",               cals: 600, p: 12,  c: 65,   f: 32,  desc: "1 Porsiyon (150g)", weight: 150 },
  { id: 120, name: "Profiterol",                      cals: 420, p: 7,   c: 50,   f: 22,  desc: "1 Porsiyon (180g)", weight: 180 },
  { id: 121, name: "Magnolia (Muzlu/Çilekli)",        cals: 380, p: 5,   c: 45,   f: 20,  desc: "1 Kase (200g)", weight: 200 },
  { id: 122, name: "Trileçe (Karamelli)",             cals: 350, p: 8,   c: 45,   f: 14,  desc: "1 Dilim (150g)", weight: 150 },
  { id: 123, name: "Waffle (Bol Malzemeli)",          cals: 850, p: 12,  c: 110,  f: 35,  desc: "1 Adet (300g)", weight: 300 },
  { id: 124, name: "San Sebastian Cheesecake",        cals: 480, p: 7,   c: 40,   f: 32,  desc: "1 Dilim (150g)", weight: 150 },
  { id: 125, name: "Tiramisu",                        cals: 380, p: 6,   c: 42,   f: 20,  desc: "1 Dilim (150g)", weight: 150 },
  { id: 126, name: "Maraş Dondurması",                cals: 210, p: 5,   c: 25,   f: 10,  desc: "2 Top (100g)", weight: 100 },
  { id: 127, name: "Magnum Klasik dondurma",          cals: 260, p: 3,   c: 25,   f: 16,  desc: "1 Adet", weight: 86 },

  // ─── İçecekler & Kahveler ──────────────────────────
  { id: 128, name: "Coca Cola (Kutu)",                cals: 140, p: 0,   c: 35,   f: 0,   desc: "1 Kutu (330ml)", weight: 330 },
  { id: 129, name: "Coca Cola Zero (Kutu)",           cals: 1,   p: 0,   c: 0,    f: 0,   desc: "1 Kutu (330ml)", weight: 330 },
  { id: 130, name: "Ayran",                           cals: 75,  p: 4,   c: 6,    f: 3.5, desc: "1 Bardak (200ml)", weight: 200 },
  { id: 131, name: "Red Bull",                        cals: 115, p: 0,   c: 27,   f: 0,   desc: "1 Kutu (250ml)", weight: 250 },
  { id: 132, name: "Red Bull Şekersiz",               cals: 5,   p: 0,   c: 0,    f: 0,   desc: "1 Kutu (250ml)", weight: 250 },
  { id: 133, name: "Filtre Kahve (Sade)",             cals: 5,   p: 0.5, c: 1,    f: 0,   desc: "Orta Boy (350ml)", weight: 350 },
  { id: 134, name: "Americano",                       cals: 15,  p: 1,   c: 2,    f: 0,   desc: "Orta Boy (350ml)", weight: 350 },
  { id: 135, name: "Espresso (Double Shot)",          cals: 10,  p: 0.4, c: 2,    f: 0,   desc: "2 Shot (60ml)", weight: 60 },
  { id: 136, name: "Caffe Latte",                     cals: 150, p: 8,   c: 14,   f: 7,   desc: "Orta Boy (350ml)", weight: 350 },
  { id: 137, name: "Cappuccino",                      cals: 110, p: 6,   c: 10,   f: 5,   desc: "Orta Boy (350ml)", weight: 350 },
  { id: 138, name: "Caramel Macchiato",               cals: 200, p: 8,   c: 25,   f: 7,   desc: "Orta Boy (350ml)", weight: 350 },
  { id: 139, name: "White Chocolate Mocha",           cals: 340, p: 10,  c: 40,   f: 15,  desc: "Orta Boy (350ml)", weight: 350 },
  { id: 140, name: "Iced Caffe Latte",                cals: 130, p: 7,   c: 12,   f: 6,   desc: "Orta Boy (350ml)", weight: 350 },
  { id: 141, name: "Cool Lime (Refresha)",            cals: 45,  p: 0,   c: 11,   f: 0,   desc: "Orta Boy (350ml)", weight: 350 },
  { id: 142, name: "Sahlep (Tarçınlı)",                cals: 250, p: 6,   c: 45,   f: 5,   desc: "1 Kupa (250ml)", weight: 250 },

  // ─── Dünya Lezzetleri ──────────────────────────────
  { id: 143, name: "Klasik Hamburger",                cals: 420, p: 20,  c: 32,   f: 22,  desc: "1 Porsiyon (150g)", weight: 150 },
  { id: 144, name: "Lasagna (Kıymalı)",                cals: 550, p: 25,  c: 40,   f: 30,  desc: "1 Porsiyon (300g)", weight: 300 },
  { id: 145, name: "Sushi California Roll",           cals: 280, p: 8,   c: 45,   f: 7,   desc: "6 Parça (180g)", weight: 180 },
  { id: 146, name: "Falafel (Kızarmış)",               cals: 200, p: 8,   c: 20,   f: 10,  desc: "3 Adet (60g)", weight: 60 },
  { id: 147, name: "Humus (Zeytinyağlı)",              cals: 220, p: 7,   c: 15,   f: 15,  desc: "100g", weight: 100 },
  { id: 148, name: "Poutine (Kanada)",                cals: 750, p: 20,  c: 80,   f: 40,  desc: "1 Porsiyon (350g)", weight: 350 },
  { id: 149, name: "Khachapuri (Acaruli)",            cals: 750, p: 30,  c: 70,   f: 35,  desc: "Gürcü Pidesi (300g)", weight: 300 },
  { id: 150, name: "Bibimbap (Kore)",                 cals: 450, p: 18,  c: 70,   f: 12,  desc: "1 Porsiyon (350g)", weight: 350 },
  { id: 151, name: "Asado (Arjantin)",                cals: 600, p: 45,  c: 0,    f: 45,  desc: "1 Porsiyon (150g)", weight: 150 },
  { id: 152, name: "Köttbullar (İsveç Köftesi)",       cals: 400, p: 20,  c: 25,   f: 24,  desc: "1 Porsiyon (250g)", weight: 250 }
];

/** Yemek arama — Türkçe karakter destekli */
function searchFood(query) {
  if (!query || query.trim().length < 2) return [];
  const normalized = query.toLowerCase().trim();
  const dbResults = FOOD_DATABASE.filter(food => food.name.toLowerCase().includes(normalized));
  
  // Kullanıcının kendi eklediği yemeklerden de ara
  let customResults = [];
  try {
    const state = getState();
    if (state && state.customFoods) {
      customResults = state.customFoods.filter(food => food.name.toLowerCase().includes(normalized));
    }
  } catch (e) {
    console.warn("Aramada özel yemekler taranırken hata oluştu:", e);
  }
  
  return [...dbResults, ...customResults];
}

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
