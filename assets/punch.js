/* The "punch my name" game on the home page. Take this file out of index.html and the name is plain text again. */
(function () {
  const word = SITE.name, h1 = document.querySelector("#intro h1"), play = document.querySelector("#play");
  if (!h1 || !play || new Set(word).size < 4 || /\s/.test(word)) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const wait = (ms) => new Promise((r) => setTimeout(r, calm.matches ? 0 : ms));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const { esc } = UI;

  h1.innerHTML = `<span class="sr">Hey, I’m ${esc(word)}.</span><span id="hello" aria-hidden="true">Hey, I’m <span class="name">${[...word].map((c) => `<button type="button" class="ltr" tabindex="-1">${esc(c)}</button>`).join("")}<span class="dot">.</span></span></span>`;
  play.innerHTML = `<span role="status"></span><button type="button">punch my name</button>`;
  play.hidden = false;
  const hello = h1.querySelector("#hello"), name = h1.querySelector(".name"), dot = name.querySelector(".dot");
  const [text, btn] = play.children;
  const home = [...name.querySelectorAll(".ltr")];
  let order = [...home], on = false, busy = false, picked = null, swaps = 0, fewest = 0;

  const fits = (el, i) => el.textContent === word[i];
  const solved = () => order.every(fits);
  const count = (n) => `${n} swap${n === 1 ? "" : "s"}`;
  // Fewest swaps = letters minus loops
  const least = (list) => {
    const seen = new Set(); let loops = 0;
    list.forEach((_, i) => { if (seen.has(i)) return; loops++; for (let k = i; !seen.has(k); k = home.indexOf(list[k])) seen.add(k); });
    return list.length - loops;
  };
  function mix() {
    const list = [...home];
    for (let t = 0; t < 300; t++) {
      for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
      if (!list.some(fits)) break;
    }
    return list;
  }
  function dress() {
    name.classList.toggle("on", on);
    hello.toggleAttribute("aria-hidden", false);
    if (!on) hello.setAttribute("aria-hidden", "true");
    order.forEach((el, i) => {
      el.classList.toggle("off", on && !fits(el, i));
      el.classList.toggle("picked", el === picked);
      el.tabIndex = on ? 0 : -1;
      el.setAttribute("aria-label", `${el.textContent}, spot ${i + 1} of ${order.length}`);
      el.setAttribute("aria-pressed", el === picked);
    });
  }
  // Put the letters in a new order and slide each one over from where it was
  function place(list, frames, opts) {
    const from = new Map(order.map((el) => [el, el.offsetLeft]));
    const focused = document.activeElement;
    order = list;
    name.append(...order, dot);
    if (order.includes(focused)) focused.focus({ preventScroll: true });
    dress();
    if (calm.matches) return;
    order.forEach((el) => { const f = frames(el, from.get(el) - el.offsetLeft); if (f) el.animate(f, opts); });
  }

  async function punch(el) {
    if (busy || on) return;
    busy = true; swaps = 0; picked = null;
    const hit = home.indexOf(el);
    const next = mix();
    fewest = least(next);
    if (!calm.matches) {
      const pow = document.createElement("span");
      pow.className = "pow"; pow.innerHTML = STICKERS.burst; pow.setAttribute("aria-hidden", "true");
      pow.style.left = el.offsetLeft + el.offsetWidth / 2 + "px";
      name.append(pow);
      pow.animate([{ scale: 0.3, rotate: "-20deg" }, { scale: 1.15, rotate: "6deg", offset: 0.2 }, { scale: 1, rotate: "4deg", opacity: 1, offset: 0.6 }, { scale: 1.1, rotate: "8deg", opacity: 0 }], { duration: 420, fill: "forwards" }).onfinish = () => pow.remove();
      // The freeze. Under a tenth of a second, and the view keeps moving through it.
      h1.animate({ translate: ["0 0", "-7px 3px", "6px -3px", "-4px 2px", "2px -1px", "0 0"] }, { duration: 320 });
      home.forEach((l, i) => l.animate({ scale: ["1 1", `${1 + 0.2 / (1 + Math.abs(i - hit))} ${1 - 0.3 / (1 + Math.abs(i - hit))}`] }, { duration: 40, fill: "forwards" }).finished.then((a) => setTimeout(() => a.cancel(), 45)));
      document.querySelectorAll("#intro .chips li").forEach((c, i) => c.animate({ translate: ["0 0", `0 ${-9 + i * 2}px`, "0 2px", "0 0"] }, { duration: 360, delay: 90 + i * 45, easing: "ease-out" }));
      await wait(85);
    }
    on = true;
    home.forEach((l) => { l.style.setProperty("--tilt", rnd(6, 15) * (Math.random() < 0.5 ? -1 : 1) + "deg"); l.style.setProperty("--drop", rnd(-0.07, 0.09) + "em"); });
    place(next, (l, dx) => {
      const away = home.indexOf(l) - hit, push = 1 / (1 + Math.abs(away) * 0.35), side = Math.sign(away || rnd(-1, 1));
      return [{ translate: `${dx}px 0`, rotate: "0deg", easing: "cubic-bezier(.1,.7,.4,1)" },
        { translate: `${dx * 0.55 + side * 46 * push}px ${-rnd(22, 52) * push}px`, rotate: `${side * rnd(80, 230) * push}deg`, offset: 0.42, easing: "cubic-bezier(.6,0,.9,.6)" },
        { translate: "0 5px", rotate: "0deg", offset: 0.82 }, { translate: "0 0", rotate: "0deg" }];
    }, { duration: 640 });
    text.textContent = "tap two to swap them.";
    btn.textContent = "just fix it";
    await wait(640);
    busy = false;
  }

  function swap(a, b, held) {
    const list = [...order], i = list.indexOf(a), j = list.indexOf(b);
    [list[i], list[j]] = [b, a];
    picked = null;
    place(list, (el, dx) => {
      if (el === a && held) return [{ translate: `${dx + held.x}px ${held.y}px` }, { translate: "0 0" }];
      if (el === a || el === b) return [{ translate: `${dx}px 0` }, { translate: `${dx / 2}px ${el === a ? -26 : 22}px` }, { translate: "0 0" }];
      return dx ? [{ translate: `${dx}px 0` }, { translate: "0 0" }] : null;
    }, { duration: 260, easing: "ease-in-out" });
  }
  function finish(line) {
    on = false; picked = null;
    const keep = home.includes(document.activeElement);
    dress();
    if (keep) btn.focus({ preventScroll: true });
    text.textContent = line;
    btn.textContent = "punch again";
    if (!calm.matches) order.forEach((el, i) => el.animate({ translate: ["0 0", "0 -12px", "0 0"] }, { duration: 300, delay: 240 + i * 40, easing: "ease-out" }));
  }
  function turn(a, b, held) {
    swap(a, b, held); swaps++;
    if (solved()) finish(swaps <= fewest ? `${count(swaps)}. can’t beat that.` : `${count(swaps)}. ${fewest} is possible.`);
    else text.textContent = `${count(swaps)} so far.`;
  }
  async function fix() {
    if (busy) return;
    busy = true; btn.disabled = true;
    for (let i = 0; i < order.length; i++) {
      if (fits(order[i], i)) continue;
      swap(order[i], order.find((el, k) => k > i && el.textContent === word[i]));
      await wait(250);
    }
    busy = false; btn.disabled = false;
    finish("good as new.");
  }

  /* ---------- tap, keyboard, drag ---------- */
  let g = null, dragged = false;
  btn.onclick = () => (on ? fix() : punch(home[Math.floor(home.length / 2)]));
  name.addEventListener("click", (e) => {
    const el = e.target.closest(".ltr");
    if (!el || busy) return;
    if (dragged) { dragged = false; return; }
    if (!on) return void punch(el);
    if (picked && picked !== el) return turn(picked, el);
    picked = picked === el ? null : el;
    dress();
  });
  name.addEventListener("keydown", (e) => { if (e.key === "Escape" && picked) { picked = null; dress(); } });
  name.addEventListener("pointerdown", (e) => {
    dragged = false;
    const el = e.target.closest(".ltr");
    if (el && on && !busy && !e.button) g = { el, id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  name.addEventListener("pointermove", (e) => {
    if (!g || e.pointerId !== g.id) return;
    const x = e.clientX - g.x, y = e.clientY - g.y;
    if (!dragged) {
      if (Math.hypot(x, y) < 6) return;
      dragged = true; picked = null; dress();
      g.el.setPointerCapture(g.id); g.el.classList.add("held");
    }
    g.el.style.translate = `${x}px ${y}px`;
  });
  const drop = (e) => {
    if (!g || e.pointerId !== g.id) return;
    const { el, x, y } = g; g = null;
    if (!dragged) return;
    const held = { x: e.clientX - x, y: e.clientY - y };
    el.classList.remove("held"); el.style.translate = "";
    const mid = (l) => l.offsetLeft + l.offsetWidth / 2, at = mid(el) + held.x;
    const to = order.reduce((best, l) => (Math.abs(mid(l) - at) < Math.abs(mid(best) - at) ? l : best));
    if (e.type === "pointerup" && to !== el && Math.abs(held.y) < 90) turn(el, to, held);
    else if (!calm.matches) el.animate({ translate: [`${held.x}px ${held.y}px`, "0 0"] }, { duration: 220, easing: "ease-out" });
    setTimeout(() => (dragged = false));
  };
  name.addEventListener("pointerup", drop);
  name.addEventListener("pointercancel", drop);
  dress();
})();
