import { FIRM, NAV, NOTE, PRICES, PROJECTS, QUESTIONS, SITE, STEPS, WEEKS } from './content.mjs';

const mark = '<svg viewBox="0 0 34 40" aria-hidden="true"><path d="M1 1h32v7H1zM5 11h5v28H5zM24 11h5v28h-5z"/><circle cx="19.5" cy="26" r="2.3"/></svg>';
const pic = (r, name, alt, more = '') => `<img src="${r}media/${name}.webp" width="1600" height="904" alt="${alt}" ${more || 'loading="lazy"'}>`;
const btn = (href, text, kind = '') => `<a class="btn ${kind}" href="${href}">${text}</a>`;

const shell = ({ path, title, about, body, cls = '', scripts = [] }) => { const r = path ? '../'.repeat(path.split('/').length - 1) : './', here = p => path.startsWith(p) ? ' aria-current="page"' : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<meta name="description" content="${about}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#c4c8cd">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:image" content="${SITE}media/share.jpg">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23c4c8cd'/%3E%3Cpath d='M9 6h14v22H9z' fill='%231a4680'/%3E%3Cpath d='M6 3h20v3H6z' fill='%23fff'/%3E%3Ccircle cx='20' cy='17' r='1.5' fill='%23e6c25a'/%3E%3C/svg%3E">
<link rel="preload" href="${r}fonts/besley.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}site.css">
</head>
<body class="${cls}">
<a class="skip" href="#main">Skip to the page</a>
<header id="top"><a class="logo" href="${r}">${mark}<span>${FIRM.name.replace('&', '&amp;')}</span></a>
<nav aria-label="Main" id="nav">${NAV.map(([h, t]) => `<a href="${r}${h}"${here(h)}>${t}</a>`).join('')}<a class="btn small" href="${r}start/"${here('start/')}>Get a price</a></nav>
<button id="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button></header>
<main id="main">${body(r)}</main>
<footer><div class="wrap"><div><a class="logo" href="${r}">${mark}<span>${FIRM.name.replace('&', '&amp;')}</span></a><p>${FIRM.trade} in ${FIRM.area}.<br>${FIRM.towns.slice(0, 5).join(', ')} and nearby.</p></div>
<nav aria-label="Footer">${NAV.map(([h, t]) => `<a href="${r}${h}">${t}</a>`).join('')}<a href="${r}start/">Get a price</a></nav>
<p><a href="tel:+19735550142">${FIRM.phone}</a><br><a href="mailto:${FIRM.email}">${FIRM.email}</a></p>
<p class="note">${NOTE.replace('&', '&amp;')} Demo website by <a href="https://keresai.com">Keres AI</a>.</p></div></footer>
<script type="module" src="${r}site.js"></script>${scripts.map(s => `\n<script type="module" src="${r}${s}"></script>`).join('')}
</body>
</html>
`; };

/* ---------- parts used on more than one page ---------- */
const estimator = r => `<form class="est" novalidate data-prices='${JSON.stringify(Object.fromEntries(Object.entries(PRICES).map(([k, v]) => [k, { ...v, weeks: undefined }])))}'>
  <div class="ask">
    <fieldset data-step="0"><legend>What are we building?</legend><div class="opts">${Object.entries(PRICES).map(([k, v]) => `<label><input type="radio" name="what" value="${k}"><span>${v.name}</span></label>`).join('')}</div></fieldset>
    <fieldset data-step="1" hidden><legend>About how big?</legend><p class="size"><output id="e-size"></output></p><input type="range" id="e-range" aria-label="Size in square feet"><p class="hint" id="e-hint"></p></fieldset>
    <fieldset data-step="2" hidden><legend>How should it be finished?</legend><div class="opts tall">${[['0', 'Plain and solid', 'Good stock cabinets and fittings, fitted properly'], ['1', 'Made for the room', 'Cabinets from our shop, stone and tile you choose'], ['2', 'The best of everything', 'Hand-made tile, custom steel, nothing off a shelf']].map(([v, t, d]) => `<label><input type="radio" name="finish" value="${v}"><span>${t}<small>${d}</small></span></label>`).join('')}</div></fieldset>
    <fieldset data-step="3" hidden><legend>When would you like to start?</legend><div class="opts">${['As soon as you can', 'In 3 to 6 months', 'Just working it out'].map((t, i) => `<label><input type="radio" name="when" value="${i}"><span>${t}</span></label>`).join('')}</div></fieldset>
    <fieldset data-step="4" hidden><legend>Where should we send it?</legend><div class="fields"><label>Your name<input id="e-name" name="name" autocomplete="name"></label><label>Town<input id="e-town" name="town" autocomplete="address-level2"></label><label>Email<input id="e-email" name="email" type="email" autocomplete="email"></label><label>Phone, if you like a call<input id="e-phone" name="phone" type="tel" autocomplete="tel"></label></div><p class="err" role="alert"></p><button class="btn light" type="submit">Send my estimate</button><p class="hint">This is a demo. Nothing you type is sent or saved.</p></fieldset>
    <div class="move"><button type="button" class="back" hidden>Back</button><button type="button" class="btn light next" hidden>Next</button></div>
  </div>
  <div class="draw"><div class="sum" aria-live="polite"><p><span id="e-price">Pick a room to start</span><small id="e-weeks">The price and the drawing change as you go</small></p></div>
    <svg viewBox="0 0 640 440" role="img" aria-label="Drawing of a house that changes as you answer"></svg></div>
</form>`;
const weeks = (open = 0) => `<div class="weeks" role="group" aria-label="The eleven weeks of a kitchen job"><ol class="ruler" aria-hidden="true">${Array.from({ length: 11 }, (_, i) => `<li>${i + 1}</li>`).join('')}</ol>${WEEKS.map((w, i) => `<button type="button" aria-expanded="${i === open}" aria-controls="w-text" data-name="${w.name}" style="--a:${w.from};--b:${w.to + 1}" data-text="${w.text}" data-when="${w.from === w.to ? `Week ${w.from}` : `Weeks ${w.from} to ${w.to}`}"><span>${w.name}</span></button>`).join('')}<p id="w-text" aria-live="polite"><b>${WEEKS[open].from === WEEKS[open].to ? `Week ${WEEKS[open].from}` : `Weeks ${WEEKS[open].from} to ${WEEKS[open].to}`}</b> <span>${WEEKS[open].text}</span></p></div>`;
const compare = (r, p) => `<div class="compare" style="--x:50%">${pic(r, p.image, `After: ${p.alt}`)}<div class="was">${pic(r, p.before, 'Before: the same room with orange oak cabinets, a dropped ceiling and a solid back wall')}</div><input type="range" min="0" max="100" value="50" aria-label="Slide between before and after"><i aria-hidden="true"></i><span class="b">Before</span><span class="a">After</span></div>`;
const card = (r, p) => `<a class="job" href="${r}projects/${p.slug}/">${pic(r, p.image, p.alt)}<h3>${p.name}</h3><p>${p.line}</p><p class="facts"><span>${p.town}</span><span>${p.said} weeks planned, ${p.took} taken</span></p></a>`;
const receipt = p => `<dl class="receipt"><div><dt>Price we agreed</dt><dd>${p.agreedText}</dd></div><div><dt>Price they paid</dt><dd>${p.paidText}</dd></div><div><dt>Weeks we said</dt><dd>${p.said}</dd></div><div><dt>Weeks it took</dt><dd>${p.took}</dd></div></dl>`;
const call = r => `<section class="call"><div class="wrap"><h2>Find out what yours would cost</h2><p>Four taps for a price range. No phone call needed.</p>${btn(`${r}start/`, 'Get a price')}</div></section>`;

/* ---------- pages ---------- */
const [blue] = PROJECTS;
export const pages = [
  { path: '', title: 'Latch & Lintel | Home builders in north Jersey', cls: 'home', scripts: ['walk.js', 'estimate.js'], about: 'Kitchens, additions and whole-house renovations in north Jersey, at a fixed price and a fixed date. Walk through a finished home.',
    body: r => `
<section id="walk" aria-label="Walk through a finished house"><div class="stage">
  <canvas aria-hidden="true"></canvas><img class="poster" src="${r}media/door.webp" alt="A deep blue front door in a pale grey clapboard house" fetchpriority="high">
  <h1><span class="l">Come</span> <span class="rr">on in.</span></h1>
  <div class="first"><p class="lead">It’s finished, on the day we said and at the price we agreed.</p><p>Kitchens, additions and <span class="nb">whole-house</span> renovations in ${FIRM.area}.</p></div>
  <div class="stop" data-stop="1"><h2>This kitchen took eleven weeks. We said eleven weeks.</h2>${receipt(blue)}<p>${btn(`${r}start/`, 'Get a price', 'light')} ${btn(`${r}projects/${blue.slug}/`, 'See this project', 'ghost')}</p></div>
  <div class="stop" data-stop="2"><h2>We put the lawn back, too.</h2><p>Boards go down before the first truck comes. When we leave, the only thing that has changed outside is the part you asked for.</p><p>${btn(`${r}how-we-work/`, 'See how we work', 'light')}</p></div>
  <nav class="level" aria-label="Rooms"><span class="vial" aria-hidden="true"><i></i></span>${['Front door', 'Kitchen', 'Garden'].map((t, i) => `<button type="button" data-go="${i}">${t}</button>`).join('')}</nav>
</div></section>
<section class="blue" id="price"><div class="wrap"><h2>What would yours cost?</h2><p class="lead">Four taps for an honest range. After one visit it turns into a fixed price.</p>${estimator(r)}</div></section>
<section class="then"><div class="wrap"><div class="side"><h2>Same room, eleven weeks apart</h2><p>Drag the line. The window on the right hasn’t moved, and neither has the bench.</p></div></div>${compare(r, blue)}</section>
<section class="plan"><div class="wrap"><div class="side"><h2>What happens in those eleven weeks</h2><p>Tap a bar to see what we do and what it is like to live with.</p></div>${weeks(0)}</div></section>
<section class="jobs"><div class="wrap"><div class="side"><h2>Four homes, with the numbers</h2><p>${btn(`${r}projects/`, 'All projects', 'line')}</p></div><div class="grid">${PROJECTS.map(p => card(r, p)).join('')}</div></div></section>` },

  { path: 'projects/', title: 'Projects | Latch & Lintel', about: 'Finished kitchens, attics, additions and bathrooms in north Jersey, each with the price agreed, the price paid and the weeks it took.', cls: 'inner',
    body: r => `<section class="head"><div class="wrap"><h1>Projects</h1><p class="lead">Every one shows the price we agreed and the price they paid. When the two don’t match, we say why.</p></div></section>
<section class="rows">${PROJECTS.map(p => `<article><a href="${r}projects/${p.slug}/" tabindex="-1" aria-hidden="true">${pic(r, p.image, '')}</a><div><h2><a href="${r}projects/${p.slug}/">${p.name}</a></h2><p>${p.line}</p>${receipt(p)}<p class="where">${p.kind} in ${p.town}, ${p.size} square feet</p></div></article>`).join('')}</section>${call(r)}` },

  ...PROJECTS.map((p, i) => { const next = PROJECTS[(i + 1) % PROJECTS.length]; return { path: `projects/${p.slug}/`, title: `${p.name}, ${p.town} | Latch & Lintel`, about: `${p.line} Agreed at ${p.agreedText}, paid ${p.paidText}, finished in ${p.took} weeks.`, cls: 'inner one',
    body: r => `<section class="big">${pic(r, p.image, p.alt, 'fetchpriority="high"')}</section>
<section class="tell"><div class="wrap"><div><h1>${p.name}</h1><p class="where">${p.kind} in ${p.town}, ${p.size} square feet</p></div><div>${p.story.map((s, n) => `<p${n ? '' : ' class="lead"'}>${s}</p>`).join('')}</div>${receipt(p)}<blockquote><p>They asked: ${p.asked}</p><p>${p.answer}</p></blockquote></div></section>
${p.before ? `<section class="then"><div class="wrap"><div class="side"><h2>Before and after</h2><p>Drag the line across the room.</p></div></div>${compare(r, p)}</section>` : ''}
<section class="nextjob"><a href="${r}projects/${next.slug}/">${pic(r, next.image, '')}<span><small>Next project</small>${next.name}</span></a></section>` }; }),

  { path: 'how-we-work/', title: 'How we work | Latch & Lintel', about: 'One lead, one price and one finish date, from the first visit to the check a year later. See a kitchen job week by week.', cls: 'inner',
    body: r => `<section class="head"><div class="wrap"><h1>One person, one price, one finish date</h1><p class="lead">Here is the whole job in order, including the parts other builders leave out.</p></div></section>
<section class="steps"><div class="wrap"><ol>${STEPS.map(([t, d]) => `<li><h2>${t}</h2><p>${d}</p></li>`).join('')}</ol></div></section>
<section class="plan"><div class="wrap"><div class="side"><h2>A kitchen, week by week</h2><p>Tap a bar to see what we do and what it is like to live with.</p></div>${weeks(1)}</div></section>
<section class="faq"><div class="wrap"><h2>Questions people ask us</h2><div>${QUESTIONS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>${call(r)}` },

  { path: 'studio/', title: 'Studio and shop | Latch & Lintel', about: 'A small design and build company with its own carpentry shop, working in north Jersey towns.', cls: 'inner one',
    body: r => `<section class="big">${pic(r, 'shop', 'Carpentry shop with a blue cabinet door clamped to a long bench', 'fetchpriority="high"')}</section>
<section class="tell"><div class="wrap"><div><h1>We draw it, make it and put it in</h1></div><div><p class="lead">Most renovations go wrong in the gap between the person who drew it and the person who builds it. We closed the gap by being both.</p><p>The drawings are done upstairs. The cabinets, doors and stairs are made downstairs. When something doesn’t fit, the person who can change the drawing is a flight of stairs away.</p><p>We take on four jobs at a time. That is how many we can visit every day.</p></div></div></section>
<section class="who"><div class="wrap"><h2>Who turns up at your house</h2><ul><li><h3>Your lead</h3><p>Runs the job from the first visit to the last day, and has the key.</p></li><li><h3>Two carpenters</h3><p>On our payroll, not hired for the week.</p></li><li><h3>The same trades each time</h3><p>One plumber, one electrician and one tiler we have worked with for years.</p></li></ul></div></section>
<section class="towns"><div class="wrap"><h2>Where we work</h2><p>${FIRM.towns.join(', ')}. If you can get to our shop in half an hour, we can get to you.</p></div></section>${call(r)}` },

  { path: 'start/', title: 'Get a price | Latch & Lintel', about: 'Answer four questions and see a price range and a schedule for your kitchen, bathroom, attic, addition or whole house.', cls: 'inner start', scripts: ['estimate.js'],
    body: r => `<section class="blue" id="price"><div class="wrap"><h1>What would yours cost?</h1><p class="lead">Four taps for an honest range. After one visit it turns into a fixed price.</p>${estimator(r)}</div></section>
<section class="after"><div class="wrap"><h2>What happens after you send it</h2><ol><li>We read it the same day and call or write back within one working day.</li><li>If it looks like a fit, your lead comes to see the house. It takes about an hour and costs nothing.</li><li>Two weeks later you have drawings and a range you can say no to.</li></ol><p>You can also call ${FIRM.phone}, Monday to Friday, 7:30 to 4:30.</p></div></section>` },
  { path: '404', title: 'Page not found | Latch & Lintel', about: 'This page does not exist.', cls: 'inner', body: r => `<section class="head"><div class="wrap"><h1>There’s no door here</h1><p class="lead">The page you wanted has moved or never existed.</p><p>${btn(SITE, 'Go to the front door')}</p></div></section>` },
];
export const render = p => shell(p);
