/* Click the name on the home page: it shakes, slowly pulls the whole page into itself, growing with every bite, drifts to the middle,
   fills the screen, fades out, and it's Game Over. Restart puts everything back.
   Take this file out of index.html and the name is plain text again. */
(function () {
  const h1 = document.querySelector("#intro h1"), word = SITE.name;
  if (!h1) return;
  h1.innerHTML = `Hey, I’m <span class="keep"><button type="button" class="name">${UI.esc(word)}</button>.</span>`;
  const nameEl = h1.querySelector(".name");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const WHOLE = ".chips li, .btn, .textlink, .switch, .steps button, .steps .pos, .card, .nudge, .list li, .dock, .paper, .contact, .foot"; // these go in as one piece
  // Seconds from the click
  const T = { pull: 0.95, gone: 5, move: 5.05, centre: 6.05, zoom: 5.9, big: 7.05, fade: 7.6, over: 8.2 }, BACK = 1.05;
  const FULL = 1.9; // how many times bigger the name is once it has eaten everything

  const clamp = (v) => Math.min(1, Math.max(0, v)), span = (t, a, b) => clamp((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
  const smooth = (k) => k * k * (3 - 2 * k), out = (k) => 1 - (1 - k) ** 4;
  let on = false;

  function start() {
    if (on) return;
    on = true;
    const vw = innerWidth, vh = innerHeight, box = nameEl.getBoundingClientRect(), font = getComputedStyle(nameEl);
    const home = [box.left + box.width / 2, box.top + box.height / 2];
    const page = [document.querySelector("#head"), document.querySelector("#main"), document.querySelector("#foot")];

    // A copy of the name sits above everything, so the page can disappear into it
    const top = document.createElement("div"), big = document.createElement("span");
    top.className = "swallow"; top.setAttribute("aria-hidden", "true");
    big.textContent = word;
    big.style.cssText = `left:${box.left}px;top:${box.top}px;font:${font.font};letter-spacing:${font.letterSpacing};line-height:${font.lineHeight}`;
    top.append(big);
    const over = document.createElement("div");
    over.className = "over"; over.hidden = true;
    over.setAttribute("role", "dialog"); over.setAttribute("aria-modal", "true"); over.setAttribute("aria-labelledby", "overText");
    over.innerHTML = `<h2 id="overText">Game Over</h2><button type="button" class="btn">Restart</button>`;
    document.body.append(top, over);
    page.forEach((el) => (el.inert = true));

    /* ---------- break what's on screen into pieces ---------- */
    const seen = (r) => r.width > 0 && r.height > 0 && r.bottom > -40 && r.top < vh + 40 && r.right > 0 && r.left < vw;
    const swapped = [], pieces = [];
    function split(node) { // wrap every word so it can move alone, and remember the original text
      const bits = document.createDocumentFragment(), list = [];
      for (const part of node.data.split(/(\s+)/)) {
        if (!part.trim()) { bits.append(part); continue; }
        const s = document.createElement("span"); s.className = "bit"; s.textContent = part; bits.append(s); list.push(s);
      }
      const parts = [...bits.childNodes]; node.replaceWith(bits); swapped.push([node, parts]);
      return list;
    }
    if (!calm.matches) {
      const els = [];
      const walk = (el) => {
        if (el === nameEl || el.matches(".sr, .skip, noscript") || el.hidden) return;
        if (el.matches(WHOLE)) { if (seen(el.getBoundingClientRect())) els.push(el); return; }
        for (const n of [...el.childNodes]) {
          if (n.nodeType === 1) walk(n);
          else if (n.nodeType === 3 && n.data.trim() && seen(el.getBoundingClientRect())) els.push(...split(n));
        }
      };
      page.forEach(walk);
      for (const el of els) {
        const r = el.getBoundingClientRect(), cs = getComputedStyle(el), x = r.left + r.width / 2, y = r.top + r.height / 2;
        // Each piece heads for its own spot in the letters
        const to = [home[0] + (Math.random() - 0.5) * box.width * 0.8, home[1] + (Math.random() - 0.5) * box.height * 0.15];
        pieces.push({ el, x, y, to, base: cs.transform === "none" ? "" : cs.transform, css: el.getAttribute("style"), size: Math.max(r.width, r.height), bite: Math.sqrt(r.width * r.height), r0: Math.hypot(x - to[0], y - to[1]), a0: Math.atan2(y - to[1], x - to[0]), turn: 0.35 + Math.random() * 0.5 });
      }
      const far = Math.max(1, ...pieces.map((p) => p.r0)), meal = pieces.reduce((n, p) => n + p.bite, 0);
      for (const p of pieces) { // nearest first, everything in by T.gone
        const d = p.r0 / far;
        p.bite /= meal; // its share of the growth: big things count for more
        p.time = 1.1 + 0.5 * d + Math.random() * 0.15;
        p.wait = T.pull + (T.gone - T.pull - 1.75) * clamp(d ** 0.85 * 0.92 + Math.random() * 0.08);
        p.el.style.transition = "none"; p.el.style.willChange = "transform";
      }
      nameEl.style.visibility = "hidden";
      document.documentElement.classList.add("eaten");
    } else big.hidden = true;

    /* k: 0 = at home, 1 = swallowed. Slow to let go, then it stretches towards the name and shrinks into it. */
    function pull(p, k) {
      const t = clamp(k) ** 2.4, a = p.a0 + p.turn * t, d = p.r0 * (1 - t);
      const s = (1 - t ** 0.9) * Math.min(1, 0.12 + d / (p.size * 0.55 + 30)), long = 1 + 0.9 * Math.sin(Math.PI * t) ** 2;
      p.el.style.transform = `translate(${p.to[0] + Math.cos(a) * d - p.x}px,${p.to[1] + Math.sin(a) * d - p.y}px) rotate(${a}rad) scale(${s * long},${s / long}) rotate(${(a - p.a0) * 0.6 - a}rad) ${p.base}`;
      p.el.style.opacity = t > 0.985 ? 0 : 1;
    }

    /* ---------- run ---------- */
    const fill = Math.min((vw * 0.88) / box.width, (vh * 0.7) / box.height);
    let raf = 0, began = performance.now(), ended = false, back = 0, gulp = 0, last = 0, eaten = 0, fed = 0;
    // Growing near an edge would push letters off the screen, so it slides in just enough to stay whole
    const keepIn = (at, half, size) => (half * 2 + 16 > size ? size / 2 : Math.min(size - half - 8, Math.max(half + 8, at))) - at;
    const place = (s) => [keepIn(home[0], (box.width / 2) * s, vw), keepIn(home[1], box.height * 0.4 * s, vh)];
    function frame() {
      if (back) {
        const q = (performance.now() - back) / 1000;
        if (q >= BACK) return tidy();
        for (const p of pieces) {
          const m = out(clamp((q - p.late) / (BACK - 0.25)));
          p.el.style.transform = `translate(${(p.to[0] - p.x) * (1 - m)}px,${(p.to[1] - p.y) * (1 - m)}px) rotate(${(1 - m) * p.spin}rad) scale(${m}) ${p.base}`;
          p.el.style.opacity = clamp(m * 3);
        }
        big.style.opacity = clamp(q / 0.15);
        const s = mix(FULL, 1, smooth(clamp(q / 0.7))), [x, y] = place(s); // gives it all back and shrinks
        big.style.transform = `translate(${x}px,${y}px) scale(${s})`;
      } else {
        const t = (performance.now() - began) / 1000, dt = Math.min(0.05, t - last); last = t;
        if (!calm.matches && t < T.over) {
          if (t < T.gone + 0.1) for (const p of pieces) {
            const k = (t - p.wait) / p.time;
            if (k > 0) { pull(p, k); if (k >= 1 && !p.in) { p.in = true; eaten += p.bite; gulp = Math.min(1, gulp + p.bite * 5); } }
          }
          gulp *= Math.exp(-dt * 7);
          fed += (Math.min(1, eaten) - fed) * (1 - Math.exp(-dt * 9)); // each bite swells it, quickly but not in a jump
          // Hard shake first, a tremble while it feeds, still by the time it moves
          const shake = box.height * (0.075 * smooth(span(t, 0, 0.75)) * (1 - 0.6 * smooth(span(t, T.pull, T.pull + 0.8)))) * (1 - smooth(span(t, T.gone - 0.3, T.move + 0.15)));
          const sx = (Math.sin(t * 83) + Math.sin(t * 131 + 1)) * 0.5 * shake, sy = (Math.sin(t * 97 + 2) + Math.sin(t * 149)) * 0.5 * shake, tilt = Math.sin(t * 71) * shake * 0.0045;
          const go = smooth(span(t, T.move, T.centre)), grow = smooth(span(t, T.zoom, T.big)), creep = 1 + 0.05 * span(t, T.big - 0.3, T.over);
          const ate = 1 + (FULL - 1) * fed, s = Math.exp(mix(Math.log(ate), Math.log(fill), grow)) * creep * (1 + 0.06 * gulp), in2 = place(ate);
          big.style.transform = `translate(${mix(in2[0], vw / 2 - home[0], go) + sx}px,${mix(in2[1], vh / 2 - home[1], go) + sy}px) rotate(${tilt}rad) scale(${s})`;
          big.style.opacity = 1 - smooth(span(t, T.fade, T.over));
          if (t > T.gone + 0.1) top.classList.add("alone"); // nothing left behind it
        } else if (!ended) {
          ended = true; big.style.opacity = 0; top.classList.add("alone");
          over.hidden = false; over.querySelector("button").focus({ preventScroll: true });
          return;
        }
      }
      raf = requestAnimationFrame(frame);
    }
    function restart() {
      if (!ended || back) return;
      over.remove();
      if (calm.matches || innerWidth !== vw || innerHeight !== vh) return tidy(); // the window changed size, so just show the page
      for (const p of pieces) { p.late = Math.random() * 0.2; p.spin = (Math.random() - 0.5) * 1.4; }
      top.classList.remove("alone");
      document.documentElement.classList.replace("eaten", "spat");
      back = performance.now(); frame();
    }
    function tidy() {
      cancelAnimationFrame(raf);
      for (const p of pieces) { if (p.css === null) p.el.removeAttribute("style"); else p.el.setAttribute("style", p.css); }
      for (const [text, parts] of swapped) { parts[0].before(text); parts.forEach((n) => n.remove()); }
      nameEl.removeAttribute("style");
      document.documentElement.classList.remove("eaten", "spat");
      page.forEach((el) => (el.inert = false));
      top.remove(); over.remove();
      removeEventListener("wheel", stay); removeEventListener("touchmove", stay); removeEventListener("keydown", keys); removeEventListener("resize", resized);
      on = false;
      nameEl.focus({ preventScroll: true });
    }
    const stay = (e) => e.preventDefault();
    const keys = (e) => {
      if (e.key === "Escape") { if (ended) restart(); else tidy(); } // Escape always brings the page back
      else if (/^(Tab|Arrow|Page|Home|End)/.test(e.key) || (e.key === " " && !e.target.closest?.(".over"))) e.preventDefault(); // Restart is the only thing to reach
    };
    const resized = () => { if (!ended || back) tidy(); };
    addEventListener("wheel", stay, { passive: false }); addEventListener("touchmove", stay, { passive: false }); addEventListener("keydown", keys); addEventListener("resize", resized);
    over.querySelector("button").onclick = restart;
    frame();
  }
  nameEl.addEventListener("click", start);
  UI.plays.break = { at: () => h1, go: start };
})();
