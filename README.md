# AI Excuse Generator

A simple tool that generates random excuses for school, parents, and other situations.
I built this because I kept coming up with excuses anyway, so I figured I'd automate it.

---

## Screenshot

> *(screenshot coming soon, i'll add one when I remember to take one)*

---

## Features

- Three categories: School, Parents, Other
- Over 300 different excuses stored locally
- Copy to clipboard button
- Fade animation on each new excuse
- Vintage / retro aesthetic
- Works offline, no internet needed
- No backend, no API, nothing fancy

---

## Tech Stack

- HTML
- CSS (no frameworks)
- Vanilla JavaScript (no libraries)

That's it. No npm, no build step, no configuration files.

---

## How to Run

1. Download or clone the repo
2. Open `index.html` in any browser
3. Click "Generate Excuse"

There's nothing to install. It just works.

---

## Folder Structure

```
ai-excuse-generator/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── fonts/     (placeholder, using Google Fonts for now)
    └── images/    (placeholder for screenshots)
```

---

## Notes

All the excuses are hardcoded in arrays inside `script.js`. No AI is actually involved in the generation — it's just random selection from the list. The name is ironic.

The design is intentionally old-school. I wanted it to feel like something from 2005 that actually still works.

---

## Known Issues

- The copy button falls back to `execCommand` on older browsers, which is deprecated but whatever
- No dark mode (might add later)
- Google Fonts won't load if you're offline — it falls back to Courier New which is fine

---

## Future Ideas (probably won't do these but maybe)

- Add a favorites list
- Let users submit their own excuses
- Export as PDF (lol)
- Dark mode toggle
- More categories (work, gym, social events)

---

## License

Do whatever you want with it.
