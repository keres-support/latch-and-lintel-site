// The walk through the house. One canvas follows the scroll: wall, front door, filmed walk to the kitchen, filmed walk to the garden.
const sec = document.querySelector('#walk'), stage = sec.querySelector('.stage'), cv = stage.querySelector('canvas'), c = cv.getContext('2d', { alpha: false }), base = new URL('media/', import.meta.url).href, $ = s => stage.querySelector(s);
const h1 = $('h1'), [come, onin] = h1.children, first = $('.first'), stops = [...stage.querySelectorAll('.stop')], bubble = $('.vial i'), jump = [...stage.querySelectorAll('.level button')], header = document.querySelector('#top');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = () => innerWidth <= 820;
const LEN = { rest: .22, wall: .95, door: .75, a: 2.6, kitchen: 1.15, b: 2.3, garden: .95 }; // how many screens of scrolling each part takes
const AT = {}; let sum = 0; for (const k in LEN) { AT[k] = sum; sum += LEN[k]; } sec.style.height = `calc(${(sum + 1) * 100}vh)`;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), part = k => clamp((p - AT[k]) / LEN[k]);
// Measured on the 1600 x 904 front of house photo: door leaf, hinge side, eye level, distance to the camera.
const PW = 1600, PH = 904, LEAF = { x: 697.6, y: 236.6, w: 207.6, h: 467.9 }, EYE = { x: 800, y: 376 }, FAR = 2218, SWING = 84 * Math.PI / 180, BED = '#2a2523', GAP = [.286, .714];

/* ---------- pictures and filmed frames ---------- */
const still = {}, load = n => { const i = new Image(); i.src = base + n + '.webp'; return i.decode().then(() => { still[n] = i; kick(); }).catch(() => { }); };
class Film { // frames arrive coarse to fine, so the walk works before everything is in
  constructor(files) { this.files = files; this.blobs = new Map(); this.live = new Map(); this.busy = new Set(); this.n = 0; }
  /** Reads one pack after another. The first pack alone holds every second frame, which is plenty for a phone. */
  async load(packs) {
    for (const f of this.files.slice(0, packs)) {
      const rd = (await fetch(base + f)).body.getReader(); let buf = new Uint8Array(0);
      const need = async n => { while (buf.length < n) { const { done, value } = await rd.read(); if (done) return false; const b = new Uint8Array(buf.length + value.length); b.set(buf); b.set(value, buf.length); buf = b; } return true; };
      if (!await need(8)) return; let v = new DataView(buf.buffer); const count = v.getUint32(0, true), total = v.getUint32(4, true); if (!await need(8 + count * 8)) return;
      v = new DataView(buf.buffer); const head = Array.from({ length: count }, (_, i) => [v.getUint32(8 + i * 8, true), v.getUint32(12 + i * 8, true)]); buf = buf.slice(8 + count * 8); this.n = total;
      for (let k = 0; k < count; k++) { const [idx, size] = head[k]; if (!await need(size)) return; this.blobs.set(idx, new Blob([buf.slice(0, size)], { type: 'image/webp' })); buf = buf.slice(size); if (!(k % 6)) kick(); }
    }
    kick();
  }
  near(i, map) { let best = -1, d = 1e9; for (const k of map.keys()) { const e = Math.abs(k - i); if (e < d) { d = e; best = k; } } return best; }
  want(i, dir) { // decode a few frames around the current one, more on the side we are moving to
    const list = []; for (let k = -3; k <= 9; k++) { const j = this.near(clamp(Math.round(i + k * (dir < 0 ? -1 : 1)), 0, this.n - 1), this.blobs); if (j >= 0 && !list.includes(j)) list.push(j); }
    for (const j of list) if (!this.live.has(j) && !this.busy.has(j)) { this.busy.add(j); createImageBitmap(this.blobs.get(j)).then(b => { this.live.set(j, b); this.busy.delete(j); kick(); }, () => this.busy.delete(j)); }
    if (this.live.size > 30) for (const k of [...this.live.keys()].sort((a, b) => Math.abs(b - i) - Math.abs(a - i)).slice(0, this.live.size - 26)) { this.live.get(k).close(); this.live.delete(k); }
  }
  get(i, dir) { this.want(i, dir); const j = this.near(i, this.live); return j < 0 ? null : this.live.get(j); }
}
const A = new Film(['walk-a1.bin', 'walk-a2.bin']), B = new Film(['walk-b1.bin', 'walk-b2.bin']);

