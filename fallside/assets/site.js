{
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const ny = new Date();
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(ny);
  const day = new Date(today + 'T12:00:00Z').getUTCDay();

  // Today's hours
  const t = $('#today');
  if (t) { const h = JSON.parse(t.dataset.hours)[day]; t.textContent = h === 'Closed' ? 'Closed today' : `Open today, ${h.replace('Noon', 'noon')}`; }
  $(`.hours [data-day="${day}"]`)?.classList.add('now');

  // Past events drop off; the home page shows only the next few
  for (const list of all('.events')) {
    const limit = +list.dataset.limit || Infinity;
    let shown = 0;
    for (const li of list.children) li.hidden = li.dataset.date < today || ++shown > limit;
    const month = list.closest('.month');
    if (month) month.hidden = !shown;
  }
  const none = $('.none');
  if (none) none.hidden = all('.month').some(m => !m.hidden);

  // Mobile menu
  const menu = $('#menu');
  $('#menu-open').onclick = () => menu.showModal();
  menu.onclick = e => { if (e.target.closest('a, #menu-close')) menu.close(); };

  // Age check, remembered on this device
  const gate = $('#gate'), key = 'fallside-over-21';
  let ok = false;
  try { ok = localStorage.getItem(key) === 'yes'; } catch {}
  if (!ok) {
    const v = $('#gate-v');
    v.src = v.dataset.src;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) v.onloadedmetadata = () => { v.currentTime = v.duration - 0.1; };
    else v.play().catch(() => {});
    gate.showModal();
    gate.oncancel = e => e.preventDefault();
    $('#gate-yes').onclick = () => { try { localStorage.setItem(key, 'yes'); } catch {} v.pause(); gate.close(); };
  }
}
