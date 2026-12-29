// Turns content.mjs into the finished pages. No dependencies: node source/build.mjs
import { writeFileSync } from 'node:fs';
import { business as b, hours, taps, cans, food, nights, music } from './content.mjs';

const out = new URL('../', import.meta.url);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const clock = t => { const h = +t.split(':')[0]; return h === 12 ? 'Noon' : h > 12 ? `${h - 12}pm` : `${h}am`; };
const span = h => h ? `${clock(h[0])} to ${clock(h[1])}` : 'Closed';
const img = (n, alt, attrs = '') => `<img src="assets/img/${n}.webp" alt="${esc(alt)}" ${attrs}>`;
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());

// ---------- dates ----------
const parts = iso => { const d = new Date(iso + 'T12:00:00Z'); return { day: d.getUTCDay(), n: d.getUTCDate(), m: d.getUTCMonth(), y: d.getUTCFullYear() }; };
const last = music.at(-1)[0];
const calendar = music.map(([date, name, url]) => ({ date, name, url, time: '7pm', kind: 'Live music' }));
for (let d = new Date(today + 'T12:00:00Z'); d.toISOString().slice(0, 10) <= last; d.setUTCDate(d.getUTCDate() + 1)) {
  for (const n of nights)
    if (d.getUTCDay() === n.day && (!n.week || Math.ceil(d.getUTCDate() / 7) === n.week))
      calendar.push({ date: d.toISOString().slice(0, 10), name: n.name, time: n.time, kind: n.when.replace(' of the month', '') });
}
calendar.sort((x, y) => x.date.localeCompare(y.date));

const eventRow = (e, hidden) => {
  const p = parts(e.date);
  const name = e.url ? `<a href="${e.url}">${esc(e.name)}</a>` : esc(e.name);
  return `<li data-date="${e.date}"${hidden ? ' hidden' : ''}><time datetime="${e.date}"><b>${p.n}</b><span>${MONTHS[p.m].slice(0, 3)}<br>${DAYS[p.day].slice(0, 3)}</span></time><h3>${name}</h3><p>${e.kind}</p><p class="t">${e.time}</p></li>`;
};

// ---------- shared pieces ----------
const nav = [['beer.html', 'Beer'], ['food.html', 'Food'], ['events.html', 'Events'], ['beer.html#cans', 'Cans to go'], [b.giftCards, 'Gift cards']];
const link = ([href, label], page) => `<a href="${href}"${href === page ? ' aria-current="page"' : ''}>${label}</a>`;

const header = page => `<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <nav class="cells" aria-label="Main">${nav.slice(0, 3).map(n => link(n, page)).join('')}</nav>
  <button class="menu-btn" id="menu-open" aria-haspopup="dialog">Menu</button>
  <a class="logo" href="index.html">${img('logo', 'Fallside Brewing, home', 'width="432" height="136"')}</a>
  <nav class="cells end" aria-label="More">${nav.slice(3).map(n => link(n, page)).join('')}</nav>
  <a class="menu-btn call" href="tel:${b.tel}">Call</a>
</header>
<dialog class="sheet" id="menu" aria-label="Menu">
  <button id="menu-close">Close</button>
  <nav aria-label="Mobile">${[['index.html', 'Home'], ...nav, ['#visit', 'Hours and location']].map(n => link(n, page)).join('')}</nav>
</dialog>`;

const footer = `<footer id="visit" class="visit">
  <div class="panels">
    <a href="${b.directions}"><h2>Get directions</h2><p>${b.street}, ${b.city}, ${b.state} ${b.zip}</p></a>
    <a href="tel:${b.tel}"><h2>Call the taproom</h2><p>${b.phone}</p></a>
    <a href="${b.giftCards}"><h2>Give a gift card</h2><p>Order online or send digitally</p></a>
  </div>
  <div class="foot">
    <section><h3>Hours</h3><dl class="hours">${[1, 2, 3, 4, 5, 6, 0].map(d => `<div data-day="${d}"><dt>${DAYS[d]}</dt><dd>${span(hours[d])}</dd></div>`).join('')}</dl></section>
    <section><h3>Contact</h3><p><a href="mailto:${b.email}">${b.email}</a></p><p><a href="tel:${b.tel}">${b.phone}</a></p><p>${b.street}<br>${b.city}, ${b.state} ${b.zip}</p></section>
    <section><h3>Follow</h3><p>@fallsidebrewing</p><p><a href="${b.facebook}">@fallsidecohoes on Facebook</a></p></section>
    <section class="mark">${img('logo', '', 'width="432" height="136" loading="lazy"')}<p>Please drink responsibly. You must be 21 or older to purchase alcohol.</p><p>Practice design by <a href="../">Sourish Arvapally</a>. The brewery’s real site is <a href="https://fallsidebrewing.com">fallsidebrewing.com</a>.</p></section>
  </div>
</footer>
<dialog class="gate" id="gate" aria-labelledby="gate-q">
  <video id="gate-v" muted playsinline preload="none" aria-hidden="true" data-src="assets/img/skull.mp4"></video>
  <h2 id="gate-q">Are you 21 or over?</h2>
  <p><button id="gate-yes">Yes, I am</button><a href="https://www.google.com">No, not yet</a></p>
</dialog>`;

