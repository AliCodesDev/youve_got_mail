# you've got mail 💌

A small, single-page web app — a playful, reusable way to ask someone out.

A flower (tulip or peony — your pick) sits at the top; she drags it down into a
**Yes** or **No** basket.

- Drag toward **Yes** → the flowers bloom, warm and bright.
- Drag toward **No** → the page darkens and wilts. The No basket sits dead-center
  on the path, so she meets it first — it dodges away and refuses the drop (the
  flower springs back) if she ever forces it.
- Dropping in **Yes** → a petal-burst, your message… and a little **date planner**:
  she picks the vibe (**Coffee**, **Drinks**, or **Food** → pizza/sushi/…), then a
  day and time, and her picks are quietly emailed to you while the "It's a date!"
  card seals the deal.

One drag-and-drop mechanic (built on Pointer Events) drives both touch and mouse,
so it behaves reliably on phone and desktop alike.

## Make it yours — edit one file

Everything personal lives in **`config.js`**. Open it, change the values, reload.
That's the whole customization — you never have to touch `script.js` or `style.css`.

```js
window.CONFIG = {
  name: "Alice",
  question: "will you go out with me?",
  yes: { emoji: "💌", heading: "Knew it 😏", message: "now, about that date…", signature: "— Ali", button: "let's plan it →" },
  planner: {
    email: "you@example.com",            // her picks land in your inbox
    foods: [{ emoji: "🍕", label: "Pizza" }, { emoji: "☕", label: "Coffee" }, ...],
    times: ["12:00 pm", "6:30 pm", "8:00 pm", ...],
    done: { heading: "It's a date!", message: "{food} on {day} at {time}", ... },
  },
  taunts: ["No", "Nope 🙈", "Try Yes 💕", ...],
  hint: "drag the tulip to your answer 🌷",
  yesLabel: "Yes",
  noLabel: "No",
  pageTitle: "You've Got Mail",
  flower: { type: "tulip", petals: ["#c92a6d", "#ef5e9c", "#ff9cc4"], stem: "#4f9a63" },
};
```

- **Name / question / message** — the text she sees.
- **planner** — the date-planner steps: the **vibes** (each is a tile; one with a
  `foods` list drills into a food sub-grid, one without is a final pick like Coffee
  or Drinks), the optional `whenNote`, the calendar window (`dayMin`/`dayMax`), your
  free hours by weekday (`weekly`) with exact-date overrides (`availability`, empty
  list `[]` = unavailable), and the final "It's a date!" card (`{pick}` / `{day}` /
  `{time}` get filled in with her choices).
- **planner.email** — where her picks are sent, via the free
  [formsubmit.co](https://formsubmit.co) relay. **One-time setup:** the very
  first submission emails that address an activation link — run through the
  flow yourself once, click the link, and every submission after lands in your
  inbox. (Needs the page to be served over the internet; on-screen confirmation
  works regardless.)
- **taunts** — what the No basket says as it runs away (it cycles through them).
- **flower.type** — `"tulip"` or `"peony"` picks the artwork; **flower.petals**
  recolors it for anyone (red roses, white lily, etc. — examples are in
  `config.js`).

Want to go further (background mood colors, button styles, animation speed)? Those
live in `style.css`, which is commented by section.

## Project structure

```
.
├── index.html   # page structure
├── config.js    # ← the only file you edit to personalize it
├── script.js    # interaction logic (drag, bloom/wilt, dodging No, finale)
├── style.css    # styling, peony palette, animations
└── README.md
```

No build step, no dependencies — plain HTML/CSS/JS that runs straight in the browser.

## Run locally

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

(Opening `index.html` directly in a browser works too.)

## Deploy

Pick whichever fits — it's just three static files.

- **GitHub Pages** (free, needs a **public** repo): push, then
  *Settings → Pages → Deploy from a branch → `main` / `root`.*
- **Private repo?** GitHub Pages won't serve a private repo on the Free plan. Use a
  static host that supports private projects instead — **Netlify**, **Vercel**, or
  **Cloudflare Pages** — each gives a free `*.app` URL. With the Netlify CLI, for
  example: `npx netlify-cli deploy --dir . --prod`.
