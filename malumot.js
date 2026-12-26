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
  ],

  // Paketlar va narxlar. Narxni o'zgartirish uchun "narx" ni almashtiring.
  // tavsiya: true bo'lgan paket ajratib ko'rsatiladi. en: inglizcha versiya uchun.
  paketlar: [
    {
      nomi: "Start", narx: "300$", davr: "oyiga",
      izoh: "Endi boshlayotgan biznes uchun",
      bandlar: ["4 ta Reels: montaj va subtitr", "Musiqa va ovoz", "Instagram va TikTok uchun tayyor fayl"],
      en: { narx: "$300", davr: "month", izoh: "For businesses just getting started", bandlar: ["4 Reels: editing and subtitles", "Music and sound", "Ready files for Instagram and TikTok"] },
    },
    {
      nomi: "Biznes", narx: "800$", davr: "oyiga", tavsiya: true,
      izoh: "Sahifasi har hafta yangilanib turishi kerak bo'lganlar uchun",
      bandlar: ["10 ta Reels", "Kontent-reja va ssenariy", "Post matni va joylash", "Oyiga 1 marta syomka"],
      en: { nomi: "Business", narx: "$800", davr: "month", izoh: "For brands that need fresh content every week", bandlar: ["10 Reels", "Content plan and scripts", "Captions and posting", "1 filming day per month"] },
    },
    {
      nomi: "Premium", narx: "1500$ dan", davr: "bir loyiha",
      izoh: "Brendingizni eslab qoladigan kino-reklama",
      bandlar: ["AI kino-reklama, 30–90 soniya", "Ssenariy, rejissura va montaj", "Musiqa va ovoz dizayni", "3 format: 16:9, 9:16, 1:1"],
      en: { narx: "from $1,500", davr: "project", izoh: "A cinematic ad people remember", bandlar: ["AI cinematic ad, 30–90 seconds", "Script, directing and editing", "Music and sound design", "3 formats: 16:9, 9:16, 1:1"] },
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
