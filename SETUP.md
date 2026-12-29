# Sonam Kol portfolio

A plain HTML, CSS and JavaScript site. There is no build step.

## Put it online with GitHub Pages
1. Upload everything in this folder to the public repository, keeping `index.html` at the top level. The existing `README.md` can stay: it is what shows on the GitHub profile.
2. Open Settings, then Pages. Choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
3. GitHub shows the site address on that page after a minute or two.

## Contact form
The form uses FormGong (https://formgong.com). Sign in there to choose which inbox receives messages and to read past ones.
The form key is public by design. It is in `content.js` and in the hidden `access_key` field in `index.html`; change both together.

## Change things
- Form key, gallery photos, captions and opening looks: `content.js`
- Text and visible contact links: `index.html`
- Measurements: the cards in `index.html` and `VALUES` at the top of `app.js`
- New photo: add `img/025.webp` and a smaller `img/025-s.webp` (about 560 px wide), then a line in `content.js`

Font: Sora, under the licence in `fonts/`.
