(function () {
  const { esc, link, img, root, credit } = UI;
  const P = SITE.projects;
  const i = P.findIndex((p) => p.slug === document.body.dataset.project);
  const p = P[i], g = p.page;
  sessionStorage.setItem("card", p.slug);
  const fig = (s, cls) => `<figure class="photo-print ${cls || ""}">${img(s.img, s.alt, 'loading="lazy"')}<figcaption>${esc(s.cap)}</figcaption></figure>`;
  const part = (label, title, text, extra) => `<section class="case-row"><h2>${label}</h2><div>${title ? `<h3>${esc(title)}</h3>` : ""}<p>${credit(text)}</p>${extra || ""}</div></section>`;
  const hero = g.video
    ? `<figure class="hero-shot photo-print"><video controls muted playsinline preload="metadata" poster="${root}assets/img/${g.video.poster}.webp" src="${root}assets/img/${g.video.src}" aria-label="${esc(p.alt)}"></video><figcaption>${esc(g.video.cap)}</figcaption></figure>`
    : `<figure class="hero-shot photo-print">${img(p.image, p.alt, 'fetchpriority="high"')}<figcaption>${esc(p.note)}</figcaption></figure>`;
  const next = P[(i + 1) % P.length];
  const more = (g.links || []).map((l) => link(l.label, l.url)).join("");

  document.querySelector("#main").innerHTML = `
    <div class="wrap case-top">
      <p class="meta">${esc(p.title)}, ${esc(p.year)}</p>
      <h1>${esc(g.question)}</h1>
      <div class="row"><p>${esc(g.problem)}</p><div><p>${esc(g.result)}</p>
      <div class="links">${link(p.liveLabel || "Try it", p.live, "btn main")}${link("Read the code", p.code)}${more}</div></div></div>
      ${hero}
    </div>
    <div class="paper"><div class="wrap case-body">
      ${part("Early attempt", g.early.title, g.early.text, g.early.shot ? fig(g.early.shot) : "")}
      ${part("Tradeoff", g.tradeoff.title, g.tradeoff.text)}
      ${g.shots.length ? `<div class="shots">${g.shots.map((s) => fig(s, s.tall ? "tall" : "")).join("")}</div>` : ""}
      ${part("What I did", "", g.role)}
      ${part("What I learned", "", g.learned)}
    </div></div>
    ${P.length > 1 ? `<a class="wrap next" href="${root}work/${next.slug}/"><b>${esc(next.title)}</b><span>Next project</span></a>` : ""}`;
})();
