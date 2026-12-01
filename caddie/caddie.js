(function () {
  'use strict';

  // Mock data. People, prices and results are invented.
  const ME = { first: 'Michal', last: 'Kováč', id: 'SK18811', club: 'GK Lozorno', hcp: 14.2, paidUntil: '2027-12-31' };

  const COURSES = [
    { id: 'penati', name: 'Penati Golf Resort', short: 'Penati', region: 'Senica', fee: 95, member: 76, cr: 72.4, slope: 131, open: [8, 15] },
    { id: 'bernolakovo', name: 'Black River Bernolákovo', short: 'Black River', region: 'Bernolákovo', fee: 80, member: 64, cr: 71.6, slope: 128, open: [8, 15] },
    { id: 'bac', name: 'Apex Golf Club Báč', short: 'Báč', region: 'Báč', fee: 70, member: 56, cr: 71.1, slope: 126, open: [8, 15] },
    { id: 'skalica', name: 'Golf Resort Skalica', short: 'Skalica', region: 'Skalica', fee: 60, member: 48, cr: 70.8, slope: 124, open: [9, 14] },
    { id: 'tale', name: 'Gray Bear Golf Tále', short: 'Tále', region: 'Brezno', fee: 65, member: 52, cr: 72.0, slope: 133, open: [9, 14] },
    { id: 'lomnica', name: 'Black Stork Veľká Lomnica', short: 'Lomnica', region: 'Veľká Lomnica', fee: 75, member: 60, cr: 71.9, slope: 130, open: [9, 14] },
    { id: 'lozorno', name: 'Golf Pegas Lozorno', short: 'Lozorno', region: 'Lozorno', fee: 35, member: 0, cr: 34.6, slope: 118, open: [8, 15], nine: true }
  ];
  const PAR = [4, 4, 3, 5, 4, 4, 3, 5, 4, 4, 5, 3, 4, 4, 4, 3, 5, 4];
  const SI = [7, 3, 15, 11, 1, 9, 17, 13, 5, 8, 12, 16, 2, 6, 10, 18, 14, 4];
  const LEN = [362, 395, 158, 488, 412, 347, 142, 501, 380, 371, 512, 175, 421, 356, 333, 128, 476, 389];

  const TOURS = [
    { id: 't1', name: 'Mikulášska kapustnica', course: 'Golf Pegas Lozorno', date: '2026-12-05', cap: 72, reg: 60, fee: 35, form: 'Texas scramble' },
    { id: 't2', name: 'Skalická zimná liga, 1. kolo', course: 'Golf Resort Skalica', date: '2026-12-06', cap: 72, reg: 40, fee: 45, form: 'Stableford' },
    { id: 't3', name: 'Indoor Masters SKGA', course: 'Indoor Golf Bratislava', date: '2027-02-13', cap: 96, reg: 90, fee: 60, form: 'Hra na rany' },
    { id: 't4', name: 'Otvárací turnaj sezóny', course: 'Apex Golf Club Báč', date: '2027-04-10', cap: 96, reg: 38, fee: 60, form: 'Stableford' },
    { id: 't5', name: 'Sport Tour, 1. turnaj', course: 'Penati Golf Resort', date: '2027-05-08', cap: 120, reg: 54, fee: 85, form: 'Hra na rany' },
    { id: 't6', name: 'Pohár prezidenta SKGA', course: 'Golf Resort Skalica', date: '2027-06-26', cap: 96, reg: 12, fee: 70, form: 'Stableford' }
  ];
  const RESULTS = [
    { name: 'Jesenný Stableford', course: 'Golf Pegas Lozorno', date: '2026-10-18', place: 7, field: 64, pts: 36 },
    { name: 'Klubové majstrovstvá', course: 'Golf Pegas Lozorno', date: '2026-09-12', place: 12, field: 48, pts: 33 },
    { name: 'Letný pohár Penati', course: 'Penati Golf Resort', date: '2026-08-02', place: 21, field: 96, pts: 31 }
  ];
  const HCP_HISTORY = [17.8, 17.5, 17.6, 17.1, 16.9, 16.9, 16.4, 16.6, 16.2, 15.9, 15.8, 15.9, 15.4, 15.2, 15.3, 14.9, 14.8, 14.6, 14.4, 14.2];
  const NEWS = [
    ['SKGA', 'Vzdelávací seminár pre trénerov a rozhodcov', '30. 11.'],
    ['Reprezentácia', 'Golfistami roka sú Horváthová a Benko', '26. 11.'],
    ['Turnaje', 'Kalendár SKGA 2027 je zverejnený', '18. 11.']
  ];

  // Helpers
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DAY = 864e5;
  const iso = (dt) => dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  const d = (s) => new Date(s + 'T12:00:00');
  const today = d(iso(new Date()));
  const WD = ['Ne', 'Po', 'Ut', 'St', 'Št', 'Pi', 'So'];
  const MON = ['jan', 'feb', 'mar', 'apr', 'máj', 'jún', 'júl', 'aug', 'sep', 'okt', 'nov', 'dec'];
  const fmtDay = (dt) => WD[dt.getDay()] + ' ' + dt.getDate() + '. ' + (dt.getMonth() + 1) + '.';
  const fmtLong = (dt) => dt.toLocaleDateString('sk-SK', { weekday: 'long', day: 'numeric', month: 'long' });
  const fmtHcp = (h) => (h < 0 ? '+' + Math.abs(h).toFixed(1) : h.toFixed(1)).replace('.', ',');
  const eur = (n) => n.toLocaleString('sk-SK') + ' €';
  const daysTo = (dt) => Math.round((dt - today) / DAY);
  const course = (id) => COURSES.find((c) => c.id === id);
  const CHEV = '<svg class="chev" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6"/></svg>';
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  // State, kept per browser
  const KEY = 'skga-caddie-v1';
  let S = { bookings: [], regs: ['t4'], round: null, rounds: [], notif: { tee: true, tours: true, hcp: true } };
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
  if (!S.bookings.length && !S.seeded) {
    const sat = new Date(today.getTime() + ((6 - today.getDay() + 7) % 7 || 7) * DAY);
    S.bookings.push({ id: 'b0', course: 'bernolakovo', date: iso(sat), time: '09:40', players: 2, buggy: false, price: 128 });
    S.seeded = true;
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  // Shell
  const app = $('#app'), scroller = $('#view'), view = $('#content'), title = $('#title'), ltitle = $('#ltitle'), sheet = $('#sheet'), sheetBody = $('#sheetBody'), toastEl = $('#toast');
  const TITLES = { domov: 'Domov', rezervacia: 'Tee time', turnaje: 'Turnaje', hra: 'Hra', ja: 'Ja' };
  let toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { toastEl.hidden = true; }, 2200); }
  function openSheet(html, wire) { sheetBody.innerHTML = html; sheet.hidden = false; if (wire) wire(sheetBody); }
  function closeSheet() { sheet.hidden = true; sheetBody.innerHTML = ''; }
  sheet.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeSheet(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) closeSheet(); });
  // Zoom the framed phone so the whole device fits the window on desktop
  const device = $('.device');
  const fit = () => device.style.setProperty('--z', Math.min(1, (innerHeight - 48) / 1000).toFixed(3));
  fit(); addEventListener('resize', fit);

  // Inline title and edge blur fade in as the large title scrolls away
  let fadeRaf = 0;
  const setFade = () => { fadeRaf = 0; const f = Math.max(0, Math.min(1, (scroller.scrollTop - 8) / 32)); app.style.setProperty('--fade', f.toFixed(3)); };
  scroller.addEventListener('scroll', () => { if (!fadeRaf) fadeRaf = requestAnimationFrame(setFade); }, { passive: true });
  const scrollPos = {};
  let current = null;

  function route() {
    const tab = (location.hash || '#domov').slice(1);
    const name = TITLES[tab] ? tab : 'domov';
    if (current) scrollPos[current] = scroller.scrollTop;
    const same = current === name;
    current = name;
    title.textContent = ltitle.textContent = TITLES[name];
    const tabs = $('.tabs'); tabs.style.setProperty('--i', Object.keys(TITLES).indexOf(name));
    if (!tabs.classList.contains('ready')) requestAnimationFrame(() => requestAnimationFrame(() => tabs.classList.add('ready')));
    document.querySelectorAll('.tabs a').forEach((a) => { if (a.dataset.tab === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    closeSheet();
    RENDER[name]();
    scroller.scrollTop = same ? 0 : (scrollPos[name] || 0);
    setFade();
  }
  window.addEventListener('hashchange', route);
  // Switch tabs in place: a fragment navigation makes iOS flash a stale snapshot of the page
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    const tab = a.getAttribute('href').slice(1);
    if (!TITLES[tab]) return;
    e.preventDefault();
    history.replaceState(null, '', '#' + tab);
    route();
  });

  // Upcoming items for the home screen
  function upcoming() {
    const items = [];
    S.bookings.forEach((b) => { const c = course(b.course); items.push({ dt: d(b.date), kind: 'Tee time', title: c.name, sub: b.time + ' · ' + b.players + ' ' + (b.players === 1 ? 'hráč' : 'hráči') + (b.buggy ? ' · vozík' : ''), href: '#rezervacia' }); });
    S.regs.forEach((id) => { const t = TOURS.find((x) => x.id === id); if (t) items.push({ dt: d(t.date), kind: 'Turnaj', title: t.name, sub: t.course, href: '#turnaje' }); });
    return items.filter((i) => i.dt >= today).sort((a, b) => a.dt - b.dt);
  }
  const dateBox = (dt) => '<div class="date"><b>' + dt.getDate() + '</b><small>' + MON[dt.getMonth()] + '</small></div>';

  function qr(seed) {
    let h = hash(seed), out = '';
    const n = 21, cell = 4;
    const finder = (x, y) => { const pts = [[0, 0], [n - 7, 0], [0, n - 7]]; return pts.some(([fx, fy]) => { const dx = x - fx, dy = y - fy; if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return false; return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx > 1 && dx < 5 && dy > 1 && dy < 5); }); };
    const inFinder = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let on;
      if (inFinder(x, y)) on = finder(x, y);
      else { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; on = (h >>> 0) % 100 < 48; }
      if (on) out += '<rect x="' + x * cell + '" y="' + y * cell + '" width="' + cell + '" height="' + cell + '"/>';
    }
    return '<svg class="qr" viewBox="0 0 ' + n * cell + ' ' + n * cell + '" aria-label="QR kód členskej karty">' + out + '</svg>';
  }

  function memberCard(full) {
    return '<section class="mcard" aria-label="Členská karta">' +
      '<div class="mcard__top"><img class="mcard__logo" src="../img/skga-logo.svg" alt="SKGA"><span>Členská karta 2027</span></div>' +
      '<div class="mcard__bottom"><div class="mcard__hcp"><small>Handicap index</small><b>' + fmtHcp(ME.hcp) + '</b></div>' + (full ? qr(ME.id) : '') + '</div>' +
      '<div class="mcard__bottom"><div class="mcard__name"><b>' + ME.first + ' ' + ME.last + '</b><small>' + ME.id + ' · ' + ME.club + '</small></div><span class="mcard__paid">Zaplatené do 31. 12. 2027</span></div>' +
      '</section>';
  }

  const RENDER = {};

  RENDER.domov = function () {
    const up = upcoming().slice(0, 3);
    const hour = new Date().getHours();
    const hi = hour < 10 ? 'Dobré ráno' : hour < 18 ? 'Dobrý deň' : 'Dobrý večer';
    view.innerHTML =
      '<p class="note" style="font-size:15px">' + hi + ', ' + ME.first + '.</p>' +
      (showPromo() ? '<div class="group promo"><div class="row"><img class="promo__icon" src="../img/icon-180.png" alt="">' +
        '<div class="row__main"><b>Caddie na ploche</b><small>Otvorí sa na celú obrazovku ako aplikácia.</small></div>' +
        '<button class="btn btn--primary btn--sm" data-promo>Pridať</button>' +
        '<button class="promo__x" data-promo-x aria-label="Zavrieť"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7 7 17"/></svg></button></div></div>' : '') +
      '<a href="#ja">' + memberCard(false) + '</a>' +
      '<nav class="quick" aria-label="Rýchle akcie">' +
        '<a href="#rezervacia"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4m6-4v4"/></svg>Tee time</a>' +
        '<a href="#turnaje"><svg viewBox="0 0 24 24"><path d="M6 21V4l11 4-11 4"/></svg>Turnaj</a>' +
        '<a href="#hra"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Nové kolo</a>' +
        '<a href="#ja"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h4M7 14h7"/></svg>Karta</a>' +
      '</nav>' +
      '<section class="sec"><div class="sec__h"><h2>Najbližšie</h2></div>' +
        (up.length ? '<div class="group">' + up.map((i) => '<a class="row" href="' + i.href + '">' + dateBox(i.dt) + '<div class="row__main"><small>' + i.kind + ' · ' + (daysTo(i.dt) === 0 ? 'dnes' : daysTo(i.dt) === 1 ? 'zajtra' : 'o ' + daysTo(i.dt) + ' dní') + '</small><b>' + esc(i.title) + '</b><small>' + esc(i.sub) + '</small></div>' + CHEV + '</a>').join('') + '</div>'
          : '<div class="group empty">Nič naplánované. Rezervujte si tee time.</div>') +
      '</section>' +
      (S.round ? '<section class="sec"><div class="group"><a class="row" href="#hra"><div class="row__main"><small>Rozohrané kolo</small><b>' + esc(course(S.round.course).name) + '</b><small>Jamka ' + (S.round.hole + 1) + ' z ' + S.round.scores.length + '</small></div><span class="pill pill--ok">Pokračovať</span></a></div></section>' : '') +
      '<section class="sec"><div class="sec__h"><h2>Aktuality</h2><a href="../aktuality.html">Všetky</a></div><div class="group">' +
        NEWS.map((n) => '<a class="row" href="../aktuality.html"><div class="row__main"><small>' + n[0] + ' · ' + n[2] + '</small><b style="white-space:normal">' + n[1] + '</b></div>' + CHEV + '</a>').join('') +
      '</div></section>' +
      '<p class="koncept">Koncept SKGA Caddie · ukážkové dáta</p>';
  };

  // Tee time booking
  const B = { course: 'penati', day: 0, time: null, players: 2, buggy: false };
  function slotsFor(c, dt) {
    const out = [];
    for (let h = c.open[0]; h < c.open[1]; h++) for (let m = 0; m < 60; m += 10) {
      const t = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
      const r = hash(c.id + iso(dt) + t) % 100;
      const free = r < 30 ? 0 : r < 45 ? 1 : r < 60 ? 2 : r < 75 ? 3 : 4;
      const past = daysTo(dt) === 0 && (h < new Date().getHours() + 1);
      if (!past) out.push({ t, free });
    }
    return out;
  }
  RENDER.rezervacia = function () {
    const c = course(B.course);
    const dt = new Date(today.getTime() + B.day * DAY);
    const slots = slotsFor(c, dt);
    const sel = slots.find((s) => s.t === B.time && s.free > 0);
    if (!sel) B.time = null;
    const maxP = sel ? sel.free : 4;
    if (B.players > maxP) B.players = maxP;
    const price = c.member;
    const total = (sel ? B.players * price + (B.buggy ? 25 : 0) : 0);
    const mine = S.bookings.filter((b) => d(b.date) >= today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    view.innerHTML =
      (mine.length ? '<section class="sec"><div class="sec__h"><h2>Moje rezervácie</h2></div><div class="group">' + mine.map((b) => '<div class="row">' + dateBox(d(b.date)) + '<div class="row__main"><b>' + esc(course(b.course).name) + '</b><small>' + b.time + ' · ' + b.players + ' ' + (b.players === 1 ? 'hráč' : 'hráči') + (b.buggy ? ' · vozík' : '') + ' · ' + eur(b.price) + '</small></div><button class="btn btn--sm" data-cancel="' + b.id + '">Zrušiť</button></div>').join('') + '</div><p class="note">Zrušenie zadarmo do 24 hodín pred odpalom.</p></section>' : '') +
      '<section class="sec"><div class="sec__h"><h2>Nová rezervácia</h2></div>' +
        '<div class="chips" role="group" aria-label="Ihrisko">' + COURSES.map((x) => '<button class="chip" data-course="' + x.id + '" aria-pressed="' + (x.id === B.course) + '">' + x.short + '</button>').join('') + '</div>' +
        '<div class="group"><div class="row"><div class="row__main"><b style="white-space:normal">' + c.name + '</b><small>' + c.region + ' · ' + (c.nine ? '9 jamiek' : '18 jamiek') + ' · CR ' + String(c.cr).replace('.', ',') + ' · slope ' + c.slope + '</small></div><div class="row__side"><b>' + (c.member ? eur(c.member) : 'v cene') + '</b><span>' + (c.member ? 'člen · verejnosť ' + eur(c.fee) : 'domovský klub') + '</span></div></div></div>' +
      '</section>' +
      '<div class="days" role="group" aria-label="Deň">' + Array.from({ length: 14 }, (_, i) => { const x = new Date(today.getTime() + i * DAY); return '<button class="day" data-day="' + i + '" aria-pressed="' + (i === B.day) + '"><small>' + (i === 0 ? 'Dnes' : WD[x.getDay()]) + '</small><b>' + x.getDate() + '</b></button>'; }).join('') + '</div>' +
      '<section class="sec"><div class="sec__h"><h2>' + fmtLong(dt) + '</h2></div>' +
        '<div class="slots">' + slots.map((s) => '<button class="slot" data-time="' + s.t + '"' + (s.free ? '' : ' disabled') + ' aria-pressed="' + (s.t === B.time) + '"><b>' + s.t + '</b><small>' + (s.free ? s.free + ' voľné' : 'obsadené') + '</small></button>').join('') + '</div>' +
      '</section>' +
      (sel ? '<div class="dock">' +
        '<div class="dock__row"><span>Hráči<small>max. ' + maxP + ' v tomto čase</small></span><span class="stepper"><button data-p="-1" aria-label="Menej hráčov"' + (B.players <= 1 ? ' disabled' : '') + '>' + MINUS + '</button><output class="num">' + B.players + '</output><button data-p="1" aria-label="Viac hráčov"' + (B.players >= maxP ? ' disabled' : '') + '>' + PLUS + '</button></span></div>' +
        '<div class="dock__row"><span>Golfový vozík<small>25 € za flight</small></span><button class="switch" role="switch" aria-checked="' + B.buggy + '" aria-label="Golfový vozík" data-buggy></button></div>' +
        '<button class="btn btn--accent btn--block" data-book>Rezervovať ' + B.time + ' · ' + eur(total) + '</button>' +
      '</div>' : '<p class="note">Vyberte čas odpalu.</p>');

    view.querySelectorAll('[data-course]').forEach((b) => b.addEventListener('click', () => { B.course = b.dataset.course; B.time = null; RENDER.rezervacia(); }));
    view.querySelectorAll('[data-day]').forEach((b) => b.addEventListener('click', () => { B.day = +b.dataset.day; B.time = null; RENDER.rezervacia(); }));
    view.querySelectorAll('[data-time]').forEach((b) => b.addEventListener('click', () => { B.time = b.dataset.time; RENDER.rezervacia(); const dock = $('.dock', view); if (dock) dock.scrollIntoView({ block: 'nearest' }); }));
    view.querySelectorAll('[data-p]').forEach((b) => b.addEventListener('click', () => { B.players += +b.dataset.p; RENDER.rezervacia(); }));
    const bug = $('[data-buggy]', view); if (bug) bug.addEventListener('click', () => { B.buggy = !B.buggy; RENDER.rezervacia(); });
    view.querySelectorAll('[data-cancel]').forEach((b) => b.addEventListener('click', () => {
      const bk = S.bookings.find((x) => x.id === b.dataset.cancel);
      openSheet('<h2 id="sheetTitle">Zrušiť rezerváciu?</h2><p>' + esc(course(bk.course).name) + ', ' + fmtDay(d(bk.date)) + ' o ' + bk.time + '. Zrušenie je zadarmo, ' + eur(bk.price) + ' sa vráti na kartu.</p><button class="btn btn--block btn--danger" data-yes>Zrušiť rezerváciu</button><button class="btn btn--block" data-close>Ponechať</button>',
        (root) => $('[data-yes]', root).addEventListener('click', () => { S.bookings = S.bookings.filter((x) => x !== bk); save(); closeSheet(); RENDER.rezervacia(); toast('Rezervácia zrušená'); }));
    }));
    const bookBtn = $('[data-book]', view);
    if (bookBtn) bookBtn.addEventListener('click', () => {
      openSheet('<h2 id="sheetTitle">Potvrdiť rezerváciu</h2>' +
        '<dl class="sum"><div><dt>Ihrisko</dt><dd>' + c.name + '</dd></div><div><dt>Termín</dt><dd>' + fmtDay(dt) + ' · ' + B.time + '</dd></div><div><dt>Hráči</dt><dd>' + ME.first + ' ' + ME.last + (B.players > 1 ? ' + ' + (B.players - 1) : '') + '</dd></div><div><dt>Green fee</dt><dd>' + B.players + ' × ' + eur(price) + '</dd></div>' + (B.buggy ? '<div><dt>Vozík</dt><dd>25 €</dd></div>' : '') + '<div class="total"><dt>Spolu</dt><dd>' + eur(total) + '</dd></div></dl>' +
        '<p>Platba uloženou kartou (ukážka, nič sa nestrhne). Spoluhráčom príde pozvánka s odkazom.</p>' +
        '<button class="btn btn--primary btn--block" data-yes>Zaplatiť a rezervovať</button>',
        (root) => $('[data-yes]', root).addEventListener('click', () => {
          const bk = { id: 'b' + Date.now(), course: c.id, date: iso(dt), time: B.time, players: B.players, buggy: B.buggy, price: total };
          S.bookings.push(bk); save();
          sheetBody.innerHTML = '<div class="check"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></div><h2 id="sheetTitle">Rezervované</h2><p>' + c.name + ', ' + fmtLong(dt) + ' o ' + B.time + '. Pripomenieme sa deň vopred a hodinu pred odpalom.</p><button class="btn btn--primary btn--block" data-close>Hotovo</button>';
          B.time = null; RENDER.rezervacia();
        }));
    });
  };

  // Tournaments
  let tourSeg = 'otvorene';
  RENDER.turnaje = function () {
    const segs = [['otvorene', 'Otvorené'], ['moje', 'Moje'], ['vysledky', 'Výsledky']];
    let body = '';
    if (tourSeg === 'vysledky') {
      body = '<div class="group">' + RESULTS.map((r) => '<div class="row">' + dateBox(d(r.date)) + '<div class="row__main"><b>' + esc(r.name) + '</b><small>' + esc(r.course) + '</small></div><div class="row__side"><b>' + r.place + '.</b><span>z ' + r.field + ' · ' + r.pts + ' b</span></div></div>').join('') + '</div>';
    } else {
      const list = TOURS.filter((t) => d(t.date) >= today && (tourSeg === 'otvorene' || S.regs.includes(t.id)));
      body = list.length ? '<div class="group">' + list.map((t) => {
        const dt = d(t.date), reg = S.regs.includes(t.id), filled = t.reg + (reg ? 1 : 0), left = t.cap - filled;
        return '<button class="row row--tour" data-tour="' + t.id + '">' + dateBox(dt) + '<div class="row__main"><small>' + MON[dt.getMonth()] + ' · ' + t.form + '</small><b>' + esc(t.name) + '</b><small>' + esc(t.course) + '</small></div><div class="row__side">' + (reg ? '<span class="pill pill--ok">Prihlásený</span>' : left <= 8 ? '<span class="pill pill--warn">' + left + ' miest</span>' : '<span>' + left + ' miest</span>') + '</div><div class="cap"><i style="width:' + Math.round(filled / t.cap * 100) + '%"></i></div></button>';
      }).join('') + '</div>' : '<div class="group empty">Zatiaľ nie ste prihlásený na žiadny turnaj.</div>';
    }
    view.innerHTML = '<div class="seg" role="group" aria-label="Filter">' + segs.map(([k, l]) => '<button data-seg="' + k + '" aria-pressed="' + (k === tourSeg) + '">' + l + '</button>').join('') + '</div>' + body +
      '<p class="note">Kategória sa určí podľa HCP ' + fmtHcp(ME.hcp) + '. Uzávierka je 3 dni pred turnajom, dovtedy sa môžete odhlásiť bez poplatku.</p>';
    view.querySelectorAll('[data-seg]').forEach((b) => b.addEventListener('click', () => { tourSeg = b.dataset.seg; RENDER.turnaje(); }));
    view.querySelectorAll('[data-tour]').forEach((b) => b.addEventListener('click', () => tourSheet(TOURS.find((t) => t.id === b.dataset.tour))));
  };
  function tourSheet(t) {
    const dt = d(t.date), deadline = new Date(dt.getTime() - 3 * DAY), reg = S.regs.includes(t.id), canChange = deadline >= today;
    const early = Math.round(t.fee * 0.9);
    const field = ['Benko Adam', 'Šimko Peter', 'Novák Richard', 'Kováčová Jana', 'Varga Dávid', 'Urbanová Hana'];
    openSheet('<p style="margin:0">' + fmtLong(dt) + ' · ' + esc(t.course) + '</p><h2 id="sheetTitle">' + esc(t.name) + '</h2>' +
      '<dl class="sum"><div><dt>Formát</dt><dd>' + t.form + '</dd></div><div><dt>Kategória</dt><dd>' + (ME.hcp <= 18.4 ? 'A (HCP do 18,4)' : 'B (HCP 18,5+)') + '</dd></div><div><dt>Prihlásení</dt><dd>' + (t.reg + (reg ? 1 : 0)) + ' z ' + t.cap + '</dd></div><div><dt>Uzávierka</dt><dd>' + fmtDay(deadline) + '</dd></div><div><dt>Štartovné</dt><dd>' + eur(t.fee) + ' · v aplikácii ' + eur(early) + '</dd></div></dl>' +
      (reg ? '<p>Štartovka bude zverejnená po uzávierke. Zatiaľ prihlásení: ' + field.join(', ') + ' a ďalší.</p>' : '') +
      (reg ? (canChange ? '<button class="btn btn--block btn--danger" data-off>Odhlásiť sa</button>' : '<p>Po uzávierke sa odhlasuje cez organizátora turnaja.</p>')
           : '<button class="btn btn--accent btn--block" data-on>Prihlásiť a zaplatiť ' + eur(early) + '</button><p class="koncept">Zľava 10 % pri platbe v aplikácii. Ukážka, nič sa nestrhne.</p>'),
      (root) => {
        const on = $('[data-on]', root), off = $('[data-off]', root);
        if (on) on.addEventListener('click', () => { S.regs.push(t.id); save(); closeSheet(); RENDER.turnaje(); toast('Prihlásený: ' + t.name); });
        if (off) off.addEventListener('click', () => { S.regs = S.regs.filter((x) => x !== t.id); save(); closeSheet(); RENDER.turnaje(); toast('Odhlásený, štartovné sa vráti'); });
      });
  }

  // Round: score entry with Stableford against the playing handicap
  const playingHcp = (c) => Math.round(ME.hcp * c.slope / 113 + (c.cr - (c.nine ? 35 : 72))) / (c.nine ? 2 : 1);
  function strokesOn(hcp, si, holes) { const base = Math.floor(hcp / holes), extra = Math.round(hcp) % holes; return base + (si <= extra ? 1 : 0); }
  function holeInfo(r, i) {
    const c = course(r.course), n = r.scores.length, h = Math.round(playingHcp(c));
    const si = n === 9 ? Math.ceil(SI[i] / 2) : SI[i];
    return { par: PAR[i], si, len: LEN[i], recv: strokesOn(h, si, n) };
  }
  function stable(r, i) { const s = r.scores[i]; if (!s) return 0; const h = holeInfo(r, i); return Math.max(0, h.par + h.recv - s + 2); }
  function totals(r) {
    let gross = 0, par = 0, pts = 0, putts = 0, played = 0;
    r.scores.forEach((s, i) => { if (s) { gross += s; par += PAR[i]; pts += stable(r, i); putts += r.putts[i] || 0; played++; } });
    return { gross, toPar: gross - par, pts, putts, played };
  }
  const MINUS = '<svg class="pm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>';
  const PLUS = '<svg class="pm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>';
  const toParTxt = (n) => (n === 0 ? 'E' : n > 0 ? '+' + n : String(n));
  const scoreName = (s, par) => ({ '-3': 'Albatros', '-2': 'Eagle', '-1': 'Birdie', '0': 'Par', '1': 'Bogey', '2': 'Double bogey' }[s - par] || (s - par > 0 ? '+' + (s - par) : ''));

  RENDER.hra = function () {
    if (!S.round) {
      const fromBooking = S.bookings.find((b) => b.date === iso(today));
      view.innerHTML =
        '<section class="sec"><div class="sec__h"><h2>Nové kolo</h2></div><div class="group">' +
          COURSES.map((c) => '<button class="row" data-start="' + c.id + '"><div class="row__main"><b>' + c.name + '</b><small>' + (c.nine ? '9' : '18') + ' jamiek · CR ' + String(c.cr).replace('.', ',') + ' · slope ' + c.slope + ' · rany navyše ' + Math.round(playingHcp(c)) + '</small></div>' + (fromBooking && fromBooking.course === c.id ? '<span class="pill pill--ok">Dnes</span>' : CHEV) + '</button>').join('') +
        '</div><p class="note">Skóre sa ukladá v telefóne aj bez signálu. Po kole ho potvrdí zapisovateľ a HCP sa prepočíta.</p></section>' +
        (S.rounds.length ? '<section class="sec"><div class="sec__h"><h2>Odohrané</h2></div><div class="group">' + S.rounds.slice().reverse().map((r) => '<div class="row">' + dateBox(d(r.date)) + '<div class="row__main"><b>' + esc(course(r.course).name) + '</b><small>' + r.gross + ' rán · ' + toParTxt(r.toPar) + '</small></div><div class="row__side"><b>' + r.pts + ' b</b><span>čaká na overenie</span></div></div>').join('') + '</div></section>' : '');
      view.querySelectorAll('[data-start]').forEach((b) => b.addEventListener('click', () => {
        const c = course(b.dataset.start), n = c.nine ? 9 : 18;
        S.round = { course: c.id, date: iso(today), hole: 0, scores: Array(n).fill(0), putts: Array(n).fill(0), fw: Array(n).fill('') };
        save(); RENDER.hra();
      }));
      return;
    }
    const r = S.round, c = course(r.course), i = r.hole, h = holeInfo(r, i), n = r.scores.length;
    const cur = r.scores[i] || h.par, putts = r.putts[i] || 2, t = totals(r);
    const diff = cur - h.par;
    const half = (a, b) => {
      const idx = Array.from({ length: b - a }, (_, k) => a + k);
      const cell = (k) => { const s = r.scores[k]; if (!s) return '<span>·</span>'; const dd = s - PAR[k]; const cls = dd <= -2 ? 'ea' : dd === -1 ? 'bi' : dd === 1 ? 'bo' : dd >= 2 ? 'db' : ''; return '<span><i class="' + cls + '">' + s + '</i></span>'; };
      const sum = (arr) => arr.reduce((x, y) => x + y, 0);
      return '<div class="card-x"><div class="sc">' +
        '<span class="l h">Jamka</span>' + idx.map((k) => '<span class="h">' + (k + 1) + '</span>').join('') + '<span class="h">' + (a === 0 ? 'Out' : 'In') + '</span>' +
        '<span class="l">Par</span>' + idx.map((k) => '<span>' + PAR[k] + '</span>').join('') + '<span class="t">' + sum(idx.map((k) => PAR[k])) + '</span>' +
        '<span class="l">Rany</span>' + idx.map(cell).join('') + '<span class="t">' + (sum(idx.map((k) => r.scores[k])) || '–') + '</span>' +
        '<span class="l">Body</span>' + idx.map((k) => '<span>' + (r.scores[k] ? stable(r, k) : '·') + '</span>').join('') + '<span class="t">' + sum(idx.map((k) => stable(r, k))) + '</span>' +
        '</div></div>';
    };
    view.innerHTML =
      '<div class="tally"><div><small>Rany</small><b>' + (t.gross || '–') + '</b></div><div><small>K paru</small><b>' + (t.played ? toParTxt(t.toPar) : '–') + '</b></div><div><small>Stableford</small><b>' + t.pts + '</b></div><div><small>Putty</small><b>' + (t.putts || '–') + '</b></div></div>' +
      '<div class="holes" role="group" aria-label="Jamky">' + r.scores.map((s, k) => '<button data-hole="' + k + '" class="' + (s ? 'done' : '') + '"' + (k === i ? ' aria-current="true"' : '') + '>' + (k + 1) + '</button>').join('') + '</div>' +
      '<section class="hole" aria-label="Jamka ' + (i + 1) + '">' +
        '<div class="hole__head"><h2><small>' + esc(c.short) + ' · jamka</small>' + (i + 1) + '</h2><div class="hole__facts"><div><small>Par</small><b>' + h.par + '</b></div><div><small>Dĺžka</small><b>' + h.len + ' m</b></div><div><small>HCP</small><b>' + h.si + '</b></div><div><small>Navyše</small><b>' + (h.recv ? '+' + h.recv : '0') + '</b></div></div></div>' +
        '<div class="big"><button data-s="-1" aria-label="Menej rán">' + MINUS + '</button><output><b>' + cur + '</b><small class="' + (diff < 0 ? 'good' : '') + '">' + scoreName(cur, h.par) + ' · ' + Math.max(0, h.par + h.recv - cur + 2) + ' b</small></output><button data-s="1" aria-label="Viac rán">' + PLUS + '</button></div>' +
        '<div class="hole__extra">' +
          '<div class="hole__line"><span>Putty</span><span class="stepper"><button data-pt="-1" aria-label="Menej puttov"' + (putts <= 0 ? ' disabled' : '') + '>' + MINUS + '</button><output class="num">' + putts + '</output><button data-pt="1" aria-label="Viac puttov"' + (putts >= cur ? ' disabled' : '') + '>' + PLUS + '</button></span></div>' +
          (h.par > 3 ? '<div class="hole__line"><span>Fairway</span><div class="seg" role="group" aria-label="Fairway">' + [['L', 'Vľavo'], ['F', 'Zásah'], ['R', 'Vpravo']].map(([k, l]) => '<button data-fw="' + k + '" aria-pressed="' + (r.fw[i] === k) + '">' + l + '</button>').join('') + '</div></div>' : '') +
        '</div>' +
      '</section>' +
      '<div class="navrow"><button class="btn" data-go="-1"' + (i === 0 ? ' disabled' : '') + '>Predchádzajúca</button>' + (i < n - 1 ? '<button class="btn btn--primary" data-go="1">Uložiť, jamka ' + (i + 2) + '</button>' : '<button class="btn btn--accent" data-finish>Uložiť a ukončiť</button>') + '</div>' +
      half(0, Math.min(9, n)) + (n > 9 ? half(9, 18) : '') +
      '<button class="btn btn--block btn--danger" data-abandon>Zrušiť kolo</button>';

    const commit = () => { if (!r.scores[i]) r.scores[i] = cur; if (!r.putts[i]) r.putts[i] = Math.min(putts, r.scores[i]); save(); };
    view.querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => { r.scores[i] = Math.max(1, Math.min(12, cur + +b.dataset.s)); r.putts[i] = Math.min(r.putts[i] || 2, r.scores[i]); save(); RENDER.hra(); }));
    view.querySelectorAll('[data-pt]').forEach((b) => b.addEventListener('click', () => { r.scores[i] = r.scores[i] || cur; r.putts[i] = Math.max(0, Math.min(r.scores[i], putts + +b.dataset.pt)); save(); RENDER.hra(); }));
    view.querySelectorAll('[data-fw]').forEach((b) => b.addEventListener('click', () => { r.scores[i] = r.scores[i] || cur; r.fw[i] = b.dataset.fw; save(); RENDER.hra(); }));
    const strip = $('.holes', view), curHole = $('[aria-current]', strip); if (curHole) strip.scrollLeft = curHole.offsetLeft - (strip.clientWidth - curHole.offsetWidth) / 2;
    view.querySelectorAll('[data-hole]').forEach((b) => b.addEventListener('click', () => { r.hole = +b.dataset.hole; save(); RENDER.hra(); }));
    view.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { if (+b.dataset.go > 0) commit(); r.hole = Math.max(0, Math.min(n - 1, i + +b.dataset.go)); save(); RENDER.hra(); }));
    const ab = $('[data-abandon]', view);
    ab.addEventListener('click', () => openSheet('<h2 id="sheetTitle">Zrušiť kolo?</h2><p>Zapísané skóre sa vymaže a kolo sa nezapočíta do HCP.</p><button class="btn btn--block btn--danger" data-yes>Zrušiť kolo</button><button class="btn btn--block" data-close>Hrať ďalej</button>',
      (root) => $('[data-yes]', root).addEventListener('click', () => { S.round = null; save(); closeSheet(); RENDER.hra(); })));
    const fin = $('[data-finish]', view);
    if (fin) fin.addEventListener('click', () => {
      commit();
      const missing = r.scores.filter((s) => !s).length, tt = totals(r);
      const adj = r.scores.reduce((sum, s, k) => { const hi = holeInfo(r, k); return sum + Math.min(s || hi.par + hi.recv + 2, hi.par + hi.recv + 2); }, 0);
      const crFull = c.nine ? c.cr * 2 : c.cr;
      const diffIdx = ((113 / c.slope) * ((c.nine ? adj * 2 : adj) - crFull));
      openSheet('<h2 id="sheetTitle">Koniec kola</h2>' +
        (missing ? '<p>Chýba skóre na ' + missing + ' ' + (missing === 1 ? 'jamke' : 'jamkách') + '. Tie sa započítajú ako net double bogey.</p>' : '') +
        '<dl class="sum"><div><dt>Rany</dt><dd>' + tt.gross + ' (' + toParTxt(tt.toPar) + ')</dd></div><div><dt>Stableford</dt><dd>' + tt.pts + ' b</dd></div><div><dt>Putty</dt><dd>' + tt.putts + '</dd></div><div><dt>Score differential</dt><dd>' + diffIdx.toFixed(1).replace('.', ',') + '</dd></div><div><dt>Zapisovateľ</dt><dd>Novák Richard</dd></div></dl>' +
        '<p>Zapisovateľovi príde žiadosť o potvrdenie. Po potvrdení sa HCP prepočíta podľa WHS.</p>' +
        '<button class="btn btn--primary btn--block" data-yes>Odoslať na overenie</button><button class="btn btn--block" data-close>Ešte upraviť</button>',
        (root) => $('[data-yes]', root).addEventListener('click', () => {
          S.rounds.push({ course: r.course, date: r.date, gross: tt.gross, toPar: tt.toPar, pts: tt.pts });
          S.round = null; save(); closeSheet(); RENDER.hra(); toast('Skóre odoslané zapisovateľovi');
        }));
    });
  };

  // Profile
  RENDER.ja = function () {
    const H = HCP_HISTORY, W = 320, Hh = 96, min = Math.min(...H) - 0.4, max = Math.max(...H) + 0.4;
    const x = (k) => k / (H.length - 1) * W, y = (v) => (max - v) / (max - min) * Hh;
    const line = H.map((v, k) => (k ? 'L' : 'M') + x(k).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ');
    const theme = (() => { try { return localStorage.getItem('skga-theme') || 'system'; } catch (e) { return 'system'; } })();
    view.innerHTML =
      memberCard(true) +
      '<p class="note">Kartu ukážte na recepcii alebo pri vstupe na turnaj. Funguje aj bez internetu.</p>' +
      '<section class="trend" aria-label="Vývoj HCP"><div class="trend__h"><div><small>Handicap index</small><br><b>' + fmtHcp(ME.hcp) + '</b></div><small>−3,6 za 12 mesiacov</small></div>' +
        '<svg viewBox="0 0 ' + W + ' ' + Hh + '" preserveAspectRatio="none" aria-hidden="true"><path d="' + line + '" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="' + x(H.length - 1) + '" cy="' + y(H[H.length - 1]) + '" r="4" fill="var(--accent)"/></svg>' +
        '<div class="trend__axis"><span>Dec 2025</span><span>Posledných 20 kôl</span><span>Dnes</span></div></section>' +
      '<section class="sec"><div class="sec__h"><h2>Štatistiky sezóny</h2></div><div class="tiles">' +
        '<div class="tile"><small>Priemer rán</small><b>86,4</b><em>−2,1 oproti 2025</em></div>' +
        '<div class="tile"><small>Stableford priemer</small><b>34,2</b><em>+1,8</em></div>' +
        '<div class="tile"><small>Fairway</small><b>52 %</b><em>+6 b. b.</em></div>' +
        '<div class="tile"><small>Green v regulácii</small><b>31 %</b><em>+4 b. b.</em></div>' +
        '<div class="tile"><small>Putty na kolo</small><b>32,8</b><em>−0,9</em></div>' +
        '<div class="tile"><small>Odohrané kolá</small><b>' + (24 + S.rounds.length) + '</b><em>z toho 9 turnajových</em></div>' +
      '</div></section>' +
      '<section class="sec"><div class="sec__h"><h2>Členstvo</h2></div><div class="group">' +
        '<div class="row"><div class="row__main"><b>Členský príspevok 2027</b><small>' + ME.club + ' · zaplatené 14. 11. 2026</small></div><span class="pill pill--ok">Zaplatené</span></div>' +
        '<div class="row"><div class="row__main"><b>Licencia SKGA</b><small>Platná do 31. 12. 2027</small></div><span class="pill pill--ok">Aktívna</span></div>' +
        '<div class="row"><div class="row__main"><b>Výhody člena</b><small>Zľava na green fee v 12 kluboch, poistenie zodpovednosti</small></div>' + CHEV + '</div>' +
      '</div></section>' +
      '<section class="sec"><div class="sec__h"><h2>Nastavenia</h2></div><div class="group">' +
        '<div class="row"><div class="row__main"><b>Vzhľad</b></div><div class="seg" role="group" aria-label="Vzhľad" style="min-width:210px">' + [['system', 'Systém'], ['light', 'Svetlý'], ['dark', 'Tmavý']].map(([k, l]) => '<button data-theme-set="' + k + '" aria-pressed="' + (theme === k) + '">' + l + '</button>').join('') + '</div></div>' +
        [['tee', 'Pripomienky tee time'], ['tours', 'Nové turnaje a uzávierky'], ['hcp', 'Zmena HCP']].map(([k, l]) => '<div class="row"><div class="row__main"><b>' + l + '</b></div><button class="switch" role="switch" aria-label="' + l + '" aria-checked="' + !!S.notif[k] + '" data-notif="' + k + '"></button></div>').join('') +
        '<button class="row" data-install><div class="row__main"><b>Pridať na plochu</b><small id="installSub">Caddie funguje ako aplikácia aj bez App Store</small></div>' + CHEV + '</button>' +
        '<button class="row" data-reset><div class="row__main"><b style="color:var(--bad)">Obnoviť ukážkové dáta</b></div></button>' +
      '</div></section>' +
      '<p class="koncept">Koncept SKGA Caddie · ukážkové dáta · <a href="../index.html" style="text-decoration:underline">web SKGA</a></p>';

    view.querySelectorAll('[data-theme-set]').forEach((b) => b.addEventListener('click', () => {
      const v = b.dataset.themeSet;
      try { if (v === 'system') localStorage.removeItem('skga-theme'); else localStorage.setItem('skga-theme', v); } catch (e) {}
      if (v === 'system') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = v;
      RENDER.ja();
    }));
    view.querySelectorAll('[data-notif]').forEach((b) => b.addEventListener('click', () => { S.notif[b.dataset.notif] = !S.notif[b.dataset.notif]; save(); b.setAttribute('aria-checked', S.notif[b.dataset.notif]); }));
    $('[data-install]', view).addEventListener('click', install);
    $('[data-reset]', view).addEventListener('click', () => openSheet('<h2 id="sheetTitle">Obnoviť ukážkové dáta?</h2><p>Vymažú sa vaše skúšobné rezervácie, prihlásenia a kolá.</p><button class="btn btn--block btn--danger" data-yes>Obnoviť</button><button class="btn btn--block" data-close>Zrušiť</button>',
      (root) => $('[data-yes]', root).addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch (e) {} location.hash = '#domov'; location.reload(); })));
  };

  // Home-screen banner on phones in the browser; installed apps and the desktop frame skip it
  function showPromo() {
    if (document.documentElement.classList.contains('standalone') || !matchMedia('(max-width: 520px)').matches) return false;
    try { return !localStorage.getItem('skga-promo'); } catch (e) { return true; }
  }
  view.addEventListener('click', (e) => {
    if (e.target.closest('[data-promo]')) install();
    else if (e.target.closest('[data-promo-x]')) { try { localStorage.setItem('skga-promo', '1'); } catch (err) {} const p = $('.promo', view); if (p) p.remove(); }
  });

  // Install: Chrome and Android offer a prompt, iOS needs the share sheet
  let deferred = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; });
  function install() {
    if (deferred) { deferred.prompt(); deferred = null; return; }
    const ios = /iP(hone|ad|od)/.test(navigator.userAgent);
    openSheet('<h2 id="sheetTitle">Pridať Caddie na plochu</h2>' +
      (ios ? '<ol class="steps">' +
          '<li><svg viewBox="0 0 24 24"><path d="M12 15V3.5M8 7.5l4-4 4 4"/><path d="M8.5 10.5H7a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6.5a2 2 0 0 0-2-2h-1.5"/></svg><b>Ťuknite na Zdieľať</b><span>Ikona v spodnej lište Safari.</span></li>' +
          '<li><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8m-4-4h8"/></svg><b>Pridať na plochu</b><span>Nájdete to nižšie v zozname akcií.</span></li>' +
          '<li><svg viewBox="0 0 24 24"><path d="M5 12.5 9.5 17 19 7.5"/></svg><b>Pridať</b><span>Caddie sa potom otvára z plochy ako aplikácia.</span></li></ol>'
           : '<p>V Chrome alebo Edge otvorte menu prehliadača a zvoľte <b>Inštalovať aplikáciu</b>. Na Androide <b>Pridať na plochu</b>.</p>') +
      '<button class="btn btn--primary btn--block" data-close>Rozumiem</button>');
  }

  // Haptic tick on taps: Android vibrates, iOS 18+ Safari ticks when a switch checkbox toggles
  function haptic() {
    if (navigator.vibrate) { navigator.vibrate(8); return; }
    const l = document.createElement('label'), i = document.createElement('input');
    i.type = 'checkbox'; i.setAttribute('switch', ''); l.appendChild(i); l.setAttribute('aria-hidden', 'true');
    l.style.cssText = 'position:fixed;left:-99px;top:0;opacity:0;pointer-events:none';
    document.body.appendChild(l); l.click(); requestAnimationFrame(() => l.remove());
  }
  document.addEventListener('click', (e) => { if (e.target.closest('button, a, [role="switch"], .chip, .slot, .day')) haptic(); }, true);

  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('../sw.js').catch(() => {});
  }
  const hint = $('#installHint');
  if (hint && !window.isSecureContext) hint.textContent = 'Inštalácia na plochu funguje len cez HTTPS. Táto ukážka beží na lokálnej adrese, preto sa otvorí ako záložka.';

  route();
})();
