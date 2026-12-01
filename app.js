(function () {
  'use strict';

  // Mock data. People and results are invented.
  const NEWS = [
    { cat: 'SKGA', date: '2026-11-30', title: 'Vzdelávací seminár SKGA pre trénerov a rozhodcov', text: 'Dvojdňový seminár v Bratislave prinesie novinky v pravidlách, prácu s mládežou a workshop k systému WHS.' },
    { cat: 'Reprezentácia', date: '2026-11-26', title: 'Golfistami roka sú Horváthová a Benko', text: 'Na galavečere SKGA ocenili aj trénera roka a klub s najlepšou prácou s mládežou.' },
    { cat: 'Zahraničie', date: '2026-11-23', title: 'Slovenský junior ovládol medzinárodný turnaj v Turecku', text: 'Po troch kolách zvíťazil s náskokom dvoch rán.' },
    { cat: 'Turnaje', date: '2026-11-18', title: 'Kalendár SKGA 2027 je zverejnený', text: 'Sezóna sa začne v apríli v Báči a vyvrcholí majstrovstvami klubových družstiev.' },
    { cat: 'Mládež', date: '2026-11-12', title: 'Juniorská liga U14 sa rozšíri o štyri nové turnaje', text: 'Pribudnú zastávky na východe Slovenska.' }
  ];

  const TOURS = [
    { name: 'Skalická zimná liga, 1. kolo', course: 'Golf Resort Skalica', date: '2026-12-06', days: 1, rounds: 1, type: 'Klub', open: true },
    { name: 'Mikulášska kapustnica, texas scramble', course: 'Golf Pegas Lozorno', date: '2026-12-05', days: 1, rounds: 1, type: 'Klub', open: true },
    { name: 'Indoor Masters SKGA', course: 'Indoor Golf Bratislava', date: '2027-02-13', days: 2, rounds: 2, type: 'SKGA', open: true },
    { name: 'Otvárací turnaj sezóny', course: 'Apex Golf Club Báč', date: '2027-04-10', days: 1, rounds: 1, type: 'SKGA', open: true },
    { name: 'NGL, 1. kolo', course: 'Black River Golf Resort Bernolákovo', date: '2027-04-24', days: 2, rounds: 2, type: 'NGL', open: true },
    { name: 'Sport Tour, 1. turnaj', course: 'Penati Golf Resort', date: '2027-05-08', days: 2, rounds: 2, type: 'SKGA', open: true },
    { name: 'NGL Junior U14', course: 'Golf Agama Koš', date: '2027-05-15', days: 1, rounds: 1, type: 'NGL', open: false },
    { name: 'NGL, 2. kolo', course: 'Gray Bear Golf Tále', date: '2027-05-29', days: 2, rounds: 2, type: 'NGL', open: false },
    { name: 'Slovak Junior Championship U16, U18, U21', course: 'Black Stork Veľká Lomnica', date: '2027-06-17', days: 3, rounds: 3, type: 'SKGA', open: false },
    { name: 'Pohár prezidenta SKGA', course: 'Golf Resort Skalica', date: '2027-06-26', days: 2, rounds: 2, type: 'SKGA', open: false },
    { name: 'Slovak Amateur Championship', course: 'Penati Golf Resort', date: '2027-07-15', days: 4, rounds: 4, type: 'SKGA', open: false },
    { name: 'NGL MID SEN, 3. kolo', course: 'Golf Malá Ida', date: '2027-07-31', days: 2, rounds: 2, type: 'NGL', open: false },
    { name: 'Majstrovstvá SR na jamky', course: 'Black River Golf Resort Bernolákovo', date: '2027-08-19', days: 4, rounds: 6, type: 'SKGA', open: false },
    { name: 'Tatranský pohár', course: 'Black Stork Veľká Lomnica', date: '2027-08-28', days: 2, rounds: 2, type: 'Klub', open: false },
    { name: 'Majstrovstvá SR klubových družstiev', course: 'Gray Bear Golf Tále', date: '2027-09-09', days: 3, rounds: 3, type: 'SKGA', open: false },
    { name: 'NGL, finále', course: 'Apex Golf Club Báč', date: '2027-09-25', days: 2, rounds: 2, type: 'NGL', open: false },
    { name: 'Záverečný turnaj sezóny', course: 'Golf Alpinka Košice', date: '2027-10-09', days: 1, rounds: 1, type: 'Klub', open: false }
  ];

  const RANKS = {
    'Muži': [['Benko Adam', 'GK Tále', 9, -3.8, 412.5], ['Kováč Tomáš', 'GC Penati', 10, -2.9, 388.0], ['Hudák Martin', 'GK Black River', 8, -2.4, 351.2], ['Šimko Peter', 'GC Skalica', 9, -1.7, 320.6], ['Varga Dávid', 'GK Alpinka Košice', 7, -1.2, 298.4], ['Oravec Lukáš', 'GC Báč', 8, -0.6, 271.0], ['Mráz Jakub', 'GK Lomnica', 6, 0.1, 240.3]],
    'Ženy': [['Horváthová Nina', 'GC Penati', 9, -3.6, 396.8], ['Balážová Ema', 'GK Black River', 8, -2.2, 344.1], ['Krajčiová Sára', 'GC Skalica', 8, -1.5, 310.7], ['Poláková Lea', 'GK Tále', 7, -0.9, 262.3], ['Urbanová Hana', 'GK Lomnica', 6, 0.4, 228.9], ['Michalková Zoja', 'GC Báč', 6, 1.1, 201.5]],
    'U21 Juniori': [['Hudák Martin', 'GK Black River', 8, -2.4, 362.0], ['Oravec Lukáš', 'GC Báč', 8, -0.6, 318.5], ['Zeman Oliver', 'GC Penati', 7, 0.3, 277.4], ['Gajdoš Filip', 'GK Malá Ida', 7, 0.9, 251.8], ['Rusnák Samuel', 'GK Agama Koš', 6, 1.6, 214.2], ['Kubiš Matej', 'GC Skalica', 5, 2.2, 190.0]],
    'U21 Juniorky': [['Krajčiová Sára', 'GC Skalica', 8, -1.5, 340.9], ['Urbanová Hana', 'GK Lomnica', 6, 0.4, 282.6], ['Lacková Tereza', 'GK Black River', 7, 1.3, 247.1], ['Sedláková Viktória', 'GC Penati', 6, 2.0, 215.4], ['Hrušková Laura', 'GK Tále', 5, 3.1, 176.8]],
    'MID-AM': [['Šimko Peter', 'GC Skalica', 9, -1.7, 301.2], ['Dubovský Roman', 'GK Lozorno', 8, 0.8, 264.5], ['Kollár Juraj', 'GC Báč', 7, 1.4, 233.0], ['Fabian Marek', 'GK Malacky', 7, 2.3, 207.7], ['Novotný Igor', 'GK Šurany', 6, 3.0, 181.9]],
    'Seniori': [['Bartoš Ján', 'GK Tále', 9, 2.1, 288.4], ['Lukáč Štefan', 'GC Penati', 8, 3.4, 251.0], ['Paulík Milan', 'GK Alpinka Košice', 8, 4.0, 229.6], ['Hronec Pavol', 'GK Sebedražie', 7, 5.2, 198.3], ['Vlček Dušan', 'GC Skalica', 6, 6.1, 170.5]]
  };

  const COURSES = [
    { name: 'Apex Golf Club Báč', region: 'Trnavský kraj', holes: 18, par: 72, lon: 17.38, lat: 48.0 },
    { name: 'Black River Golf Resort Bernolákovo', region: 'Bratislavský kraj', holes: 27, par: 72, lon: 17.3, lat: 48.2 },
    { name: 'Black Stork Veľká Lomnica', region: 'Prešovský kraj', holes: 27, par: 72, lon: 20.36, lat: 49.12 },
    { name: 'Eurovalley Golf Park Malacky', region: 'Bratislavský kraj', holes: 18, par: 72, lon: 17.02, lat: 48.44 },
    { name: 'Golf Agama Koš', region: 'Trenčiansky kraj', holes: 9, par: 36, lon: 18.5, lat: 48.8 },
    { name: 'Golf Airport Šurany', region: 'Nitriansky kraj', holes: 9, par: 35, lon: 18.18, lat: 48.09 },
    { name: 'Golf Alpinka Košice', region: 'Košický kraj', holes: 9, par: 36, lon: 21.2, lat: 48.76 },
    { name: 'Golf Bojnice Sebedražie', region: 'Trenčiansky kraj', holes: 9, par: 35, lon: 18.66, lat: 48.71 },
    { name: 'Golf Malá Ida', region: 'Košický kraj', holes: 9, par: 36, lon: 21.14, lat: 48.66 },
    { name: 'Golf Pegas Lozorno', region: 'Bratislavský kraj', holes: 9, par: 35, lon: 17.05, lat: 48.33 },
    { name: 'Golf Resort Skalica', region: 'Trnavský kraj', holes: 18, par: 72, lon: 17.23, lat: 48.83 },
    { name: 'Gray Bear Golf Tále', region: 'Banskobystrický kraj', holes: 18, par: 72, lon: 19.6, lat: 48.87 },
    { name: 'Penati Golf Resort', region: 'Trnavský kraj', holes: 36, par: 72, lon: 17.28, lat: 48.65 }
  ];

  const MEMBERS = [
    ['Kováč', 'Tomáš', 'SK10234', -2.9, 'GC Penati'], ['Kováč', 'Michal', 'SK18811', 14.2, 'GK Lozorno'],
    ['Kováčová', 'Jana', 'SK20417', 22.6, 'GC Báč'], ['Benko', 'Adam', 'SK10007', -3.8, 'GK Tále'],
    ['Horváthová', 'Nina', 'SK10052', -3.6, 'GC Penati'], ['Novák', 'Peter', 'SK31290', 31.4, 'GK Malacky'],
    ['Novák', 'Richard', 'SK27745', 9.8, 'GK Black River'], ['Varga', 'Dávid', 'SK10611', -1.2, 'GK Alpinka Košice'],
    ['Šimko', 'Peter', 'SK11904', -1.7, 'GC Skalica'], ['Urbanová', 'Hana', 'SK15230', 0.4, 'GK Lomnica']
  ];

  const PARTNERS = [['Generálny partner', 'Karpatia Bank'], ['Automotive partner', 'Dunaj Motors'], ['Partner mládeže', 'Zelená Energia'], ['Partner', 'Tatra Invest'], ['Partner', 'Biela Voda'], ['Partner', 'Nordika']];

  const $ = (s) => document.querySelector(s);
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Máj', 'Jún', 'Júl', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec'];
  const MONTHS_LONG = ['Január', 'Február', 'Marec', 'Apríl', 'Máj', 'Jún', 'Júl', 'August', 'September', 'Október', 'November', 'December'];
  const DAY = 864e5;
  const d = (iso) => new Date(iso + 'T12:00:00');
  const fmtDate = (x) => (x instanceof Date ? x : d(x)).toLocaleDateString('sk-SK', { day: 'numeric', month: 'long', year: 'numeric' });
  const fmtShort = (dt) => dt.toLocaleDateString('sk-SK', { day: 'numeric', month: 'numeric' });
  const fmtHcp = (h) => (h < 0 ? '+' + Math.abs(h).toFixed(1) : h.toFixed(1)).replace('.', ',');
  const fmtPts = (n) => n.toFixed(1).replace('.', ',');
  const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plural = (n, one, few, many) => (n === 1 ? one : n > 1 && n < 5 ? few : many);

  function chips(el, items, current, onPick) {
    el.innerHTML = items.map((i) => `<button class="chip" type="button" aria-pressed="${i === current}">${esc(i)}</button>`).join('');
    el.onclick = (e) => {
      const b = e.target.closest('.chip');
      if (!b) return;
      el.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
      onPick(b.textContent);
    };
  }

  // Each block runs only on the page that has its container
  const on = (sel, fn) => { const el = $(sel); if (el) fn(el); };
  const params = new URLSearchParams(location.search);

  // Theme
  on('#themeBtn', (btn) => btn.addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('skga-theme', root.dataset.theme); } catch (e) {}
  }));

  // Mobile menu
  on('#menuBtn', (menuBtn) => {
    const nav = $('#nav');
    menuBtn.addEventListener('click', () => menuBtn.setAttribute('aria-expanded', nav.classList.toggle('is-open')));
  });

  // Tournament extras
  const CAP = { SKGA: 96, NGL: 120, Klub: 72 }, FEE = { SKGA: 60, NGL: 35, Klub: 45 }, FILL = [0.83, 0.55, 0.94, 0.4, 0.3, 0.68];
  const sorted = TOURS.slice().sort((a, b) => a.date.localeCompare(b.date));
  sorted.forEach((t, i) => {
    t.i = i;
    t.cap = CAP[t.type];
    t.taken = t.open ? Math.round(t.cap * FILL[i % 6]) : 0;
    t.fee = FEE[t.type];
    t.format = t.rounds > 4 ? 'Jamková hra' : t.name.includes('scramble') ? 'Texas scramble' : t.type === 'Klub' ? 'Stableford' : 'Hra na rany';
  });
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcoming = sorted.filter((t) => d(t.date) >= today);
  const next = upcoming[0] || sorted[0];
  const tourUrl = (t) => 'turnaj.html?id=' + t.i;
  const courseUrl = (name) => 'ihriska.html?c=' + COURSES.findIndex((c) => c.name === name);
  const mKey = (dt) => dt.getFullYear() + '-' + dt.getMonth();
  const tags = (t) => `<span class="tag tag--${t.type.toLowerCase()}">${t.type}</span>${t.open ? '<span class="tag tag--open">Prihlasovanie otvorené</span>' : ''}`;
  function capHtml(t) {
    if (!t.open) return `<span class="cap"><span>Prihlasovanie od ${fmtShort(new Date(d(t.date) - 30 * DAY))}</span></span>`;
    const free = t.cap - t.taken, low = free / t.cap < 0.15;
    return `<span class="cap${low ? ' cap--low' : ''}"><span class="cap__bar"><i style="width:${Math.round((t.taken / t.cap) * 100)}%"></i></span><span>${low ? 'Posledných' : 'Voľných'} ${free} z ${t.cap} miest</span></span>`;
  }
  function tourRow(t) {
    const dt = d(t.date);
    return `<li><a class="tour${t.open ? ' tour--open' : ''}" href="${tourUrl(t)}">
      <span class="tour__date"><b>${dt.getDate()}</b><span>${dt.toLocaleDateString('sk-SK', { weekday: 'short' })}</span></span>
      <span class="tour__main"><span class="tour__tags">${tags(t)}</span><strong class="tour__name">${esc(t.name)}</strong><span class="tour__sub">${esc(t.course)} · ${t.days} ${plural(t.days, 'deň', 'dni', 'dní')} · ${t.rounds} ${plural(t.rounds, 'kolo', 'kolá', 'kôl')}</span></span>
      ${capHtml(t)}
      <span class="tour__go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </a></li>`;
  }
  const monthHead = (dt) => `<li class="tours__m">${MONTHS_LONG[dt.getMonth()]} ${dt.getFullYear()}</li>`;

  // Home: next tournament, leaders, the three nearest events
  on('#nextEvent', (el) => {
    const inDays = Math.round((d(next.date).setHours(0, 0, 0, 0) - today) / DAY);
    const count = inDays < 0 ? fmtShort(d(next.date)) : inDays === 0 ? 'Dnes' : `O ${inDays} ${plural(inDays, 'deň', 'dni', 'dní')}`;
    el.href = tourUrl(next);
    el.innerHTML = `<span class="glass__top"><span class="tag tag--on">Najbližší turnaj</span><span class="count">${count}</span></span><strong class="glass__t">${esc(next.name)}</strong><span class="glass__p">${fmtDate(next.date)} · ${esc(next.course)}</span>${capHtml(next)}`;
  });
  on('#leader', (el) => {
    el.innerHTML = '<span class="glass__top"><span class="tag tag--on">Rebríček · Muži</span><span class="count">Celý rebríček →</span></span>' +
      RANKS['Muži'].slice(0, 3).map((r, i) => `<span class="lead-row"><i>${i + 1}</i><span><b>${esc(r[0])}</b><small>${esc(r[1])}</small></span><span class="lead-row__v">${fmtPts(r[4])}</span></span>`).join('');
  });
  on('#homeTours', (el) => { el.innerHTML = (upcoming.length ? upcoming : sorted).slice(0, 3).map(tourRow).join(''); });

  // One search for players, tournaments and courses
  on('#findQ', (findQ) => {
    const findOut = $('#findOut');
    function renderFind() {
      const q = fold(findQ.value.trim());
      if (q.length < 2) { findOut.hidden = true; return; }
      const players = MEMBERS.filter((m) => fold(m[0] + ' ' + m[1]).includes(q) || fold(m[2]).startsWith(q)).slice(0, 4);
      const tours = sorted.filter((t) => fold(t.name + ' ' + t.type).includes(q)).slice(0, 4);
      const courses = COURSES.map((c, i) => [c, i]).filter(([c]) => fold(c.name + ' ' + c.region).includes(q)).slice(0, 4);
      const html =
        (players.length ? '<p class="find__g">Hráči a HCP</p>' + players.map((m) => `<div class="hit"><b>${esc(m[0])} ${esc(m[1])}</b><small>${esc(m[2])} · ${esc(m[4])}</small><span class="hit__v">HCP ${fmtHcp(m[3])}</span></div>`).join('') : '') +
        (tours.length ? '<p class="find__g">Turnaje</p>' + tours.map((t) => `<a class="hit" href="${tourUrl(t)}"><b>${esc(t.name)}</b><small>${fmtDate(t.date)} · ${esc(t.course)}</small><span class="hit__v">${t.open ? 'Otvorené' : t.type}</span></a>`).join('') : '') +
        (courses.length ? '<p class="find__g">Ihriská</p>' + courses.map(([c, i]) => `<a class="hit" href="ihriska.html?c=${i}"><b>${esc(c.name)}</b><small>${esc(c.region)}</small><span class="hit__v">${c.holes} jamiek</span></a>`).join('') : '');
      findOut.innerHTML = html || '<p class="find__none">Nič sme nenašli. Skúste priezvisko, členské číslo SK00000, názov turnaja alebo ihriska.</p>';
      findOut.hidden = false;
    }
    findQ.addEventListener('input', renderFind);
    findQ.addEventListener('focus', renderFind);
    $('#find').addEventListener('submit', (e) => e.preventDefault());
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#find')) findOut.hidden = true;
      const tryBtn = e.target.closest('.try');
      if (tryBtn) { findQ.value = tryBtn.textContent; findQ.focus({ preventScroll: true }); renderFind(); }
      if (e.target.closest('a[href$="#find"]')) {
        e.preventDefault();
        window.scrollTo({ top: 0 });
        findQ.focus({ preventScroll: true });
      }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') findOut.hidden = true; });
    if (location.hash === '#find') findQ.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) return;
    e.preventDefault();
    const q = $('#findQ');
    if (q) q.focus(); else location.href = 'index.html#find';
  });

  // Aerial view of a hole: rough, striped fairway, bunkers, water, green and flag
  const FAIRWAY = `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <pattern id="mow" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><rect width="14" height="28" fill="#3fae5f"/><rect x="14" width="14" height="28" fill="#4bbd6b"/></pattern>
      <radialGradient id="glow" cx=".82" cy=".22" r=".6"><stop offset="0" stop-color="#c8f53c" stop-opacity=".35"/><stop offset="1" stop-color="#c8f53c" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="640" height="360" fill="#0f4a2a"/>
    <g fill="#16603a" opacity=".9"><circle cx="40" cy="40" r="46"/><circle cx="110" cy="10" r="34"/><circle cx="600" cy="330" r="60"/><circle cx="520" cy="360" r="40"/><circle cx="20" cy="320" r="40"/></g>
    <path d="M-20 330 C 120 300 180 230 280 200 S 470 150 520 90 L 600 60 L 640 110 C 560 160 520 220 400 250 S 170 330 60 370 Z" fill="url(#mow)"/>
    <path d="M300 290 C 340 270 400 280 420 300 C 400 330 330 330 300 290 Z" fill="#2a7fb8" opacity=".85"/>
    <ellipse cx="530" cy="88" rx="62" ry="44" fill="#6fd88a"/>
    <path d="M462 118 C 470 100 492 98 500 112 C 492 128 470 130 462 118 Z" fill="#efe3c2"/>
    <path d="M572 46 C 586 36 604 40 606 54 C 594 64 578 62 572 46 Z" fill="#efe3c2"/>
    <path d="M220 238 C 232 226 252 228 256 240 C 246 252 226 252 220 238 Z" fill="#efe3c2"/>
    <circle cx="536" cy="86" r="3" fill="#0a0a0a"/>
    <path d="M536 86 V 50" stroke="#fff" stroke-width="2"/><path d="M537 50 l 18 7 -18 7 z" fill="#c8f53c"/>
    <path d="M60 330 C 200 290 330 210 530 86" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round" opacity=".7"/>
    <rect width="640" height="360" fill="url(#glow)"/>
  </svg>`;

  // News
  on('#newsGrid', (grid) => {
    const limit = Number(grid.dataset.limit) || NEWS.length;
    let newsCat = 'Všetky';
    function renderNews() {
      const list = NEWS.filter((n) => newsCat === 'Všetky' || n.cat === newsCat).slice(0, limit);
      grid.innerHTML = list.map((n, i) => {
        const meta = `<div class="story__meta"><span class="tag">${esc(n.cat)}</span><time datetime="${n.date}">${fmtDate(n.date)}</time></div>`;
        return i === 0
          ? `<a class="story story--lead" href="aktuality.html"><div class="story__art">${FAIRWAY}<span class="story__chip"><small>${esc(n.cat)}</small><b>${fmtDate(n.date)}</b></span></div>${meta}<h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></a>`
          : `<a class="story story--row" href="aktuality.html">${meta}<h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></a>`;
      }).join('');
    }
    on('#newsChips', (el) => chips(el, ['Všetky', ...new Set(NEWS.map((n) => n.cat))], newsCat, (c) => { newsCat = c; renderNews(); }));
    renderNews();
  });

  // Tournament calendar: twelve months from the first event
  on('#tourList', (listEl) => {
    const tf = { type: 'Všetky', month: null, q: params.get('q') || '' };
    const first = d(sorted[0].date);
    const SEASON = MONTHS.map((_, k) => new Date(first.getFullYear(), first.getMonth() + k, 1, 12));
    $('#tourSearch').value = tf.q;
    function renderSeason() {
      const counts = SEASON.map((m) => sorted.filter((t) => mKey(d(t.date)) === mKey(m)).length);
      $('#season').innerHTML =
        '<div class="season__label season__head">Mesiac</div>' + SEASON.map((m) => `<div class="season__head">${MONTHS[m.getMonth()]}</div>`).join('') +
        '<div class="season__label">Turnaje</div>' + SEASON.map((m, k) => `<button class="season__m" type="button" data-m="${mKey(m)}" data-n="${counts[k]}" aria-pressed="${tf.month === mKey(m)}" aria-label="${MONTHS_LONG[m.getMonth()]} ${m.getFullYear()}, turnajov: ${counts[k]}" ${counts[k] ? '' : 'disabled'}>${counts[k] || '·'}</button>`).join('');
    }
    function renderTours() {
      const q = fold(tf.q);
      const list = sorted.filter((t) =>
        (tf.type === 'Všetky' || t.type === tf.type) &&
        (tf.month === null || mKey(d(t.date)) === tf.month) &&
        (!q || fold(t.name + ' ' + t.course).includes(q)));
      let last = '';
      listEl.innerHTML = list.map((t) => {
        const dt = d(t.date), head = mKey(dt) !== last ? monthHead(dt) : '';
        last = mKey(dt);
        return head + tourRow(t);
      }).join('');
      $('#tourEmpty').hidden = list.length > 0;
    }
    $('#season').addEventListener('click', (e) => {
      const b = e.target.closest('.season__m');
      if (!b || b.disabled) return;
      tf.month = tf.month === b.dataset.m ? null : b.dataset.m;
      renderSeason(); renderTours();
    });
    const tourChips = () => chips($('#tourChips'), ['Všetky', 'SKGA', 'NGL', 'Klub'], tf.type, (c) => { tf.type = c; renderTours(); });
    $('#tourSearch').addEventListener('input', (e) => { tf.q = e.target.value; renderTours(); });
    $('#tourReset').addEventListener('click', () => {
      tf.type = 'Všetky'; tf.month = null; tf.q = ''; $('#tourSearch').value = '';
      tourChips(); renderSeason(); renderTours();
    });
    tourChips(); renderSeason(); renderTours();
  });

  // Tournament page
  on('#tourPage', (page) => {
    const t = sorted[Number(params.get('id'))], head = $('#tourHead');
    const crumbs = '<p class="crumbs"><a href="index.html">Domov</a><span>/</span><a href="turnaje.html">Turnaje</a></p>';
    if (!params.has('id') || !t) {
      head.innerHTML = crumbs + '<h1>Turnaj sme nenašli</h1>';
      page.innerHTML = '<p class="empty">Odkaz je neplatný. <a href="turnaje.html">Otvoriť kalendár turnajov</a></p>';
      return;
    }
    const dt = d(t.date), end = new Date(dt.getTime() + (t.days - 1) * DAY);
    const term = t.days > 1 ? `${fmtShort(dt)} – ${fmtDate(end)}` : fmtDate(dt);
    document.title = t.name + ' – SKGA (koncept)';
    const left = Math.round((dt - today) / DAY);
    const clock = left > 0
      ? `<div class="clock"><small>Do štartu</small><div class="clock__n"><span><b>${Math.floor(left / 7)}</b><small>${plural(Math.floor(left / 7), 'týždeň', 'týždne', 'týždňov')}</small></span><span><b>${left % 7}</b><small>${plural(left % 7, 'deň', 'dni', 'dní')}</small></span></div></div>`
      : `<div class="clock"><small>${left === 0 ? 'Hrá sa dnes' : 'Odohrané'}</small></div>`;
    head.innerHTML = `${crumbs}<div class="thead"><div><span class="tour__tags">${tags(t)}</span><h1>${esc(t.name)}</h1><p class="phead__note">${term} · <a href="${courseUrl(t.course)}">${esc(t.course)}</a></p></div>${clock}</div>` +
      `<dl class="kpis" style="--n:4"><div><dt>Formát</dt><dd>${t.format.split(' ')[0]}</dd></div><div><dt>Kôl</dt><dd>${t.rounds}</dd></div><div><dt>Štartovné</dt><dd>${t.fee} €</dd></div><div><dt>${t.open ? 'Voľné miesta' : 'Kapacita'}</dt><dd>${t.open ? t.cap - t.taken : t.cap}</dd></div></dl>`;
    const bar = document.createElement('div');
    bar.className = 'buybar';
    bar.innerHTML = `<div><b>${esc(t.name)}</b><small>${t.open ? `Voľných ${t.cap - t.taken} z ${t.cap} · ${t.fee} €` : 'Prihlasovanie od ' + fmtShort(new Date(dt - 30 * DAY))}</small></div>` +
      (t.open ? '<button class="btn btn--accent" type="button" data-go>Prihlásiť sa</button>' : '<button class="btn btn--primary" type="button" data-go>Pripomenúť</button>');
    document.body.append(bar);
    document.body.classList.add('has-buybar');
    bar.addEventListener('click', (e) => {
      if (!e.target.closest('[data-go]')) return;
      const reg = $('#tourAct [data-reg]');
      if (reg) reg.click();
      $('#tourAct').scrollIntoView({ block: 'center' });
      bar.remove();
      document.body.classList.remove('has-buybar');
    });
    const days = Array.from({ length: t.days }, (_, k) => {
      const day = new Date(dt.getTime() + k * DAY);
      const what = t.rounds > t.days ? (k === t.days - 1 ? 'Semifinále a finále' : 'Vyraďovacie kolá') : `${k + 1}. kolo`;
      return `<li><b>${day.toLocaleDateString('sk-SK', { weekday: 'short' })} ${fmtShort(day)}</b><span>${what}${k === t.days - 1 ? ' · vyhlásenie výsledkov' : ''}</span><i>Štart 8:00</i></li>`;
    }).join('');
    const act = t.open
      ? '<button class="btn btn--accent" type="button" data-reg="Ukážka: prihláška by sa odoslala po prihlásení do účtu SKGA a miesto by sa vám podržalo 15 minút.">Prihlásiť sa</button>'
      : '<button class="btn btn--primary" type="button" data-reg="Ukážka: v deň otvorenia prihlasovania by vám prišiel e-mail.">Pripomenúť otvorenie</button>';
    const prev = sorted[t.i - 1], nxt = sorted[t.i + 1];
    page.innerHTML = `<div class="detail__main">
        <dl class="facts">
          <div><dt>Termín</dt><dd>${term}</dd></div>
          <div><dt>Formát</dt><dd>${t.format} · ${t.rounds} ${plural(t.rounds, 'kolo', 'kolá', 'kôl')}</dd></div>
          <div><dt>Štartovné</dt><dd>${t.fee} EUR</dd></div>
          <div><dt>${t.open ? 'Uzávierka prihlášok' : 'Prihlasovanie od'}</dt><dd>${fmtDate(new Date(dt - (t.open ? 3 : 30) * DAY))}</dd></div>
        </dl>
        <div><h2>Program</h2><ul class="days">${days}</ul></div>
        <div><h2>Ihrisko</h2><a class="place" href="${courseUrl(t.course)}"><b>${esc(t.course)}</b><span>Zobraziť na mape ihrísk →</span></a></div>
        <nav class="pager" aria-label="Ďalšie turnaje">
          ${prev ? `<a href="${tourUrl(prev)}"><small>← Predchádzajúci</small><b>${esc(prev.name)}</b></a>` : '<span></span>'}
          ${nxt ? `<a class="pager__next" href="${tourUrl(nxt)}"><small>Nasledujúci →</small><b>${esc(nxt.name)}</b></a>` : ''}
        </nav>
      </div>
      <aside class="detail__side">
        <h2>${t.open ? 'Prihlasovanie je otvorené' : 'Prihlasovanie ešte nie je otvorené'}</h2>
        ${capHtml(t)}
        <div class="detail__act" id="tourAct">${act}<a class="btn btn--ghost" href="asociacia.html">Propozície</a></div>
      </aside>`;
    page.addEventListener('click', (e) => {
      const reg = e.target.closest('[data-reg]');
      if (reg) $('#tourAct').innerHTML = `<p class="detail__ok">${esc(reg.dataset.reg)}</p>`;
    });
  });

  // Rankings: podium for the top three, table for the rest
  on('#rankTabs', (tabs) => {
    const MOVES = [0, 1, -1, 2, 0, -2, 1];
    const move = (i) => (MOVES[i] > 0 ? `<span class="mv mv--up">▲ ${MOVES[i]}</span>` : MOVES[i] < 0 ? `<span class="mv">▼ ${-MOVES[i]}</span>` : '<span class="mv">–</span>');
    let rankCat = Object.keys(RANKS)[0];
    function renderRank() {
      tabs.innerHTML = Object.keys(RANKS).map((k) => `<button class="tab" type="button" role="tab" aria-selected="${k === rankCat}">${k}</button>`).join('');
      const rows = RANKS[rankCat], top = rows[0][4];
      $('#podium').innerHTML = rows.slice(0, 3).map((r, i) => `<div class="pod pod--${i + 1}"><div class="pod__top"><span class="pod__n">${i + 1}</span>${move(i)}</div><div><b>${esc(r[0])}</b><small>${esc(r[1])} · HCP ${fmtHcp(r[3])}</small></div><span class="pod__pts">${fmtPts(r[4])}<small>bodov · ${r[2]} turnajov</small></span></div>`).join('');
      $('#rankCap').innerHTML = `<span>Poradie 4 – ${rows.length}</span><span>${rankCat} · ${rows.length} hráčov</span>`;
      $('#rankTable tbody').innerHTML = rows.slice(3).map((r, i) => `<tr><td class="num">${i + 4}</td><td class="num">${move(i + 3)}</td><td class="who">${esc(r[0])}</td><td class="club">${esc(r[1])}</td><td class="num">${r[2]}</td><td class="num">${fmtHcp(r[3])}</td><td class="num pts">${fmtPts(r[4])}<i style="width:${Math.round((r[4] / top) * 100)}%"></i></td></tr>`).join('');
    }
    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('.tab');
      if (b) { rankCat = b.textContent; renderRank(); }
    });
    renderRank();
  });

  // Courses and map; ?c=N opens a course
  on('#map', (map) => {
    const W = 800, H = 420, B = { w: 16.75, e: 22.65, n: 49.68, s: 47.68 };
    const px = (lon, lat) => [((lon - B.w) / (B.e - B.w)) * W, ((B.n - lat) / (B.n - B.s)) * H];
    const OUTLINE = [[16.85, 48.4], [16.95, 48.6], [17.2, 48.87], [17.55, 48.82], [17.9, 48.93], [18.1, 49.1], [18.35, 49.32], [18.55, 49.5], [18.85, 49.52], [19.2, 49.4], [19.45, 49.6], [19.8, 49.4], [19.9, 49.2], [20.2, 49.35], [20.6, 49.4], [21.0, 49.42], [21.5, 49.42], [22.0, 49.35], [22.55, 49.08], [22.4, 48.9], [22.15, 48.4], [21.75, 48.35], [21.45, 48.57], [21.1, 48.5], [20.8, 48.57], [20.5, 48.53], [20.3, 48.27], [19.9, 48.13], [19.5, 48.2], [19.0, 48.07], [18.8, 47.83], [18.3, 47.74], [17.8, 47.75], [17.3, 47.99], [17.15, 48.0], [17.07, 48.14], [16.95, 48.25]];
    const CITIES = [['Bratislava', 17.11, 48.15, -6, 22], ['Žilina', 18.74, 49.22, 8, 4], ['Banská Bystrica', 19.15, 48.74, 8, 16], ['Košice', 21.26, 48.72, 10, 18], ['Poprad', 20.3, 49.06, 10, 16]];
    const asked = params.has('c') ? Number(params.get('c')) : -1;
    let holesF = 'Všetky', picked = COURSES[asked] ? asked : COURSES.findIndex((c) => c.name.startsWith('Penati'));
    const holesOk = (c) => holesF === 'Všetky' || (holesF === '9 jamiek' ? c.holes === 9 : c.holes >= 18);

    function renderCourses() {
      const land = OUTLINE.map((p, i) => (i ? 'L' : 'M') + px(p[0], p[1]).map((n) => n.toFixed(1)).join(' ')).join(' ') + 'Z';
      map.innerHTML = `<path class="map__land" d="${land}"/>` +
        CITIES.map((c) => { const [x, y] = px(c[1], c[2]); return `<text class="map__city" x="${x + c[3]}" y="${y + c[4]}">${c[0]}</text>`; }).join('') +
        COURSES.map((c, i) => { const [x, y] = px(c.lon, c.lat), cx = x.toFixed(1), cy = y.toFixed(1); return `<g class="map__pin${i === picked ? ' is-on' : ''}${holesOk(c) ? '' : ' is-dim'}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(c.name)}">${i === picked ? `<circle class="map__ring" cx="${cx}" cy="${cy}" r="11"/>` : ''}<circle cx="${cx}" cy="${cy}" r="${i === picked ? 11 : 7}"/></g>`; }).join('');
      $('#courseList').innerHTML = COURSES.map((c, i) => holesOk(c) ? `<li><button class="course${i === picked ? ' is-on' : ''}" type="button" data-i="${i}"><span class="course__h" style="--h:${Math.round((c.holes / 36) * 100)}" aria-hidden="true"></span><span class="course__hn">${c.holes}</span><b>${esc(c.name)}</b><span class="course__par">Par ${c.par}</span><small>${esc(c.region)} · ${c.holes} jamiek</small></button></li>` : '').join('');
      const c = COURSES[picked], n = sorted.filter((t) => t.course === c.name).length;
      const link = n ? `<a class="btn btn--sm btn--primary" href="turnaje.html?q=${encodeURIComponent(c.name)}">${n} ${plural(n, 'turnaj', 'turnaje', 'turnajov')} na ihrisku</a>` : '';
      $('#courseDetail').innerHTML = `<div><h3>${esc(c.name)}</h3><p>${esc(c.region)} · Slovenská republika</p></div><dl class="map__facts"><div><dt>Jamky</dt><dd>${c.holes}</dd></div><div><dt>Par</dt><dd>${c.par}</dd></div></dl>${link}`;
    }
    function pick(e) {
      const el = e.target.closest('[data-i]');
      if (!el || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      picked = Number(el.dataset.i);
      try { history.replaceState(null, '', '?c=' + picked); } catch (err) {}
      renderCourses();
    }
    map.addEventListener('click', pick);
    map.addEventListener('keydown', pick);
    $('#courseList').addEventListener('click', pick);
    chips($('#courseChips'), ['Všetky', '9 jamiek', '18 a viac'], holesF, (c) => {
      holesF = c;
      if (!holesOk(COURSES[picked])) picked = COURSES.findIndex(holesOk);
      renderCourses();
    });
    renderCourses();
  });

  // Sign-in sheet (concept only, the input is never sent)
  on('#signin', (sheet) => {
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-open="signin"]')) { sheet.showModal(); }
      if (e.target.closest('[data-close]') || e.target === sheet) sheet.close();
    });
    $('#signinForm').addEventListener('submit', (e) => {
      e.preventDefault();
      $('#signinNote').textContent = 'Ukážka konceptu: tu by prišiel jednorazový kód. Nič sa neodoslalo.';
    });
    sheet.addEventListener('close', () => { $('#signinForm').reset(); $('#signinNote').textContent = 'Pošleme vám jednorazový kód. Bez hesla.'; });
  });

  // Partners
  on('#partners', (el) => { el.innerHTML = PARTNERS.map((p) => `<li><small>${esc(p[0])}</small>${esc(p[1])}</li>`).join(''); });
})();