const schema = JSON.stringify({
  '@context': 'https://schema.org', '@type': 'Brewery', name: b.name, telephone: b.tel, email: b.email,
  address: { '@type': 'PostalAddress', streetAddress: b.street, addressLocality: b.city, addressRegion: b.state, postalCode: b.zip, addressCountry: 'US' },
  sameAs: [b.facebook],
  openingHoursSpecification: hours.flatMap((h, d) => h ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[d], opens: h[0], closes: h[1] }] : []),
});

const page = (file, title, desc, main) => writeFileSync(new URL(file, out), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="robots" content="noindex">
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="assets/img/share.jpg">
<meta name="theme-color" content="#000000">
<link rel="icon" href="assets/img/icon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/caslon-condensed.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css">
<script type="application/ld+json">${schema}</script>
</head>
<body>
${header(file)}
<main id="main">
${main}
</main>
${footer}
<script src="assets/site.js"></script>
</body>
</html>
`);

const dish = i => `<li><div class="line"><h3>${esc(i.name)}</h3><i></i><b>$${i.price}</b></div>${i.tags ? `<p class="tags">${i.tags.join(', ')}</p>` : ''}${i.desc ? `<p>${esc(i.desc)}</p>` : ''}${i.extras ? `<p class="extras">${i.extras.map(esc).join('<br>')}</p>` : ''}</li>`;
const pint = t => dish({ name: t.name, price: t.price, desc: `${t.style}, ${t.abv}%` + (t.note ? `. ${t.note}` : '') });
const photos = list => `<div class="strip n${list.length}">${list.map(([n, c]) => `<figure>${img(n, c, 'width="1024" height="683" loading="lazy"')}<figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>`;
const can = c => `<figure class="${c.available ? 'in' : 'out'}">${img(c.img, `${c.name} can artwork`, 'width="800" height="800" loading="lazy"')}<figcaption><h3>${esc(c.name)}</h3><p>${c.style}, ${c.abv}%</p><p>${c.hops}</p><p class="status">${c.available ? (c.isNew ? 'New release, available now' : 'Available now') : 'Sold out'}</p></figcaption></figure>`;

// ---------- home ----------
page('index.html', 'Fallside Brewing | Cohoes, NY taproom and kitchen',
  'Fallside Brewing is a brewery, taproom and kitchen at 151 Saratoga St in Cohoes, New York. Craft beer, a full food menu and live music.', `
<section class="hero">
  <picture><source media="(max-width:700px)" srcset="assets/img/hero-sm.webp">${img('hero', 'Beer splashing out of a Fallside glass set between two red roses', 'width="2048" height="1365" fetchpriority="high"')}</picture>
  <h1>Beer, Crafted with Passion</h1>
</section>
<div class="facts">
  <p id="today" data-hours='${JSON.stringify(hours.map(span))}'>Closed Mondays</p>
  <p><a href="${b.directions}">${b.street}, ${b.city}, NY</a></p>
  <p><a href="beer.html">${taps.length} beers on tap</a></p>
</div>

<section class="story">
  <h2>The beer you deserve</h2>
  <div>
    <p>Fallside™ Brewing is committed to bringing patrons the beer they deserve. We will never sacrifice quality for profit.</p>
    <p>We want to be involved and give back to our community, and to the people who support us through our new growth.</p>
  </div>
</section>

<section class="cans">
  <div class="head"><h2>Cans to go</h2><p>Sold at the taproom while supplies last. <a href="beer.html">See what’s on tap</a></p></div>
  <div class="wall">${cans.map(can).join('')}</div>
</section>

<section class="paper">
  <div class="head"><h2>From the kitchen</h2><p>Smash burgers, jumbo wings and sheet pan pizza. <a href="food.html">Read the full menu</a></p></div>
  <ul class="list">${[['Handhelds', 'Down Rodeo'], ['Handhelds', 'The Forester'], ['Appetizers', 'Empanadas'], ['Wings', 'Bone-in Wings'], ['Salads', 'Wedge Salad'], ['Pizza', 'Cowboy']].map(([s, n]) => dish({ ...food.find(f => f.title === s).items.find(i => i.name === n), extras: null })).join('')}</ul>
</section>
${photos([['down-rodeo', 'Down Rodeo'], ['southern-chicken', 'Southern Chicken'], ['forester', 'The Forester']])}

<section class="room">
  <picture><source media="(max-width:700px)" srcset="assets/img/taproom-sm.webp">${img('taproom', 'A full house at the Fallside taproom, with string lights, dartboards and a holiday tree', 'width="2000" height="1333" loading="lazy"')}</picture>
  <div class="head"><h2>What’s on at the taproom</h2><p>Live music, vinyl and games at the taproom. <a href="events.html">See the whole calendar</a></p></div>
  <ol class="events" data-limit="6">${calendar.map((e, i) => eventRow(e, i > 5)).join('')}</ol>
</section>`);

// ---------- beer ----------
page('beer.html', 'Beer and cans to go | Fallside Brewing',
  `On tap now at Fallside Brewing in Cohoes, NY: ${taps.slice(4, 9).map(t => t.name).join(', ')} and more, plus cans to go.`, `
<section class="lead mammoth"><h1>On tap</h1><p>${taps.length} beers, from a 4.5% red ale to a 10% triple IPA.</p></section>
<section class="paper"><ul class="list">${taps.map(pint).join('')}</ul></section>
<section class="cans" id="cans">
  <div class="head"><h2>Cans to go</h2><p>Available for purchase at the taproom, while supplies last.</p></div>
  <div class="wall">${cans.map(can).join('')}</div>
</section>`);

// ---------- food ----------
const id = t => t.toLowerCase();
page('food.html', 'Food menu | Fallside Brewing',
  'The Fallside Brewing kitchen menu: appetizers, salads, smash burgers, sandwiches, wings and sheet pan pizza in Cohoes, NY.', `
<section class="lead"><h1>Food</h1><nav class="jump" aria-label="Menu sections">${food.map(s => `<a href="#${id(s.title)}">${s.title}</a>`).join('')}</nav></section>
${food.map(s => `${s.photos ? photos(s.photos).replace('strip', s.dark ? 'strip' : 'strip light') : ''}<section class="paper" id="${id(s.title)}"><h2>${s.title}</h2><ul class="list">${s.items.map(dish).join('')}</ul>${s.lists ? `<dl class="notes">${s.lists.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>` : ''}</section>`).join('\n')}
<p class="allergy">Vegan and gluten-friendly labels follow our kitchen’s own menu. Please tell your server about any allergies.</p>`);

// ---------- events ----------
let month = '';
const lineup = music.map(([date, name, url]) => {
  const p = parts(date), m = `${MONTHS[p.m]} ${p.y}`;
  const head = m === month ? '' : `${month ? '</ol></section>' : ''}<section class="month"><h3>${m}</h3><ol class="events">`;
  month = m;
  return head + eventRow({ date, name, url, time: '7pm', kind: 'Live music' }).replace('<h3>', '<h4>').replace('</h3>', '</h4>');
}).join('') + '</ol></section>';
page('events.html', 'Events and live music | Fallside Brewing',
  'Live music at 7pm, Vinyl Record Night every Tuesday, Music Bingo and Friendly Feud at Fallside Brewing in Cohoes, NY.', `
<section class="lead crowd"><h1>Events</h1><p>Live music starts at 7pm.</p></section>
<section class="regulars">${nights.map(n => `<div><h2>${n.name}</h2><p>${n.when}</p><p>${n.time}</p></div>`).join('')}</section>
<section class="paper lineup"><h2>Live music</h2>${lineup}<p class="none" hidden>New dates are on the way. <a href="${b.facebook}">Follow us on Facebook</a> to hear first.</p></section>`);

console.log('Built index, beer, food, events for', today);
