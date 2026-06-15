/* =====================================================================
   CANOPY — Uygulama mantığı
   ===================================================================== */
(function () {
  "use strict";

  /* ---------------- Dil ---------------- */
  let lang = "tr";
  const STRINGS = {
    kicker:      { tr: "FIRST TECH CHALLENGE · CANOPY", en: "FIRST TECH CHALLENGE · CANOPY" },
    intro_sub:   {
      tr: "Gökyüzünden orman tabanının derinliklerine. Tropik yağmur ormanının beş katmanında bir biyoçeşitlilik yolculuğu — keşfetmek için aşağı kaydır.",
      en: "From the open sky to the depths of the forest floor — a journey through the five layers of a tropical rainforest's biodiversity. Scroll down to explore."
    },
    scroll_hint: { tr: "AŞAĞI KAYDIR", en: "SCROLL DOWN" },
    counter_lbl: { tr: "tür keşfedildi", en: "species found" },
    sound_lbl:   { tr: "Ses", en: "Sound" },
    role_lbl:    { tr: "Ekosistemdeki rolü", en: "Role in the ecosystem" },
    outro_pre:   { tr: "Yolculuğun sonu", en: "End of the journey" },
    outro_sub:   {
      tr: "Tropik yağmur ormanları Dünya kara yüzeyinin yalnızca %6'sını kaplar — ama bilinen tüm canlı türlerinin yarısından fazlasına ev sahipliği yapar. Gökteki kartaldan toprağın altındaki mantar ağına kadar her katman, görünmez bağlarla birbirine bağlıdır.",
      en: "Tropical rainforests cover just 6% of Earth's land surface — yet they shelter more than half of all known species. From the eagle in the sky to the fungal web beneath the soil, every layer is bound together by invisible threads."
    },
    box1_lbl:    { tr: "Dünya karasının bu kadarını kaplar", en: "of Earth's land surface" },
    box2_lbl:    { tr: "Bilinen tüm türlerin bu kadarına ev sahibi", en: "of all known species live here" },
    box3_lbl:    { tr: "keşfettiğin orman katmanı", en: "forest layers explored" },
    replay:      { tr: "Baştan keşfet", en: "Explore again" },
    credits_title: { tr: "Görsel kaynakları (Wikimedia Commons) ▾", en: "Image credits (Wikimedia Commons) ▾" },
    credits_note: {
      tr: "Tüm fotoğraflar Wikimedia Commons'tan, açık lisanslarla (CC / kamu malı). “Mikoriza Ağı” özgün bir illüstrasyondur.",
      en: "All photos from Wikimedia Commons under open licenses (CC / public domain). The “Mycorrhizal Network” is an original illustration."
    },
    credits:     {
      tr: "First Tech Challenge “Canopy” teması için hazırlandı · neal.fun/deep-sea'den ilham alınmıştır",
      en: "Built for the First Tech Challenge “Canopy” theme · inspired by neal.fun/deep-sea"
    }
  };

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const k = el.getAttribute("data-i18n");
      if (STRINGS[k]) el.textContent = STRINGS[k][lang];
    });
    // dil butonları
    document.getElementById("lang-tr").dataset.active = (lang === "tr");
    document.getElementById("lang-en").dataset.active = (lang === "en");
    // dinamik metinler
    updateCounter();
    updateRuler(lastP);
    if (openId) fillModal(openId);
    fillOutro();
    buildCredits();
    // canlı etiketleri
    document.querySelectorAll(".creature").forEach(function (el) {
      const sp = byId[el.dataset.id];
      el.querySelector(".tag").textContent = sp.name[lang];
    });
  }

  /* ---------------- Kısayollar ---------------- */
  const $ = function (s) { return document.querySelector(s); };
  const byId = {};
  SPECIES.forEach(function (s) { byId[s.id] = s; });
  const clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  const lerp = function (a, b, t) { return a + (b - a) * t; };

  /* ---------------- Arka plan renk geçişleri ---------------- */
  function hexToRgb(h) {
    h = h.replace("#", "");
    return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
  }
  const STOPS = [
    { p: 0.00, top: hexToRgb("#9ad9f2"), bot: hexToRgb("#d4ecbe") },
    { p: 0.18, top: hexToRgb("#bfe39a"), bot: hexToRgb("#74ad53") },
    { p: 0.42, top: hexToRgb("#5f9a4d"), bot: hexToRgb("#356a30") },
    { p: 0.65, top: hexToRgb("#3a5b2e"), bot: hexToRgb("#241f14") },
    { p: 0.87, top: hexToRgb("#241a10"), bot: hexToRgb("#0d0a06") },
    { p: 1.00, top: hexToRgb("#140e08"), bot: hexToRgb("#060403") }
  ];
  function mixStops(p) {
    let a = STOPS[0], b = STOPS[STOPS.length - 1];
    for (let i = 0; i < STOPS.length - 1; i++) {
      if (p >= STOPS[i].p && p <= STOPS[i + 1].p) { a = STOPS[i]; b = STOPS[i + 1]; break; }
    }
    const f = (b.p === a.p) ? 0 : (p - a.p) / (b.p - a.p);
    const mix = function (c1, c2) {
      return "rgb(" + Math.round(lerp(c1[0], c2[0], f)) + "," +
                      Math.round(lerp(c1[1], c2[1], f)) + "," +
                      Math.round(lerp(c1[2], c2[2], f)) + ")";
    };
    return { top: mix(a.top, b.top), bot: mix(a.bot, b.bot) };
  }

  /* ---------------- Katman tespiti ---------------- */
  function layerAt(p) {
    if (p < 0.18) return "emergent";
    if (p < 0.42) return "canopy";
    if (p < 0.65) return "understory";
    if (p < 0.87) return "floor";
    return "soil";
  }

  /* ---------------- DOM referansları ---------------- */
  const sky = $("#sky"), scene = $("#scene"), fxRays = $("#rays"), fxMotes = $("#motes");
  const rulerEl = $("#ruler");
  const meterEl = $("#meters-val"), layerEl = $("#layer-name"), progEl = $("#progress");
  let sceneTop = 0, sceneH = 1, lastP = 0;

  function measure() {
    const r = scene.getBoundingClientRect();
    sceneTop = r.top + window.scrollY;
    sceneH = scene.offsetHeight;
  }

  /* ---------------- Sayaç ---------------- */
  const discovered = new Set();
  function updateCounter() {
    const c = $("#counter");
    c.innerHTML = '<span class="ico">🌿</span><span class="num">' + discovered.size +
                  '</span> / ' + SPECIES.length + ' <span class="clbl">' + STRINGS.counter_lbl[lang] + '</span>';
  }
  function discover(id, el) {
    if (discovered.has(id)) return;
    discovered.add(id);
    updateCounter();
    fillOutro();
    const c = $("#counter");
    c.classList.add("bump");
    setTimeout(function () { c.classList.remove("bump"); }, 280);
    el.classList.add("justfound");
    setTimeout(function () { el.classList.remove("justfound"); }, 950);
  }

  /* ---------------- Cetvel ---------------- */
  function updateRuler(p) {
    const m = Math.round(66 - p * 70);
    meterEl.textContent = m;
    layerEl.textContent = LAYERS[layerAt(p)][lang];
    progEl.style.height = (p * 100) + "%";
  }

  /* ---------------- Canlıları yerleştir ---------------- */
  // bazı geniş/yanlış-merkezli fotoğraflar için kırpma odağı (object-position)
  const MEDIA_POS = {
    jaguar: "80% 40%",       // kafa sağda
    green_anaconda: "50% 38%",
    capybara: "50% 40%",
    giant_anteater: "60% 45%",
    spider_monkey: "55% 38%",
    tapir: "60% 45%"
  };
  function posOf(id) { return MEDIA_POS[id] || "50% 45%"; }

  function buildCreatures() {
    SPECIES.forEach(function (sp) {
      const el = document.createElement("div");
      el.className = "creature size-" + sp.size;
      el.dataset.id = sp.id;
      el.style.top = (sp.t * 100) + "%";
      el.style.left = sp.x + "%";
      var visual;
      if (typeof MEDIA !== "undefined" && MEDIA[sp.id]) {
        el.classList.add("photo");
        visual = '<div class="medallion"><img src="' + MEDIA[sp.id].src +
                 '" alt="' + sp.name[lang] + '" loading="lazy" style="object-position:' +
                 posOf(sp.id) + '"></div>';
      } else {
        visual = SVGS[sp.id];   // gerçek fotoğrafı olmayanlar (mikoriza ağı) için çizim
      }
      el.innerHTML = '<span class="pulse"></span>' + visual +
                     '<span class="tag">' + sp.name[lang] + '</span>';
      el.addEventListener("click", function () { openModal(sp.id); });
      scene.appendChild(el);
    });
  }

  /* ---------------- Keşif gözlemcisi ---------------- */
  function observeCreatures() {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          const el = e.target;
          el.classList.add("seen");
          discover(el.dataset.id, el);
        }
      });
    }, { rootMargin: "-30% 0px -30% 0px", threshold: 0 });
    document.querySelectorAll(".creature").forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Dekoratif yapraklar & uçuşanlar ---------------- */
  const FROND = '<svg viewBox="0 0 120 200" xmlns="http://www.w3.org/2000/svg"><path d="M60 198 C58 150 58 100 56 40 C56 20 64 6 78 2 C70 16 66 30 66 46 C80 38 96 40 108 30 C98 48 82 56 66 58 C80 54 96 58 110 52 C98 66 82 70 66 70 C78 70 92 76 104 74 C92 86 78 86 66 82 C76 86 88 94 98 96 C86 104 72 100 62 92 C50 100 36 104 24 96 C36 94 48 86 56 82 C42 86 30 86 18 74 C32 76 46 70 56 70 C40 70 26 66 14 52 C28 58 44 54 56 58 C40 56 24 48 14 30 C26 40 42 38 56 46 C56 30 52 16 44 2 C58 6 62 22 60 40 Z" fill="currentColor"/></svg>';
  const LEAF  = '<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><path d="M30 4 C50 14 50 44 30 56 C10 44 10 14 30 4 Z" fill="currentColor"/><path d="M30 6 L30 54" stroke="rgba(0,0,0,.2)" stroke-width="2"/></svg>';

  const fronds = [];
  function buildFronds() {
    // [t, x%, width px, side rotation, color, speed, sway?]
    const defs = [
      [0.06, 4,  140, -18, "#5fa05a", 0.10, true],
      [0.10, 94, 150,  20, "#4f9550", 0.14, true],
      [0.20, 2,  170, -14, "#3f8a44", 0.08, true],
      [0.24, 96, 160,  16, "#367a3c", 0.12, true],
      [0.34, 6,  150, -22, "#2f7036", 0.16, true],
      [0.40, 92, 175,  18, "#2a6630", 0.09, true],
      [0.50, 3,  150, -16, "#27602e", 0.13, true],
      [0.56, 95, 140,  22, "#225828", 0.11, true],
      [0.66, 5,  160, -12, "#1f4f25", 0.10, true],
      [0.72, 93, 150,  18, "#1b461f", 0.14, true]
    ];
    defs.forEach(function (d) {
      const w = document.createElement("div");
      w.className = "frond";
      w.style.top = (d[0] * 100) + "%";
      w.style.left = d[1] + "%";
      w.style.width = d[2] + "px";
      w.style.color = d[4];
      w.dataset.speed = d[5];
      const inner = document.createElement("div");
      inner.className = "frond-inner" + (d[6] ? " drift" : "");
      inner.style.transform = "rotate(" + d[3] + "deg)";
      inner.style.animationDelay = (-Math.random() * 6) + "s";
      inner.innerHTML = FROND;
      w.appendChild(inner);
      scene.appendChild(w);
      fronds.push(w);
    });
  }

  function buildFlyers() {
    // uçuşan mavi morpho kelebekler (kanopi civarı)
    [[0.17, 30], [0.22, 70], [0.28, 45], [0.33, 80]].forEach(function (d, i) {
      const f = document.createElement("div");
      f.className = "flyer";
      f.style.top = (d[0] * 100) + "%";
      f.style.left = d[1] + "%";
      const inner = document.createElement("div");
      inner.style.animation = "flutter " + (7 + i) + "s ease-in-out infinite";
      inner.style.animationDelay = (-i * 1.4) + "s";
      inner.innerHTML = SVGS.blue_morpho;
      f.appendChild(inner);
      scene.appendChild(f);
    });
    // düşen yapraklar
    for (let i = 0; i < 6; i++) {
      const f = document.createElement("div");
      f.className = "flyer";
      f.style.width = "26px";
      f.style.top = (0.12 + Math.random() * 0.55) * 100 + "%";
      f.style.left = (10 + Math.random() * 80) + "%";
      f.style.color = ["#cfa64a", "#7cb342", "#b8893a"][i % 3];
      const inner = document.createElement("div");
      inner.style.animation = "flutter " + (8 + Math.random() * 5) + "s ease-in-out infinite";
      inner.style.animationDelay = (-Math.random() * 6) + "s";
      inner.innerHTML = LEAF;
      f.appendChild(inner);
      scene.appendChild(f);
    }
  }

  function buildMotes() {
    for (let i = 0; i < 34; i++) {
      const m = document.createElement("div");
      m.className = "mote";
      const s = 2 + Math.random() * 4;
      m.style.width = s + "px"; m.style.height = s + "px";
      m.style.left = Math.random() * 100 + "%";
      m.style.top = Math.random() * 100 + "%";
      m.style.opacity = 0.3 + Math.random() * 0.5;
      m.style.animation = "moteFloat " + (8 + Math.random() * 10) + "s ease-in-out infinite";
      m.style.animationDelay = (-Math.random() * 12) + "s";
      fxMotes.appendChild(m);
    }
    // ışık huzmeleri
    [[8, 0], [34, 1.5], [62, 3], [84, 0.8]].forEach(function (d) {
      const r = document.createElement("div");
      r.className = "ray";
      r.style.left = d[0] + "%";
      r.style.animationDelay = "-" + d[1] + "s";
      fxRays.appendChild(r);
    });
  }

  /* ---------------- Bilgi kartı ---------------- */
  let openId = null;
  function fillModal(id) {
    const sp = byId[id];
    const med = (typeof MEDIA !== "undefined") ? MEDIA[id] : null;
    const credit = $("#card-credit");
    if (med) {
      $("#card-hero-svg").innerHTML = '<img src="' + med.src + '" alt="' + sp.name[lang] +
                                      '" style="object-position:' + posOf(id) + '">';
      credit.textContent = "📷 " + med.author + " · " + med.license + " · Wikimedia Commons";
      credit.href = med.source || med.licurl || "#";
    } else {
      $("#card-hero-svg").innerHTML = SVGS[id];
      credit.textContent = (lang === "tr")
        ? "Özgün illüstrasyon (kavramsal)"
        : "Original illustration (conceptual)";
      credit.removeAttribute("href");
    }
    $("#card-name").textContent = sp.name[lang];
    $("#card-sci").textContent = sp.sci;
    $("#card-layer").textContent = LAYERS[sp.layer][lang];
    $("#card-fact").textContent = sp.fact[lang];
    $("#card-role").innerHTML = "<b>" + STRINGS.role_lbl[lang] + ":</b> " + sp.role[lang];
    const st = STATUS[sp.status];
    const badge = $("#card-badge");
    badge.textContent = st[lang];
    badge.style.background = st.color;
  }
  function openModal(id) {
    openId = id;
    fillModal(id);
    $("#modal").classList.add("open");
    // kart açılışında o canlıyı da keşfedilmiş say
    const el = scene.querySelector('.creature[data-id="' + id + '"]');
    if (el) { el.classList.add("seen"); discover(id, el); }
  }
  function closeModal() { openId = null; $("#modal").classList.remove("open"); }

  /* ---------------- Çıkış ekranı ---------------- */
  function fillOutro() {
    $("#outro-pre").textContent = STRINGS.outro_pre[lang];
    $("#outro-h2").innerHTML = lang === "tr"
      ? '<span class="big-num">' + discovered.size + '</span> tür keşfettin'
      : 'You discovered <span class="big-num">' + discovered.size + '</span> species';
    $("#outro-sub").textContent = STRINGS.outro_sub[lang];
    $("#box1-val").textContent = (lang === "tr") ? "%6" : "6%";
    $("#box1-lbl").textContent = STRINGS.box1_lbl[lang];
    $("#box2-lbl").textContent = STRINGS.box2_lbl[lang];
    $("#box3-lbl").textContent = STRINGS.box3_lbl[lang];
    $("#replay-btn").textContent = STRINGS.replay[lang];
    $("#credits").textContent = STRINGS.credits[lang];
  }

  function buildCredits() {
    $("#credits-title").textContent = STRINGS.credits_title[lang];
    if (typeof MEDIA === "undefined") return;
    let html = '<div class="ci" style="columns:1;column-span:all;opacity:.8;margin-bottom:8px">' +
               STRINGS.credits_note[lang] + '</div>';
    SPECIES.forEach(function (sp) {
      const m = MEDIA[sp.id];
      if (!m) return;
      const lic = m.licurl
        ? '<a href="' + m.licurl + '" target="_blank" rel="noopener">' + m.license + '</a>'
        : m.license;
      html += '<div class="ci"><a href="' + (m.source || "#") + '" target="_blank" rel="noopener"><b>' +
              sp.name[lang] + '</b></a> — ' + m.author + ', ' + lic + '</div>';
    });
    $("#credits-list").innerHTML = html;
  }

  /* ---------------- Ortam sesi (Web Audio) — yumuşak, parazitsiz ---------------- */
  const Audio = {
    ctx: null, on: false, master: null,
    windGain: null, bedGain: null, birdGain: null, humGain: null, birdTimer: null,
    noiseBuf: function (ctx, secs) {
      const b = ctx.createBuffer(1, ctx.sampleRate * secs, ctx.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.6;
      return b;
    },
    init: function () {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = this.ctx = new AC();
      this.master = ctx.createGain(); this.master.gain.value = 0;
      // hafif limit/koruma — ani tepe ve bozulmayı engeller
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.knee.value = 24; comp.ratio.value = 4;
      comp.attack.value = 0.01; comp.release.value = 0.3;
      this.master.connect(comp); comp.connect(ctx.destination);

      const buf = this.noiseBuf(ctx, 4);

      // Rüzgâr / yaprak uğultusu — alçak geçiren, yumuşak
      const n1 = ctx.createBufferSource(); n1.buffer = buf; n1.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 480; lp.Q.value = 0.4;
      this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
      n1.connect(lp); lp.connect(this.windGain); this.windGain.connect(this.master); n1.start();

      // Böcek / yaprak hışırtısı yatağı — DÜŞÜK Q (vızıltı değil, havadar hışırtı)
      const n2 = ctx.createBufferSource(); n2.buffer = buf; n2.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 3200; bp.Q.value = 0.7;
      this.bedGain = ctx.createGain(); this.bedGain.gain.value = 0;
      n2.connect(bp); bp.connect(this.bedGain); this.bedGain.connect(this.master); n2.start();

      // Derin uğultu — toprak altı
      const hum = ctx.createOscillator(); hum.type = "sine"; hum.frequency.value = 62;
      this.humGain = ctx.createGain(); this.humGain.gain.value = 0;
      hum.connect(this.humGain); this.humGain.connect(this.master); hum.start();

      // Kuş kanalı
      this.birdGain = ctx.createGain(); this.birdGain.gain.value = 1; this.birdGain.connect(this.master);
    },
    chirp: function () {
      if (!this.ctx || !this.on) return;
      const ctx = this.ctx, t = ctx.currentTime;
      const o = ctx.createOscillator(); o.type = "sine";
      const g = ctx.createGain();
      const base = 1500 + Math.random() * 900;
      o.frequency.setValueAtTime(base, t);
      o.frequency.exponentialRampToValueAtTime(base * (1.25 + Math.random() * 0.3), t + 0.07);
      o.frequency.exponentialRampToValueAtTime(base * 0.92, t + 0.15);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.10, t + 0.025);   // yumuşak giriş (klik yok)
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.22);
      o.connect(g); g.connect(this.birdGain); o.start(t); o.stop(t + 0.26);
    },
    scheduleBirds: function () {
      const self = this;
      this.birdTimer = setInterval(function () {
        if (!self.on) return;
        const intensity = clamp(1 - lastP * 1.5, 0, 1);   // kuşlar yukarıda yoğun
        if (Math.random() < 0.4 * intensity) {
          self.chirp();
          if (Math.random() < 0.45) setTimeout(function () { self.chirp(); }, 150);
        }
      }, 520);
    },
    mix: function (p) {
      if (!this.ctx || !this.on) return;
      const t = this.ctx.currentTime, k = 0.6;             // uzun zaman sabiti → fermuar gürültüsü yok
      const bird = clamp(1 - p * 1.5, 0, 1);
      const wind = 0.10 + 0.07 * (1 - Math.abs(p - 0.3) * 2);
      const bed = clamp(1 - Math.abs(p - 0.6) * 2.6, 0, 1); // ara kat / orman tabanı
      const hum = clamp((p - 0.72) * 3.2, 0, 1);
      this.birdGain.gain.setTargetAtTime(0.9 * bird, t, k);
      this.windGain.gain.setTargetAtTime(clamp(wind, 0.04, 0.18), t, k);
      this.bedGain.gain.setTargetAtTime(0.07 * bed, t, k);
      this.humGain.gain.setTargetAtTime(0.16 * hum, t, k);
    },
    toggle: function () {
      if (!this.ctx) { this.init(); this.scheduleBirds(); }
      if (this.ctx.state === "suspended") this.ctx.resume();
      this.on = !this.on;
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setTargetAtTime(this.on ? 0.55 : 0.0, t, 0.5);
      this.mix(lastP);
      return this.on;
    }
  };

  /* ---------------- Kaydırma döngüsü ---------------- */
  let ticking = false;
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(render); }
  }
  function render() {
    ticking = false;
    const sc = window.scrollY + window.innerHeight / 2;
    const rawP = (sc - sceneTop) / sceneH;
    const p = clamp(rawP, 0, 1);
    lastP = p;

    // cetveli yalnızca sahne içindeyken göster (giriş/kapanışta gizle)
    rulerEl.style.opacity = (rawP > 0.012 && rawP < 0.99) ? "1" : "0";

    // arka plan
    const col = mixStops(p);
    sky.style.background = "linear-gradient(180deg," + col.top + " 0%," + col.bot + " 100%)";

    // efekt katmanları
    fxRays.style.opacity = clamp(1.05 - p * 1.7, 0, 1);
    fxMotes.style.opacity = clamp(0.25 + p * 0.85, 0.2, 1);

    // cetvel
    updateRuler(p);

    // paralaks yapraklar
    const center = window.scrollY + window.innerHeight / 2;
    fronds.forEach(function (f) {
      const elC = sceneTop + (parseFloat(f.style.top) / 100) * sceneH;
      const dy = (center - elC) * parseFloat(f.dataset.speed);
      f.style.transform = "translate(-50%,-50%) translateY(" + dy.toFixed(1) + "px)";
    });

    // ses miksajı
    Audio.mix(p);
  }

  /* ---------------- Başlat ---------------- */
  function init() {
    buildFronds();
    buildFlyers();
    buildCreatures();
    buildMotes();
    observeCreatures();
    measure();
    updateCounter();
    fillOutro();
    applyLang();
    render();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { measure(); render(); });

    // HUD olayları
    $("#lang-tr").addEventListener("click", function () { lang = "tr"; applyLang(); });
    $("#lang-en").addEventListener("click", function () { lang = "en"; applyLang(); });
    $("#sound-btn").addEventListener("click", function () {
      const on = Audio.toggle();
      this.querySelector(".ico").textContent = on ? "🔊" : "🔈";
      this.classList.toggle("active", on);
    });
    $("#card-close").addEventListener("click", closeModal);
    $("#modal").addEventListener("click", function (e) { if (e.target === this) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
    $("#replay-btn").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    $("#scroll-cta").addEventListener("click", function () {
      window.scrollTo({ top: window.innerHeight * 0.9, behavior: "smooth" });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
