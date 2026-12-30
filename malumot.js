/*
  SAYT MA'LUMOTLARI
  Faqat shu faylni o'zgartirasiz. Qo'shtirnoq "..." ichidagi matnni almashtiring,
  faylni saqlang va saytni yangilang (F5).
*/

const SAYT = {

  // Aloqa. Bo'sh qoldirilsa, saytda namuna ko'rinadi va bosilmaydi.
  telegram:  "Muhammad4264",   // masalan: "muhammadyusuf"  (@ belgisisiz)
  instagram: "muhammad_4264_",   // masalan: "muhammadyusuf"  (@ belgisisiz)
  youtube:   "https://www.youtube.com/@MuhammadyusufXaybatov",          // to'liq havola
  facebook:  "https://www.facebook.com/profile.php?id=61597250071069",  // to'liq havola
  telefon:   "+998 93 536 42 64",   // masalan: "+998 90 123 45 67"
  email:     "muhammadyusufxaybatov@gmail.com",

  // Ishlar. Birinchisi eng katta bo'lib chiqadi.
  // rasm:  "rasmlar" papkasidagi fayl
  // video: "videolar/1.mp4", YouTube havolasi yoki Instagram havolasi
  // parcha: sichqoncha ustiga kelganda kartada jim o'ynaydigan qisqa video
  ishlar: [
    { nomi: "Kachal Polvon qaytdi", izoh: "Ziyo Fest uchun qisqa film · ssenariy, rejissura, montaj", rasm: "rasmlar/kachal-polvon.webp?v=2", video: "videolar/kachal-polvon.mp4", parcha: "videolar/parcha-kachal.mp4",
      en: { nomi: "Kachal Polvon Returns", izoh: "Short film for Ziyo Fest · script, directing, editing" } },
    { nomi: "Imzo Glass",           izoh: "Reklama Reels · 1 daqiqa",                                rasm: "rasmlar/imzo-glass.webp",   video: "videolar/imzo-glass.mp4",    parcha: "videolar/parcha-imzo.mp4",
      en: { nomi: "Imzo Glass", izoh: "Ad Reels · 1 minute" } },
    { nomi: "Keyin", izoh: "Qisqa AI kino · 1 daqiqa", rasm: "rasmlar/keyin.webp", video: "videolar/keyin.mp4?v=2", parcha: "videolar/parcha-keyin.mp4",
      en: { nomi: "Later", izoh: "AI short film · 1 minute" } },
    { nomi: "Palov", izoh: "AI reklama namunasi · 13 soniya", rasm: "rasmlar/palov.webp", video: "videolar/palov.mp4?v=2", parcha: "videolar/parcha-palov.mp4",
      en: { nomi: "Plov", izoh: "Sample AI ad · 13 seconds" } },
    { nomi: "Finjondagi bo'ron", izoh: "AI reklama namunasi · 12 soniya", rasm: "rasmlar/reklama-qahva.webp", video: "videolar/reklama-qahva.mp4", parcha: "videolar/parcha-reklama-qahva.mp4",
      en: { nomi: "Storm in a Cup", izoh: "Sample AI ad · 12 seconds" } },
    { nomi: "Bugun hech kim kirmadi", izoh: "Qisqa AI hikoya · 13 soniya", rasm: "rasmlar/hikoya-dokon.webp", video: "videolar/hikoya-dokon.mp4", parcha: "videolar/parcha-hikoya-dokon.mp4",
      en: { nomi: "Nobody Came Today", izoh: "Short AI story · 13 seconds" } },
    { nomi: "Tort rasmidagi 3 ta xato", izoh: "Foydali maslahat · 13 soniya", rasm: "rasmlar/maslahat-tort.webp", video: "videolar/maslahat-tort.mp4", parcha: "videolar/parcha-maslahat-tort.mp4",
      en: { nomi: "3 Photo Mistakes", izoh: "Useful tip · 13 seconds" } },
    { nomi: "Band!", izoh: "Oilaviy AI multfilm · 15 soniya", rasm: "rasmlar/band-2027.webp", video: "videolar/band-2027.mp4", parcha: "videolar/parcha-band-2027.mp4",
      en: { nomi: "Taken!", izoh: "AI family cartoon · 15 seconds" } },
    { nomi: "Shirr!", izoh: "Oilaviy AI multfilm · 23 soniya", rasm: "rasmlar/shirr.webp", video: "videolar/shirr.mp4", parcha: "videolar/parcha-shirr.mp4",
      en: { nomi: "Crinkle!", izoh: "AI family cartoon · 23 seconds" } },
    { nomi: "Mana senga!", izoh: "Oilaviy AI multfilm · 22 soniya", rasm: "rasmlar/mana-senga.webp", video: "videolar/mana-senga.mp4", parcha: "videolar/parcha-mana-senga.mp4",
      en: { nomi: "Take That!", izoh: "AI family cartoon · 22 seconds" } },
    { nomi: "Hom g'ishtdan shinam uygacha", izoh: "Uy uchun 3D dizayn loyihasi · 30 soniya", rasm: "rasmlar/uy-3d-dizayn.webp", video: "videolar/uy-3d-dizayn.mp4", parcha: "videolar/parcha-uy-3d-dizayn.mp4",
      en: { nomi: "From Bare Brick to Cozy Home", izoh: "3D home design project · 30 seconds" } },
    { nomi: "Yiqildim!", izoh: "Oilaviy AI multfilm · 21 soniya", rasm: "rasmlar/yiqildim.webp", video: "videolar/yiqildim.mp4", parcha: "videolar/parcha-yiqildim.mp4",
      en: { nomi: "I Fell!", izoh: "AI family cartoon · 21 seconds" } },
    { nomi: "Oddiy videodan reklama", izoh: "Uy Bozor uchun montaj · asl va keyin · 19 soniya", rasm: "rasmlar/uybozor-montaj.webp", video: "videolar/uybozor-montaj.mp4", parcha: "videolar/parcha-uybozor-montaj.mp4",
      en: { nomi: "From Raw Clip to Ad", izoh: "Editing for Uy Bozor · before and after · 19 seconds" } },
    { nomi: "Meniki!", izoh: "Oilaviy AI multfilm · 16 soniya", rasm: "rasmlar/meniki.webp", video: "videolar/meniki.mp4", parcha: "videolar/parcha-meniki.mp4",
      en: { nomi: "Mine!", izoh: "AI family cartoon · 16 seconds" } },
    { nomi: "Charchoq", izoh: "Oilaviy AI multfilm · 20 soniya", rasm: "rasmlar/charchoq.webp", video: "videolar/charchoq.mp4", parcha: "videolar/parcha-charchoq.mp4",
      en: { nomi: "Tired", izoh: "AI family cartoon · 20 seconds" } },
    { nomi: "Jimjitlik", izoh: "Oilaviy AI multfilm · 14 soniya", rasm: "rasmlar/jimjitlik.webp", video: "videolar/jimjitlik.mp4", parcha: "videolar/parcha-jimjitlik.mp4",
      en: { nomi: "Silence", izoh: "AI family cartoon · 14 seconds" } },
    { nomi: "Tush", izoh: "Tarixiy AI qisqa film · 69 soniya", rasm: "rasmlar/tush.webp", video: "videolar/tush.mp4", parcha: "videolar/parcha-tush.mp4",
      en: { nomi: "The Dream", izoh: "Historical AI short film · 69 seconds" } },
    { nomi: "Yer", izoh: "Tabiat haqida AI film · 56 soniya", rasm: "rasmlar/yer.webp", video: "videolar/yer.mp4", parcha: "videolar/parcha-yer.mp4",
      en: { nomi: "Earth", izoh: "AI film about nature · 56 seconds" } },
    { nomi: "Qanot", izoh: "AI motivatsion film · 22 soniya", rasm: "rasmlar/qanot.webp", video: "videolar/qanot.mp4", parcha: "videolar/parcha-qanot.mp4",
      en: { nomi: "Wing", izoh: "AI motivational film · 22 seconds" } },
    { nomi: "Imzo Glass: zavod tarixi", izoh: "AI reklama Reels · 1 daqiqa", rasm: "rasmlar/imzo-zavod.webp", video: "videolar/imzo-zavod.mp4", parcha: "videolar/parcha-imzo-zavod.mp4",
      en: { nomi: "Imzo Glass: Factory Story", izoh: "AI ad Reels · 1 minute" } },
    { nomi: "Jonli reklama posteri", izoh: "Imzo Glass uchun · 10 soniya", rasm: "rasmlar/imzo-poster.webp", video: "videolar/imzo-poster.mp4", parcha: "videolar/parcha-imzo-poster.mp4",
      en: { nomi: "Living Ad Poster", izoh: "For Imzo Glass · 10 seconds" } },
    { nomi: "Hamkorlarga rahmat", izoh: "Imzo Glass uchun AI murojaat · 8 soniya", rasm: "rasmlar/imzo-rahmat.webp", video: "videolar/imzo-rahmat.mp4", parcha: "videolar/parcha-imzo-rahmat.mp4",
      en: { nomi: "Thank You, Partners", izoh: "AI address for Imzo Glass · 8 seconds" } },
    { nomi: "Uchib ketgan kepka", izoh: "AI multfilm · 10 soniya", rasm: "rasmlar/kepka.webp", video: "videolar/kepka.mp4", parcha: "videolar/parcha-kepka.mp4",
      en: { nomi: "The Runaway Cap", izoh: "AI cartoon · 10 seconds" } },
    { nomi: "Sehrli o'rmon", izoh: "AI multfilm · 10 soniya", rasm: "rasmlar/sehrli-ormon.webp", video: "videolar/sehrli-ormon.mp4", parcha: "videolar/parcha-sehrli-ormon.mp4",
      en: { nomi: "Magic Forest", izoh: "AI cartoon · 10 seconds" } },
    { nomi: "Orzu qilgan hayotim", izoh: "AI Reels · 10 soniya", rasm: "rasmlar/orzu.webp", video: "videolar/orzu.mp4", parcha: "videolar/parcha-orzu.mp4",
      en: { nomi: "The Life I Dreamed Of", izoh: "AI Reels · 10 seconds" } },
    { nomi: "Tekshiruv bor!", izoh: "Hazil AI sahna · 4 soniya", rasm: "rasmlar/tekshiruv-bor.webp", video: "videolar/tekshiruv-bor.mp4", parcha: "videolar/parcha-tekshiruv-bor.mp4",
      en: { nomi: "Inspection!", izoh: "Funny AI scene · 4 seconds" } },
  ],

  // Paketlar va narxlar. Narxni o'zgartirish uchun "narx" ni almashtiring.
  // tavsiya: true bo'lgan paket ajratib ko'rsatiladi. en: inglizcha versiya uchun.
  paketlar: [
    {
      nomi: "Start", narx: "300 ming so'mdan", davr: "1 ta video",
      izoh: "Bitta mahsulot yoki xizmat uchun",
      bandlar: ["15 soniyalik AI-reklama", "Ssenariy, ovoz va montaj", "1 marta tuzatish"],
      en: { narx: "from 300,000 UZS", davr: "1 video", izoh: "For one product or service", bandlar: ["15-second AI ad", "Script, sound and editing", "1 round of edits"] },
    },
    {
      nomi: "Biznes", narx: "600 ming so'mdan", davr: "2 ta video", tavsiya: true,
      izoh: "Mijoz jalb qilishni boshlagan biznes uchun",
      bandlar: ["2 ta AI-reklama yoki Reels", "Har biriga muqova va post matni", "2 martadan tuzatish"],
      en: { nomi: "Business", narx: "from 600,000 UZS", davr: "2 videos", izoh: "For businesses starting to attract clients", bandlar: ["2 AI ads or Reels", "Cover and caption for each", "2 rounds of edits each"] },
    },
    {
      nomi: "Premium", narx: "900 ming so'mdan", davr: "4 ta video",
      izoh: "Sahifasi bir oy yangilanib turishi kerak bo'lganlar uchun",
      bandlar: ["4 ta AI-reklama yoki Reels", "Muqova va post matnlari", "1 oylik joylash rejasi", "2 martadan tuzatish"],
      en: { narx: "from 900,000 UZS", davr: "4 videos", izoh: "For pages that need a month of fresh content", bandlar: ["4 AI ads or Reels", "Covers and captions", "1-month posting plan", "2 rounds of edits each"] },
    },
  ],

  // Ishlatmaydigan dasturingizni o'chiring.
  dasturlar: ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut", "Photoshop"],

  // Mijozlar fikri. Bo'limni yashirish uchun: fikrlarniKorsat: false
  fikrlarniKorsat: false,
  fikrlar: [
    { matn: "Birinchi mijozingizning haqiqiy fikri shu yerda turadi.", ism: "Mijoz ismi", biznes: "Biznes nomi" },
    { matn: "Videodan keyin nima o‘zgargani haqida bir-ikki gap.",     ism: "Mijoz ismi", biznes: "Biznes nomi" },
    { matn: "Muddat va muomala haqida bir-ikki gap.",                  ism: "Mijoz ismi", biznes: "Biznes nomi" },
  ],
};
