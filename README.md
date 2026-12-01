# Hard30

30 days. Zero bites off plan. ₹1,00,000 to charity if I break.

Plain HTML/CSS/JS. No build step. Netlify publishes the repo root (`netlify.toml`).

## Files
- `data.js` — **the only file you edit**: owner info, challenge status, rules, donations
- `index.html`, `styles.css`, `app.js` — the site
- `assets/me.jpg` — your profile photo
- `assets/avatars/` — donor photos (optional)
- `private/` — payment screenshots. Git-ignored. Never commit these.

## Adding a donation
1. Save the payment screenshot to `private/screenshots/YYYY-MM-DD-name.jpg`.
2. Add a block to the top of `donations` in `data.js`:
   ```js
   { name: "Rahul Sharma", handle: "rahul_codes", avatar: "", amount: 500, date: "2026-12-03" },
   ```
   - `handle`: X handle without `@`, or `""`.
   - `avatar`: `""` tries the X profile photo automatically, then falls back to a blank avatar. To pin a photo, save it as `assets/avatars/<handle>.jpg` and put that path here.
3. Commit and push. Netlify redeploys in about a minute.

## If a rule is broken
In `data.js` set `status: "failed"` and `failedOnDay: <day>`.
After day 30, set `status: "completed"`.

## Preview locally
Open `index.html` in a browser. No server needed.
