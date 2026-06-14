/* ============================================================
   you've got mail — YOUR ONE FILE TO EDIT 💌
   ------------------------------------------------------------
   This is the template. For each new person, change the values
   below, save, and reload — that's the whole customization.
   (You never need to touch script.js / style.css unless you
   want to tweak deeper colors or behavior.)

   Per-person checklist: name • whenNote (or "") • availability
   dates • flower colors. Everything else can usually stay.
   ============================================================ */

window.CONFIG = {
  // ── Who you're asking ──────────────────────────────────────
  name: "Her Name", // ← change me each time (shown big at the top)
  question: "will you go out with me?", // the line under her name

  // ── The payoff when she says yes ──────────────────────────
  yes: {
    emoji: "💌",
    heading: "Knew it 😏",
    message: "now, about that date…",
    signature: "— Ali", // your name
    button: "let's plan it →", // takes her into the date planner
  },

  // ── The date planner (the steps after she says yes) ────────
  planner: {
    // her picks are quietly emailed here when she sets the date
    // (powered by formsubmit.co — already activated for this address)
    email: "aliezzeddine10@gmail.com",

    // step 1 — what KIND of date? "pick your vibe."
    //   Each vibe is a tile. A vibe WITHOUT a `foods` list is the final
    //   pick (Coffee, Drinks). A vibe WITH a `foods` list drills into a
    //   second grid of choices (Food → pizza / sushi / …).
    vibeHeading: "What are we feeling? ☕🍸🍽️",
    vibeHint: "pick your vibe",
    vibes: [
      { emoji: "☕", label: "Coffee" },
      { emoji: "🍸", label: "Drinks" },
      {
        emoji: "🍽️",
        label: "Food",
        heading: "What are we eating? 😋", // shown on the sub-grid
        foods: [
          { emoji: "🍕", label: "Pizza" },
          { emoji: "🍣", label: "Sushi" },
          { emoji: "🍔", label: "Burgers" },
          { emoji: "🍝", label: "Pasta" },
          { emoji: "🌮", label: "Tacos" },
          { emoji: "🍜", label: "Ramen" },
          { emoji: "🥩", label: "Steak" },
        ],
      },
    ],
    backLabel: "← back", // returns from the food sub-grid to the vibes

    // step 2 — when?
    whenHeading: "So… when are you free?",
    whenNote: "", // optional soft line under the heading; "" hides it
    //   e.g. "i'd really love to see you this weekend 🙈 but no pressure"
    dayLabel: "Pick a Day 📅",
    timeLabel: "What Time? ⏰",
    timePlaceholder: "Select a time…",
    dayFirstPlaceholder: "pick a day first…",
    unavailableText: "i'm not free that day 🙈 pick another?",

    // Optional fixed calendar window (inclusive). Leave commented for
    // "any day from today on".
    // dayMin: "2026-07-01",
    // dayMax: "2026-07-07",

    // Exact-date overrides — an empty list [] means "unavailable that day".
    // Use these for trips / busy days. Examples:
    //   "2026-07-04": [],                      // away all day
    //   "2026-07-05": ["7:00 pm", "9:00 pm"],  // only these two slots
    availability: {},

    // Default free hours by weekday (used when a date isn't overridden).
    weekly: {
      mon: ["7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      tue: ["7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      wed: ["7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      thu: ["7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      fri: ["7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      sat: ["5:00 pm", "6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      sun: ["5:00 pm", "6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
    },

    // Last-resort list if a day matches neither an override nor weekly.
    times: ["7:00 pm", "8:00 pm", "9:00 pm"],

    submitLabel: "set the date! ♥",

    // step 3 — it's official. {pick} = Coffee / Drinks / the food.
    done: {
      emoji: "💕",
      heading: "It's a date!",
      message: "{pick} on {day} at {time}",
      signature: "— Ali",
    },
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
  hint: "drag the tulip to your answer 🌷",
  yesLabel: "Yes",
  noLabel: "No",
  pageTitle: "You've Got Mail", // the browser tab title

  // ── The flower ─────────────────────────────────────────────
  //    type: "tulip" or "peony" — picks the artwork.
  //    petals: outer/deep shade → inner/light shade.
  //    Examples:
  //      pink tulips: type "tulip", petals ["#c92a6d", "#ef5e9c", "#ff9cc4"], stem "#4f9a63"
  //      pink peony:  type "peony", petals ["#d94e8a", "#ff6fa6", "#ff9cc4", "#ffc4dd"], center "#ffe39a"
  //      red roses:   type "peony", petals ["#a01030", "#c81e3c", "#e8344f", "#ff6f7e"], center "#3a0a12"
  flower: {
    type: "tulip",
    petals: ["#c92a6d", "#ef5e9c", "#ff9cc4"],
    stem: "#4f9a63",
    center: "#ffe39a", // only used by the peony
  },
};
