{
  const D = window.HARD30;
  const $ = id => document.getElementById(id);
  const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const DEFAULT_AVATAR = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#cfc7bf"/><circle cx="32" cy="25" r="11" fill="#f4f1ec"/><path d="M12 58c2-12 10-18 20-18s18 6 20 18z" fill="#f4f1ec"/></svg>');
  const cleanHandle = h => (h || "").trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?(x|twitter)\.com\//i, "").split(/[/?#]/)[0];

  // Avatar: explicit file > X photo via unavatar > blank default
  function setAvatar(img, avatar, handle) {
    const h = cleanHandle(handle);
    const tries = [avatar, h && "https://unavatar.io/x/" + encodeURIComponent(h) + "?fallback=false"].filter(Boolean);
    let i = 0;
    img.onerror = () => {
      if (i < tries.length) img.src = tries[i++];
      else { img.onerror = null; img.src = DEFAULT_AVATAR; }
    };
    img.src = tries.length ? tries[i++] : DEFAULT_AVATAR;
    img.loading = "lazy";
  }

  // ---- owner
  const o = D.owner, c = D.challenge;
  $("ownerName").textContent = o.name;
  const oh = cleanHandle(o.handle);
  $("ownerHandle").textContent = "@" + oh;
  $("ownerHandle").href = "https://x.com/" + encodeURIComponent(oh);
  $("ownerBio").textContent = o.bio;
  $("ownerAvatar").alt = o.name;
  setAvatar($("ownerAvatar"), o.avatar, o.handle);
  $("stakeBig").textContent = inr(c.stake);

  // ---- charity
  document.querySelectorAll(".charity-name").forEach(el => el.textContent = c.charity.name);
  document.querySelectorAll(".charity-link").forEach(el => { if (c.charity.url) el.href = c.charity.url; else el.removeAttribute("href"); });

  // ---- day maths (India time)
  const DAY = 864e5;
  const istToday = () => { const n = new Date(Date.now() + 330 * 6e4); return Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()); };
  const locked = !c.startDate;
  const [y, m, d] = (c.startDate || "2000-01-01").split("-").map(Number);
  const start = Date.UTC(y, m - 1, d);
  const dayNum = Math.floor((istToday() - start) / DAY) + 1; // 1 = first day
  const fmt = t => new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
  $("dateRange").textContent = locked ? "Not started yet" : fmt(start) + " – " + fmt(start + (c.days - 1) * DAY);

  const failed = c.status === "failed" && c.failedOnDay;
  const finished = c.status === "completed";
  const current = failed ? c.failedOnDay : Math.min(Math.max(dayNum, 0), c.days + 1);

  const verified = Math.min(Number(c.verifiedDay) || 0, c.days);
  let cells = "";
  for (let i = 1; i <= c.days; i++) {
    let cls = "day";
    if (failed) cls += i < c.failedOnDay ? " done" : i === c.failedOnDay ? " fail" : " lost";
    else if (i <= verified) cls += " done";
    else if (!locked && i === current) cls += " today";
    const hasLog = (D.log || []).some(l => l.day === i);
    cells += hasLog && cls.includes("done") ? `<a class="${cls}" href="#day-${i}" title="See Day ${i} proof">${i}</a>` : `<div class="${cls}" title="Day ${i}">${i}</div>`;
  }
  $("grid").innerHTML = cells;

  const done = failed ? c.failedOnDay - 1 : verified;
  $("daysDone").textContent = done;
  $("daysLeft").textContent = failed ? "—" : c.days - done;
  if (c.proofUrl) ["proofLink", "footProof"].forEach(id => { const a = $(id); if (a) a.href = c.proofUrl; });
  if ($("ruleCount")) $("ruleCount").textContent = D.rules.length;
  const ss = $("stakeStatus");
  if (failed) { ss.textContent = "Donated"; ss.className = "lost"; }
  else if (c.status === "completed") { ss.textContent = "Kept"; ss.className = "safe"; }
  else if (locked) ss.textContent = "Not yet";
  else ss.textContent = "At risk";

  $("statusLine").textContent = locked ? `Starts at ${inr(c.unlockAt || c.goal)} pledged` :
    failed ? `Broke on day ${c.failedOnDay}. ₹1 lakh donated.` :
    finished ? `Completed all ${c.days} days` :
    dayNum < 1 ? `Starts ${fmt(start)}` :
    `Day ${dayNum} of ${c.days}`;

  // ---- raised
  const list = (D.pledges || []).map(x => ({ ...x, amount: Number(x.amount) || 0 }));
  const total = list.reduce((s, x) => s + x.amount, 0);
  const paid = list.filter(x => x.status === "paid").reduce((s, x) => s + x.amount, 0);
  $("total").textContent = inr(total);
  $("raisedSub").textContent = `from ${list.length} supporter${list.length === 1 ? "" : "s"}` + (paid ? ` · ${inr(paid)} already paid` : "");
  $("goal").textContent = inr(c.goal);
  const pct = c.goal ? Math.min(100, total / c.goal * 100) : 0;
  $("pct").textContent = (pct < 1 && pct > 0 ? pct.toFixed(1) : Math.round(pct)) + "%";
  requestAnimationFrame(() => $("meterFill").style.width = pct + "%");

  // ---- rules
  const rl = $("ruleList");
  D.rules.forEach(r => {
    const li = document.createElement("li");
    const b = document.createElement("b"); b.textContent = r.title;
    const p = document.createElement("p"); p.textContent = r.text;
    li.append(b, p); rl.append(li);
  });

  // ---- daily proof log
  {
    const wrap = $("days"), logs = (D.log || []).slice().sort((a, b) => b.day - a.day);
    $("logEmpty").hidden = logs.length > 0;
    const el = (t, cls, txt) => { const e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    for (const l of logs) {
      const card = el("article", "dcard"); card.id = "day-" + l.day;
      const head = el("div", "dhead");
      head.append(el("b", null, `Day ${l.day}/${c.days}`));
      if (l.date) { const [yy, mm, dd] = l.date.split("-").map(Number); head.append(el("span", null, fmt(Date.UTC(yy, mm - 1, dd)) + " · ✅ Done")); }
      const body = el("div", "dbody"), left = el("div");
      const stats = el("div", "stats");
      if (l.steps) { const d = el("div"); d.append(el("b", null, Number(l.steps).toLocaleString("en-IN")), el("small", null, "steps")); stats.append(d); }
      if (l.sleep) { const d = el("div"); d.append(el("b", null, l.sleep), el("small", null, "sleep")); stats.append(d); }
      left.append(stats);
      for (const m of l.meals || []) { const sec = el("div", "dsec"); sec.append(el("h3", null, m.label), el("p", null, m.text)); left.append(sec); }
      if (l.workout) {
        const sec = el("div", "dsec"); sec.append(el("h3", null, "Workout: " + l.workout.title));
        const ul = el("ul"); (l.workout.sets || []).forEach(x => ul.append(el("li", null, x))); sec.append(ul);
        if (l.workout.note) sec.append(el("p", "dnote", l.workout.note));
        left.append(sec);
      }
      const ph = el("div", "photos");
      for (const p of l.photos || []) {
        const a = el("a"); a.href = p.src; a.target = "_blank"; a.rel = "noopener";
        const img = el("img"); img.src = p.src; img.alt = p.alt || ""; img.loading = "lazy"; a.append(img); ph.append(a);
      }
      body.append(left, ph); card.append(head, body);
      const vids = l.videos || (l.video ? [l.video] : []);
      if (vids.length) {
        const vw = el("div", "dvids");
        for (const x of vids) {
          const fig = el("figure", "dvid"), v = el("video");
          v.src = x.src; if (x.poster) v.poster = x.poster;
          v.controls = true; v.playsInline = true; v.preload = "none";
          fig.append(v); if (x.caption) fig.append(el("figcaption", null, x.caption));
          vw.append(fig);
        }
        card.append(vw);
      }
      wrap.append(card);
    }
  }

  // ---- donor wall
  function renderWall(sort) {
    const ul = $("donors"); ul.textContent = "";
    $("empty").hidden = list.length > 0;
    const sorted = list.map((x, i) => ({ ...x, i })).sort(sort === "top"
      ? (a, b) => b.amount - a.amount || a.i - b.i
      : (a, b) => (b.date || "").localeCompare(a.date || "") || a.i - b.i);
    for (const x of sorted) {
      const li = document.createElement("li"); li.className = "donor";
      const img = document.createElement("img"); img.className = "av"; img.alt = "";
      setAvatar(img, x.avatar, x.handle);
      const who = document.createElement("div"); who.className = "who";
      const nm = document.createElement("p"); nm.className = "nm"; nm.textContent = x.name || "Anonymous";
      who.append(nm);
      const h = cleanHandle(x.handle);
      if (h) {
        const a = document.createElement("a"); a.className = "hd"; a.textContent = "@" + h;
        a.href = "https://x.com/" + encodeURIComponent(h); a.target = "_blank"; a.rel = "noopener";
        who.append(a);
      }
      const amt = document.createElement("div"); amt.className = "amt"; amt.textContent = inr(x.amount);
      if (x.date) {
        const dt = document.createElement("span"); dt.className = "dt";
        const [yy, mm, dd] = x.date.split("-").map(Number);
        dt.textContent = fmt(Date.UTC(yy, mm - 1, dd)); amt.append(dt);
      }
      const tag = document.createElement("span");
      tag.className = "tag" + (x.status === "paid" ? " paid" : "");
      tag.textContent = x.status === "paid" ? "Paid" : "Pledged";
      who.append(tag);
      li.append(img, who, amt); ul.append(li);
    }
  }
  document.querySelectorAll(".seg button").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".seg button").forEach(b => b.setAttribute("aria-pressed", b === btn));
    renderWall(btn.dataset.sort);
  }));
  renderWall("latest");

  // ---- pledge form -> WhatsApp
  const MIN = c.minPledge || 200;
  document.querySelectorAll(".min-amt").forEach(el => el.textContent = inr(MIN));
  const amtIn = $("pAmount"), chips = $("chips"), err = $("pErr");
  amtIn.min = MIN; amtIn.placeholder = "Minimum " + MIN;
  [MIN, 500, 1000, 2100, 5000].filter((v, i, a) => v >= MIN && a.indexOf(v) === i).forEach(v => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = inr(v); b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => { amtIn.value = v; syncChips(); err.textContent = ""; amtIn.removeAttribute("aria-invalid"); });
    chips.append(b);
  });
  function syncChips() {
    chips.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(Number(b.textContent.replace(/\D/g, "")) === Number(amtIn.value))));
  }
  amtIn.addEventListener("input", syncChips);

  $("pledgeForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("pName").value.trim();
    const handle = cleanHandle($("pHandle").value);
    const amount = Math.floor(Number(amtIn.value));
    $("pName").removeAttribute("aria-invalid"); amtIn.removeAttribute("aria-invalid");
    if (!name) { err.textContent = "Please add your name."; $("pName").setAttribute("aria-invalid", "true"); $("pName").focus(); return; }
    if (!amount || amount < MIN) { err.textContent = `Minimum pledge is ${inr(MIN)}.`; amtIn.setAttribute("aria-invalid", "true"); amtIn.focus(); return; }
    err.textContent = "";
    const msg = `Hi! I'm pledging ${inr(amount)} to charity if you complete #Hard30.\nName: ${name}` + (handle ? `\nX: @${handle}` : "");
    const num = String(c.whatsapp).replace(/\D/g, "");
    const q = "phone=" + num + "&text=" + encodeURIComponent(msg);
    // fallback panel is always prepared, then we try the app
    $("fbWa").href = "https://api.whatsapp.com/send?" + q;
    $("fbMsg").textContent = msg;
    $("fbNum").textContent = "+" + num;
    $("fallback").hidden = false;
    const ua = navigator.userAgent || "";
    const mobile = /Android|iPhone|iPad|iPod/i.test(ua);
    if (mobile) window.location.href = "whatsapp://send?" + q;
    else window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  $("fbCopy").addEventListener("click", async () => {
    const t = $("fbMsg").textContent;
    try { await navigator.clipboard.writeText(t); $("fbCopy").textContent = "Copied!"; }
    catch { const r = document.createRange(); r.selectNodeContents($("fbMsg")); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); $("fbCopy").textContent = "Selected. Copy it manually"; }
  });

  $("updated").textContent = new Date(document.lastModified).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
