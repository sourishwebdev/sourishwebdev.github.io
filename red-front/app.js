
const $ = (id) => document.getElementById(id);
const money = (n) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-');
const styles = { cob: 'COB', top: 'Traditional', white: 'White' };

const state = { shop: 'troy', size: '24', style: 'cob', picks: new Set(['Pepperoni']) };
try { const s = localStorage.getItem('red-front-shop'); if (shops[s]) state.shop = s; } catch {}

// ---- pizza drawing ----
const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

const piece = (shape, x, y, a, c1, c2) => {
  const g = (inner) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})">${inner}</g>`;
  switch (shape) {
    case 'disc': return g(`<circle r="14" fill="${c1}"/><circle r="10.5" fill="${c2}" opacity=".9"/>`);
    case 'ball': return g(`<circle r="12" fill="${c1}"/><circle cx="-3" cy="-4" r="6" fill="${c2}"/>`);
    case 'chunk': return g(`<path d="M-8-3Q-3-9 5-6T7 5-4 7-8-3Z" fill="${c1}"/><path d="M-5-2Q-1-6 4-4L1 1Z" fill="${c2}"/>`);
    case 'strip': return g(`<path d="M-17 0q8-7 17 0t17 0" fill="none" stroke="${c1}" stroke-width="8" stroke-linecap="round"/><path d="M-15 0q8-6 15 0t15 0" fill="none" stroke="${c2}" stroke-width="2.4"/>`);
    case 'square': return g(`<rect x="-9" y="-8" width="18" height="16" rx="3" fill="${c1}"/><rect x="-6" y="-5" width="9" height="7" rx="2" fill="${c2}"/>`);
    case 'ring': return g(`<circle r="8.5" fill="none" stroke="${c2}" stroke-width="6"/><circle r="8.5" fill="none" stroke="${c1}" stroke-width="3.6"/>`);
    case 'curl': return g(`<path d="M-11 5A12 12 0 0 1 11 5" fill="none" stroke="${a > 180 ? c1 : c2}" stroke-width="5.5" stroke-linecap="round"/>`);
    case 'cap': return g(`<path d="M-11 0A11 10 0 0 1 11 0Q8 4 4 3V10H-4V3Q-8 4-11 0Z" fill="${c1}" stroke="${c2}" stroke-width="1.8"/>`);
    case 'floret': return g(`<path d="M-2 2h5v9h-5z" fill="#9ec46b"/><circle cx="-6" r="6" fill="${c1}"/><circle cx="6" r="6" fill="${c1}"/><circle cy="-5" r="7.5" fill="${c2}"/>`);
    case 'blob': return g(`<path d="M-13-2Q-8-12 3-10T14 1 3 11-13-2Z" fill="${c2}"/><path d="M-9-3Q-5-9 3-7T9 0 1 6-9-3Z" fill="${c1}"/>`);
    default: return '';
  }
};

