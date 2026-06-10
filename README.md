# you've got mail 💌

A small, single-page web app — a playful, reusable way to ask someone out.

A pink peony sits at the top; she drags it down into a **Yes** or **No** basket.

- Drag toward **Yes** → the peonies (pivoines roses) bloom, warm and bright.
- Drag toward **No** → the page darkens and wilts. The No basket sits dead-center
  on the path, so she meets it first — it dodges away and refuses the drop (the
  flower springs back) if she ever forces it.
- Dropping in **Yes** → a petal-burst and your message.

One drag-and-drop mechanic (built on Pointer Events) drives both touch and mouse,
so it behaves reliably on phone and desktop alike.

## Make it yours — edit one file

Everything personal lives in **`config.js`**. Open it, change the values, reload.
That's the whole customization — you never have to touch `script.js` or `style.css`.

```js
window.CONFIG = {
  name: "Violaine",
  question: "will you go out with me?",
  yes: { emoji: "💌", heading: "Knew it 😏", message: "Dinner Friday?", signature: "— Ali" },
  taunts: ["No", "Nope 🙈", "Try Yes 💕", ...],
  hint: "drag the peony to your answer 🌸",
  yesLabel: "Yes",
  noLabel: "No",
  pageTitle: "You've Got Mail",
  flower: { petals: ["#d94e8a", "#ff6fa6", "#ff9cc4", "#ffc4dd"], center: "#ffe39a" },
};
```

- **Name / question / message** — the text she sees.
- **taunts** — what the No basket says as it runs away (it cycles through them).
- **flower.petals** — recolor the bloom for anyone (red roses, white lily, etc. —
  examples are in `config.js`).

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
