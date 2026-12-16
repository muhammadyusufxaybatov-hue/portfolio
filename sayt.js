(() => {
  document.documentElement.classList.add("js");
  const $ = (id) => document.getElementById(id);
  const harakatsiz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  /* ---------- Video oynasi ---------- */
  const ekran = $("ekran"), joy = $("ekran-joy");
  const youtubeId = (url) => (url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/) || [])[1];

  function ochish(ish) {
    const video = (ish.video || "").trim();
    const yt = youtubeId(video);
    const fayl = /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(video);

    // Instagram, TikTok va boshqa havolalar yangi oynada ochiladi
    if (video && !yt && !fayl) {
      window.open(video, "_blank", "noopener");
      return;
    }

    let n;
    if (yt) {
      n = el("iframe");
      n.src = `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`;
      n.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
      n.title = ish.nomi;
    } else if (fayl) {
      n = el("video");
      n.src = video;
      n.poster = ish.rasm;
      n.controls = n.autoplay = n.playsInline = true;
      // Tik video (Reels) bo'lsa, oyna videoga moslab torayadi
      n.addEventListener("loadedmetadata", () => ekran.classList.toggle("tik", n.videoHeight > n.videoWidth));
    } else {
      n = el("img");
      n.src = ish.rasm;
      n.alt = ish.nomi;
    }
    ekran.classList.remove("tik");
    joy.replaceChildren(n);
    $("ekran-nomi").textContent = ish.nomi;
    $("ekran-izoh").textContent = video ? ish.izoh : "Video tez orada qo‘yiladi";
    ekran.showModal();
  }
  ekran.addEventListener("close", () => {
    if (ekran.open) return; // yopilgandan so'ng darrov boshqa ish ochilgan bo'lsa, tegmaymiz
    joy.replaceChildren();
    ekran.classList.remove("tik");
  });

  /* ---------- Ishlar ---------- */
  const IJRO = '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5 2.300v15.400a1 1 0 0 0 1.500.9l12.600-7.700a1 1 0 0 0 0-1.800L6.500 1.400A1 1 0 0 0 5 2.300Z"/></svg>';
  const karta = (ish) => {
    const b = el("button", "karta");
    b.type = "button";
    const r = el("img");
    r.src = ish.rasm;
    r.alt = "";
    r.loading = "lazy";
    const m = el("span", "karta-matn"), t = el("span"), i = el("span", "ijro");
    t.append(el("b", "", ish.nomi), el("small", "", ish.izoh));
    i.innerHTML = IJRO;
    m.append(t, i);
    b.append(r, m);
    b.addEventListener("click", () => ochish(ish));

    // Sichqoncha ustiga kelganda kartada video jim o'ynaydi
    if (ish.parcha && matchMedia("(hover: hover)").matches && !harakatsiz) {
      let v;
      b.addEventListener("pointerenter", () => {
        if (!v) {
          v = el("video");
          v.muted = v.loop = v.playsInline = true;
          v.preload = "none";
          v.src = ish.parcha;
          r.after(v);
        }
        v.play().then(() => b.classList.add("jonli")).catch(() => {});
      });
      b.addEventListener("pointerleave", () => {
        b.classList.remove("jonli");
        if (v) v.pause();
      });
    }
    return b;
  };
  const [birinchi, ...qolgan] = SAYT.ishlar;
  const qator = el("div", "galereya-qator");
  qator.append(...qolgan.map(karta));
  if (birinchi) $("galereya").append(karta(birinchi), qator);

  /* ---------- Dasturlar va fikrlar ---------- */
  $("dasturlar").append(...SAYT.dasturlar.map((d) => el("li", "", d)));

  if (SAYT.fikrlarniKorsat && SAYT.fikrlar.length) {
    $("fikrlar").hidden = false;
    $("fikr-qator").append(...SAYT.fikrlar.map((f) => {
      const k = el("figure", "fikr"), c = el("figcaption");
      c.append(el("b", "", f.ism), el("small", "", f.biznes));
      k.append(el("blockquote", "", f.matn), c);
      return k;
    }));
  }

  /* ---------- Aloqa ---------- */
  const toza = (s) => (s || "").trim().replace(/^@/, "");
  const tg = toza(SAYT.telegram), ig = toza(SAYT.instagram);
  const tel = (SAYT.telefon || "").trim(), email = (SAYT.email || "").trim();
  const tgHavola = `https://t.me/${encodeURIComponent(tg)}`;

  // Hech biri to'ldirilmagan bo'lsa namuna ko'rinadi; aks holda bo'sh qatorlar yashiriladi
  const birortasiBor = Boolean(tg || ig || tel || email);
  for (const [nom, qiymat, namuna, havola] of [
    ["Telegram", tg && `@${tg}`, "@username", "#murojaat"],
    ["Instagram", ig && `@${ig}`, "@username", `https://www.instagram.com/${encodeURIComponent(ig)}/`],
    ["Telefon", tel, "+998 00 000 00 00", `tel:${tel.replace(/[^\d+]/g, "")}`],
    ["Email", email, "pochta@manzil.uz", `mailto:${email}`],
  ]) {
    if (!qiymat && birortasiBor) continue;
    const d = el("div"), dd = el("dd");
    if (qiymat) {
      const a = el("a", "", qiymat);
      a.href = havola;
      if (havola.startsWith("https")) { a.target = "_blank"; a.rel = "noopener"; }
      if (havola === "#murojaat") a.addEventListener("click", (e) => formagaOt(e));
      dd.append(a);
    } else {
      dd.textContent = namuna;
    }
    d.append(el("dt", "", nom), dd);
    $("aloqa-yollari").append(d);
  }
  const tezTg = $("tezkor-tg"), tezIg = $("tezkor-ig");
  if (tg) { tezTg.hidden = false; }

  /* ---------- Murojaat formasi: ism-familiya bilan Telegramga ---------- */
  const forma = $("murojaat"), xato = $("murojaat-xato");
  const formagaOt = (e) => {
    e.preventDefault();
    forma.scrollIntoView({ behavior: harakatsiz ? "auto" : "smooth", block: "center" });
    setTimeout(() => forma.elements.ism.focus({ preventScroll: true }), harakatsiz ? 0 : 600);
  };
  // Saytdagi barcha "Telegramda yozish" tugmalari avval formaga olib keladi
  for (const a of [...document.querySelectorAll("[data-telegram]"), tezTg]) {
    a.href = "#murojaat";
    a.removeAttribute("target");
    a.addEventListener("click", formagaOt);
  }
  forma.addEventListener("input", (e) => {
    e.target.removeAttribute("aria-invalid");
    xato.hidden = true;
  });
  forma.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = (n) => forma.elements[n].value.trim().replace(/\s+/g, " ");
    const bosh = ["ism", "familiya"].filter((n) => q(n).length < 2);
    for (const n of bosh) forma.elements[n].setAttribute("aria-invalid", "true");
    if (bosh.length) {
      xato.textContent = "Iltimos, ism va familiyangizni yozing.";
      xato.hidden = false;
      forma.elements[bosh[0]].focus();
      return;
    }
    xato.hidden = true;
    forma.querySelectorAll("[aria-invalid]").forEach((n) => n.removeAttribute("aria-invalid"));
    const qatorlar = [
      "Assalomu alaykum, Muhammad Yusuf!",
      `Ismim: ${q("ism")} ${q("familiya")}`,
      q("telefon") && `Telefon: ${q("telefon")}`,
      q("xabar") && `Kerakli video: ${forma.elements.xabar.value.trim()}`,
      "(Saytingiz orqali yozyapman)",
    ].filter(Boolean);
    const matn = qatorlar.join("\n");
    navigator.clipboard?.writeText(matn).catch(() => {});
    window.open(`${tgHavola}?text=${encodeURIComponent(matn)}`, "_blank", "noopener");
  });
  if (ig) { tezIg.href = `https://www.instagram.com/${encodeURIComponent(ig)}/`; tezIg.hidden = false; }

  $("yil").textContent = new Date().getFullYear();

  /* ---------- Telefon menyusi ---------- */
  const panel = $("panel");
  document.querySelector(".menyu-och").addEventListener("click", () => panel.showModal());
  panel.querySelector("nav").addEventListener("click", (e) => {
    if (e.target.closest("a")) panel.close();
  });
  for (const d of [panel, ekran]) {
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  }

  /* ---------- Bosh ekran showreel ---------- */
  const reel = $("showreel");
  if (harakatsiz && reel) { reel.removeAttribute("autoplay"); reel.pause(); }

  /* ---------- Silliq paydo bo'lish ---------- */
  const guruhlar = [".karta", ".xizmat-royxat li", ".bosqichlar li", ".men > *", ".aloqa-bosh", ".aloqa-yollari > div", ".bolim > h2", ".bolim-izoh", ".xizmat-bosh > *", ".jarayon h2"];
  for (const g of guruhlar) {
    document.querySelectorAll(g).forEach((n, i) => {
      n.classList.add("kotar");
      n.style.setProperty("--kech", `${Math.min(i, 4) * 0.08}s`);
    });
  }
  document.querySelectorAll(".nega-qator li").forEach((n, i) => n.style.setProperty("--kech", `${i * 0.1}s`));
  if ("IntersectionObserver" in window) {
    const kuzat = new IntersectionObserver((yozuvlar) => {
      for (const y of yozuvlar) if (y.isIntersecting) { y.target.classList.add("korindi"); kuzat.unobserve(y.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".kotar").forEach((n) => kuzat.observe(n));
  } else {
    document.querySelectorAll(".kotar").forEach((n) => n.classList.add("korindi"));
  }

  /* ---------- Video chizig'i: 00:03 dan 00:30 gacha ---------- */
  const surgich = $("surgich"), vaqt = $("vaqt"), bosqich = document.querySelector(".bosqichlar");
  const BOSH = 3, OXIR = 30;
  const balandlik = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);

  function chizish() {
    const p = Math.min(1, Math.max(0, scrollY / balandlik()));
    const s = BOSH + p * (OXIR - BOSH);
    const matn = `00:${String(Math.round(s)).padStart(2, "0")}`;
    surgich.value = (s / OXIR) * 1000;
    surgich.style.setProperty("--p", `${(s / OXIR) * 100}%`);
    surgich.setAttribute("aria-valuetext", matn);
    vaqt.textContent = matn;

    const r = bosqich.getBoundingClientRect();
    const u = (innerHeight * 0.82 - r.top) / (innerHeight * 0.45);
    bosqich.style.setProperty("--ulush", Math.min(1, Math.max(0, u)));
  }
  let navbat = false;
  const sorov = () => {
    if (navbat) return;
    navbat = true;
    requestAnimationFrame(() => { navbat = false; chizish(); });
  };
  addEventListener("scroll", sorov, { passive: true });
  addEventListener("resize", sorov);
  addEventListener("load", chizish);
  surgich.addEventListener("input", () => {
    const s = (surgich.value / 1000) * OXIR;
    const p = Math.max(0, (s - BOSH) / (OXIR - BOSH));
    scrollTo({ top: p * balandlik(), behavior: "instant" });
    sorov();
  });
  chizish();
})();
