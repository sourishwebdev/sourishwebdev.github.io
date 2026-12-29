/* Helpers used by every page. */
(function () {
  const root = document.body.dataset.root || "";
  document.documentElement.style.setProperty("--accent", SITE.accent);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const isOut = (url) => /^https?:/.test(url);
  const href = (url) => (isOut(url) ? url : root + url);
  const link = (label, url, cls) => url ? `<a class="${cls || "textlink"}" href="${esc(href(url))}"${isOut(url) ? ' target="_blank" rel="noopener"' : ""}>${esc(label)}</a>` : "";
  const img = (name, alt, attrs) => `<img src="${root}assets/img/${name}.webp" alt="${esc(alt || "")}" draggable="false" ${attrs || ""}>`;

  /* The bar at the bottom. It lives in the header so the keyboard reaches it first. */
  const onHome = !root, onResume = !!document.querySelector(".cv");
  const tab = (id, label, url) => `<a href="${url}" data-tab="${id}">${label}</a>`;
  document.querySelector("#head").innerHTML = `${onHome ? "" : `<div class="wrap"><a class="me" href="${root}">${esc(SITE.name)}</a></div>`}
    <nav class="dock" id="dock" aria-label="Main"><span class="pill" aria-hidden="true"></span>
      ${tab("work", "Work", `${root}#work`)}${SITE.experience.length ? tab("experience", "Experience", `${root}#experience`) : ""}${tab("about", "About", `${root}#about`)}${tab("contact", "Contact", `${root}#contact`)}
      ${SITE.resume ? tab("resume", "Résumé", root + SITE.resume) : ""}
    </nav>`;
  const dock = document.querySelector("#dock"), pill = dock.querySelector(".pill");
  let here = "";
  const mark = (id, force) => {
    if (id === here && !force) return;
    here = id;
    dock.querySelectorAll("a").forEach((a) => {
      const now = a.dataset.tab === id;
      if (now) a.setAttribute("aria-current", onHome ? "true" : "page"); else a.removeAttribute("aria-current");
      if (now) { pill.style.width = a.offsetWidth + "px"; pill.style.translate = a.offsetLeft + "px 0"; }
    });
  };
  const look = (force) => {
    if (!onHome) return mark(onResume ? "resume" : "work", force === true);
    let id = "work";
    for (const s of ["experience", "about", "contact"]) {
      const el = document.getElementById(s);
      if (el && !el.hidden && el.getBoundingClientRect().top < innerHeight * 0.45) id = s;
    }
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = "contact";
    mark(id, force === true);
  };
  addEventListener("scroll", look, { passive: true });
  addEventListener("resize", () => look(true));
  addEventListener("load", () => look(true));
  document.fonts?.ready.then(() => look(true));

  const c = SITE.contact;
  const copyBtn = (text, label, main) => text ? `<button type="button" class="btn ${main ? "main" : ""}" data-copy="${esc(text)}">${label}</button>` : "";
  const contact = document.querySelector("#contact");
  if (contact) {
    contact.innerHTML = `<div class="wrap"><h2>Come say hi.</h2><p>${esc(c.line)}</p>
      <div class="links">${copyBtn(c.email, "Copy my email", true)}${copyBtn(c.discord, "Copy my Discord", !c.email)}
      ${c.links.map((l) => link(l.label, l.url)).join("")}${link("Résumé", SITE.resume)}</div>
      <p class="sr" role="status"></p></div>`;
    contact.addEventListener("click", async (e) => {
      const b = e.target.closest("[data-copy]");
      if (!b) return;
      const text = b.dataset.copy;
      const old = (b.dataset.label ||= b.textContent);
      let ok = true;
      try { await navigator.clipboard.writeText(text); } catch { ok = false; }
      b.textContent = ok ? `Copied ${text}` : text;
      contact.querySelector("[role=status]").textContent = ok ? `Copied ${text}` : `Couldn't copy. It's ${text}`;
      clearTimeout(b.timer);
      if (ok) b.timer = setTimeout(() => (b.textContent = old), 2600);
    });
  }
  document.querySelector("#foot").innerHTML = `<div class="wrap"><span>© ${new Date().getFullYear()} ${esc(SITE.name)}</span><div class="bye">
    ${SITE.goodbye?.length ? `<p>Before you go: ${SITE.goodbye.map((g) => `<a href="${root}#${esc(g.play)}" data-play="${esc(g.play)}">${esc(g.label)}</a>`).join(", ")}.</p>` : ""}
    <button type="button" class="theme" id="theme"><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.7M12 18.8v2.7M2.5 12h2.7M18.8 12h2.7M5.3 5.3l1.9 1.9M16.8 16.8l1.9 1.9M18.7 5.3l-1.9 1.9M7.2 16.8l-1.9 1.9"/></svg><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></button></div></div>`;

  /* Light and dark. A line in each page's <head> applies the saved choice before anything is drawn. */
  const html = document.documentElement, theme = document.querySelector("#theme");
  const paint = () => {
    const light = html.classList.contains("light");
    theme.setAttribute("aria-label", light ? "Switch to dark" : "Switch to light");
    document.querySelector("meta[name=theme-color]").content = light ? "#fbf8f1" : "#0f0f0e";
  };
  theme.onclick = () => {
    const light = html.classList.toggle("light");
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch {}
    paint();
  };
  paint();

  /* "Before you go": scroll to the thing, wait for the page to stop, then do it. From other pages the link opens the home page first.
     home.js and blackhole.js add what each word does. */
  const plays = {};
  function play(id) {
    const el = plays[id]?.at();
    if (!el) return;
    el.scrollIntoView({ block: "center" });
    let y = scrollY, still = performance.now();
    const began = still;
    (function wait(t) {
      if (scrollY !== y) { y = scrollY; still = t; }
      if (t - still < 180) return t - began < 4000 && requestAnimationFrame(wait);
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) plays[id].go(); // skip it if they scrolled off somewhere else
    })(still);
  }
  document.querySelector("#foot").addEventListener("click", (e) => {
    const a = e.target.closest("[data-play]");
    if (!a || !onHome || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    play(a.dataset.play);
  });
  addEventListener("load", () => {
    const id = location.hash.slice(1);
    if (!onHome || !plays[id]) return;
    history.replaceState(null, "", location.pathname); // so a refresh doesn't do it again
    setTimeout(play, 350, id);
  });
  // Escapes the text, then links any friend listed in SITE.people
  const credit = (text) => Object.entries(SITE.people || {}).reduce((s, [name, url]) => s.replace(name, link(name, url, "person")), esc(text));
  look(true);
  window.UI = { root, esc, link, img, credit, plays };
})();
