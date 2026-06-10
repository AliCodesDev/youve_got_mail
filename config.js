/* ============================================================
   you've got mail — YOUR ONE FILE TO EDIT 💌
   ------------------------------------------------------------
   Everything you'd want to personalize lives here. Change the
   values below, save, and reload the page — that's the whole
   customization. (You never need to touch script.js / style.css
   unless you want to tweak deeper colors or behavior.)
   ============================================================ */

window.CONFIG = {
  // ── Who you're asking ──────────────────────────────────────
  name: "Violaine", // her name (shown big at the top)
  question: "will you go out with me?", // the line under her name

  // ── The payoff when she says yes ──────────────────────────
  yes: {
    emoji: "💌",
    heading: "Knew it 😏",
    message: "Dinner Friday?",
    signature: "— Ali", // your name
  },

  // ── What the "No" basket says as it runs away ─────────────
  //    It cycles through these each time it dodges. Add your own.
  taunts: [
    "No",
    "Nope 🙈",
    "Try Yes 💕",
    "No?",
    "Catch me",
    "Not that one 😄",
    "Hee hee",
  ],

  // ── Wording & labels ──────────────────────────────────────
  hint: "drag the peony to your answer 🌸",
  yesLabel: "Yes",
  noLabel: "No",
  pageTitle: "You've Got Mail", // the browser tab title

  // ── The flower's colors (a peony: outer petals → inner) ───
  //    Swap these to recolor the bloom for anyone. Examples:
  //      red roses:   ["#a01030", "#c81e3c", "#e8344f", "#ff6f7e"], center "#3a0a12"
  //      white lily:  ["#e8e2ec", "#f4eef6", "#fbf7fc", "#ffffff"], center "#ffd86b"
  flower: {
    petals: ["#d94e8a", "#ff6fa6", "#ff9cc4", "#ffc4dd"],
    center: "#ffe39a",
  },
};
