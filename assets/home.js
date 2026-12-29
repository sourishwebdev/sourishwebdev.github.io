(function () {
  const { esc, link, img, credit } = UI;
  const $ = (s, el = document) => el.querySelector(s);
  const P = SITE.projects.filter((p) => !p.small);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const pad = (n) => String(n).padStart(2, "0");
  const page = (p) => `work/${p.slug}/`;

  $("#intro").innerHTML = `<h1>Hey, I’m ${esc(SITE.name)}.</h1>` + SITE.intro.map((t) => `<p>${esc(t)}</p>`).join("")
    + (SITE.chips?.length ? `<ul class="chips">${SITE.chips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "");

  /* ---------- build the cards ---------- */
  const sticker = (s) => STICKERS[s]
    ? `<span class="sticker art">${STICKERS[s]}</span>` : `<span class="sticker label">${esc(s)}</span>`;
  const stack = $("#stack");
  stack.innerHTML = P.map((p, i) => `
    <article class="card" data-i="${i}" aria-label="${esc(p.title)}"><div class="inner">
      <div class="print face">
        <div class="shot">${img(p.image, p.alt, i ? 'loading="lazy"' : 'fetchpriority="high"')}</div>
        <div class="strip"><b>${esc(p.title)}</b><span class="hand">${esc(p.note)}</span></div>
        <div class="stickers" aria-hidden="true">${[...p.stickers].sort((a, b) => !!STICKERS[a] - !!STICKERS[b]).map(sticker).join("")}</div>
      </div>
      <div class="print back">
        <div><h3>Where it started</h3><p>${esc(p.story.first)}</p></div>
        <div><h3>What changed</h3><p>${esc(p.story.changed)}</p></div>
        <p class="hand">${esc(p.story.note)}</p>
      </div>
    </div></article>`).join("");
  const cards = [...stack.children];

  const row = (p, url, i) => `<li ${i === undefined ? "" : `data-i="${i}"`}>${img(p.image + "-small", "", 'loading="lazy"')}
    <div>${link(p.title, url, "row")}<p>${esc(p.line)}</p></div><span class="yr">${esc(p.year)}</span></li>`;
  const list = $("#list");
  list.innerHTML = P.map((p, i) => row(p, page(p), i)).join("");

  /* ---------- state ---------- */
  let now = Math.max(0, P.findIndex((p) => p.slug === sessionStorage.getItem("card")));
  let view = "stack", flipped = false, busy = false;
  const POSES = [[0, 0, 0], [15, 11, 2], [-13, 17, -2.4], [0, 8, 0]];
  const pose = (el, x, y, r) => { el.style.setProperty("--x", x + "px"); el.style.setProperty("--y", y + "px"); el.style.setProperty("--r", r + "deg"); };
  const depth = (i) => (i - now + P.length) % P.length;

  function layout() {
    cards.forEach((el, i) => {
      const d = depth(i);
      pose(el, ...POSES[Math.min(d, 3)]);
      el.style.zIndex = P.length - d;
      el.classList.toggle("front", d === 0);
      el.classList.toggle("deep", d > 2);
      el.classList.toggle("flipped", d === 0 && flipped);
      el.inert = d !== 0;
      const [face, back] = el.querySelectorAll(".print");
      face.setAttribute("aria-hidden", d === 0 && flipped);
      back.setAttribute("aria-hidden", !(d === 0 && flipped));
    });
  }
  function caption() {
    const p = P[now];
    sessionStorage.setItem("card", p.slug);
    $("#pos").textContent = `${pad(now + 1)} / ${pad(P.length)}`;
    $("#caption").innerHTML = `<p class="meta">${esc(p.year)}</p><h2>${esc(p.title)}</h2>
      <p class="line">${esc(p.line)}</p><p class="role">${credit(p.role)}</p>
      <div class="links">${p.live ? link(p.liveLabel || "Try it", p.live, "btn main") : ""}
      ${link(p.page.video ? "Watch it" : "Full story", page(p), p.live ? "btn" : "btn main")}${link("Code", p.code)}</div>`;
    [...list.children].forEach((li, i) => li.classList.toggle("now", i === now));
    $("#flip").textContent = flipped ? "Flip back" : "Flip for the story";
  }
  function render() { layout(); caption(); }
  const say = () => ($("#say").textContent = `Project ${now + 1} of ${P.length}: ${P[now].title}`);
  const reflow = (el) => void el.offsetWidth;

  /* dir 1 = next, -1 = previous. "side" is where the card flies to. */
  function go(dir, side = -1) {
    if (busy || P.length < 2) return;
    const old = cards[now];
    flipped = false;
    $("#nudge").classList.add("done");
    const to = (now + dir + P.length) % P.length;
    if (calm.matches || view === "list") { now = to; render(); say(); return; }
    const far = side * (stack.offsetWidth * 0.75 + 120);
    busy = true;
    if (dir > 0) {
      old.classList.remove("flipped", "drag");
      old.classList.add("out");
      pose(old, far, 20, side * 14);
      setTimeout(() => { now = to; busy = false; old.classList.remove("out"); render(); say(); }, 230);
    } else {
      const el = cards[to];
      el.classList.add("jump"); el.classList.remove("deep");
      pose(el, far, 20, side * 14);
      el.style.zIndex = P.length + 1;
      reflow(el);
      el.classList.remove("jump");
      now = to; busy = false; render(); say();
    }
  }
  function flip() {
    if (busy) return;
    flipped = !flipped;
    render();
    $("#say").textContent = flipped ? `${P[now].story.first} ${P[now].story.changed} ${P[now].story.note}` : "Front of the card";
  }

  /* ---------- drag ---------- */
  let g = null;
  stack.addEventListener("pointerdown", (e) => {
    const el = e.target.closest(".card.front");
    if (!el || busy || e.button) return;
    g = { el, id: e.pointerId, x: e.clientX, y: e.clientY, grab: (e.clientY - el.getBoundingClientRect().top) / el.offsetHeight < 0.5 ? 1 : -1, on: false, trail: [[e.timeStamp, e.clientX]] };
  });
  stack.addEventListener("pointermove", (e) => {
    if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.on) {
      if (Math.hypot(dx, dy) < 7) return;
      if (e.pointerType === "touch" && Math.abs(dy) > Math.abs(dx)) { g = null; return; }
      if (P.length < 2) { g = null; return; }
      g.on = true;
      g.el.setPointerCapture(g.id);
      g.el.classList.add("drag");
    }
    g.trail.push([e.timeStamp, e.clientX]);
    if (g.trail.length > 6) g.trail.shift();
    pose(g.el, dx, dy * 0.35, Math.max(-14, Math.min(14, dx * 0.03 * g.grab)));
  });
  const end = (e) => {
    if (!g || e.pointerId !== g.id) return;
    const s = g; g = null;
    if (!s.on) { if (e.type === "pointerup") flip(); return; }
    const dx = e.clientX - s.x, [t0, x0] = s.trail[0];
    const speed = (e.clientX - x0) / Math.max(1, e.timeStamp - t0);
    s.el.classList.remove("drag");
    const thrown = Math.abs(dx) > s.el.offsetWidth * 0.24 || (Math.abs(speed) > 0.55 && Math.abs(dx) > 30 && Math.sign(speed) === Math.sign(dx));
    if (e.type === "pointerup" && thrown) { reflow(s.el); go(1, Math.sign(dx)); } else layout();
  };
  stack.addEventListener("pointerup", end);
  stack.addEventListener("pointercancel", end);

  /* ---------- buttons and keys ---------- */
  $("#prev").onclick = () => go(-1);
  $("#next").onclick = () => go(1);
  $("#flip").onclick = flip;
  const setView = (v) => {
    view = v; flipped = false;
    $("#stackView").hidden = v !== "stack";
    list.hidden = v !== "list";
    $("#work").classList.toggle("listing", v === "list");
    $("#bar").classList.toggle("wide", v === "list");
    document.querySelectorAll("#switch button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === v));
    render();
  };
  $("#switch").addEventListener("click", (e) => e.target.dataset.view && setView(e.target.dataset.view));
  $("#work").addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    if (e.key === "Escape" && flipped) flip();
  });
  list.addEventListener("focusin", (e) => { const li = e.target.closest("li"); if (li && +li.dataset.i !== now) { now = +li.dataset.i; caption(); } });

  if (P.length < 2) { $("#steps").hidden = $("#switch").hidden = $("#nudge").hidden = true; }
  $("#nudgeText").textContent = SITE.deckNote;
  $("#nudge").hidden ||= !SITE.deckNote;
  cards.forEach((c) => c.classList.add("jump"));
  render();
  reflow(stack);
  cards.forEach((c) => c.classList.remove("jump"));

  /* ---------- the rest of the page ---------- */
  const small = SITE.projects.filter((p) => p.small).map((p) => row(p, page(p))).concat(SITE.archive.map((a) => row(a, a.url)));
  if (small.length) $("#archiveList").innerHTML = small.join("");
  else $("#archive").hidden = true;

  if (SITE.experience.length) {
    $("#expList").innerHTML = SITE.experience.map((x) => {
      const p = SITE.projects.find((q) => q.slug === x.project);
      return `<li><span class="when">${esc(x.when || x.kind)}</span><div><h3>${esc(x.what)}</h3><p class="where">${esc(x.where)}</p></div>
      <div class="more"><p>${esc(x.more)}</p>${p ? link(x.projectLabel || p.title, page(p)) : ""}</div></li>`;
    }).join("");
    $("#expLinks").innerHTML = link("Open my résumé", SITE.resume, "btn");
  } else $("#experience").hidden = true;

  const a = SITE.about, o = a.obsession;
  $("#about").innerHTML = `<div class="text"><h2>A bit about me</h2>${a.text.map((t) => `<p>${esc(t)}</p>`).join("")}
    ${a.photo ? `<div class="photo photo-print"><img src="assets/img/${esc(a.photo)}" alt="${esc(a.photoAlt)}" loading="lazy"><figcaption></figcaption></div>` : ""}</div>
    ${o ? `<div class="side"><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p><ul class="rules">${o.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
    ${o.project ? link("Watch the fight", `work/${o.project}/`) : ""}</div>` : ""}`;

  // What the "Before you go" links do
  const showStack = () => { if (view !== "stack") setView("stack"); return stack; };
  UI.plays.flick = { at: showStack, go() { $("#next").focus({ preventScroll: true }); go(1); } };
  UI.plays.flip = { at: showStack, go() { $("#flip").focus({ preventScroll: true }); if (!flipped) flip(); } };

  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
})();
