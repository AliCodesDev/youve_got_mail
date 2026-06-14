/* ============================================================
   you've got mail — interaction logic

   She drags a peony into one of two baskets. The closer it is
   to "Yes", the more everything blooms; the closer to "No",
   the darker and more wilted it gets. The "No" basket slides
   away as the peony approaches — and refuses the drop outright
   if she ever forces it. Only "Yes" accepts the flower.

   Pointer Events drive everything, so mouse and touch share
   one reliable code path (no flaky hover/tap timing).
   ============================================================ */

(() => {
  "use strict";

  const root = document.documentElement;
  const garden = document.getElementById("garden");
  const bgBloom = document.querySelector(".bg-bloom");
  const bgWilt = document.querySelector(".bg-wilt");
  const flower = document.getElementById("flower");
  const basketYes = document.getElementById("basketYes");
  const basketNo = document.getElementById("basketNo");
  const noLabel = basketNo.querySelector(".basket-label");
  const yesLabel = basketYes.querySelector(".basket-label");
  const hint = document.getElementById("hint");
  const finale = document.getElementById("finale");
  const petalLayer = document.getElementById("petals");
  const questionEl = document.getElementById("question");
  const fxEmoji = document.getElementById("fxEmoji");
  const fxHeading = document.getElementById("fxHeading");
  const fxMessage = document.getElementById("fxMessage");
  const fxSign = document.getElementById("fxSign");

  // everything personalizable comes from config.js (with safe fallbacks)
  const CFG = window.CONFIG || {};

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const dist = (x1, y1, x2, y2) => Math.hypot(x1 - x2, y1 - y2);
  const mix = (c1, c2, t) => c1.map((v, i) => Math.round(lerp(v, c2[i], t)));
  const rgb = (c) => `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
  const center = (el) => {
    const r = el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  // is point (x,y) inside element el, expanded by pad?
  const pointIn = (x, y, el, pad) => {
    const r = el.getBoundingClientRect();
    return (
      x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad
    );
  };

  /* ---------- build a single pink peony (reused everywhere) ---------- */
  const NS = "http://www.w3.org/2000/svg";

  const petalPath = (len, wid) =>
    `M0 0 C ${-wid} ${-len * 0.28}, ${-wid} ${-len * 0.82}, 0 ${-len} ` +
    `C ${wid} ${-len * 0.82}, ${wid} ${-len * 0.28}, 0 0 Z`;

  function buildPeony() {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "-50 -50 100 100");

    // petal colors come from config (outer ring → inner ring)
    const palette = (CFG.flower && CFG.flower.petals) || [
      "#d94e8a",
      "#ff6fa6",
      "#ff9cc4",
      "#ffc4dd",
    ];
    const heartColor = (CFG.flower && CFG.flower.center) || "#ffe39a";

    const layers = [
      { n: 9, len: 44, wid: 15, rot: 0 },
      { n: 9, len: 36, wid: 14, rot: 20 },
      { n: 7, len: 27, wid: 13, rot: 8 },
      { n: 6, len: 18, wid: 11, rot: 26 },
    ];

    layers.forEach((L, idx) => {
      const fill = palette[idx] || palette[palette.length - 1];
      const g = document.createElementNS(NS, "g");
      for (let i = 0; i < L.n; i++) {
        const p = document.createElementNS(NS, "path");
        p.setAttribute("d", petalPath(L.len, L.wid));
        p.setAttribute("fill", fill);
        p.setAttribute("transform", `rotate(${(360 / L.n) * i + L.rot})`);
        g.appendChild(p);
      }
      svg.appendChild(g);
    });

    const heart = document.createElementNS(NS, "circle");
    heart.setAttribute("r", "7");
    heart.setAttribute("fill", heartColor);
    svg.appendChild(heart);

    return svg;
  }

  /* ---------- ...or a tulip (her favorite) ---------- */
  // one egg-shaped petal, anchored at its base so it can be fanned out
  const tulipPetal = (len, wid) =>
    `M0 4 C ${-wid} 0, ${-wid} ${-len * 0.65}, ${-wid * 0.35} ${-len} ` +
    `C ${-wid * 0.1} ${-len * 1.06}, ${wid * 0.1} ${-len * 1.06}, ${wid * 0.35} ${-len} ` +
    `C ${wid} ${-len * 0.65}, ${wid} 0, 0 4 Z`;

  function buildTulip() {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "-50 -55 100 110");

    const palette = (CFG.flower && CFG.flower.petals) || [
      "#c92a6d",
      "#ef5e9c",
      "#ff9cc4",
    ];
    const deep = palette[0];
    const mid = palette[1] || deep;
    const light = palette[2] || mid;
    const stemColor = (CFG.flower && CFG.flower.stem) || "#4f9a63";

    // stem with two leaves
    const stem = document.createElementNS(NS, "path");
    stem.setAttribute("d", "M0 -4 C 2 14, -2 30, 0 48");
    stem.setAttribute("fill", "none");
    stem.setAttribute("stroke", stemColor);
    stem.setAttribute("stroke-width", "5.5");
    stem.setAttribute("stroke-linecap", "round");
    svg.appendChild(stem);

    for (const d of [
      "M0 30 C -10 28, -19 18, -22 4 C -10 8, -2 18, 0 30 Z",
      "M1 40 C 10 36, 18 28, 20 14 C 9 18, 3 28, 1 40 Z",
    ]) {
      const leaf = document.createElementNS(NS, "path");
      leaf.setAttribute("d", d);
      leaf.setAttribute("fill", stemColor);
      svg.appendChild(leaf);
    }

    // the head: back pair, a tall middle, a front pair, one light front cup
    const head = document.createElementNS(NS, "g");
    head.setAttribute("transform", "translate(0 -4)");
    const petals = [
      { rot: -22, len: 42, wid: 13, fill: deep },
      { rot: 22, len: 42, wid: 13, fill: deep },
      { rot: 0, len: 48, wid: 13, fill: mid },
      { rot: -11, len: 40, wid: 14, fill: mid },
      { rot: 11, len: 40, wid: 14, fill: mid },
      { rot: 0, len: 38, wid: 15, fill: light },
    ];
    for (const p of petals) {
      const el = document.createElementNS(NS, "path");
      el.setAttribute("d", tulipPetal(p.len, p.wid));
      el.setAttribute("fill", p.fill);
      el.setAttribute("transform", `rotate(${p.rot})`);
      head.appendChild(el);
    }
    svg.appendChild(head);

    return svg;
  }

  // config picks the artwork; peony stays the default for old configs
  const buildFlower =
    CFG.flower && CFG.flower.type === "tulip" ? buildTulip : buildPeony;

  /* ---------- scatter the background flower garden ---------- */
  const PEONIES = [
    { x: 2, y: 6, s: 26, r: -12 },
    { x: 80, y: 2, s: 30, r: 14 },
    { x: 68, y: 70, s: 34, r: -8 },
    { x: 5, y: 64, s: 30, r: 10 },
    { x: 40, y: -6, s: 22, r: 6 },
    { x: 88, y: 38, s: 24, r: -16 },
    { x: -4, y: 32, s: 24, r: 18 },
    { x: 52, y: 80, s: 22, r: -6 },
  ];

  for (const p of PEONIES) {
    const d = document.createElement("div");
    d.className = "peony";
    d.style.left = p.x + "%";
    d.style.top = p.y + "%";
    d.style.setProperty("--s", p.s);
    d.style.setProperty("--rot", p.r + "deg");
    d.appendChild(buildFlower());
    garden.appendChild(d);
  }

  // the flower she carries
  flower.appendChild(buildFlower());

  /* ---------- mood: ease the live values toward a target ---------- */
  const target = { bloom: 0, wilt: 0 };
  const cur = { bloom: 0, wilt: 0 };
  let locked = false; // true once she says Yes

  const INK_BASE = [74, 31, 51];
  const INK_ROSE = [150, 28, 82];
  const INK_PALE = [233, 210, 217];

  // mood comes from how close the peony is to each basket
  function updateMood(x, y) {
    if (locked) return;
    const [yx, yy] = center(basketYes);
    const [nx, ny] = center(basketNo);
    const dY = dist(x, y, yx, yy);
    const dN = dist(x, y, nx, ny);
    const R = Math.min(innerWidth, innerHeight) * 0.6;

    const engage = clamp(1 - Math.min(dY, dN) / R, 0, 1);
    const side = clamp(((dN - dY) / (dN + dY)) * 1.7, -1, 1);

    target.bloom = engage * clamp(side, 0, 1);
    target.wilt = engage * clamp(-side, 0, 1);
  }

  function relax() {
    if (locked) return;
    target.bloom = 0;
    target.wilt = 0;
  }

  function tick() {
    cur.bloom = lerp(cur.bloom, target.bloom, 0.12);
    cur.wilt = lerp(cur.wilt, target.wilt, 0.12);

    root.style.setProperty("--bloom", cur.bloom.toFixed(3));
    root.style.setProperty("--wilt", cur.wilt.toFixed(3));
    bgBloom.style.opacity = cur.bloom.toFixed(3);
    bgWilt.style.opacity = cur.wilt.toFixed(3);

    let ink = mix(INK_BASE, INK_ROSE, cur.bloom * 0.6);
    ink = mix(ink, INK_PALE, cur.wilt * 0.85);
    root.style.setProperty("--ink", rgb(ink));

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* ---------- apply the personalized text from config ---------- */
  function applyConfig() {
    if (CFG.pageTitle) document.title = CFG.pageTitle;

    // "<name>,<br><question>"
    if (questionEl) {
      questionEl.textContent = "";
      const span = document.createElement("span");
      span.className = "name";
      span.textContent = CFG.name || "";
      questionEl.appendChild(span);
      questionEl.appendChild(document.createTextNode(","));
      questionEl.appendChild(document.createElement("br"));
      questionEl.appendChild(document.createTextNode(CFG.question || ""));
    }

    const yes = CFG.yes || {};
    if (fxEmoji && yes.emoji) fxEmoji.textContent = yes.emoji;
    if (fxHeading && yes.heading != null) fxHeading.textContent = yes.heading;
    if (fxMessage && yes.message != null) fxMessage.textContent = yes.message;
    if (fxSign && yes.signature != null) fxSign.textContent = yes.signature;

    if (yesLabel && CFG.yesLabel) yesLabel.textContent = CFG.yesLabel;
    if (noLabel && CFG.noLabel) noLabel.textContent = CFG.noLabel;
    if (CFG.hint) hint.textContent = CFG.hint;
  }
  applyConfig();

  /* ---------- the date planner (the steps after she says yes) ----------
     yes card → food grid → day & time → "it's a date", and her picks
     are quietly emailed home via formsubmit.co (fails silently offline —
     the confirmation card shows everything on screen regardless). */
  const PLAN = CFG.planner || {};
  const steps = {
    yes: document.getElementById("stepYes"),
    vibe: document.getElementById("stepVibe"),
    food: document.getElementById("stepFood"),
    when: document.getElementById("stepWhen"),
    done: document.getElementById("stepDone"),
  };
  const planBtn = document.getElementById("planBtn");
  const vibeGrid = document.getElementById("vibeGrid");
  const foodGrid = document.getElementById("foodGrid");
  const foodBackBtn = document.getElementById("foodBackBtn");
  const dayInput = document.getElementById("dayInput");
  const timeInput = document.getElementById("timeInput");
  const setDateBtn = document.getElementById("setDateBtn");
  const setText = (id, v) => {
    const el = document.getElementById(id);
    if (el && v != null) el.textContent = v;
  };

  let pickedPlan = ""; // Coffee / Drinks / or the chosen food

  function showStep(name) {
    for (const k in steps) steps[k].classList.toggle("active", k === name);
  }

  // wording from config
  if (CFG.yes && CFG.yes.button) setText("planBtn", CFG.yes.button);
  setText("vibeHeading", PLAN.vibeHeading);
  setText("vibeHint", PLAN.vibeHint);
  setText("foodBackBtn", PLAN.backLabel);
  setText("whenHeading", PLAN.whenHeading);
  const whenNote = document.getElementById("whenNote");
  if (whenNote) {
    if (PLAN.whenNote) whenNote.textContent = PLAN.whenNote;
    else whenNote.remove();
  }
  setText("dayLabel", PLAN.dayLabel);
  setText("timeLabel", PLAN.timeLabel);
  setText("setDateBtn", PLAN.submitLabel);
  const DONE = PLAN.done || {};
  setText("doneEmoji", DONE.emoji);
  setText("doneHeading", DONE.heading);
  setText("doneSign", DONE.signature);

  // a clickable tile, reused for both the vibe grid and the food sub-grid
  function makeTile(item, onPick) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "food";
    const em = document.createElement("span");
    em.className = "food-emoji";
    em.textContent = item.emoji || "🍽️";
    const lb = document.createElement("span");
    lb.className = "food-label";
    lb.textContent = item.label || "";
    b.append(em, lb);
    b.addEventListener("click", () => onPick(b));
    return b;
  }

  // flash the chosen tile, then advance
  function pickTile(grid, btn, next) {
    grid.querySelectorAll(".food").forEach((el) => el.classList.remove("selected"));
    btn.classList.add("selected");
    window.setTimeout(next, 380);
  }

  // step 1: the vibe grid — Coffee / Drinks / Food… A vibe carrying a
  // `foods` list drills into the sub-grid; otherwise its label is the pick.
  const VIBES =
    PLAN.vibes && PLAN.vibes.length
      ? PLAN.vibes
      : [
          { emoji: "☕", label: "Coffee" },
          { emoji: "🍸", label: "Drinks" },
          { emoji: "🍽️", label: "Food", foods: [{ emoji: "🍕", label: "Pizza" }] },
        ];
  let foodBuilt = false;
  for (const v of VIBES) {
    const tile = makeTile(v, (btn) => {
      if (v.foods && v.foods.length) {
        setText("foodHeading", v.heading || "What are we eating? 😋");
        setText("foodHint", v.hint || PLAN.vibeHint);
        if (!foodBuilt) {
          for (const f of v.foods) {
            foodGrid.appendChild(
              makeTile(f, (fb) => {
                pickedPlan = f.label || "";
                pickTile(foodGrid, fb, () => showStep("when"));
              })
            );
          }
          foodBuilt = true;
        }
        pickTile(vibeGrid, btn, () => showStep("food"));
      } else {
        pickedPlan = v.label || "";
        pickTile(vibeGrid, btn, () => showStep("when"));
      }
    });
    vibeGrid.appendChild(tile);
  }

  // time choices follow the picked day (availability), with a placeholder
  // she has to move past; before a day is picked the list stays empty
  const AVAIL = PLAN.availability || {};
  function fillTimes(list, placeholder) {
    timeInput.textContent = "";
    const ph = document.createElement("option");
    ph.value = "";
    ph.disabled = true;
    ph.selected = true;
    ph.hidden = true;
    ph.textContent = placeholder;
    timeInput.appendChild(ph);
    for (const t of list) {
      const o = document.createElement("option");
      o.value = t;
      o.textContent = t;
      timeInput.appendChild(o);
    }
  }
  // exact date → weekly default for that weekday → last-resort list.
  // An empty list means "not available that day".
  const WD = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  function timesForDay(day) {
    if (Object.prototype.hasOwnProperty.call(AVAIL, day)) return AVAIL[day];
    const weekly = PLAN.weekly || {};
    const wd = WD[new Date(day + "T00:00:00").getDay()];
    if (weekly[wd]) return weekly[wd];
    return PLAN.times || ["6:30 pm", "8:00 pm"];
  }
  fillTimes([], PLAN.dayFirstPlaceholder || "pick a day first…");

  // the calendar window: config's dayMin/dayMax, never earlier than today
  const now = new Date();
  const p2 = (n) => String(n).padStart(2, "0");
  const today = `${now.getFullYear()}-${p2(now.getMonth() + 1)}-${p2(now.getDate())}`;
  dayInput.min = PLAN.dayMin && PLAN.dayMin > today ? PLAN.dayMin : today;
  if (PLAN.dayMax) dayInput.max = PLAN.dayMax;

  function validateWhen() {
    // checkValidity catches a hand-typed date outside min/max
    setDateBtn.disabled = !(dayInput.value && dayInput.checkValidity() && timeInput.value);
  }
  dayInput.addEventListener("input", () => {
    // a new day means a new set of hours, so any picked time resets
    if (dayInput.value && dayInput.checkValidity()) {
      const list = timesForDay(dayInput.value);
      fillTimes(
        list,
        list.length
          ? PLAN.timePlaceholder || "Select a time…"
          : PLAN.unavailableText || "i'm not free that day 🙈 pick another?"
      );
    } else {
      fillTimes([], PLAN.dayFirstPlaceholder || "pick a day first…");
    }
    validateWhen();
  });
  timeInput.addEventListener("change", validateWhen);

  planBtn.addEventListener("click", () => showStep("vibe"));

  // "← back" from the food sub-grid returns to the vibe choice
  if (foodBackBtn) {
    foodBackBtn.addEventListener("click", () => {
      vibeGrid.querySelectorAll(".food").forEach((el) => el.classList.remove("selected"));
      showStep("vibe");
    });
  }

  const prettyDay = (iso) =>
    new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });

  setDateBtn.addEventListener("click", () => {
    if (!dayInput.value || !timeInput.value) return;
    const day = prettyDay(dayInput.value);
    const time = timeInput.value;
    const pick = pickedPlan || "Our date";
    const msg = (DONE.message || "{pick} on {day} at {time}")
      .replace("{pick}", pick)
      .replace("{food}", pick) // {food} kept working for older configs
      .replace("{day}", day)
      .replace("{time}", time);
    setText("doneMessage", msg);
    showStep("done");
    sendPicks(pickedPlan, day, time);
  });

  function sendPicks(plan, day, time) {
    if (!PLAN.email) return;
    fetch("https://formsubmit.co/ajax/" + PLAN.email, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `${CFG.name || "She"} said yes! 💌`,
        _template: "table",
        name: CFG.name || "",
        plan: plan || "",
        day: day,
        time: time,
      }),
    }).catch(() => {}); // offline? the on-screen card still has it all
  }

  /* ---------- the hint ---------- */
  let hintGone = false;
  function fadeHint() {
    if (hintGone) return;
    hintGone = true;
    hint.classList.add("gone");
  }

  /* ---------- place the flower at rest ---------- */
  const home = { x: 0, y: 0 };
  function setFlower(x, y) {
    flower.style.left = x + "px";
    flower.style.top = y + "px";
  }
  function placeFlowerHome() {
    const w = flower.offsetWidth;
    const h = flower.offsetHeight;
    home.x = innerWidth / 2 - w / 2;
    home.y = innerHeight * 0.28 - h / 2; // up top, so the drag goes down past No
    setFlower(home.x, home.y);
  }

  // Stack the baskets vertically so the only way down to "Yes" runs straight
  // through "No" — she can't reach Yes on the first try without meeting No.
  function placeBaskets() {
    const yw = basketYes.offsetWidth;
    const yh = basketYes.offsetHeight;
    const nw = basketNo.offsetWidth;
    const nh = basketNo.offsetHeight;
    // Yes waits at the bottom-center...
    basketYes.style.left = innerWidth / 2 - yw / 2 + "px";
    basketYes.style.top = innerHeight * 0.82 - yh / 2 + "px";
    // ...No sits dead-center, square on the path down to Yes
    basketNo.style.left = innerWidth / 2 - nw / 2 + "px";
    basketNo.style.top = innerHeight * 0.52 - nh / 2 + "px";
  }

  placeBaskets();
  placeFlowerHome();

  function returnHome() {
    flower.classList.add("returning");
    setFlower(home.x, home.y);
    window.setTimeout(() => flower.classList.remove("returning"), 450);
    relax();
  }

  /* ---------- the "No" basket evades, then refuses ---------- */
  let noLoose = false;
  let lastDodge = 0;
  let noScale = 1;
  let taunt = 0;
  const TAUNTS =
    CFG.taunts && CFG.taunts.length
      ? CFG.taunts
      : ["No", "Nope 🙈", "Try Yes 💕", "No?", "Catch me", "Not that one 😄", "Hee hee"];

  function goLooseNo() {
    if (noLoose) return;
    const r = basketNo.getBoundingClientRect();
    basketNo.style.left = r.left + "px";
    basketNo.style.top = r.top + "px";
    noLoose = true;
  }

  function tauntNo() {
    taunt = (taunt + 1) % TAUNTS.length;
    noLabel.textContent = TAUNTS[taunt];
    noScale = Math.max(0.72, noScale - 0.04);
    basketNo.style.setProperty("--scale", noScale.toFixed(2));
  }

  // slide the No basket to the lower-screen spot farthest from the peony
  function dodgeNo(fx, fy) {
    goLooseNo();
    const w = basketNo.offsetWidth;
    const h = basketNo.offsetHeight;
    const m = 12;
    const yMin = innerHeight * 0.5;
    const yMax = innerHeight - h - m;
    const yRect = basketYes.getBoundingClientRect();

    let best = null;
    let bestD = -1;
    for (let i = 0; i < 24; i++) {
      const x = m + Math.random() * (innerWidth - w - 2 * m);
      const y = yMin + Math.random() * Math.max(1, yMax - yMin);
      // don't land on top of the Yes basket
      const pad = 28;
      const onYes = !(
        x + w < yRect.left - pad ||
        x > yRect.right + pad ||
        y + h < yRect.top - pad ||
        y > yRect.bottom + pad
      );
      if (onYes) continue;
      const d = dist(x + w / 2, y + h / 2, fx, fy);
      if (d > bestD) {
        bestD = d;
        best = { x, y };
      }
    }
    if (best) {
      basketNo.style.left = best.x + "px";
      basketNo.style.top = best.y + "px";
    }
  }

  function maybeDodgeNo(fx, fy) {
    const [nx, ny] = center(basketNo);
    const reach = basketNo.offsetWidth * 0.9 + 90;
    if (dist(fx, fy, nx, ny) > reach) return;
    const now = performance.now();
    if (now - lastDodge < 120) return;
    lastDodge = now;
    dodgeNo(fx, fy);
    tauntNo();
    fadeHint();
  }

  // even if she manages to drop it on "No", the basket refuses
  function rejectNo() {
    basketNo.classList.remove("reject");
    void basketNo.offsetWidth; // restart the shake animation
    basketNo.classList.add("reject");
    tauntNo();
    returnHome();
  }

  /* ---------- she said yes ---------- */
  function sayYes() {
    if (locked) return;
    // drop the peony into the Yes basket
    const r = basketYes.getBoundingClientRect();
    flower.classList.add("returning");
    setFlower(
      r.left + r.width / 2 - flower.offsetWidth / 2,
      r.top + r.height / 2 - flower.offsetHeight / 2
    );
    basketYes.classList.add("accept");
    celebrate();
  }

  function celebrate() {
    locked = true;
    target.bloom = 1;
    target.wilt = 0;
    fadeHint();
    document.body.classList.add("celebrate");
    finale.classList.add("show");
    finale.setAttribute("aria-hidden", "false");
    rainPetals();
  }

  function rainPetals() {
    const shades = [
      "linear-gradient(135deg, #ffd0e4, #ff7eb3)",
      "linear-gradient(135deg, #ffe0ec, #ff9cc4)",
      "linear-gradient(135deg, #ffb3d1, #e83e7d)",
    ];
    for (let i = 0; i < 46; i++) {
      const el = document.createElement("div");
      el.className = "petal";
      const size = 10 + Math.random() * 16;
      el.style.left = Math.random() * 100 + "vw";
      el.style.width = size + "px";
      el.style.height = size + "px";
      el.style.background = shades[i % shades.length];
      el.style.setProperty("--dx", Math.random() * 40 - 20 + "vw");
      el.style.setProperty("--spin", 360 + Math.random() * 540 + "deg");
      const dur = 4 + Math.random() * 5;
      const delay = Math.random() * 4;
      el.style.animation = `petalfall ${dur}s linear ${delay}s infinite`;
      petalLayer.appendChild(el);
    }
  }

  /* ---------- dragging the peony ---------- */
  let dragging = false;
  let pid = null;
  const grab = { x: 0, y: 0 };

  flower.addEventListener("pointerdown", (e) => {
    if (locked) return;
    e.preventDefault();
    dragging = true;
    pid = e.pointerId;
    try {
      flower.setPointerCapture(pid);
    } catch (_) {}
    flower.classList.remove("returning");
    flower.classList.add("dragging");
    const r = flower.getBoundingClientRect();
    grab.x = e.clientX - r.left;
    grab.y = e.clientY - r.top;
    fadeHint();
  });

  flower.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const x = e.clientX - grab.x;
    const y = e.clientY - grab.y;
    setFlower(x, y);
    const cx = x + flower.offsetWidth / 2;
    const cy = y + flower.offsetHeight / 2;
    updateMood(cx, cy);
    maybeDodgeNo(cx, cy);
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    flower.classList.remove("dragging");
    try {
      flower.releasePointerCapture(pid);
    } catch (_) {}

    const cx = (parseFloat(flower.style.left) || 0) + flower.offsetWidth / 2;
    const cy = (parseFloat(flower.style.top) || 0) + flower.offsetHeight / 2;

    if (pointIn(cx, cy, basketYes, 40)) {
      sayYes();
    } else if (pointIn(cx, cy, basketNo, 24)) {
      rejectNo();
    } else {
      returnHome();
    }
  }

  flower.addEventListener("pointerup", endDrag);
  flower.addEventListener("pointercancel", () => {
    if (!dragging) return;
    dragging = false;
    flower.classList.remove("dragging");
    returnHome();
  });

  // keyboard fallback: there's no way to drag, so Enter/Space says yes
  flower.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      sayYes();
    }
  });

  /* ---------- keep things sane on resize/rotate ---------- */
  window.addEventListener("resize", () => {
    if (locked || dragging) return;
    noLoose = false; // No basket returns to its center gatekeeper spot
    placeBaskets();
    placeFlowerHome();
  });
})();
