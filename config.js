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
  name: "Alice", // her name (shown big at the top)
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
    // (powered by formsubmit.co — the very first submission sends
    //  this address a one-time activation email; click it once)
    email: "aliezzeddine10@gmail.com",

    // step 1: what are we eating?
    foodHeading: "What are we feeling? 🍽️✨",
    foodHint: "pick your vibe",
    foods: [
      { emoji: "🍕", label: "Pizza" },
      { emoji: "🍣", label: "Sushi" },
      { emoji: "🍔", label: "Burgers" },
      { emoji: "🍝", label: "Pasta" },
      { emoji: "🌮", label: "Tacos" },
      { emoji: "🍜", label: "Ramen" },
      { emoji: "☕", label: "Coffee" },
      { emoji: "🥩", label: "Steak" },
    ],

    // step 2: when?
    whenHeading: "So… when are you free?",
    dayLabel: "Pick a Day 📅",
    timeLabel: "What Time? ⏰",
    timePlaceholder: "Select a time…",
    dayFirstPlaceholder: "pick a day first…",

    // the calendar only offers days between these two (inclusive)
    dayMin: "2026-06-12",
    dayMax: "2026-06-14",

    // your free hours per day — the time list follows the day she picks
    availability: {
      "2026-06-12": ["9:00 pm", "10:00 pm", "11:00 pm"], // friday
      "2026-06-13": ["6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"], // saturday
      "2026-06-14": ["2:00 pm", "3:00 pm", "4:00 pm", "5:00 pm", "6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"], // sunday
    },

    // fallback time list, used for any pickable day not listed above
    times: ["6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm"],

    submitLabel: "set the date! ♥",

    // step 3: it's official. {food} {day} {time} get filled in.
    done: {
      emoji: "💕",
      heading: "It's a date!",
      message: "{food} on {day} at {time}",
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
  //      pink peony:  type "peony", petals ["#d94e8a", "#ff6fa6", "#ff9cc4", "#ffc4dd"], center "#ffe39a"
  //      red roses:   type "peony", petals ["#a01030", "#c81e3c", "#e8344f", "#ff6f7e"], center "#3a0a12"
  //      pink tulips: type "tulip", petals ["#c92a6d", "#ef5e9c", "#ff9cc4"], stem "#4f9a63"
  flower: {
    type: "tulip",
    petals: ["#c92a6d", "#ef5e9c", "#ff9cc4"],
    stem: "#4f9a63",
    center: "#ffe39a", // only used by the peony
  },
};
