# you've got mail 💌

A small single-page web app — a playful way to ask someone out.

It opens on a neutral background with one question and a peony she drags into a
**Yes** or **No** basket:

- Drag toward **Yes** → pink peonies (pivoines roses) bloom in, warm and bright.
- Drag toward **No** → the page darkens and the peonies wilt — and the No basket
  slides away as the peony nears, then refuses the drop outright (the flower
  springs back) if she ever forces it.
- Dropping in **Yes** → a peony bloom-burst and the real message.

One drag-and-drop mechanic (built on Pointer Events) drives both touch and mouse,
so it behaves reliably on phone and desktop alike.

## Project structure

```
.
├── index.html   # markup / page structure
├── style.css    # styling, peony palette, animations
├── script.js    # interaction logic (proximity, dodging No, wilting)
└── README.md
```

No build step, no dependencies — it's plain HTML/CSS/JS that runs straight in the browser.

## Run locally

From this folder, start a simple static server and open the page:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

(Opening `index.html` directly in a browser also works.)

## Deploy (GitHub Pages)

1. Push this repo to GitHub.
2. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `root`.**
3. Wait ~1 minute, then share the published URL.
