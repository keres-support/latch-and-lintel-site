// Shared by every page: menu, before-and-after slider, week-by-week chart.
const top = document.querySelector('#top'), menu = document.querySelector('#menu'), root = document.documentElement;
menu.addEventListener('click', () => { const on = root.classList.toggle('open'); menu.setAttribute('aria-expanded', on); menu.textContent = on ? 'Close' : 'Menu'; });
addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) menu.click(); });
for (const c of document.querySelectorAll('.compare')) { const r = c.querySelector('input'); r.addEventListener('input', () => c.style.setProperty('--x', r.value + '%')); }
for (const w of document.querySelectorAll('.weeks')) { const all = w.querySelectorAll('button'), out = w.querySelector('#w-text'); all.forEach(b => b.addEventListener('click', () => { all.forEach(x => x.setAttribute('aria-expanded', x === b)); out.querySelector('b').textContent = b.dataset.when; out.querySelector('span').textContent = b.dataset.text; })); }
// A page change that is interrupted (a quick second tap) is not an error.
for (const n of ['pageswap', 'pagereveal']) addEventListener(n, e => { const v = e.viewTransition; if (v) for (const q of [v.ready, v.finished]) q.catch(() => { }); });