function drawPie(svg, pie, style, picks) {
  const r = rng(77);
  const round = pie.round;
  const box = round ? { x: 110, y: 20, w: 400, h: 400 } : pie.id === '6' ? { x: 95, y: 65, w: 430, h: 310 } : pie.id === '10' ? { x: 35, y: 90, w: 550, h: 260 } : { x: 20, y: 20, w: 580, h: 400 };
  const { x, y, w, h } = box;
  const shape = (inset, extra) => round ? `<circle cx="310" cy="220" r="${200 - inset}" ${extra}/>` : `<rect x="${x + inset}" y="${y + inset}" width="${w - inset * 2}" height="${h - inset * 2}" rx="${Math.max(10, 30 - inset * 0.6)}" ${extra}/>`;
  const inside = (px, py, m) => round ? Math.hypot(px - 310, py - 220) < 176 - m : true;
  const id = svg.id;
  const cheese = '#ffd977', sauce = '#b3160c';
  const base = style === 'cob' ? sauce : cheese, peek = style === 'cob' ? cheese : sauce;
  let out = shape(0, 'fill="#a9652a"') + shape(5, 'fill="#e2a553"') + shape(9, 'fill="none" stroke="#f3c887" stroke-width="4"') + shape(19, `fill="${cheese}"`) + shape(style === 'cob' ? 27 : 23, `fill="${base}"`);

  // The top layer is one even coat, with the layer below peeking through in uneven patches
  const blob = (cx, cy, size, fill) => {
    const pts = Array.from({ length: 7 }, (_, i) => { const t = (i / 7) * Math.PI * 2, d = size * (0.62 + r() * 0.55); return [cx + Math.cos(t) * d * 1.25, cy + Math.sin(t) * d * 0.8]; });
    const mid = (p, q) => `${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)}`;
    return `<path d="M${mid(pts[6], pts[0])}${pts.map((p, i) => `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(p, pts[(i + 1) % 7])}`).join('')}Z" fill="${fill}"/>`;
  };
  let layer = '';
  const less = (style === 'cob' && picks.has('Extra sauce')) || (style === 'top' && picks.has('Extra cheese'));
  for (let py = y + 50; py < y + h - 30; py += 58)
    for (let px = x + 50; px < x + w - 30; px += 66) {
      const cx = px + (r() - 0.5) * 34, cy = py + (r() - 0.5) * 30, k = r(), size = 7 + r() * 12;
      if (!inside(cx, cy, 16)) continue;
      if (style !== 'white' && k > (less ? 0.62 : 0.28)) layer += blob(cx, cy, size, peek);
      else layer += blob(cx, cy, size, style === 'cob' ? '#cf2c1c' : '#ffe9ad');
    }
  for (let i = 0; i < 90; i++) {
    const cx = x + 30 + r() * (w - 60), cy = y + 30 + r() * (h - 60);
    if (inside(cx, cy, 4)) layer += `<ellipse cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" rx="3.4" ry="1.6" transform="rotate(${(r() * 180).toFixed(0)} ${cx.toFixed(0)} ${cy.toFixed(0)})" fill="#2f6b2c"/>`;
  }
  out += `<clipPath id="${id}-c">${shape(22, '')}</clipPath><g clip-path="url(#${id}-c)">${layer}</g>`;

  // Toppings, spread evenly and shared between the picks
  const chosen = toppings.filter((t) => picks.has(t[0]) && t[1] !== 'none');
  if (chosen.length) {
    let n = 0;
    const gap = chosen.length > 4 ? 36 : 45;
    for (let py = y + 46; py < y + h - 34; py += gap)
      for (let px = x + 46 + ((py / gap) % 2 < 1 ? 0 : gap / 2); px < x + w - 34; px += gap) {
        const cx = px + (r() - 0.5) * 12, cy = py + (r() - 0.5) * 12;
        const t = chosen[(n++ * 7 + Math.floor(r() * 2)) % chosen.length];
        if (inside(cx, cy, 12)) out += piece(t[1], cx, cy, r() * 360, t[2], t[3]);
      }
  }

  // Cuts
  let cuts = '';
  if (round) for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4 + 0.39; cuts += `M${310 - 201 * Math.cos(a)} ${220 - 201 * Math.sin(a)}L${310 + 201 * Math.cos(a)} ${220 + 201 * Math.sin(a)}`; }
  else {
    for (let i = 1; i < pie.cols; i++) cuts += `M${x + (w * i) / pie.cols} ${y}V${y + h}`;
    for (let i = 1; i < pie.rows; i++) cuts += `M${x} ${y + (h * i) / pie.rows}H${x + w}`;
  }
  svg.innerHTML = out + `<path d="${cuts}" stroke="var(--under)" stroke-width="5" fill="none"/>`;
}

// ---- controls ----
const seg = (el, name, options, current, pick) => {
  el.innerHTML = Object.entries(options).map(([v, l]) => `<label><input type="radio" name="${name}" value="${v}"${v === current ? ' checked' : ''}><span>${l}</span></label>`).join('');
  el.onchange = (e) => pick(e.target.value);
};
const shopNames = Object.fromEntries(Object.entries(shops).map(([k, s]) => [k, s.name]));

