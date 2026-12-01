# -*- coding: utf-8 -*-
"""Writes the static pages from one shared header and footer. Run: python3 build.py"""
import os

V = '10'

MARK = '''<svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="var(--inv)"/>
        <path d="M19.7 10.1A4.25 4.25 0 1 0 16 16.5a4.25 4.25 0 1 1-3.7 6.4" fill="none" stroke="var(--on-inv)" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="20.6" cy="9.4" r="2.6" fill="var(--accent)"/>
      </svg>'''
HERE = os.path.dirname(os.path.abspath(__file__))

NAV = [('aktuality.html', 'Aktuality'), ('turnaje.html', 'Turnaje'), ('rebricky.html', 'Rebríčky'),
       ('ihriska.html', 'Ihriská'), ('asociacia.html', 'Asociácia')]

TABS = [
    ('index.html', 'Domov', '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),
    ('turnaje.html', 'Turnaje', '<path d="M6 21V4l11 4-11 4"/>'),
    ('rebricky.html', 'Rebríčky', '<path d="M5 20V10m7 10V4m7 16v-7"/>'),
    ('ihriska.html', 'Ihriská', '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    ('index.html#find', 'Hľadať', '<path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm9 2l-4-4"/>'),
]

HEAD = '''<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>@@TITLE@@</title>
<meta name="description" content="@@DESC@@">
<script>
(function () {
  try {
    var t = localStorage.getItem('skga-theme');
    if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t;
  } catch (e) {}
  document.documentElement.classList.add('js');
})();
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="styles.css?v=@@V@@">
</head>
<body>
<a class="skip" href="#main">Preskočiť na obsah</a>

<header class="top" id="top">
  <div class="wrap top__in">
    <a class="brand" href="index.html" aria-label="SKGA, hlavná stránka">
      @@MARK@@
      <span class="brand__text"><b>SKGA</b><span>Slovenská golfová asociácia</span></span>
    </a>

    <nav class="nav" id="nav" aria-label="Hlavná navigácia">
      @@NAV@@
    </nav>

    <div class="top__actions">
      <a class="btn btn--ghost btn--sm hide-s" href="index.html#find">Overiť HCP</a>
      <button class="iconbtn" id="themeBtn" type="button" aria-label="Prepnúť svetlý alebo tmavý režim">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9c0-.5 0-.9-.1-1.4A7 7 0 0 1 12.400 3z" fill="currentColor"/></svg>
      </button>
      <button class="btn btn--primary btn--sm" type="button" data-open="signin">Prihlásenie</button>
      <button class="iconbtn menu-btn" id="menuBtn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>
  </div>
</header>

<main id="main">
'''

FOOT = '''
</main>

<footer class="foot" id="kontakt">
  <div class="wrap foot__lead">
    <p class="foot__big">Golf na Slovensku, <span>od prvého odpalu po reprezentáciu.</span></p>
    <div class="brand brand--foot">@@MARK@@<span class="brand__text"><b>SKGA</b><span>Slovenská golfová asociácia</span></span></div>
  </div>
  <div class="wrap foot__grid">
    <div>
      <h3>Hráči</h3>
      <a href="turnaje.html">Turnaje</a><a href="rebricky.html">Rebríčky</a><a href="index.html#find">Overenie HCP</a><a href="ihriska.html">Kde hrať</a><a href="index.html#caddie">Aplikácia Caddie</a>
    </div>
    <div>
      <h3>Asociácia</h3>
      <a href="asociacia.html">Reprezentácia</a><a href="asociacia.html#mladez">Mládež</a><a href="asociacia.html">Dokumenty</a><a href="asociacia.html">Pravidlá golfu</a><a href="asociacia.html">2 % z dane</a>
    </div>
    <div>
      <h3>Transparentnosť</h3>
      <details>
        <summary>Verejné zdroje 2026</summary>
        <p>Uznaný šport: 491 439 EUR<br>Národný športový projekt: 32 000 EUR<br>Podpora trénerov mládeže: 43 034 EUR</p>
      </details>
      <a href="asociacia.html">Zákon o športe</a><a href="asociacia.html">Ochrana údajov</a><a href="asociacia.html">Cookies</a>
    </div>
    <div>
      <h3>Kontakt</h3>
      <p>Nám. SNP 7127/2<br>811 06 Bratislava</p>
      <p class="mono">sekretariat@example.sk<br>+421 2 0000 0000</p>
    </div>
  </div>
  <div class="wrap foot__base">
    <span>© 2026 Slovenská golfová asociácia</span>
    <span class="dot">Prihlasovanie na sezónu 2027 je otvorené</span>
    <span class="tag">Koncept · ukážkové dáta</span>
    <span class="foot__mono">Bratislava · Slovensko</span>
  </div>
</footer>

<dialog class="sheet" id="signin" aria-labelledby="signinT">
  <div class="sheet__grab" aria-hidden="true"></div>
  <button class="iconbtn sheet__x" type="button" data-close aria-label="Zavrieť"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
  <div class="mcard" aria-hidden="true">
    <div class="mcard__top"><b>SKGA</b><span>Členská karta 2027</span></div>
    <div class="mcard__hcp"><small>HCP index</small><strong>12,4</strong></div>
    <div class="mcard__base"><span>Vaše meno</span><span>SK00000</span></div>
  </div>
  <h2 id="signinT">Môj SKGA</h2>
  <p class="sheet__p">Váš HCP, prihlášky na turnaje a skóre z aplikácie Caddie na jednom mieste.</p>
  <form class="sheet__form" id="signinForm" autocomplete="off">
    <label for="signinMail">E-mail alebo členské číslo</label>
    <input id="signinMail" type="text" placeholder="meno@domena.sk alebo SK00000" autocapitalize="none" autocorrect="off" enterkeyhint="go">
    <button class="btn btn--primary" type="submit">Pokračovať</button>
    <p class="sheet__note" id="signinNote" aria-live="polite">Pošleme vám jednorazový kód. Bez hesla.</p>
  </form>
</dialog>

<nav class="tabbar" aria-label="Rýchla navigácia">
  @@TABS@@
</nav>

<script src="app.js?v=@@V@@"></script>
</body>
</html>
'''


def kpis(stats, cls='kpis'):
    return ('<dl class="' + cls + '">' +
            ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % (l, v) for v, l in stats) + '</dl>')


def phead(crumb, title, note='', stats=()):
    n = '<p class="phead__note">' + note + '</p>' if note else ''
    return ('<section class="phead"><div class="wrap">'
            '<p class="crumbs"><a href="index.html">Domov</a><span>/</span>' + crumb + '</p>'
            '<h1>' + title + '</h1>' + n + (kpis(stats) if stats else '') + '</div></section>\n')


YOUTH = '''<article class="feature feature--green" id="mladez">
      <p class="eyebrow eyebrow--on">Mládež</p>
      <h2>Z odpaliska do reprezentácie</h2>
      <p>Národný program podpory talentovanej mládeže, tréningové centrá v 5 krajoch a juniorská liga pre kategórie U12 až U21.</p>
      <dl class="stats">
        <div><dt>Juniorov v programe</dt><dd>284</dd></div>
        <div><dt>Tréningových centier</dt><dd>12</dd></div>
        <div><dt>Turnajov U21 v sezóne</dt><dd>18</dd></div>
      </dl>
      <a class="btn btn--on" href="asociacia.html#mladez">Ako začať s golfom</a>
    </article>'''

CADDIE = '''<article class="feature feature--navy" id="caddie">
      <p class="eyebrow eyebrow--on">Aplikácia</p>
      <h2>SKGA Caddie</h2>
      <p>Zapisujte skóre priamo na ihrisku, sledujte osobné štatistiky a prihlasujte sa na turnaje z mobilu.</p>
      <div class="score" aria-label="Ukážka skórkarty">
        <div class="score__row score__row--head"><span>Jamka</span><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i></div>
        <div class="score__row"><span>Par</span><i>4</i><i>3</i><i>5</i><i>4</i><i>4</i><i>3</i><i>5</i><i>4</i><i>4</i></div>
        <div class="score__row score__row--me"><span>Vy</span><i>4</i><i class="b">2</i><i>5</i><i class="bo">5</i><i>4</i><i>3</i><i class="b">4</i><i>4</i><i class="bo">5</i></div>
      </div>
      <div class="hero__cta">
        <a class="btn btn--accent" href="#caddie">Stiahnuť pre iOS</a>
        <a class="btn btn--on" href="#caddie">Stiahnuť pre Android</a>
      </div>
    </article>'''

PARTNERS = '''<div class="partners">
      <p class="eyebrow">Partneri</p>
      <ul id="partners"></ul>
    </div>'''

INDEX = '''
<section class="hero" id="uvod">
  <div class="wrap hero__in">
    <div class="hero__copy">
      <p class="eyebrow eyebrow--on">Sezóna 2027 · 31 klubov · 9 412 registrovaných hráčov</p>
      <h1>Slovenský golf<br><em>na jednom mieste.</em></h1>
      <form class="find" id="find" role="search" autocomplete="off">
        <div class="find__box">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm9 2l-4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          <label class="sr" for="findQ">Hľadať hráča, turnaj alebo ihrisko</label>
          <input id="findQ" type="search" placeholder="Hráč a HCP, turnaj alebo ihrisko" enterkeyhint="search" autocapitalize="none" autocorrect="off">
          <kbd aria-hidden="true">/</kbd>
        </div>
        <div class="find__out" id="findOut" aria-live="polite" hidden></div>
      </form>
      <div class="find__try"><span>Skúste</span><button class="try" type="button">Kováč</button><button class="try" type="button">SK10007</button><button class="try" type="button">NGL</button><button class="try" type="button">Penati</button></div>
    </div>

    <div class="hero__side">
      <a class="glass" href="turnaje.html" id="nextEvent"></a>
      <a class="glass" href="rebricky.html" id="leader"></a>
    </div>
  </div>
  <div class="wrap">
    <dl class="kpis kpis--hero">
      <div><dt>Registrovaných hráčov</dt><dd>9 412</dd></div>
      <div><dt>Klubov</dt><dd>31</dd></div>
      <div><dt>Ihrísk na mape</dt><dd>13</dd></div>
      <div><dt>Turnajov v sezóne 2027</dt><dd>17</dd></div>
    </dl>
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap">
    <p class="statement"><b>Jedno vyhľadávanie</b> pre hráčov, HCP, turnaje aj ihriská. <b>Jeden kalendár</b> pre SKGA, NGL a klubové súťaže. <b>Jedna mapa</b> všetkých ihrísk od Záhoria po Tatry.</p>
    <div class="trio">
      <a href="index.html#find"><span class="trio__n">01</span><b>Overte HCP</b><span>Meno alebo členské číslo, výsledok hneď.</span></a>
      <a href="turnaje.html"><span class="trio__n">02</span><b>Prihláste sa na turnaj</b><span>Voľné miesta a uzávierka pri každom termíne.</span></a>
      <a href="ihriska.html"><span class="trio__n">03</span><b>Nájdite ihrisko</b><span>Jamky, par a turnaje na mape Slovenska.</span></a>
    </div>
  </div>
</section>

<section class="sec sec--band">
  <div class="wrap">
    <div class="sec__head">
      <div><p class="eyebrow">Turnaje</p><h2>Najbližšie na programe</h2></div>
      <a class="btn btn--ghost" href="turnaje.html">Celý kalendár</a>
    </div>
    <ul class="tours" id="homeTours"></ul>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <div class="sec__head">
      <div><p class="eyebrow">Aktuality</p><h2>Čo je nové na fairwayi</h2></div>
      <a class="btn btn--ghost" href="aktuality.html">Všetky aktuality</a>
    </div>
    <div class="news" id="newsGrid" data-limit="4"></div>
  </div>
</section>

<section class="sec sec--band">
  <div class="wrap duo">
    @@YOUTH@@
    @@CADDIE@@
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap">
    @@PARTNERS@@
  </div>
</section>
'''.replace('@@YOUTH@@', YOUTH).replace('@@CADDIE@@', CADDIE).replace('@@PARTNERS@@', PARTNERS)

NEWS = phead('Aktuality', 'Čo je nové na fairwayi', 'Správy zo SKGA, reprezentácie a klubov.') + '''
<section class="sec">
  <div class="wrap">
    <div class="chips chips--bar" id="newsChips" role="group" aria-label="Filter aktualít"></div>
    <div class="news" id="newsGrid"></div>
  </div>
</section>
'''

TOURS = phead('Turnaje', 'Sezóna ako skórkarta', 'Kliknite na mesiac alebo otvorte turnaj.', [('17', 'Turnajov'), ('6', 'S otvoreným prihlasovaním'), ('11', 'Hostiteľských ihrísk')]) + '''
<section class="sec">
  <div class="wrap">
    <div class="card-scroll">
      <div class="season" id="season" role="group" aria-label="Mesiace sezóny"></div>
    </div>

    <div class="tools">
      <div class="chips" id="tourChips" role="group" aria-label="Typ turnaja"></div>
      <div class="search">
        <label class="sr" for="tourSearch">Hľadať turnaj alebo ihrisko</label>
        <input id="tourSearch" type="search" placeholder="Hľadať turnaj alebo ihrisko" enterkeyhint="search" autocapitalize="none" autocorrect="off">
      </div>
    </div>

    <ul class="tours" id="tourList"></ul>
    <p class="empty" id="tourEmpty" hidden>Žiadny turnaj nezodpovedá filtru. <button class="link" type="button" id="tourReset">Zrušiť filter</button></p>
  </div>
</section>
'''

TOUR = '''
<section class="phead"><div class="wrap" id="tourHead"></div></section>
<section class="sec">
  <div class="wrap detail" id="tourPage"></div>
</section>
'''

RANKS = phead('Rebríčky', 'Kto vedie poradie', 'Stav k 30. 11. 2026 · ukážkové dáta', [('6', 'Kategórií'), ('34', 'Hráčov v poradí'), ('+3,8', 'Najnižší HCP')]) + '''
<section class="sec">
  <div class="wrap">
    <div class="rank">
      <div class="tabs" id="rankTabs" role="tablist" aria-label="Kategória rebríčka"></div>
      <div>
        <div class="podium" id="podium"></div>
        <p class="rank__cap" id="rankCap"></p>
        <div class="tablewrap">
          <table class="table" id="rankTable">
            <thead><tr><th class="num">#</th><th class="num">Zmena</th><th>Hráč</th><th>Klub</th><th class="num">Turnaje</th><th class="num">HCP</th><th class="num">Body</th></tr></thead>
            <tbody></tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</section>
'''

COURSES = phead('Ihriská', 'Ihriská od Záhoria po Tatry', 'Vyberte ihrisko na mape alebo v zozname.', [('13', 'Ihrísk'), ('7', 'Krajov'), ('216', 'Jamiek spolu')]) + '''
<section class="sec">
  <div class="wrap">
    <div class="chips chips--bar" id="courseChips" role="group" aria-label="Počet jamiek"></div>
    <div class="where">
      <div class="map">
        <svg id="map" viewBox="0 0 800 420" role="img" aria-label="Ilustračná mapa Slovenska s golfovými ihriskami"></svg>
        <div class="map__detail" id="courseDetail" aria-live="polite"></div>
      </div>
      <ul class="courses" id="courseList"></ul>
    </div>
  </div>
</section>
'''

ASSOC = phead('Asociácia', 'SKGA pre kluby, hráčov a trénerov', 'Národný zväz golfu, člen EGA a IGF.', [('31', 'Klubov'), ('9 412', 'Hráčov'), ('284', 'Juniorov v programe')]) + '''
<section class="sec">
  <div class="wrap">
    <div class="links">
      <a href="asociacia.html"><b>Reprezentácia</b><span>Zostavy tímov, nominačné kritériá, kalendár výjazdov</span></a>
      <a href="asociacia.html"><b>Propozície turnajov</b><span>Pravidlá a podmienky súťaží SKGA a NGL</span></a>
      <a href="asociacia.html"><b>Dokumenty</b><span>Stanovy, zápisnice, rebríčkový poriadok</span></a>
      <a href="asociacia.html"><b>Tréneri a rozhodcovia</b><span>Vzdelávanie, licencie, semináre</span></a>
      <a href="asociacia.html"><b>Antidoping</b><span>Pravidlá čistého športu a kontakty</span></a>
      <a href="asociacia.html"><b>Galéria</b><span>Fotografie a videá z turnajov</span></a>
    </div>
  </div>
</section>

<section class="sec sec--band">
  <div class="wrap duo">
    @@YOUTH@@
    @@CADDIE@@
  </div>
</section>

<section class="sec sec--tight">
  <div class="wrap">
    @@PARTNERS@@
  </div>
</section>
'''.replace('@@YOUTH@@', YOUTH).replace('@@CADDIE@@', CADDIE).replace('@@PARTNERS@@', PARTNERS)

PAGES = [
    ('index.html', 'index.html', 'SKGA – Slovenská golfová asociácia (koncept)', INDEX),
    ('aktuality.html', 'aktuality.html', 'Aktuality – SKGA (koncept)', NEWS),
    ('turnaje.html', 'turnaje.html', 'Turnaje – SKGA (koncept)', TOURS),
    ('turnaj.html', 'turnaje.html', 'Turnaj – SKGA (koncept)', TOUR),
    ('rebricky.html', 'rebricky.html', 'Rebríčky – SKGA (koncept)', RANKS),
    ('ihriska.html', 'ihriska.html', 'Ihriská – SKGA (koncept)', COURSES),
    ('asociacia.html', 'asociacia.html', 'Asociácia – SKGA (koncept)', ASSOC),
]

for name, active, title, body in PAGES:
    cur = lambda href: ' aria-current="page"' if href == active else ''
    nav = '\n      '.join('<a href="%s"%s>%s</a>' % (h, cur(h), t) for h, t in NAV)
    tabs = '\n  '.join('<a href="%s"%s><svg viewBox="0 0 24 24" aria-hidden="true">%s</svg>%s</a>' % (h, cur(h), i, t) for h, t, i in TABS)
    html = (HEAD + body + FOOT).replace('@@TITLE@@', title).replace('@@NAV@@', nav).replace('@@TABS@@', tabs).replace('@@MARK@@', MARK).replace('@@V@@', V)
    html = html.replace('@@DESC@@', 'Koncept nového webu Slovenskej golfovej asociácie s ukážkovými dátami.')
    assert '@@' not in html, name
    with open(os.path.join(HERE, name), 'w', encoding='utf-8') as f:
        f.write(html)
    print('wrote', name)