/* ---------- drawing ---------- */
let W = 0, H = 0, D = 1, cover = {}, rest = {}, strip = null, edge = null, p = 0, goal = 0, dir = 1, running = false, last = 0, tilt = 0;
function measure() {
  W = stage.clientWidth; H = stage.clientHeight; D = Math.min(devicePixelRatio || 1, W > 2000 ? 1.25 : 2); cv.width = Math.round(W * D); cv.height = Math.round(H * D);
  const s = Math.max(W / PW, H / 900); cover = { s, x: (W - PW * s) / 2, y: (H - PH * s) / 2 }; // the film is 1600 x 900, a hair shorter than the photos
  const r = Math.min(H * (small() ? .66 : .87) / PH, W * 1.04 / ((GAP[1] - GAP[0]) * PW)); rest = { s: r, x: (W - PW * r) / 2, y: H - PH * r };
  const pad = parseFloat(getComputedStyle(first.firstElementChild).left) || 20, side = small() ? W - 40 : rest.x + PW * r * (GAP[0] + .012) - pad; stage.style.setProperty('--big', '100px'); const wide = small() ? come.offsetWidth + onin.offsetWidth + 26 : Math.max(come.offsetWidth, onin.offsetWidth);
  const big = Math.min(side / wide * 100, H * .27); stage.style.setProperty('--big', big + 'px'); stage.style.setProperty('--side', side + 'px'); stage.style.setProperty('--rw', small() ? '0px' : Math.max(0, onin.offsetWidth - Math.min(300, side)) + 'px');
}
const full = (im, a = 1) => { if (!im || a <= 0) return; const s = cover.s, reel = im.height === 720; c.globalAlpha = a; c.drawImage(im, cover.x, cover.y + (reel ? 2 * s : 0), PW * s, (reel ? 900 : PH) * s); c.globalAlpha = 1; };
/** One column of the photo's siding, used to carry the wall out to the edges of the page. */
function makeStrip(im) { // averaged by hand: graphics chips blur the boards away when they squeeze a picture this narrow
  const k = im.naturalWidth / PW, w = Math.round(130 * k * 1200 / im.naturalHeight), t = document.createElement('canvas'); t.width = w; t.height = 1200; const x = t.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 345 * k, 0, 130 * k, im.naturalHeight, 0, 0, w, 1200);
  const d = x.getImageData(0, 0, w, 1200).data, rows = []; for (let y = 0; y < 1200; y++) { const q = [0, 0, 0]; for (let i = 0; i < w; i++) for (let n = 0; n < 3; n++) q[n] += d[(y * w + i) * 4 + n] / w; rows.push(y < 940 ? [(q[0] + 194) / 2, (q[1] + 198) / 2, (q[2] + 203) / 2] : q); } // half as strong as in the photo, so words stay easy to read
  return rows;
}
/** The page's own wall and ground: 64 solid columns, then 64 that fade out to the right. */
function makeEdge() {
  const s = document.createElement('canvas'); s.width = 128; s.height = 1200; const x = s.getContext('2d'), o = x.createImageData(128, 1200), bed = [42, 37, 35];
  for (let y = 0; y < 1200; y++) for (let i = 0; i < 128; i++) { const q = y < 1200 * .862 ? strip[y] : bed, j = (y * 128 + i) * 4; for (let n = 0; n < 3; n++) o.data[j + n] = q[n]; o.data[j + 3] = 255 * (1 - ease(clamp((i - 66) / 61))); }
  x.putImageData(o, 0, 0); return s;
}
function front(open, swing) {
  const e = ease(open), s = mix(rest.s, cover.s, e), X = mix(rest.x, cover.x, e), Y = mix(rest.y, cover.y, e);
  edge ??= makeEdge(); c.fillStyle = BED; c.fillRect(0, 0, W, H); if (Y > 0) for (let t = Y; t > 0; t -= PH * s * .25) c.drawImage(edge, 0, 0, 64, 300, 0, t - PH * s * .25, W, PH * s * .25 + .6);
  if (X > 0) c.drawImage(edge, 0, 0, 64, 1200, 0, Y, W, PH * s);
  c.drawImage(swing > 0 ? still.open ?? still.door : still.door, X, Y, PW * s, PH * s);
  if (swing > 0 && swing < 1 && still.open) leaf(ease(swing) * SWING, X, Y, s, swing);
  if (open < 1) { // the page's own wall slides apart and the rest of the house appears
    const soft = 80, go = e * (X + GAP[0] * PW * s + soft * 2), L = X + GAP[0] * PW * s - go, R = X + GAP[1] * PW * s + go, h = PH * s;
    c.drawImage(edge, 64, 0, 64, 1200, L - soft, Y, soft, h); if (L > soft) c.drawImage(edge, 0, 0, 64, 1200, -1, Y, L - soft + 1.5, h);
    c.save(); c.translate(R + soft, 0); c.scale(-1, 1); c.drawImage(edge, 64, 0, 64, 1200, 0, Y, soft, h); c.restore(); if (R + soft < W) c.drawImage(edge, 0, 0, 64, 1200, R + soft - .5, Y, W - R - soft + 1.5, h);
  }
}
/** The door swings on its hinges: thin upright slices, each drawn as far away as it would really be. */
function leaf(a, X, Y, s, swing) {
  const im = still.door, k = im.naturalWidth / PW, n = 72, at = u => { const z = u * LEAF.w * Math.sin(a), f = FAR / (FAR + z); return [EYE.x + (LEAF.x - EYE.x + u * LEAF.w * Math.cos(a)) * f, f]; };
  c.globalAlpha = clamp((1 - swing) / .06); for (let i = 0; i < n; i++) { const [x0, f] = at(i / n), [x1] = at((i + 1) / n), t = EYE.y + (LEAF.y - EYE.y) * f; c.drawImage(im, (LEAF.x + i / n * LEAF.w) * k, LEAF.y * k, LEAF.w / n * k, LEAF.h * k, X + x0 * s, Y + t * s, (x1 - x0) * s + .7, LEAF.h * f * s); }
  const [xe, fe] = at(1), t = EYE.y + (LEAF.y - EYE.y); c.fillStyle = `rgba(8,18,36,${.42 * Math.sin(a)})`; c.beginPath(); c.moveTo(X + LEAF.x * s, Y + t * s); c.lineTo(X + xe * s, Y + (EYE.y + (LEAF.y - EYE.y) * fe) * s); c.lineTo(X + xe * s, Y + (EYE.y + (LEAF.y + LEAF.h - EYE.y) * fe) * s); c.lineTo(X + LEAF.x * s, Y + (LEAF.y + LEAF.h) * s); c.fill(); c.globalAlpha = 1;
}
function film(f, t, from, to) { const im = f.n ? f.get(t * (f.n - 1), dir) : null; full(from); if (im) full(im, clamp(t / .025)); else full(to, ease(t)); }
/** Resting in a room: the film's last frame turns into the sharp photo without a jump. */
function hold(f, still, t) { const im = f.n && t < 1 ? f.get(f.n - 1, dir) : null; if (im && t < 1) { full(im); full(still, ease(t)); } else full(still); }
/** The menu is white over the photos and dark on the page below them. */
let indoors = false; const bar = () => { const past = scrollY > sec.offsetHeight - 80; header.classList.toggle('over', indoors && !past); header.classList.toggle('solid', past); };
function draw() {
  if (!still.door) return; strip ??= makeStrip(still.door); c.setTransform(D, 0, 0, D, 0, 0); c.imageSmoothingQuality = 'high';
  const wall = calm ? +(p > AT.wall) : part('wall'), a = calm ? +(part('a') > .5) : part('a'), b = calm ? +(part('b') > .5) : part('b');
  if (a <= 0) front(wall, calm ? +(p > AT.door) : part('door')); else if (a < 1) film(A, a, still.open, still.kitchen); else if (b <= 0) hold(A, still.kitchen, clamp((p - AT.kitchen) / .14)); else if (b < 1) film(B, b, still.kitchen, still.garden); else hold(B, still.garden, clamp((p - AT.garden) / .14));
  const out = ease(wall), go = out * (W * .5); come.style.transform = small() ? '' : `translateX(${-go}px)`; onin.style.transform = small() ? '' : `translateX(${go}px)`; h1.style.opacity = small() ? 1 - clamp(wall * 2) : 1 - clamp((wall - .55) / .4); h1.style.visibility = wall >= 1 ? 'hidden' : ''; first.style.opacity = 1 - clamp(wall * 2.4); first.style.visibility = wall > .5 ? 'hidden' : '';
  const k = a > .985 && b < .03, g = b > .985; stops[0].classList.toggle('on', k); stops[1].classList.toggle('on', g); stage.classList.toggle('told', k || g); indoors = a > .32; bar();
  const pos = a <= 0 ? 0 : b <= 0 ? ease(a) : 1 + ease(b), w = stage.querySelector('.vial').clientWidth; bubble.style.transform = `translateX(${(w * (1 / 6 + pos / 3) - 15 + tilt).toFixed(1)}px)`; const now = pos < .5 ? 0 : pos < 1.5 ? 1 : 2; jump.forEach((x, i) => i === now ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
}
function step(t) { const dt = Math.min(.1, (t - last) / 1000); last = t; const before = p; p = calm ? goal : p + (goal - p) * (1 - Math.exp(-dt * 8)); if (Math.abs(goal - p) < .0008) p = goal; const v = p - before; if (v) dir = v; tilt += (clamp(-v * 420, -26, 26) - tilt) * (1 - Math.exp(-dt * 7)); draw(); if (p !== goal || Math.abs(tilt) > .15) requestAnimationFrame(step); else running = false; }
function kick() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(step); } }
const read = () => { bar(); goal = clamp((scrollY - sec.offsetTop) / innerHeight, 0, sum); if (scrollY < sec.offsetHeight + innerHeight || running) kick(); };
addEventListener('scroll', read, { passive: true }); addEventListener('resize', () => { measure(); read(); kick(); });
jump.forEach((b, i) => b.addEventListener('click', () => scrollTo({ top: sec.offsetTop + [0, AT.kitchen + LEN.kitchen * .4, AT.garden + LEN.garden * .5][i] * innerHeight, behavior: calm ? 'auto' : 'smooth' })));

(async () => { await document.fonts.ready; measure(); read(); p = goal; await load('door'); draw(); stage.classList.add('ready'); await Promise.all([load('open'), load('kitchen')]); if (!calm) A.load(small() ? 1 : 2).catch(() => { }); await load('garden'); if (!calm) B.load(small() ? 1 : 2).catch(() => { }); })();