function setShop(key) {
  state.shop = key;
  try { localStorage.setItem('red-front-shop', key); } catch {}
  if (!shops[key].pies.some((p) => p.id === state.size)) state.size = shops[key].pies[0].id;
  renderControls();
  renderPie();
  renderMenu();
}

function renderControls() {
  const shop = shops[state.shop];
  for (const [id, name] of [['shop-seg', 'shop'], ['menu-seg', 'menu-shop']]) {
    const box = $(id);
    if (!box.children.length) seg(box, name, shopNames, state.shop, setShop);
    box.querySelector(`[value="${state.shop}"]`).checked = true;
  }
  seg($('size-seg'), 'size', Object.fromEntries(shop.pies.map((p) => [`s${p.id}`, p.label])), `s${state.size}`, (v) => { state.size = v.slice(1); renderPie(); });
}

function renderPie() {
  const shop = shops[state.shop], pie = shop.pies.find((p) => p.id === state.size);
  drawPie($('pie'), pie, state.style, state.picks);
  const n = state.picks.size, tel = shop.phones[0];
  $('each').textContent = `${money(pie.topping)} each`;
  $('price').textContent = money(pie.price + n * pie.topping);
  $('summary').textContent = `${pie.label} ${styles[state.style]}${n ? ` with ${[...state.picks].join(', ').toLowerCase()}` : ''}. Before tax.`;
  $('cta').innerHTML = `<a href="tel:+1${tel.replace(/\D/g, '')}">Call ${shop.name}</a>${shop.order ? `<a class="alt" href="${shop.order}">Order online</a>` : ''}`;
}

function renderMenu() {
  const { menu, name } = shops[state.shop];
  $('menu-title').textContent = `${name} menu`;
  $('cats').innerHTML = menu.map((s) => `<a href="#m-${slug(s.title)}">${s.title}</a>`).join('');
  $('sections').innerHTML = menu.map((s) => {
    const body = s.cols
      ? `<div class="scroll"><table><thead><tr><td></td>${s.cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${s.rows.map(([n, ...p]) => `<tr><th scope="row">${esc(n)}</th>${p.map((v) => `<td>${v == null ? '' : money(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
      : `<ul>${s.items.map(([n, p, d]) => `<li><h4>${esc(n)}</h4><b>${money(p)}</b>${d ? `<p>${esc(d)}</p>` : ''}</li>`).join('')}</ul>`;
    return `<section id="m-${slug(s.title)}"><h3>${s.title}</h3>${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}${body}${s.foot ? `<p class="foot">${esc(s.foot)}</p>` : ''}</section>`;
  }).join('');
}

function renderShops() {
  const day = new Date(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date()) + 'T12:00Z').getUTCDay();
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  $('shop-cards').innerHTML = Object.values(shops).map((s) => `<article><h3>${s.name}</h3><p><a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Red Front Pizza, ${s.street}, ${s.city}`)}">${s.street}, ${s.city}</a></p><p class="tel">${s.phones.map((p) => `<a href="tel:+1${p.replace(/\D/g, '')}">${p}</a>`).join('')}</p><table>${[1, 2, 3, 4, 5, 6, 0].map((d) => `<tr${d === day ? ' class="today"' : ''}><th scope="row">${names[d]}</th><td>${s.hours[d] ?? 'Closed'}</td></tr>`).join('')}</table>${s.order ? `<p><a class="btn" href="${s.order}">Order online</a></p>` : '<p>Order by phone</p>'}</article>`).join('');
}

seg($('style-seg'), 'style', styles, state.style, (v) => { state.style = v; renderPie(); });
$('chips').innerHTML = toppings.map(([n]) => `<label><input type="checkbox" value="${n}"${state.picks.has(n) ? ' checked' : ''}><span>${n}</span></label>`).join('');
$('chips').onchange = (e) => { state.picks[e.target.checked ? 'add' : 'delete'](e.target.value); renderPie(); };
$('order').onsubmit = (e) => e.preventDefault();

drawPie($('hero-pie'), shops.troy.pies[2], 'cob', new Set());
setShop(state.shop);
renderShops();
if (location.hash.startsWith('#m-')) document.querySelector(location.hash)?.scrollIntoView();
