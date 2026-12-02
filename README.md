# Hard30

I bet ₹1,00,000 on myself: 30 days, 6 rules. Break one and the money goes to charity.

Live: https://kapil-hard30.pages.dev/

Plain HTML/CSS/JS with no build step. Cloudflare Pages deploys every push to `main` (build command: none, output directory: `/`).

## Files
- `data.js`: **the only file you edit.** Owner info, challenge state, rules, pledges
- `index.html`, `styles.css`, `app.js`: the site
- `assets/me.jpg`: profile photo
- `assets/og.png`: share preview image (1200×630) for X and WhatsApp
- `private/`: never committed (git-ignored)

## Daily update
After posting proof on X, set `verifiedDay` in `data.js` to that day number. Only days up to `verifiedDay` show as done on the tracker.

## Adding a pledge
Supporters confirm on WhatsApp. Add a line at the top of `pledges` in `data.js`:
```js
{ name: "Rahul Sharma", handle: "rahul_codes", avatar: "", amount: 500, date: "2026-12-03", status: "pledged" },
```
- `handle`: X handle without `@`, or `""`
- `avatar`: `""` uses the X profile photo, else a blank avatar
- `status`: `"pledged"` now, `"paid"` after they donate on day 30

## If a rule is broken
Set `status: "failed"` and `failedOnDay: <day>`. After day 30, set `status: "completed"`.

## Preview locally
Open `index.html` in a browser.
