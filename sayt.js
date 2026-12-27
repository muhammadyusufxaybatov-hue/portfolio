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

  /* ---------- Til: o'zbekcha (asosiy) va inglizcha ---------- */
  const EN = {
    otish: "Skip to content",
    m1: "Work", m2: "Services", m5: "Pricing", m3: "About", m4: "Contact", boglan: "Contact me",
    belgi: "AI cinematic ads · Reels · SMM · 3D design · Tashkent",
    h1a: "I hook viewers", h1b: "in the first", h1c: "3 seconds",
    kirish: "Cinematic ads and Reels for your business. I use AI to work fast, and the result looks like a big-budget film.",
    tgyoz: "Message on Telegram", narxkor: "See pricing",
    ishh: "Selected work", ishiz: "Click to watch with sound.",
    nimah: "What I do",
    x1: "Reels editing", x2: "Filming", x3: "Social media", x4: "Content ideas", x5: "3D design",
    n1h: "The first 3 seconds", n1p: "People skip a video within 3 seconds. I open every video to win those 3 seconds.",
    n2h: "One person, everything", n2p: "Idea, script, filming, editing and posting. No need to hire several people — you talk to one.",
    n3h: "Cinema quality", n3p: "I combine AI with film editing. It looks like an expensive production, but it's ready fast.",
    n4h: "3D home design", n4p: "See your home in 3D before the renovation starts: rooms, colours, furniture and lighting. We change what you don't like before any work begins.",
    goya: "Have an idea? Message me and let's think it through.",
    y1: "Call", y2: "Script", y3: "Filming", y4: "Final video",
    narh: "Packages & pricing", nariz: "The exact price depends on the job and is agreed before we start.",
    boshqa: "Need something else? Message me for a custom quote.", yozish: "Message →",
    men: "I live in Tashkent, Uzbekistan. I make AI cinematic ads and Reels, run social media and design homes in 3D. I created the short film “Kachal Polvon Returns” for Ziyo Fest and an ad for Imzo Glass. Every video starts with one question: why would anyone stop scrolling?",
    aloh: "Let’s start your video",
    fh: "Send a request", fp: "Enter your first and last name. Telegram opens with your message ready — just press send.",
    fism: "First name", ffam: "Last name", ftel: "Phone", ixt: "(optional)", fvid: "What video do you need?",
    fismp: "e.g. John", ffamp: "e.g. Smith", fvidp: "e.g. 3 Reels for our café",
    fyub: "Send via Telegram", shahar: "Tashkent",
  };
  // Dinamik matnlar
  const M = {
    uz: {
      xato: "Iltimos, ism va familiyangizni yozing.", tez: "Video tez orada qo‘yiladi",
      salom: "Assalomu alaykum, Muhammad Yusuf!", ismim: "Ismim", tel: "Telefon", video: "Kerakli video",
      sayt: "(Saytingiz orqali yozyapman)", paket: "Paket", tanla: "Tanlash", tavsiya: "Tavsiya etiladi",
      telL: "Telefon", title: document.title, til: "EN", tilAria: "English version",
    },
    en: {
      xato: "Please enter your first and last name.", tez: "Video coming soon",
      salom: "Hello, Muhammad Yusuf!", ismim: "My name", tel: "Phone", video: "Video needed",
      sayt: "(Writing from your website)", paket: "Package", tanla: "Choose", tavsiya: "Recommended",
      telL: "Phone", title: "Muhammad Yusuf — AI cinematic ads, Reels, SMM & 3D design", til: "UZ", tilAria: "O‘zbekcha versiya",
    },
  };
  // O'zbekcha matnlarni sahifaning o'zidan eslab qolamiz
  const UZ = {};
  document.querySelectorAll("[data-t]").forEach((n) => { UZ[n.dataset.t] = n.textContent; });
  document.querySelectorAll("[data-tp]").forEach((n) => { UZ[n.dataset.tp] = n.placeholder; });

  const saqlangan = (() => { try { return localStorage.getItem("til"); } catch { return null; } })();
  const parametr = new URLSearchParams(location.search).get("til") || new URLSearchParams(location.search).get("lang");
  let til = ["en", "uz"].includes(parametr) ? parametr : saqlangan === "en" ? "en" : "uz";
  const t = (k) => M[til][k];
  const tarj = (obj, k) => (til === "en" && obj.en && obj.en[k] != null ? obj.en[k] : obj[k]);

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
      n.title = tarj(ish, "nomi");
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
      n.alt = tarj(ish, "nomi");
    }
    ekran.classList.remove("tik");
    joy.replaceChildren(n);
    $("ekran-nomi").textContent = tarj(ish, "nomi");
    $("ekran-izoh").textContent = video ? tarj(ish, "izoh") : t("tez");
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
    const m = el("span", "karta-matn"), s = el("span"), i = el("span", "ijro");
    s.append(el("b", "", tarj(ish, "nomi")), el("small", "", tarj(ish, "izoh")));
    i.innerHTML = IJRO;
    m.append(s, i);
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
  function qurIshlar() {
    const [birinchi, ...qolgan] = SAYT.ishlar;
    const qator = el("div", "galereya-qator");
    qator.append(...qolgan.map(karta));
    $("galereya").replaceChildren(...(birinchi ? [karta(birinchi), qator] : []));
  }

  /* ---------- Paketlar ---------- */
  const forma = $("murojaat"), xato = $("murojaat-xato");
  const formagaOt = (e, fokus = "ism") => {
    if (e) e.preventDefault();
    forma.scrollIntoView({ behavior: harakatsiz ? "auto" : "smooth", block: "center" });
    setTimeout(() => forma.elements[fokus].focus({ preventScroll: true }), harakatsiz ? 0 : 600);
  };
  function qurPaketlar() {
    const joyi = $("paket-qator");
    if (!joyi || !SAYT.paketlar) return;
    joyi.replaceChildren(...SAYT.paketlar.map((p) => {
      const k = el("article", p.tavsiya ? "paket tavsiya" : "paket");
      if (p.tavsiya) k.append(el("span", "paket-belgi", t("tavsiya")));
      const nomi = tarj(p, "nomi"), narx = tarj(p, "narx"), davr = tarj(p, "davr");
      const narxQ = el("p", "paket-narx");
      narxQ.append(el("b", "", narx), el("span", "", ` / ${davr}`));
      const ul = el("ul", "paket-bandlar");
      ul.append(...tarj(p, "bandlar").map((x) => el("li", "", x)));
      const tugma = el("button", p.tavsiya ? "tugma" : "tugma tugma-2", t("tanla"));
      tugma.type = "button";
      tugma.addEventListener("click", () => {
        const xab = forma.elements.xabar;
        const qator = `${t("paket")}: ${nomi} (${narx} / ${davr})`;
        xab.value = xab.value.replace(/^(Paket|Package): .*\n?/m, "");
        xab.value = qator + (xab.value.trim() ? `\n${xab.value.trim()}` : "");
        formagaOt(null);
      });
      k.append(el("h3", "", nomi), el("p", "paket-izoh", tarj(p, "izoh")), narxQ, ul, tugma);
      return k;
    }));
  }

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
  const yt = (SAYT.youtube || "").trim(), fb = (SAYT.facebook || "").trim();
  const tgHavola = `https://t.me/${encodeURIComponent(tg)}`;

  function qurAloqa() {
    // Hech biri to'ldirilmagan bo'lsa namuna ko'rinadi; aks holda bo'sh qatorlar yashiriladi
    const birortasiBor = Boolean(tg || ig || tel || email);
    const qatorlar = [];
    for (const [nom, qiymat, namuna, havola] of [
      ["Telegram", tg && `@${tg}`, "@username", "#murojaat"],
      ["Instagram", ig && `@${ig}`, "@username", `https://www.instagram.com/${encodeURIComponent(ig)}/`],
      ["YouTube", yt && "@MuhammadyusufXaybatov", "", yt],
      ["Facebook", fb && "Muhammadyusuf Xaybatov", "", fb],
      [t("telL"), tel, "+998 00 000 00 00", `tel:${tel.replace(/[^\d+]/g, "")}`],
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
      qatorlar.push(d);
    }
    $("aloqa-yollari").replaceChildren(...qatorlar);
  }
  const tezTg = $("tezkor-tg"), tezIg = $("tezkor-ig");
  if (tg) { tezTg.hidden = false; }
  if (ig) { tezIg.href = `https://www.instagram.com/${encodeURIComponent(ig)}/`; tezIg.hidden = false; }

  /* ---------- Murojaat formasi: ism-familiya bilan Telegramga ---------- */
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
      xato.textContent = t("xato");
      xato.hidden = false;
      forma.elements[bosh[0]].focus();
      return;
    }
    xato.hidden = true;
    forma.querySelectorAll("[aria-invalid]").forEach((n) => n.removeAttribute("aria-invalid"));
    const qatorlar = [
      t("salom"),
      `${t("ismim")}: ${q("ism")} ${q("familiya")}`,
      q("telefon") && `${t("tel")}: ${q("telefon")}`,
      q("xabar") && `${t("video")}: ${forma.elements.xabar.value.trim()}`,
      t("sayt"),
    ].filter(Boolean);
    const matn = qatorlar.join("\n");
    navigator.clipboard?.writeText(matn).catch(() => {});
    window.open(`${tgHavola}?text=${encodeURIComponent(matn)}`, "_blank", "noopener");
  });

  $("yil").textContent = new Date().getFullYear();

  /* ---------- Tilni qo'llash ---------- */
  const tilTugma = $("til");
  function tilniQollash() {
    const lug = til === "en" ? EN : UZ;
    document.documentElement.lang = til;
    document.querySelectorAll("[data-t]").forEach((n) => { if (lug[n.dataset.t] != null) n.textContent = lug[n.dataset.t]; });
    document.querySelectorAll("[data-tp]").forEach((n) => { if (lug[n.dataset.tp] != null) n.placeholder = lug[n.dataset.tp]; });
    document.title = t("title");
    tilTugma.textContent = t("til");
    tilTugma.setAttribute("aria-label", t("tilAria"));
    qurIshlar();
    qurPaketlar();
    qurAloqa();
  }
  tilTugma.addEventListener("click", () => {
    til = til === "en" ? "uz" : "en";
    try { localStorage.setItem("til", til); } catch {}
    const u = new URL(location.href);
    u.searchParams.delete("lang");
    if (til === "en") u.searchParams.set("til", "en"); else u.searchParams.delete("til");
    history.replaceState(null, "", u);
    tilniQollash();
    document.querySelectorAll(".kotar").forEach((n) => n.classList.add("korindi"));
  });
  tilniQollash();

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
  const guruhlar = [".karta", ".nega-qator li", ".xizmat-belgilar", ".nega-chaqiriq", ".paket", ".men > *", ".aloqa-bosh", ".aloqa-yollari > div", ".bolim > h2", ".bolim-izoh"];
  for (const g of guruhlar) {
    document.querySelectorAll(g).forEach((n, i) => {
      n.classList.add("kotar");
      n.style.setProperty("--kech", `${Math.min(i, 4) * 0.08}s`);
    });
  }
  if ("IntersectionObserver" in window) {
    const kuzat = new IntersectionObserver((yozuvlar) => {
      for (const y of yozuvlar) if (y.isIntersecting) { y.target.classList.add("korindi"); kuzat.unobserve(y.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".kotar").forEach((n) => kuzat.observe(n));
  } else {
    document.querySelectorAll(".kotar").forEach((n) => n.classList.add("korindi"));
  }
})();
