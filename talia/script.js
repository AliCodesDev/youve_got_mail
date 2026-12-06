/* ============================================================
   تاليا ☕ — the fortune teller, the cup, the question, the card
   ============================================================ */

(() => {
  "use strict";

  /* ─────────── the bits you'll want to tweak ─────────── */
  const SETTINGS = {
    email: "aliezzeddine10@gmail.com", // her picks land here (formsubmit relay, already activated)
    signature: "— علي",
    // your free slots per weekday (start times) — edit freely
    //   Tue & Thu: free 5–7pm (start 5, 5:30 or 6)
    //   Mon, Wed, Fri: not free ([] → "مش فاضي هالنهار")
    //   Saturday: anytime except 12–3 (training)
    //   Sunday:   anytime
    weekly: {
      mon: [],
      tue: ["٥ المسا", "٥ ونص المسا", "٦ المسا"],
      wed: [],
      thu: ["٥ المسا", "٥ ونص المسا", "٦ المسا"],
      fri: [],
      sat: ["١٠ الصبح", "١١ الصبح", "٣ العصر", "٤ العصر", "٥ المسا", "٦ المسا", "٧ المسا", "٨ المسا", "٩ المسا"],
      sun: ["١٠ الصبح", "١١ الصبح", "١٢ الضهر", "١ بعد الضهر", "٢ بعد الضهر", "٣ العصر", "٤ العصر", "٥ المسا", "٦ المسا", "٧ المسا", "٨ المسا", "٩ المسا"],
    },
    // exact-date overrides: "2026-12-24": [] = not free that day
    availability: {},
  };

  const $ = (id) => document.getElementById(id);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const rand = (a, b) => a + Math.random() * (b - a);
  const NS = "http://www.w3.org/2000/svg";

  function go(id) {
    document.querySelectorAll(".scene").forEach((s) => s.classList.toggle("active", s.id === id));
    document.body.classList.toggle("on-card", id === "sCard");
    window.scrollTo(0, 0);
  }

  /* ─────────── painted decorations ─────────── */
  const FLOWER_SVG = `
    <svg viewBox="0 0 60 100" xmlns="${NS}">
      <path d="M30 98 C 24 74, 36 50, 31 20" fill="none" stroke="#5f8f3e" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M29 72 C 18 66, 10 56, 8 44 C 18 48, 26 58, 29 72 Z" fill="#7da34a" opacity=".9"/>
      <path d="M32 58 C 42 52, 50 44, 52 32 C 42 36, 35 46, 32 58 Z" fill="#b6a33a" opacity=".85"/>
      <path d="M28 86 C 20 84, 14 88, 10 94" fill="none" stroke="#b6a33a" stroke-width="2"/>
      <ellipse cx="31" cy="16" rx="8" ry="12" fill="#c41f2a" transform="rotate(-14 31 16)"/>
      <ellipse cx="29" cy="12" rx="3.5" ry="6" fill="#ef8aa0" transform="rotate(-14 29 12)"/>
    </svg>`;
  const ORNAMENT_SVG = `
    <svg viewBox="0 0 300 34" preserveAspectRatio="none" xmlns="${NS}">
      <g fill="none" stroke-linecap="round">
        <path d="M135 17 C 110 4, 80 6, 60 16 C 45 23, 28 22, 14 12" stroke="#b6a33a" stroke-width="2.6"/>
        <path d="M134 21 C 112 28, 90 26, 70 20" stroke="#7da34a" stroke-width="2"/>
        <path d="M165 17 C 190 4, 220 6, 240 16 C 255 23, 272 22, 286 12" stroke="#b6a33a" stroke-width="2.6"/>
        <path d="M166 21 C 188 28, 210 26, 230 20" stroke="#7da34a" stroke-width="2"/>
      </g>
      <circle cx="150" cy="17" r="10" fill="#d4b62a"/>
      <circle cx="150" cy="17" r="10" fill="none" stroke="#9a7f1a" stroke-width="2"/>
    </svg>`;
  document.querySelectorAll("[data-flower]").forEach((el) => (el.innerHTML = FLOWER_SVG));
  document.querySelectorAll("[data-ornament]").forEach((el) => (el.innerHTML = ORNAMENT_SVG));

  /* ─────────── 1. enter ─────────── */
  $("enterBtn").addEventListener("click", () => go("sCup"));

  /* ─────────── 2. the cup: sip ×3 → flip → wait → lift → reading ─────────── */
  const cupSide = $("cupSide");
  const stage = cupSide.parentElement;
  const coffee = $("coffee");
  const crema = $("crema");
  const cupTitle = $("cupTitle");
  const cupHint = $("cupHint");
  const cupBtn = $("cupBtn");
  const reading = $("reading");
  let phase = "sip";
  let sips = 0;

  // scatter coffee grounds inside the top-down cup
  const grounds = $("grounds");
  for (let i = 0; i < 110; i++) {
    const a = rand(0, Math.PI * 2);
    const d = Math.sqrt(Math.random()) * 112; // denser toward the rim
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", 150 + Math.cos(a) * d);
    c.setAttribute("cy", 150 + Math.sin(a) * d);
    c.setAttribute("r", rand(0.8, d > 85 ? 5.5 : 3.2));
    c.setAttribute("opacity", rand(0.25, 0.75).toFixed(2));
    grounds.appendChild(c);
  }
  for (let i = 0; i < 16; i++) {
    // streaks where grounds slid down from the rim
    const a = rand(0, Math.PI * 2);
    const p = document.createElementNS(NS, "path");
    const r1 = 116, r2 = rand(70, 96);
    p.setAttribute(
      "d",
      `M${150 + Math.cos(a) * r1} ${150 + Math.sin(a) * r1} L${150 + Math.cos(a + 0.05) * r2} ${150 + Math.sin(a + 0.05) * r2}`
    );
    p.setAttribute("stroke", "#4a2c18");
    p.setAttribute("stroke-width", rand(2, 6).toFixed(1));
    p.setAttribute("stroke-linecap", "round");
    p.setAttribute("opacity", rand(0.3, 0.6).toFixed(2));
    grounds.appendChild(p);
  }

  function setLevel(t) {
    // t: 0 = full, 1 = just the grounds left
    coffee.setAttribute("rx", (63 * (1 - 0.32 * t)).toFixed(1));
    coffee.setAttribute("ry", (12.5 * (1 - 0.32 * t)).toFixed(1));
    coffee.setAttribute("cy", (119 + 5 * t).toFixed(1));
    crema.setAttribute("rx", (48 * (1 - t)).toFixed(1));
    crema.setAttribute("ry", (8.5 * (1 - t)).toFixed(1));
    crema.setAttribute("opacity", (0.85 * (1 - t)).toFixed(2));
  }

  const SIP_LINES = [
    ["شفّة ☕", "كمان"],
    ["يا سلام…", "كمان وحدة"],
    ["خلصت؟ هلّق قلبي الفنجان 🙃", "دقّي عالفنجان ليتقلب"],
  ];
  const WAIT_LINES = [
    "البصّارة عم تلبس نضّاراتها 👓",
    "عم تتنهّد بشكل درامي…",
    "عم تقول «ماشالله» بصوت واطي",
  ];
  const READING = [
    { t: "إممممم… 🤔" },
    { t: "في طريق… يعني في مشوار قريب", s: "shRoad" },
    { t: "وفي قلب… ما بدّي قول شي 🙈", s: "shHeart" },
    { t: "وفنجانين على طاولة وحدة ☕☕", s: "shCups" },
    { t: "والفنجان عم يقول إنّو في حدا بدّو يعزمك على قهوة 👀" },
  ];

  cupSide.addEventListener("click", async () => {
    if (phase === "sip") {
      sips++;
      cupSide.classList.add("sip");
      setTimeout(() => cupSide.classList.remove("sip"), 420);
      setTimeout(() => setLevel(sips / 3), 200);
      const [title, hint] = SIP_LINES[sips - 1];
      cupTitle.textContent = title;
      cupHint.textContent = hint;
      if (sips >= 3) phase = "flip";
    } else if (phase === "flip") {
      phase = "busy";
      cupSide.classList.add("flipped");
      cupTitle.textContent = "روقي شوي ليبرد…";
      for (const line of WAIT_LINES) {
        cupHint.textContent = line;
        await sleep(1300);
      }
      cupSide.classList.remove("flipped");
      cupSide.classList.add("waiting");
      cupTitle.textContent = "يلّا، شيلي الفنجان 👀";
      cupHint.textContent = "دقّي عالفنجان";
      phase = "lift";
    } else if (phase === "lift") {
      phase = "busy";
      stage.classList.add("reveal");
      cupTitle.textContent = "خلّيني شوف…";
      cupHint.textContent = "";
      await sleep(1000);
      for (const line of READING) {
        document.querySelectorAll(".shape.lit").forEach((s) => s.classList.remove("lit"));
        if (line.s) $(line.s).classList.add("lit");
        const p = document.createElement("p");
        p.textContent = line.t;
        reading.appendChild(p);
        await sleep(1700);
      }
      document.querySelectorAll(".shape").forEach((s) => s.classList.add("lit"));
      cupBtn.textContent = "مين هالحدا؟ 👀";
      cupBtn.classList.remove("hidden");
    }
  });
  cupBtn.addEventListener("click", () => go("sAsk"));

  /* ─────────── 3. the question: "لأ" jumps away — every try throws a taunt + a meme ─────────── */
  const noBtn = $("noBtn");
  const yesBtn = $("yesBtn");
  const stickers = $("stickers");
  const TAUNTS = [
    "متأكدة؟",
    "الفنجان ما بيكذب 🙄",
    "فكّري منيح",
    "ولو يا تاليا؟",
    "جرّبي كمان مرّة 😜",
    "جرّبي التانية",
    "ماتشا؟ 🤢",
    "طيب بس فنجان واحد",
  ];
  const MEMES = [
    // w/h = the image's real size, so it's placed at the right shape before it loads
    { src: "waw", w: 735, h: 409 },
    { src: "couple", w: 414, h: 542, cap: "this could be us but you playing 😔" },
    { src: "merry-me", w: 735, h: 703 },
    { src: "peace-of-cake", w: 480, h: 340 },
  ];
  let taunt = -1;
  let meme = 0;
  let lastTease = 0;
  let noSpot = null; // where "لأ" is heading (its rect mid-jump isn't reliable)

  // pick a random spot for a w×h pop-up that stays clear of the Yes/No buttons
  // (and, if possible, of whatever is already popped up)
  function freeSpot(w, h) {
    const pad = 14;
    const avoid = [yesBtn.getBoundingClientRect(), noSpot || noBtn.getBoundingClientRect()];
    for (const el of stickers.children) avoid.push(el.getBoundingClientRect());
    const hits = (x, y, r) =>
      !(x + w < r.left - pad || x > r.right + pad || y + h < r.top - pad || y > r.bottom + pad);
    const maxX = Math.max(8, innerWidth - w - 8);
    const maxY = Math.max(8, innerHeight - h - 8);
    let fallback = null;
    for (let i = 0; i < 60; i++) {
      const x = rand(8, maxX);
      const y = rand(8, maxY);
      if (hits(x, y, avoid[0]) || hits(x, y, avoid[1])) continue; // never on the buttons
      if (!fallback) fallback = { x, y };
      if (!avoid.slice(2).some((r) => hits(x, y, r))) return { x, y };
    }
    return fallback || { x: rand(8, maxX), y: 8 };
  }

  function place(el, life) {
    el.style.visibility = "hidden";
    stickers.appendChild(el);
    const { x, y } = freeSpot(el.offsetWidth, el.offsetHeight);
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.visibility = "";
    // keep the screen readable: at most 3 memes + 3 taunts at once
    while (stickers.children.length > 6) stickers.firstChild.remove();
    setTimeout(() => el.remove(), life);
  }

  function popSticker() {
    const s = document.createElement("div");
    s.className = "sticker";
    s.style.setProperty("--r", rand(-12, 12).toFixed(1) + "deg");
    const m = MEMES[meme++ % MEMES.length];
    const img = document.createElement("img");
    img.src = `memes/${m.src}.jpg`;
    img.alt = "";
    s.appendChild(img);
    if (m.cap) {
      const cap = document.createElement("p");
      cap.className = "sticker-cap";
      cap.textContent = m.cap;
      s.appendChild(cap);
    }
    // size is known up front so placement is right before the image loads
    const w = Math.min(innerWidth * 0.62, 280);
    s.style.width = w + "px";
    img.style.aspectRatio = `${m.w} / ${m.h}`; // whole meme, no cropping
    place(s, 6100);
  }

  function popTaunt() {
    taunt = (taunt + 1) % TAUNTS.length;
    const t = document.createElement("div");
    t.className = "taunt paint red";
    t.style.setProperty("--r", rand(-8, 8).toFixed(1) + "deg");
    t.textContent = TAUNTS[taunt];
    place(t, 3600);
  }

  // jump "لأ" to a random spot away from her finger and clear of "إي"
  function jumpNo(px, py) {
    const r = noBtn.getBoundingClientRect();
    if (!noBtn.classList.contains("loose")) {
      // leave a same-size gap behind so "إي" doesn't slide over
      const gap = document.createElement("span");
      gap.style.width = r.width + "px";
      gap.style.height = r.height + "px";
      noBtn.after(gap);
      noBtn.style.left = r.left + "px";
      noBtn.style.top = r.top + "px";
      noBtn.classList.add("loose");
      document.body.appendChild(noBtn); // out of the scene, so it always sits above the pop-ups
      void noBtn.offsetWidth;
    }
    const w = r.width;
    const h = r.height;
    const yr = yesBtn.getBoundingClientRect();
    const popped = [...stickers.children].map((el) => el.getBoundingClientRect());
    const hits = (x, y, b, pad) =>
      !(x + w < b.left - pad || x > b.right + pad || y + h < b.top - pad || y > b.bottom + pad);
    let best = null;
    let bestD = -1;
    for (let i = 0; i < 40; i++) {
      const x = rand(10, innerWidth - w - 10);
      const y = rand(innerHeight * 0.1, innerHeight - h - 16);
      if (hits(x, y, yr, 24)) continue;
      // prefer open white space; landing on a meme counts as "closer"
      const covered = popped.filter((b) => hits(x, y, b, 6)).length;
      const d = Math.hypot(x + w / 2 - px, y + h / 2 - py) - covered * 1000;
      if (d > bestD) { bestD = d; best = { x, y }; }
    }
    if (!best) return;
    noBtn.style.left = best.x + "px";
    noBtn.style.top = best.y + "px";
    noSpot = { left: best.x, top: best.y, right: best.x + w, bottom: best.y + h };
  }

  function tease(px, py) {
    const now = performance.now();
    if (now - lastTease < 250) return;
    lastTease = now;
    jumpNo(px, py);
    popTaunt();
    popSticker();
  }

  noBtn.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") tease(e.clientX, e.clientY); });
  noBtn.addEventListener("click", (e) => { e.preventDefault(); tease(e.clientX, e.clientY); });

  yesBtn.addEventListener("click", () => {
    noBtn.remove();
    stickers.textContent = "";
    go("sYes");
  });
  $("toWhenBtn").addEventListener("click", () => go("sWhen"));

  /* ─────────── 4. when ─────────── */
  const dayInput = $("dayInput");
  const timeInput = $("timeInput");
  const setBtn = $("setBtn");
  const WD = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

  function fillTimes(list, placeholder) {
    timeInput.textContent = "";
    const ph = new Option(placeholder, "", true, true);
    ph.disabled = true;
    timeInput.appendChild(ph);
    for (const t of list) timeInput.appendChild(new Option(t, t));
  }
  function timesFor(iso) {
    if (Object.prototype.hasOwnProperty.call(SETTINGS.availability, iso)) return SETTINGS.availability[iso];
    return SETTINGS.weekly[WD[new Date(iso + "T00:00:00").getDay()]] || [];
  }
  const now = new Date();
  const p2 = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  dayInput.min = iso(now);
  // she can pick from today up to two weeks ahead
  dayInput.max = iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 14));
  fillTimes([], "نقّي النهار بالأوّل…");

  function validate() {
    setBtn.disabled = !(dayInput.value && dayInput.checkValidity() && timeInput.value);
  }
  dayInput.addEventListener("input", () => {
    if (dayInput.value && dayInput.checkValidity()) {
      const list = timesFor(dayInput.value);
      fillTimes(list, list.length ? "نقّي ساعة…" : "مش فاضي هالنهار 🙈 نقّي غيرو؟");
    } else {
      fillTimes([], "نقّي النهار بالأوّل…");
    }
    validate();
  });
  timeInput.addEventListener("change", validate);

  /* ─────────── 5. the صباح الخير card ─────────── */
  function buildField() {
    const field = $("field");
    const colors = ["#e86fb0", "#c58be0", "#ffffff", "#ffd34d", "#ff8fb1", "#9b7be0", "#f25c8a"];
    for (let i = 0; i < 170; i++) {
      const y = Math.random();
      const size = 3 + y * y * 14 + Math.random() * 3;
      const f = document.createElement("i");
      f.style.left = rand(-2, 100) + "%";
      f.style.top = y * 100 + "%";
      f.style.width = f.style.height = size.toFixed(1) + "px";
      f.style.background = colors[i % colors.length];
      f.style.opacity = (0.55 + y * 0.45).toFixed(2);
      field.appendChild(f);
    }
  }

  setBtn.addEventListener("click", () => {
    if (setBtn.disabled) return;
    const d = new Date(dayInput.value + "T00:00:00");
    const fullDay = d.toLocaleDateString("ar-LB", { weekday: "long", day: "numeric", month: "long" });
    const time = timeInput.value;

    const lines = [
      `ويأتي ${fullDay}`,
      "حاملاً معه الأمل",
      `بأنّ الساعة ${time}`,
      "ستكون مُشرقةً",
      "بوجود أحبّةٍ لنا",
      "نشرب معهم القهوة",
      "فلا شيء أجمل",
      "من قهوة… مش ماتشا ☕",
    ];
    const poem = $("poem");
    poem.textContent = "";
    lines.forEach((t, i) => {
      const s = document.createElement("span");
      s.textContent = t;
      s.style.animationDelay = 0.6 + i * 0.35 + "s";
      poem.appendChild(s);
    });
    if (!$("field").children.length) buildField();
    $("sCard").querySelector(".sig").textContent = SETTINGS.signature;
    go("sCard");
    send(fullDay, time);
  });

  function send(day, time) {
    if (!SETTINGS.email) return;
    fetch("https://formsubmit.co/ajax/" + SETTINGS.email, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: "Talia said yes! ☕",
        _template: "table",
        name: "Talia",
        plan: "Coffee",
        day,
        time,
      }),
    }).catch(() => {});
  }
})();
