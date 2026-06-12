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
  name: "Nora", // her name (shown big at the top)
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
    // a soft little note under the heading (remove the line to hide it)
    whenNote: "i'd really love to see you tonight 🙈 but no pressure at all",
    dayLabel: "Pick a Day 📅",
    timeLabel: "What Time? ⏰",
    timePlaceholder: "Select a time…",
    dayFirstPlaceholder: "pick a day first…",
    unavailableText: "i'm not free that day 🙈 pick another?",

    // optional calendar window (inclusive). Omitted = any day from today on.
    // dayMin: "2026-06-12",
    // dayMax: "2026-06-14",

    // exact dates override everything — empty list = not available that day
    availability: {
      "2026-06-12": ["8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"], // friday (tonight!)
      "2026-06-13": ["5:00 pm", "6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"], // saturday
      "2026-06-14": [], // sunday — not free
      "2026-06-18": [], // thu–sun: amsterdam
      "2026-06-19": [],
      "2026-06-20": [],
      "2026-06-21": [],
    },

    // default free hours by day of the week (used when a date isn't listed above)
    weekly: {
      mon: ["7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      tue: ["7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      wed: ["7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      thu: ["7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      fri: ["7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      sat: ["5:00 pm", "6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
      sun: ["5:00 pm", "6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm", "10:00 pm", "11:00 pm"],
    },

    // last-resort time list if a day matches neither of the above
    times: ["7:00 pm", "8:00 pm", "9:00 pm"],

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
