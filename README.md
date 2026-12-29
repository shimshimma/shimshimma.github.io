# Shim Shimma Documentation Site

Handcrafted, zero-dependency static site powering [https://shimshimma.github.io/](https://shimshimma.github.io/), linking directly into the main repository at [`shimshimma/shimshimma`](https://github.com/shimshimma/shimshimma).

## Adding Your Walkthrough YouTube Video

Open `app.js` and paste the 11-character YouTube video ID into:

```js
const YOUTUBE_VIDEO_ID = "YOUR_11_CHAR_ID";
```

Push to `main` and GitHub Pages will automatically replace the placeholder frame with a click-to-load, privacy-enhanced `youtube-nocookie.com` embed.

## Files

- `index.html` — semantic page markup & deep links into `shimshimma/shimshimma/docs/*` and `shims/*/shim.json`
- `styles.css` — editorial Paper & Ink design system with light/dark theme tokens
- `app.js` — YouTube video slot, theme toggle, copy buttons, and shim category filter
- `assets/delegate-shim.webp` — workflow diagram copied from `shimshimma/shimshimma/docs/images/`
- `.nojekyll` — serves static files directly without Jekyll processing
