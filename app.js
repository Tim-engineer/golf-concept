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
  const d = (iso) => new Date(iso + 'T12:00:00');
  const fmtDate = (iso) => d(iso).toLocaleDateString('sk-SK', { day: 'numeric', month: 'long', year: 'numeric' });
  const fmtHcp = (h) => (h < 0 ? '+' + Math.abs(h).toFixed(1) : h.toFixed(1)).replace('.', ',');
  const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function chips(el, items, current, onPick) {
    el.innerHTML = items.map((i) => `<button class="chip" type="button" aria-pressed="${i === current}">${esc(i)}</button>`).join('');
    el.onclick = (e) => {
      const b = e.target.closest('.chip');
      if (!b) return;
      el.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
      onPick(b.textContent);
    };
  }

  // Theme
  $('#themeBtn').addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('skga-theme', root.dataset.theme); } catch (e) {}
  });

  // Mobile menu
  const nav = $('#nav'), menuBtn = $('#menuBtn');
  const setMenu = (open) => { nav.classList.toggle('is-open', open); menuBtn.setAttribute('aria-expanded', open); };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

  // Next event
  const sorted = TOURS.slice().sort((a, b) => a.date.localeCompare(b.date));
  const next = sorted[0];
  $('#nextEvent').innerHTML = `<span class="tag tag--on">Najbližšie</span><b>${esc(next.name)}</b><span>${fmtDate(next.date)} · ${esc(next.course)}</span>`;

  // HCP check
  const hcpOut = $('#hcpOut');
  $('#hcp').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = fold($('#hcpQuery').value.trim());
    if (q.length < 3) { hcpOut.innerHTML = '<p class="hcp__msg">Zadajte aspoň 3 znaky priezviska alebo celé členské číslo.</p>'; return; }
    const hits = MEMBERS.filter((m) => fold(m[0]).startsWith(q) || fold(m[2]) === q);
    hcpOut.innerHTML = hits.length
      ? hits.map((m) => `<div class="member"><b>${esc(m[0])} ${esc(m[1])}</b><span class="member__hcp"><small>HCP</small>${fmtHcp(m[3])}</span><small>${esc(m[2])} · ${esc(m[4])} · domovský klub</small></div>`).join('')
      : '<p class="hcp__msg">Nenašli sme žiadneho člena. Skontrolujte priezvisko alebo číslo v tvare SK00000.</p>';
  });

  // News
  let newsCat = 'Všetky';
  function renderNews() {
    const list = NEWS.filter((n) => newsCat === 'Všetky' || n.cat === newsCat);
    $('#newsGrid').innerHTML = list.map((n, i) => {
      const meta = `<div class="story__meta"><span class="tag">${esc(n.cat)}</span><time datetime="${n.date}">${fmtDate(n.date)}</time></div>`;
      return i === 0
        ? `<a class="story story--lead" href="#aktuality"><div class="story__art" data-k="${d(n.date).getDate()}.${d(n.date).getMonth() + 1}."></div>${meta}<h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></a>`
        : `<a class="story story--row" href="#aktuality">${meta}<h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></a>`;
    }).join('');
  }
  chips($('#newsChips'), ['Všetky', ...new Set(NEWS.map((n) => n.cat))], newsCat, (c) => { newsCat = c; renderNews(); });
  renderNews();

  // Tournaments
  const tf = { type: 'Všetky', month: null, q: '', all: false };
  function renderSeason() {
    const counts = MONTHS.map((_, m) => TOURS.filter((t) => d(t.date).getFullYear() === 2027 && d(t.date).getMonth() === m).length);
    $('#season').innerHTML =
      '<div class="season__label season__head">Mesiac</div>' + MONTHS.map((m) => `<div class="season__head">${m}</div>`).join('') +
      '<div class="season__label">Turnaje</div>' + counts.map((n, m) => `<button class="season__m" type="button" data-m="${m}" data-n="${n}" aria-pressed="${tf.month === m}" aria-label="${MONTHS[m]} 2027, turnajov: ${n}" ${n ? '' : 'disabled'}>${n || '·'}</button>`).join('');
  }
  function renderTours() {
    const q = fold(tf.q);
    const list = sorted.filter((t) =>
      (tf.type === 'Všetky' || t.type === tf.type) &&
      (tf.month === null || (d(t.date).getFullYear() === 2027 && d(t.date).getMonth() === tf.month)) &&
      (!q || fold(t.name + ' ' + t.course).includes(q)));
    const filtered = tf.type !== 'Všetky' || tf.month !== null || q;
    const shown = tf.all || filtered ? list : list.slice(0, 6);
    $('#tourMore').hidden = shown.length === list.length;
    $('#tourMore').textContent = `Zobraziť všetkých ${list.length} turnajov`;
    $('#tourList').innerHTML = shown.map((t) => {
      const dt = d(t.date);
      return `<li class="tour">
        <div class="tour__date"><b>${dt.getDate()}</b><span>${MONTHS[dt.getMonth()]} ${String(dt.getFullYear()).slice(2)}</span></div>
        <div class="tour__main"><h3>${esc(t.name)}</h3><p>${esc(t.course)} · ${t.days} ${t.days === 1 ? 'deň' : t.days < 5 ? 'dni' : 'dní'} · ${t.rounds} ${t.rounds === 1 ? 'kolo' : t.rounds < 5 ? 'kolá' : 'kôl'}</p></div>
        <div class="tour__tags"><span class="tag tag--${t.type.toLowerCase()}">${t.type}</span>${t.open ? '<span class="tag tag--open">Prihlasovanie</span>' : ''}</div>
        <a class="btn btn--sm ${t.open ? 'btn--primary' : 'btn--ghost'}" href="#turnaje">${t.open ? 'Prihlásiť sa' : 'Propozície'}</a>
      </li>`;
    }).join('');
    $('#tourEmpty').hidden = list.length > 0;
  }
  $('#season').addEventListener('click', (e) => {
    const b = e.target.closest('.season__m');
    if (!b || b.disabled) return;
    const m = Number(b.dataset.m);
    tf.month = tf.month === m ? null : m;
    renderSeason(); renderTours();
  });
  const tourChips = () => chips($('#tourChips'), ['Všetky', 'SKGA', 'NGL', 'Klub'], tf.type, (c) => { tf.type = c; renderTours(); });
  $('#tourSearch').addEventListener('input', (e) => { tf.q = e.target.value; renderTours(); });
  $('#tourMore').addEventListener('click', () => { tf.all = true; renderTours(); });
  $('#tourReset').addEventListener('click', () => {
    tf.type = 'Všetky'; tf.month = null; tf.q = ''; $('#tourSearch').value = '';
    tourChips(); renderSeason(); renderTours();
  });
  tourChips(); renderSeason(); renderTours();

  // Rankings
  let rankCat = Object.keys(RANKS)[0];
  function renderRank() {
    $('#rankTabs').innerHTML = Object.keys(RANKS).map((k) => `<button class="tab" type="button" role="tab" aria-selected="${k === rankCat}">${k}</button>`).join('');
    const rows = RANKS[rankCat];
    $('#podium').innerHTML = rows.slice(0, 3).map((r, i) => `<div class="pod"><span class="pod__n">${i + 1}</span><div><b>${esc(r[0])}</b><small>${esc(r[1])} · HCP ${fmtHcp(r[3])}</small></div><span class="pod__pts">${r[4].toFixed(1).replace('.', ',')}<small>BODY</small></span></div>`).join('');
    $('#rankTable tbody').innerHTML = rows.map((r, i) => `<tr><td class="num">${i + 1}</td><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td class="num">${r[2]}</td><td class="num">${fmtHcp(r[3])}</td><td class="num">${r[4].toFixed(1).replace('.', ',')}</td></tr>`).join('');
  }
  $('#rankTabs').addEventListener('click', (e) => {
    const b = e.target.closest('.tab');
    if (b) { rankCat = b.textContent; renderRank(); }
  });
  renderRank();

  // Courses and map
  const W = 800, H = 420, B = { w: 16.75, e: 22.65, n: 49.68, s: 47.68 };
  const px = (lon, lat) => [((lon - B.w) / (B.e - B.w)) * W, ((B.n - lat) / (B.n - B.s)) * H];
  const OUTLINE = [[16.85, 48.4], [16.95, 48.6], [17.2, 48.87], [17.55, 48.82], [17.9, 48.93], [18.1, 49.1], [18.35, 49.32], [18.55, 49.5], [18.85, 49.52], [19.2, 49.4], [19.45, 49.6], [19.8, 49.4], [19.9, 49.2], [20.2, 49.35], [20.6, 49.4], [21.0, 49.42], [21.5, 49.42], [22.0, 49.35], [22.55, 49.08], [22.4, 48.9], [22.15, 48.4], [21.75, 48.35], [21.45, 48.57], [21.1, 48.5], [20.8, 48.57], [20.5, 48.53], [20.3, 48.27], [19.9, 48.13], [19.5, 48.2], [19.0, 48.07], [18.8, 47.83], [18.3, 47.74], [17.8, 47.75], [17.3, 47.99], [17.15, 48.0], [17.07, 48.14], [16.95, 48.25]];
  const CITIES = [['Bratislava', 17.11, 48.15, -6, 22], ['Žilina', 18.74, 49.22, 8, 4], ['Banská Bystrica', 19.15, 48.74, 8, 16], ['Košice', 21.26, 48.72, 10, 18], ['Poprad', 20.3, 49.06, 10, 16]];
  let holesF = 'Všetky', picked = COURSES.findIndex((c) => c.name.startsWith('Penati'));
  const holesOk = (c) => holesF === 'Všetky' || (holesF === '9 jamiek' ? c.holes === 9 : c.holes >= 18);

  function renderCourses() {
    const land = OUTLINE.map((p, i) => (i ? 'L' : 'M') + px(p[0], p[1]).map((n) => n.toFixed(1)).join(' ')).join(' ') + 'Z';
    $('#map').innerHTML = `<path class="map__land" d="${land}"/>` +
      CITIES.map((c) => { const [x, y] = px(c[1], c[2]); return `<text class="map__city" x="${x + c[3]}" y="${y + c[4]}">${c[0]}</text>`; }).join('') +
      COURSES.map((c, i) => { const [x, y] = px(c.lon, c.lat); return `<g class="map__pin${i === picked ? ' is-on' : ''}${holesOk(c) ? '' : ' is-dim'}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(c.name)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === picked ? 11 : 7}"/></g>`; }).join('');
    $('#courseList').innerHTML = COURSES.map((c, i) => holesOk(c) ? `<li><button class="course${i === picked ? ' is-on' : ''}" type="button" data-i="${i}"><b>${esc(c.name)}</b><i>${c.holes}</i><small>${esc(c.region)}</small></button></li>` : '').join('');
    const c = COURSES[picked];
    $('#courseDetail').innerHTML = `<div><h3>${esc(c.name)}</h3><p>${esc(c.region)} · Slovenská republika</p></div><dl class="map__facts"><div><dt>Jamky</dt><dd>${c.holes}</dd></div><div><dt>Par</dt><dd>${c.par}</dd></div></dl><a class="btn btn--sm btn--primary" href="#kde-hrat">Detail ihriska</a>`;
  }
  function pick(e) {
    const el = e.target.closest('[data-i]');
    if (!el || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    picked = Number(el.dataset.i);
    renderCourses();
  }
  $('#map').addEventListener('click', pick);
  $('#map').addEventListener('keydown', pick);
  $('#courseList').addEventListener('click', pick);
  chips($('#courseChips'), ['Všetky', '9 jamiek', '18 a viac'], holesF, (c) => {
    holesF = c;
    if (!holesOk(COURSES[picked])) picked = COURSES.findIndex(holesOk);
    renderCourses();
  });
  renderCourses();

  // Partners
  $('#partners').innerHTML = PARTNERS.map((p) => `<li><small>${esc(p[0])}</small>${esc(p[1])}</li>`).join('');
})();
