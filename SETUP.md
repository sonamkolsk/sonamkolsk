# Sonam Kol portfolio

A plain HTML, CSS and JavaScript site. There is no build step.

## Put it online with GitHub Pages
1. Upload everything in this folder to the public repository, keeping `index.html` at the top level. The existing `README.md` can stay: it is what shows on the GitHub profile.
2. Open Settings, then Pages. Choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
3. GitHub shows the site address on that page after a minute or two.

## Turn on the contact form (once)
The form uses FormSubmit (https://formsubmit.co), which needs no account.
1. Send a test message from the live site.
2. FormSubmit emails an activation link to the address in `content.js`. Sonam clicks it.
3. Send a second test to confirm that it arrives. Messages reach her only after activation.

## Change things
- Form address, gallery photos, captions and opening looks: `content.js`
- Text and visible contact links: `index.html`
- Measurements: the cards in `index.html` and `VALUES` at the top of `app.js`
- New photo: add `img/025.webp` and a smaller `img/025-s.webp` (about 560 px wide), then a line in `content.js`

Font: Sora, under the licence in `fonts/`.
