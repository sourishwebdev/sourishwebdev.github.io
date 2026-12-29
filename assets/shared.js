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
  document.querySelector("#foot").innerHTML = `<div class="wrap"><span>© ${new Date().getFullYear()} ${esc(SITE.name)}</span><span>Built with plain HTML, CSS and JavaScript</span></div>`;
  // Escapes the text, then links any friend listed in SITE.people
  const credit = (text) => Object.entries(SITE.people || {}).reduce((s, [name, url]) => s.replace(name, link(name, url, "person")), esc(text));
  look(true);
  window.UI = { root, esc, link, img, credit };
})();
