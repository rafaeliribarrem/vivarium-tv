// Samsung (TizenBrew) adapter: gives the shared script what webOS gives it.
// Back (10009) = history.back(); PalmSystem.platformBack() = exit; CH up/down (427/428) = PageUp/PageDown.
(function () {
  'use strict';
  if (location.hostname !== 'vivarium.st' || window.__vivTizen) return;
  window.__vivTizen = true;
  function exit() {
    try { tizen.application.getCurrentApplication().exit(); return; } catch (e) {}
    try { window.close(); } catch (e) {}
  }
  if (!window.PalmSystem) window.PalmSystem = { platformBack: exit };
  window.addEventListener('keydown', function (e) {
    var k = e.keyCode;
    if (k === 10009) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (history.length > 1) history.back(); else exit();
    } else if (k === 427 || k === 428) {
      e.preventDefault(); e.stopImmediatePropagation();
      var ev = new KeyboardEvent('keydown', { bubbles: true, cancelable: true });
      Object.defineProperty(ev, 'keyCode', { get: function () { return k === 427 ? 33 : 34; } });
      (document.activeElement || document.body || document.documentElement).dispatchEvent(ev);
    }
  }, true);
})();
// TV tweaks for Vivarium on webOS. Loaded by the webOS app manager into every page of this app.
(function () {
  'use strict';
  if (location.hostname !== 'vivarium.st' || window.__rafaLoaded) return;
  window.__rafaLoaded = true;

  // 0. The site's home page is far too heavy for this TV (thousands of elements, 9000 CSS rules,
  //    1-3 s per key press). On "/" we stop the site from loading and draw our own light home screen,
  //    which opens titles straight in the site's player. "/?full=1" still opens the site's own home.
  if (location.pathname === '/' && !/[?&]full=1/.test(location.search)) {
    window.stop();
    runLauncher();
    return;
  }

  // 1. Block Microsoft Clarity (session recorder): it observes every DOM change and costs CPU/RAM on the TV.
  var blocked = /clarity\.ms/i;
  window.clarity = function () {};
  function guard(original) {
    return function (node) {
      if (node && node.tagName === 'SCRIPT' && blocked.test(node.src || '')) return node;
      return original.apply(this, arguments);
    };
  }
  Node.prototype.appendChild = guard(Node.prototype.appendChild);
  Node.prototype.insertBefore = guard(Node.prototype.insertBefore);

  // 1b. Smaller TMDB images and lazy loading: the site requests images larger than it draws them,
  //     which costs decode time and RAM on a 2 GB TV.
  var SIZES = { w500: 'w342', w1280: 'w780', original: 'w780' };
  function shrink(url) {
    if (typeof url !== 'string') return url;
    return url.replace(/\/img\/(w500|w1280|original)\//g, function (m, size) { return '/img/' + SIZES[size] + '/'; });
  }
  var setAttr = Element.prototype.setAttribute;
  function prepImage(img) {
    if (!img.hasAttribute('loading')) setAttr.call(img, 'loading', 'lazy');
    setAttr.call(img, 'decoding', 'async');
  }
  var srcDesc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  Object.defineProperty(HTMLImageElement.prototype, 'src', {
    configurable: true,
    enumerable: srcDesc.enumerable,
    get: srcDesc.get,
    set: function (value) { prepImage(this); srcDesc.set.call(this, shrink(value)); }
  });
  Element.prototype.setAttribute = function (name, value) {
    if (this.tagName === 'IMG') {
      if (name === 'src') { prepImage(this); value = shrink(value); }
      else if (name === 'srcset') value = shrink(String(value));
    }
    return setAttr.call(this, name, value);
  };

  // 2. Our CSS: lighter rendering + hide the top bar while the player controls are hidden.
  var css = [
    // Lighter rendering: near-instant transitions, no shadows or ambient background layers.
    '*,*::before,*::after{transition-duration:.01s!important;transition-delay:0s!important;box-shadow:none!important;text-shadow:none!important}',
    '.moodMask{display:none!important}',
    'html{scroll-behavior:auto!important}',
    // Home page: blurred hero backdrops, gradient masks, drop-shadow filters and endless skeleton shimmers.
    '[class*="__groundImg"]{filter:brightness(.42)!important}',
    '[class*="__groundImg"]:not([class*="__groundOn"]){display:none!important}',
    '[class*="__row"],[class*="__backdropWrap"],[class*="__ground"]{-webkit-mask-image:none!important;mask-image:none!important}',
    '[class*="__logo"],[class*="__title"]{filter:none!important}',
    '[class*="__skel"]{animation:none!important}',
    // Toggled by script below (a :has() rule here would slow down every focus change).
    'html.rafa-hidetop header[class*="__topbar"]{opacity:0!important;pointer-events:none!important}'
  ].join('\n');

  function ensureStyle() {
    if (document.getElementById('rafa-tv')) return;
    var parent = document.head || document.documentElement;
    if (!parent) return;
    var style = document.createElement('style');
    style.id = 'rafa-tv';
    style.textContent = css;
    parent.appendChild(style);
  }

  // 3. The site's CSS has rules like `X:has(:focus-visible)`. On this TV each focus change then
  //    restyles the whole page (1-3 s per key press). `X:focus-within` looks the same and is cheap.
  function rewriteSelector(sel) {
    var out = '', i = 0;
    for (;;) {
      var j = sel.indexOf(':has(', i);
      if (j < 0) { out += sel.slice(i); break; }
      var depth = 0, k = j + 4;
      for (; k < sel.length; k++) {
        if (sel[k] === '(') depth++;
        else if (sel[k] === ')' && --depth === 0) break;
      }
      var inner = sel.slice(j + 5, k);
      out += sel.slice(i, j) + (/:focus/.test(inner) ? ':focus-within' : sel.slice(j, k + 1));
      i = k + 1;
    }
    return out;
  }

  function fixRules(list) {
    for (var i = list.length - 1; i >= 0; i--) {
      var rule = list[i];
      if (rule.cssRules && !rule.selectorText) { fixRules(rule.cssRules); continue; }
      var sel = rule.selectorText;
      if (!sel || sel.indexOf(':has(') < 0) continue;
      var next = rewriteSelector(sel);
      if (next === sel) continue;
      rule.selectorText = next;
      if (rule.selectorText === sel) {
        // Fallback when selectorText is read-only: replace the rule.
        var parent = rule.parentRule || rule.parentStyleSheet;
        try { parent.insertRule(next + '{' + rule.style.cssText + '}', i + 1); parent.deleteRule(i); } catch (e) {}
      }
    }
  }

  var done = new WeakSet();
  function fixSheets() {
    var sheets = document.styleSheets;
    for (var i = 0; i < sheets.length; i++) {
      var sheet = sheets[i];
      if (done.has(sheet) || (sheet.ownerNode && sheet.ownerNode.id === 'rafa-tv')) continue;
      var rules;
      try { rules = sheet.cssRules; } catch (e) { continue; } // not loaded yet or cross-origin
      if (!rules || !rules.length) continue;
      fixRules(rules);
      done.add(sheet);
    }
  }

  // 4. Hide the top bar (Back button) while a video plays with hidden controls.
  function updatePlayer() {
    var player = document.querySelector('[class*="VideoPlayer-module"][class*="__player"]');
    var hide = !!player && String(player.className).indexOf('__showCtrl') < 0;
    document.documentElement.classList.toggle('rafa-hidetop', hide);
  }

  // 5. Player seeking. The site's Left/Right handling treats quick presses as a held key and starts a
  //    runaway fast-forward that only OK stops, and every press triggers its own ~0.5 s seek on this TV.
  //    We take over Left/Right on the seek bar: presses add up and the video seeks once.
  (function () {
    if (window.__rafaSeek) return;
    window.__rafaSeek = true;
    var STEP = 10, SETTLE = 450;
    var pending = 0, timer = null, base = 0, repeats = 0, badge = null, badgeTimer = null;

    function player() { return document.querySelector('[class*="VideoPlayer-module"][class*="__player"]'); }
    function onSeekBar(p) {
      var a = document.activeElement;
      if (!a || a === document.body) return true;
      if (p.contains(a) && (a.getAttribute('aria-label') === 'Seek' || a === p)) return true;
      return false;
    }
    function fmt(s) {
      var sign = s < 0 ? '-' : '+'; s = Math.abs(s);
      return sign + (s >= 60 ? Math.floor(s / 60) + 'min ' + (s % 60 ? s % 60 + 's' : '') : s + 's');
    }
    function show(text) {
      if (!badge) {
        badge = document.createElement('div');
        badge.style.cssText = 'position:fixed;top:8%;left:50%;transform:translateX(-50%);z-index:2147483647;' +
          'background:rgba(0,0,0,.75);color:#fff;font:600 28px/1 system-ui,sans-serif;padding:14px 26px;border-radius:40px;pointer-events:none';
      }
      if (!badge.isConnected) document.documentElement.appendChild(badge);
      badge.textContent = text;
      badge.style.display = 'block';
      clearTimeout(badgeTimer);
      badgeTimer = setTimeout(function () { badge.style.display = 'none'; }, 1200);
    }
    function wake(p) {
      // A mouse move over the player shows its controls without triggering any action.
      var r = p.getBoundingClientRect();
      p.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: r.width / 2, clientY: r.height / 2 }));
    }
    function commit(video) {
      timer = null;
      if (!pending) return;
      var target = Math.max(0, Math.min(base + pending, (video.duration || Infinity) - 2));
      pending = 0; repeats = 0;
      video.currentTime = target;
    }

    window.addEventListener('keydown', function (e) {
      var dir = e.keyCode === 39 ? 1 : e.keyCode === 37 ? -1 : 0;
      if (!dir) return;
      var p = player(), video = p && p.querySelector('video');
      if (!video || !onSeekBar(p)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!pending && !timer) base = video.currentTime;
      repeats = e.repeat ? repeats + 1 : 0;
      // Holding the key speeds up: 10 s, then 20 s, then 30 s per repeat.
      var step = repeats > 30 ? 30 : repeats > 12 ? 20 : STEP;
      pending += dir * step;
      show(fmt(pending));
      wake(p);
      clearTimeout(timer);
      timer = setTimeout(function () { commit(video); }, e.repeat ? SETTLE * 2 : SETTLE);
    }, true);

    window.addEventListener('keyup', function (e) {
      if (e.keyCode !== 39 && e.keyCode !== 37) return;
      var p = player();
      if (p && p.querySelector('video') && onSeekBar(p)) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
  })();

  function tick() { ensureStyle(); fixSheets(); }
  tick();
  document.addEventListener('DOMContentLoaded', tick);
  window.addEventListener('load', tick);
  // Stylesheets are added as the single-page app navigates; catch them as they load.
  document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'LINK') fixSheets(); }, true);
  // The root element may not exist yet this early: watch it once it does.
  (function watchRoot() {
    if (!document.documentElement) { setTimeout(watchRoot, 50); return; }
    new MutationObserver(tick).observe(document.documentElement, { childList: true, subtree: false });
  })();
  setInterval(tick, 1500);
  setInterval(updatePlayer, 400);



  // ---------------------------------------------------------------------------------------------
  // Light app screens (home, movies, series, services, search, details, episodes) built from TMDB,
  // the same catalog the site uses. Only the player is the site's own page.
  function runLauncher() {
    var KEY = '1166badd8fe4648ccee775ca7d20df89'.split('').reverse().join('');
    var API = 'https://api.themoviedb.org/3';
    var IMG = 'https://image.tmdb.org/t/p/';
    var CW = 180, GAP = 24, RH = 372, LEFT = 96, VIEW_W = 1920 - LEFT * 2, EP_H = 92;
    var CACHE_KEY = 'rafa_lite_v2', NAV_KEY = 'rafa_lite_nav', CACHE_TTL = 6 * 3600e3;
    var LIST_KEY = 'rafa_lite_list', RECENT_KEY = 'rafa_lite_recent', PERS_KEY = 'rafa_lite_pers';
    var GENRES = { 28: 'Ação', 12: 'Aventura', 16: 'Animação', 35: 'Comédia', 80: 'Crime', 99: 'Documentário',
      18: 'Drama', 10751: 'Família', 14: 'Fantasia', 36: 'História', 27: 'Terror', 10402: 'Música', 9648: 'Mistério',
      10749: 'Romance', 878: 'Ficção científica', 53: 'Suspense', 10752: 'Guerra', 37: 'Faroeste', 10759: 'Ação e aventura',
      10765: 'Sci-fi e fantasia', 10768: 'Guerra e política', 10764: 'Reality', 10762: 'Infantil', 10766: 'Novela',
      10763: 'Notícias', 10767: 'Talk show', 10770: 'Filme de TV' };
    var POP = 'sort_by=popularity.desc&vote_count.gte=20';
    function dm(q) { return { path: '/discover/movie', q: POP + '&' + q, kind: 'movie' }; }
    function dt(q) { return { path: '/discover/tv', q: POP + '&' + q, kind: 'tv' }; }
    function prov(id) { return 'watch_region=BR&with_watch_providers=' + id; }
    var SERVICES = [[8, 'Netflix'], [119, 'Prime Video'], [337, 'Disney+'], [1899, 'Max'], [350, 'Apple TV+'],
      [307, 'Globoplay'], [531, 'Paramount+'], [283, 'Crunchyroll']];
    // Each tab is a list of rows: [id, title, source]. Sources "continue", "top", "list" and "new" are local
    // lists; the Início rows are built by homeDefs() because some depend on what you watched.
    var HOME = {
      trend: ['trend', 'Em alta hoje', { path: '/trending/all/day' }],
      np: ['np', 'Lançamentos', { path: '/movie/now_playing', q: 'region=BR', kind: 'movie' }],
      pm: ['pm', 'Filmes populares', { path: '/movie/popular', q: 'region=BR', kind: 'movie' }],
      ps: ['ps', 'Séries populares', { path: '/tv/popular', kind: 'tv' }],
      bm: ['bm', 'Filmes nacionais', dm('with_origin_country=BR')],
      bs: ['bs', 'Séries nacionais', dt('with_origin_country=BR')]
    };
    // "Tema do dia": two themed rows a day, like the site's own. Natal only in December, and then always.
    function kw(id, kind) {
      return { path: '/discover/' + (kind || 'movie'), q: 'sort_by=popularity.desc&vote_count.gte=' + (kind ? 30 : 100) + '&with_keywords=' + id, kind: kind || 'movie' };
    }
    function decade(y) {
      return { path: '/discover/movie', q: 'sort_by=popularity.desc&vote_count.gte=300&primary_release_date.gte=' + y + '-01-01&primary_release_date.lte=' + (y + 9) + '-12-31', kind: 'movie' };
    }
    var XMAS = ['natal', 'Filmes de Natal', kw(207317)];
    var THEMES = [
      ['tempo', 'Viagem no tempo', kw(4379)], ['vinganca', 'Vingança', kw(9748)], ['sitcom', 'Sitcoms', kw(193171, 'tv')],
      ['80s', 'Filmes dos anos 80', decade(1980)], ['90s', 'Filmes dos anos 90', decade(1990)], ['assalto', 'Assaltos', kw(10051)],
      ['zumbi', 'Zumbis', kw(12377)], ['heroi', 'Super-heróis', kw(9715)], ['real', 'Baseados em fatos reais', kw(9672)],
      ['espaco', 'No espaço', kw(9882)], ['serial', 'Serial killers', kw(10714)], ['distopia', 'Distopias', kw(4565)],
      ['sobrev', 'Sobrevivência', kw(10349)], ['luta', 'Artes marciais', kw(779)], ['estrada', 'Pé na estrada', kw(7312)],
      ['dino', 'Dinossauros', kw(12616)], ['ia', 'Inteligência artificial', kw(310)], ['espiao', 'Espiões', kw(470)],
      ['vampiro', 'Vampiros', kw(3133)], ['casa', 'Casas mal-assombradas', kw(3358)], ['apocal', 'Pós-apocalipse', kw(4458)],
      ['alien', 'Invasão alienígena', kw(14909)], ['mafia', 'Máfia', kw(10391)], ['crescer', 'Amadurecimento', kw(10683)],
      ['esporte', 'Esportes', kw(6075)]
    ];
    function themesOfDay() {
      var now = new Date(), day = Math.floor((now.getTime() - now.getTimezoneOffset() * 60e3) / 86400e3), n = THEMES.length;
      var a = THEMES[day % n], b = THEMES[(day * 7 + 3) % n];
      if (b === a) b = THEMES[(day + 1) % n];
      return now.getMonth() === 11 ? [XMAS, a] : [a, b];
    }
    var TABS = {
      home: [],
      movies: [
        ['m-pop', 'Populares', { path: '/movie/popular', q: 'region=BR', kind: 'movie' }],
        ['m-now', 'Nos cinemas', { path: '/movie/now_playing', q: 'region=BR', kind: 'movie' }],
        ['m-up', 'Em breve', { path: '/movie/upcoming', q: 'region=BR', kind: 'movie' }],
        ['m-top', 'Mais bem avaliados', { path: '/movie/top_rated', kind: 'movie' }],
        ['m-anime', 'Animes', dm('with_genres=16&with_original_language=ja')],
        ['m-28', 'Ação', dm('with_genres=28')], ['m-35', 'Comédia', dm('with_genres=35')],
        ['m-27', 'Terror', dm('with_genres=27')], ['m-878', 'Ficção científica', dm('with_genres=878')],
        ['m-53', 'Suspense', dm('with_genres=53')], ['m-18', 'Drama', dm('with_genres=18')],
        ['m-10749', 'Romance', dm('with_genres=10749')], ['m-16', 'Animação', dm('with_genres=16')],
        ['m-10751', 'Família', dm('with_genres=10751')], ['m-80', 'Crime', dm('with_genres=80')],
        ['m-99', 'Documentário', dm('with_genres=99')], ['m-br', 'Nacionais', dm('with_origin_country=BR')]
      ],
      series: [
        ['s-pop', 'Populares', { path: '/tv/popular', kind: 'tv' }],
        ['s-air', 'No ar', { path: '/tv/on_the_air', kind: 'tv' }],
        ['s-top', 'Mais bem avaliadas', { path: '/tv/top_rated', kind: 'tv' }],
        ['s-anime', 'Animes', dt('with_genres=16&with_original_language=ja')],
        ['s-asia', 'Dramas asiáticos', dt('with_genres=18&without_genres=16&with_origin_country=KR%7CJP%7CCN%7CTW%7CTH')],
        ['s-10759', 'Ação e aventura', dt('with_genres=10759')], ['s-35', 'Comédia', dt('with_genres=35')],
        ['s-18', 'Drama', dt('with_genres=18')], ['s-80', 'Crime', dt('with_genres=80')],
        ['s-10765', 'Sci-fi e fantasia', dt('with_genres=10765')], ['s-9648', 'Mistério', dt('with_genres=9648')],
        ['s-16', 'Animação', dt('with_genres=16')], ['s-10764', 'Reality', dt('with_genres=10764')],
        ['s-99', 'Documentário', dt('with_genres=99')], ['s-10762', 'Infantil', dt('with_genres=10762')],
        ['s-br', 'Nacionais', dt('with_origin_country=BR')]
      ],
      services: [],
      explore: []
    };
    SERVICES.forEach(function (s) {
      TABS.services.push(['v' + s[0] + 's', s[1] + ' · Séries', dt(prov(s[0]))]);
      TABS.services.push(['v' + s[0] + 'm', s[1] + ' · Filmes', dm(prov(s[0]))]);
    });
    var TAB_BTNS = [['search', 'Buscar'], ['home', 'Início'], ['movies', 'Filmes'], ['series', 'Séries'],
      ['services', 'Serviços'], ['explore', 'Explorar'], ['full', 'Site completo']];
    var MOVIE_GENRES = [28, 12, 16, 35, 80, 99, 18, 10751, 14, 36, 27, 10402, 9648, 10749, 878, 53, 10752, 37, 10770];
    var TV_GENRES = [10759, 16, 35, 80, 99, 18, 10751, 10762, 9648, 10763, 10764, 10765, 10766, 10767, 10768, 37];
    var SORTS = [['popularity.desc', 'Populares'], ['vote_average.desc', 'Mais bem avaliados'], ['date.desc', 'Mais recentes'], ['vote_count.desc', 'Mais votados']];

    var STYLE = [
      'html,body{margin:0;height:100%;background:#0b0f17;color:#fff;overflow:hidden}',
      'body{font-family:"LG Smart UI",Roboto,"Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased;cursor:default}',
      '#lt{position:fixed;left:0;top:0;width:1920px;height:1080px;overflow:hidden}',
      '#lt-bg{position:absolute;right:0;top:0;width:1340px;height:754px}',
      '#lt-bg img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s;will-change:opacity}',
      '#lt-bg img.on{opacity:.6}',
      '#lt-shade{position:absolute;left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#0b0f17 28%,rgba(11,15,23,.75) 48%,rgba(11,15,23,0) 75%),linear-gradient(0deg,#0b0f17 34%,rgba(11,15,23,0) 62%),linear-gradient(180deg,rgba(11,15,23,.7) 0,rgba(11,15,23,0) 140px)}',
      '#lt-top{position:absolute;left:96px;right:96px;top:36px;height:64px;display:flex;align-items:center;gap:12px}',
      '#lt-brand{font-size:34px;font-weight:700;margin-right:auto;letter-spacing:.5px}',
      '.bt{font-size:25px;line-height:34px;border-radius:32px;padding:12px 26px;color:#c9d1e0}',
      '.bt.sel{color:#fff;background:rgba(255,255,255,.14)}',
      '.bt.f{background:#fff;color:#0b0f17}',
      '#lt-hero{position:absolute;left:96px;top:150px;width:900px;height:250px;overflow:hidden}',
      '#lt-hero h1{font-size:52px;line-height:62px;margin:0 0 8px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#lt-meta,#lt-psub{font-size:24px;line-height:32px;color:#c9d1e0;margin-bottom:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#lt-desc,#lt-pdesc{font-size:24px;line-height:34px;color:#dfe5ef;margin:0;max-height:102px;overflow:hidden}',
      '#lt-q{display:none;position:absolute;left:96px;top:150px;width:1100px;box-sizing:border-box;font:inherit;font-size:38px;padding:16px 28px;border-radius:16px;border:3px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;outline:none}',
      '#lt-q.f{border-color:#fff}',
      '#lt-msg{position:absolute;left:96px;top:290px;font-size:28px;color:#c9d1e0}',
      '#lt.search #lt-q{display:block}',
      '#lt.search #lt-hero{top:262px;height:110px}',
      '#lt.search #lt-desc{display:none}',
      '#lt-filters{display:none;position:absolute;left:96px;right:96px;top:140px;gap:14px}',
      '#lt.explore #lt-filters{display:flex}',
      '#lt.explore #lt-hero{top:262px;height:150px}',
      '#lt.explore #lt-desc{max-height:68px}',
      '#lt-filters .chip{padding:12px 20px;font-size:23px}',
      '#lt-filters .chip span{color:#9aa6bb;margin-right:8px}',
      '#lt-filters .chip.f span{color:#3a4458}',
      '#lt-pick{position:fixed;left:0;top:0;width:1920px;height:1080px;background:rgba(11,15,23,.92);display:none;z-index:6}',
      '#lt-pick.on{display:block}',
      '#lt-pick h2{position:absolute;left:660px;top:60px;margin:0;font-size:36px}',
      '#lt-pwin{position:absolute;left:660px;top:130px;width:600px;height:880px;overflow:hidden}',
      '#lt-plist{transition:transform .2s ease-out;will-change:transform}',
      '#lt-plist .epi.sel{color:#7cecd6}',
      '#lt-plist .epi.sel.f{color:#0b0f17;font-weight:700}',
      '#lt-rows{position:absolute;left:0;top:430px;width:1920px;height:650px;overflow:hidden}',
      '#lt-inner{will-change:transform;transition:transform .2s ease-out}',
      '.row{height:' + RH + 'px}',
      '.row h2{margin:0 0 16px ' + LEFT + 'px;font-size:30px;font-weight:600;height:40px;line-height:40px}',
      '.track{display:flex;padding-left:' + LEFT + 'px;will-change:transform;transition:transform .2s ease-out}',
      '.c{flex:0 0 ' + CW + 'px;width:' + CW + 'px;height:270px;margin-right:' + GAP + 'px;border-radius:10px;overflow:hidden;background:#1a2130;position:relative;transition:transform .15s ease-out}',
      '.c img{width:100%;height:100%;object-fit:cover;display:block}',
      '.c.f{transform:scale(1.08);outline:4px solid #fff;outline-offset:2px;z-index:1}',
      '.c .nm{position:absolute;left:12px;right:12px;top:16px;font-size:22px;line-height:28px;color:#dfe5ef}',
      '.c .ep{position:absolute;left:8px;top:8px;background:rgba(0,0,0,.78);font-size:20px;padding:3px 10px;border-radius:6px}',
      '.c .pb{position:absolute;left:10px;right:10px;bottom:10px;height:6px;background:rgba(255,255,255,.3);border-radius:3px;overflow:hidden}',
      '.c .pb i{display:block;height:100%;background:#7cecd6}',
      '.c .wk{position:absolute;right:8px;top:8px;width:36px;height:36px;line-height:36px;text-align:center;border-radius:18px;background:rgba(0,0,0,.78);color:#7cecd6;font-size:22px}',
      '.row h2 .cap{color:#9aa6bb;font-weight:400;margin-left:16px}',
      '#lt-load{position:fixed;left:0;top:0;width:1920px;height:1080px;background:rgba(11,15,23,.88);display:none;align-items:center;justify-content:center;font-size:40px;z-index:5}',
      '#lt-load.on{display:flex}',
      '#lt-panel{position:fixed;left:0;top:0;width:1920px;height:1080px;background:#0b0f17;display:none;z-index:4;overflow:hidden}',
      '#lt-panel.on{display:block}',
      '#lt-pbg{position:absolute;right:0;top:0;width:1340px;height:754px;object-fit:cover;opacity:.4}',
      '#lt-pshade{position:absolute;left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#0b0f17 30%,rgba(11,15,23,0) 80%),linear-gradient(0deg,#0b0f17 30%,rgba(11,15,23,0) 70%)}',
      '#lt-pbody{position:absolute;left:0;right:0;top:56px;bottom:0;overflow:hidden}',
      '#lt-pscroll{padding:0 96px;transition:transform .2s ease-out;will-change:transform}',
      '#lt-pphoto{float:right;width:200px;height:300px;object-fit:cover;border-radius:12px;margin-left:48px;display:none}',
      '#lt-prows{margin:34px -96px 0;clear:both}',
      '#lt-pbody h1{font-size:50px;line-height:60px;margin:0 0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:1200px}',
      '#lt-pdesc{max-width:1000px;margin-bottom:26px}',
      '.prow{display:flex;gap:16px;height:60px;white-space:nowrap}',
      '#lt-pbtns{margin-bottom:22px}',
      '#lt-sw{overflow:hidden;height:64px}',
      '#lt-seasons{transition:transform .2s ease-out}',
      '.chip{flex:0 0 auto;font-size:25px;line-height:36px;padding:12px 26px;border-radius:30px;background:rgba(255,255,255,.12)}',
      '.chip.sel{background:rgba(255,255,255,.3)}',
      '.chip.f{background:#fff;color:#0b0f17}',
      '#lt-eps{position:relative;height:' + (6 * EP_H) + 'px;overflow:hidden;margin-top:14px}',
      '#lt-eplist{transition:transform .2s ease-out;will-change:transform}',
      '.epi{height:' + EP_H + 'px;display:flex;align-items:center;gap:24px;padding:0 24px;border-radius:12px;font-size:28px;box-sizing:border-box}',
      '.epi .n{width:70px;color:#9aa6bb;font-size:26px}',
      '.epi .t{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.epi .d{color:#9aa6bb;font-size:22px}',
      '.epi .w{color:#7cecd6;font-size:24px;width:30px}',
      '.epi.f{background:#fff;color:#0b0f17}',
      '.epi.f .n,.epi.f .d{color:#3a4458}',
      '.epi.f .w{color:#0a8a72}'
    ].join('\n');

    // --- helpers -------------------------------------------------------------------------------
    function el(tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    }
    function readJSON(key, store) {
      try { return JSON.parse((store || localStorage).getItem(key)); } catch (e) { return null; }
    }
    function slug(t) {
      return String(t || 'x').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
    }
    function tm(path, q) {
      return fetch(API + path + '?language=pt-BR&api_key=' + KEY + (q ? '&' + q : ''))
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    }
    // Same request, same answer for this visit: going back to a page doesn't wait for the network again.
    var memo = {};
    function tmc(path, q) {
      var k = path + '?' + (q || '');
      return memo[k] || (memo[k] = tm(path, q).catch(function (e) { delete memo[k]; throw e; }));
    }
    function itemKey(it) { return it.kind + ':' + it.tmdb; }
    function clock(s) {
      s = Math.floor(s); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
      return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (x < 10 ? '0' : '') + x;
    }

    // --- data ----------------------------------------------------------------------------------
    function fromTmdb(t, kind) {
      kind = kind || t.media_type;
      if (!t || (kind !== 'movie' && kind !== 'tv')) return null;
      var genres = (t.genre_ids || t.genres || []).map(function (g) {
        return g && typeof g === 'object' ? g.name || GENRES[g.id] : GENRES[g];
      }).filter(Boolean).slice(0, 3);
      return {
        kind: kind, tmdb: t.id, title: t.title || t.name || '',
        year: String(t.release_date || t.first_air_date || '').slice(0, 4),
        rating: t.vote_average ? Number(t.vote_average).toFixed(1) : '', genres: genres,
        overview: String(t.overview || '').slice(0, 400),
        poster: t.poster_path ? IMG + 'w342' + t.poster_path : '',
        backdrop: t.backdrop_path ? IMG + 'w1280' + t.backdrop_path : ''
      };
    }
    function progressOf(kind, tmdb) {
      return (readJSON('vivarium_progress') || {})[kind + '-' + tmdb] || null;
    }
    // Last episode opened for a series: the site keeps it in "vivarium_watched" as {"tv-ID": {"S-E": time}}.
    function watchedOf(tmdb) { return (readJSON('vivarium_watched') || {})['tv-' + tmdb] || {}; }
    function lastEpisode(tmdb) {
      var p = progressOf('tv', tmdb);
      if (p && p.season) return { season: p.season, episode: p.episode };
      var w = watchedOf(tmdb), best = null, bestAt = 0;
      for (var k in w) if (w[k] > bestAt) { bestAt = w[k]; best = k; }
      var m = best && /^(\d+)-(\d+)$/.exec(best);
      return m ? { season: +m[1], episode: +m[2] } : null;
    }
    function continueItems() {
      var hist = readJSON('vivarium_history') || [], out = [];
      hist.slice().sort(function (a, b) { return (b.at || 0) - (a.at || 0); }).forEach(function (h) {
        var it = fromTmdb(h, h.media_type);
        if (!it) return;
        var p = it.kind === 'movie' ? progressOf('movie', it.tmdb) : null;
        if (p && p.duration) {
          if (p.time / p.duration > 0.95) return; // already finished
          it.progress = Math.max(0.03, p.time / p.duration);
        }
        var last = it.kind === 'tv' ? lastEpisode(it.tmdb) : null;
        if (last) { it.season = last.season; it.episode = last.episode; }
        it.resume = true;
        out.push(it);
      });
      return out.slice(0, 20);
    }
    function topItems() {
      var top = readJSON('viv_tophere');
      if (!top || !top.items || Date.now() - (top.t || 0) > 3 * 86400e3) return [];
      return top.items.map(function (t) { return fromTmdb(t, t.media_type); }).filter(Boolean).slice(0, 10);
    }

    // People (search results, Elenco, a person's page) are cards too, with kind "person".
    var DEPT = { Acting: 'Atuação', Directing: 'Direção', Writing: 'Roteiro', Production: 'Produção', Creator: 'Criação' };
    function personItem(p, role) {
      return { kind: 'person', tmdb: p.id, title: p.name || '', role: role || DEPT[p.known_for_department] || '',
        poster: p.profile_path ? IMG + 'w185' + p.profile_path : '', overview: '', genres: [], backdrop: '' };
    }
    // A person's titles, best known first: acting and directing together, without talk shows, news,
    // appearances as themselves or one-off guest roles in a series.
    var NOT_WORK = /\b(self|himself|herself|themselves|ele mesmo|ela mesma|host|apresentador|apresentadora)\b/i;
    function personTitles(j) {
      var seen = {}, out = [];
      function add(c, minEps) {
        var g = c.genre_ids || [];
        if (g.indexOf(10767) >= 0 || g.indexOf(10763) >= 0) return;
        if (c.media_type === 'tv' && (c.episode_count || 0) < minEps) return;
        var it = fromTmdb(c, c.media_type);
        if (!it || !it.poster || seen[itemKey(it)]) return;
        seen[itemKey(it)] = 1;
        it.pop = c.popularity || 0;
        out.push(it);
      }
      (j.cast || []).forEach(function (c) { if (!NOT_WORK.test(c.character || '')) add(c, 3); });
      (j.crew || []).forEach(function (c) { if (c.job === 'Director') add(c, 3); else if (c.job === 'Creator') add(c, 0); });
      return out.sort(function (a, b) { return b.pop - a.pop; });
    }

    // "Assistir" means pressing play, even without finishing: anything in the site's history, progress or episode marks.
    function watchedSet() {
      var s = {};
      (readJSON('vivarium_history') || []).forEach(function (h) {
        if (h && h.id && (h.media_type === 'movie' || h.media_type === 'tv')) s[h.media_type + ':' + h.id] = 1;
      });
      var p = readJSON('vivarium_progress') || {}, w = readJSON('vivarium_watched') || {};
      Object.keys(p).concat(Object.keys(w)).forEach(function (k) {
        var m = /^(movie|tv)-(\d+)$/.exec(k);
        if (m) s[m[1] + ':' + m[2]] = 1;
      });
      return s;
    }
    var SEEN = {};

    // Minha lista and Abertos recentemente live only in this TV (the site keeps no list).
    function keepItem(it) {
      return { kind: it.kind, tmdb: it.tmdb, title: it.title, year: it.year, rating: it.rating, genres: it.genres,
        overview: String(it.overview || '').slice(0, 300), poster: it.poster, backdrop: it.backdrop, at: Date.now() };
    }
    function writeJSON(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
    function finished(it, prog) {
      var p = it.kind === 'movie' && (prog || readJSON('vivarium_progress') || {})['movie-' + it.tmdb];
      return !!(p && p.duration && p.time / p.duration > 0.95);
    }
    // Newest first; a movie you finished leaves the list by itself.
    function listItems() {
      var l = readJSON(LIST_KEY) || [], prog = readJSON('vivarium_progress') || {};
      var kept = l.filter(function (it) { return !finished(it, prog); });
      if (kept.length !== l.length) writeJSON(LIST_KEY, kept);
      return kept.slice().sort(function (a, b) { return b.at - a.at; });
    }
    function inList(it) { return (readJSON(LIST_KEY) || []).some(function (x) { return itemKey(x) === itemKey(it); }); }
    function toggleList(it) {
      var k = itemKey(it), l = readJSON(LIST_KEY) || [], had = l.some(function (x) { return itemKey(x) === k; });
      l = l.filter(function (x) { return itemKey(x) !== k; });
      if (!had) l.push(keepItem(it));
      writeJSON(LIST_KEY, l.slice(-200));
      return !had;
    }
    function pushRecent(it) {
      var l = (readJSON(RECENT_KEY) || []).filter(function (x) { return itemKey(x) !== itemKey(it); });
      l.unshift(keepItem(it));
      writeJSON(RECENT_KEY, l.slice(0, 20));
    }
    function recentItems() { return readJSON(RECENT_KEY) || []; }

    // --- personal rows: Porque você assistiu, Mais de (pessoa), Novos episódios ---------------------------
    function histList() {
      var seen = {}, out = [];
      (readJSON('vivarium_history') || []).slice().sort(function (a, b) { return (b.at || 0) - (a.at || 0); }).forEach(function (h) {
        var kind = h && (h.media_type === 'tv' || h.media_type === 'movie') ? h.media_type : null;
        if (!kind || !h.id || seen[kind + h.id]) return;
        seen[kind + h.id] = 1;
        out.push({ kind: kind, tmdb: h.id, title: h.title || h.name || '' });
      });
      return out;
    }
    // Per series: when you last watched it and the furthest episode you opened.
    function seriesWatch() {
      var w = readJSON('vivarium_watched') || {}, out = {};
      Object.keys(w).forEach(function (k) {
        var m = /^tv-(\d+)$/.exec(k);
        if (!m) return;
        var o = { at: 0, s: 0, e: 0 };
        for (var se in w[k]) {
          var x = /^(\d+)-(\d+)$/.exec(se);
          if (w[k][se] > o.at) o.at = w[k][se];
          if (x && (+x[1] > o.s || (+x[1] === o.s && +x[2] > o.e))) { o.s = +x[1]; o.e = +x[2]; }
        }
        out[m[1]] = o;
      });
      return out;
    }
    function persSig() {
      var sw = seriesWatch(), last = 0;
      for (var id in sw) if (sw[id].at > last) last = sw[id].at;
      return histList().slice(0, 8).map(function (h) { return h.kind + h.tmdb; }).join(',') + '|' + last;
    }
    var pers = readJSON(PERS_KEY);
    function persFresh() { return !!(pers && pers.sig === persSig() && Date.now() - pers.t < CACHE_TTL); }
    function newEpisodeItems() { return (pers && pers.newEps) || []; }

    function computePersonal() {
      var hist = histList(), sw = seriesWatch(), sig = persSig(), list = hist.slice(0, 8);
      Object.keys(sw).sort(function (a, b) { return sw[b].at - sw[a].at; }).slice(0, 6).forEach(function (id) {
        if (!list.some(function (h) { return h.kind === 'tv' && String(h.tmdb) === id; })) list.push({ kind: 'tv', tmdb: +id, title: '', extra: true });
      });
      return Promise.all(list.map(function (h) {
        return tmc('/' + h.kind + '/' + h.tmdb, 'append_to_response=credits').then(function (d) { return { h: h, d: d }; }, function () { return null; });
      })).then(function (res) {
        res = res.filter(Boolean);
        var out = { t: Date.now(), sig: sig, bya: [], person: null, newEps: [] }, fams = {}, count = {}, names = {}, first = {}, n = 0;
        res.forEach(function (x) {
          if (x.h.extra) return;
          // Porque você assistiu: the 2 latest different titles; two movies of one franchise count as one.
          var fam = x.d.belongs_to_collection ? 'c' + x.d.belongs_to_collection.id : x.h.kind + x.h.tmdb;
          if (out.bya.length < 2 && !fams[fam]) {
            fams[fam] = 1;
            out.bya.push({ kind: x.h.kind, tmdb: x.h.tmdb, title: x.d.title || x.d.name || x.h.title });
          }
          // Mais de: who repeats most in what you watched (main cast, direction, creation); ties go to the latest.
          var c = x.d.credits || {}, here = {};
          (c.cast || []).filter(function (p) { return p.order < 5; })
            .concat((c.crew || []).filter(function (p) { return p.job === 'Director'; }), x.d.created_by || [])
            .forEach(function (p) {
              if (here[p.id] || !p.profile_path) return;
              here[p.id] = 1;
              count[p.id] = (count[p.id] || 0) + 1;
              names[p.id] = p.name;
              if (first[p.id] == null) first[p.id] = n++;
            });
        });
        var best = null;
        Object.keys(count).forEach(function (id) {
          if (!best || count[id] > count[best] || (count[id] === count[best] && first[id] < first[best])) best = id;
        });
        if (best) out.person = { id: +best, name: names[best] };
        // Novos episódios: an episode came out after the last time you watched the series, and you haven't opened it.
        var off = new Date().getTimezoneOffset() * 60e3;
        res.forEach(function (x) {
          var w = sw[x.h.tmdb], le = x.d.last_episode_to_air;
          if (x.h.kind !== 'tv' || !w || !w.at || !le || !le.air_date) return;
          var day = new Date(w.at - off).toISOString().slice(0, 10);
          var ahead = le.season_number > w.s || (le.season_number === w.s && le.episode_number > w.e);
          var it = fromTmdb(x.d, 'tv');
          if (le.air_date >= day && ahead && it && it.poster) {
            it = keepItem(it);
            it.badge = 'Novo T' + le.season_number + ':E' + le.episode_number;
            it.air = le.air_date;
            out.newEps.push(it);
          }
        });
        out.newEps.sort(function (a, b) { return a.air < b.air ? 1 : -1; });
        pers = out;
        writeJSON(PERS_KEY, out);
        return out;
      });
    }

    function homeDefs() {
      var th = themesOfDay(), bya = (pers && pers.bya) || [], who = pers && pers.person;
      function because(b) {
        return ['bya-' + b.kind + b.tmdb, 'Porque você assistiu ' + b.title, { path: '/' + b.kind + '/' + b.tmdb + '/recommendations', kind: b.kind, hideWatched: true }];
      }
      var out = [['continue', 'Continuar assistindo', 'continue'], ['list', 'Minha lista', 'list'], ['new', 'Novos episódios', 'new'],
        ['top', 'Top 10 no Brasil hoje', 'top'], HOME.trend];
      if (bya[0]) out.push(because(bya[0]));
      out.push(['th-' + th[0][0], th[0][1], th[0][2]], HOME.np);
      if (who) out.push(['per-' + who.id, 'Mais de ' + who.name, { person: who.id }]);
      out.push(HOME.pm, HOME.ps);
      if (bya[1]) out.push(because(bya[1]));
      out.push(['th-' + th[1][0], th[1][1], th[1][2]], HOME.bm, HOME.bs);
      return out;
    }
    function defsOf(name) { return name === 'home' ? homeDefs() : TABS[name]; }

    var cache = readJSON(CACHE_KEY) || {};
    function saveCache() {
      for (var id in cache) if (Date.now() - cache[id].t > CACHE_TTL) delete cache[id];
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); }
      catch (e) { cache = {}; try { localStorage.removeItem(CACHE_KEY); } catch (e2) {} }
    }
    function cachedRow(id) {
      var c = cache[id];
      return c && Date.now() - c.t < CACHE_TTL ? c.items : null;
    }
    function fetchRow(id, src) {
      var p = src.person
        ? tm('/person/' + src.person + '/combined_credits').then(function (j) { return personTitles(j).slice(0, 30); })
        : tm(src.path, src.q).then(function (j) {
          return (j.results || []).map(function (t) { return fromTmdb(t, src.kind); }).filter(function (it) { return it && it.poster; });
        });
      return p.then(function (items) { cache[id] = { t: Date.now(), items: items }; return items; });
    }
    function localItems(src) {
      return src === 'continue' ? continueItems() : src === 'top' ? topItems() : src === 'list' ? listItems()
        : src === 'new' ? newEpisodeItems() : null;
    }
    function rowsOf(tab) {
      var out = [], seen = watchedSet();
      defsOf(tab).forEach(function (d) {
        var items = localItems(d[2]) || cachedRow(d[0]) || [];
        if (d[2] && d[2].hideWatched) items = items.filter(function (it) { return !seen[itemKey(it)]; });
        if (items.length) out.push({ id: d[0], title: d[1], items: items });
      });
      return out;
    }
    function missingRows(tab) {
      return defsOf(tab).filter(function (d) { return typeof d[2] === 'object' && !cachedRow(d[0]); });
    }

    // --- page skeleton -----------------------------------------------------------------------------
    var html = document.documentElement;
    if (!html) { html = document.createElement('html'); document.appendChild(html); }
    html.setAttribute('lang', 'pt-BR');
    html.innerHTML = '<head><meta charset="utf-8"><title>Vivarium</title></head><body></body>';
    var styleEl = document.createElement('style');
    styleEl.textContent = STYLE;
    document.head.appendChild(styleEl);
    document.body.innerHTML =
      '<div id="lt">' +
        '<div id="lt-bg"><img alt=""><img alt=""></div><div id="lt-shade"></div>' +
        '<div id="lt-top"><div id="lt-brand">Vivarium</div>' +
          TAB_BTNS.map(function (b) { return '<div class="bt" data-act="' + b[0] + '">' + b[1] + '</div>'; }).join('') + '</div>' +
        '<input id="lt-q" type="text" placeholder="Buscar filmes, séries e pessoas" autocomplete="off">' +
        '<div id="lt-hero"><h1></h1><div id="lt-meta"></div><p id="lt-desc"></p></div>' +
        '<div id="lt-filters"></div><div id="lt-msg"></div>' +
        '<div id="lt-rows"><div id="lt-inner"></div></div>' +
      '</div>' +
      '<div id="lt-panel"><img id="lt-pbg" alt=""><div id="lt-pshade"></div><div id="lt-pbody"><div id="lt-pscroll">' +
        '<img id="lt-pphoto" alt=""><h1></h1><div id="lt-psub"></div><p id="lt-pdesc"></p><div class="prow" id="lt-pbtns"></div>' +
        '<div id="lt-sw"><div class="prow" id="lt-seasons"></div></div>' +
        '<div id="lt-eps"><div id="lt-eplist"></div></div><div id="lt-prows"></div></div></div></div>' +
      '<div id="lt-pick"><h2></h2><div id="lt-pwin"><div id="lt-plist"></div></div></div>' +
      '<div id="lt-load"></div>';

    function $(id) { return document.getElementById(id); }
    var app = $('lt'), inner = $('lt-inner'), heroTitle = document.querySelector('#lt-hero h1');
    var heroMeta = $('lt-meta'), heroDesc = $('lt-desc'), msg = $('lt-msg'), load = $('lt-load'), q = $('lt-q');
    var bgImgs = document.querySelectorAll('#lt-bg img'), bgOn = 0, bgTimer = null, bgUrl = '';
    var topBtns = document.querySelectorAll('#lt-top .bt');

    // --- rows ----------------------------------------------------------------------------------------
    var rows = [], area = 'rows', r = 0, topIdx = 1, mode = 'home', tab = 'home', P = null, tabSeq = 0;

    function buildRow(d, box) {
      var row = el('div', 'row'), track = el('div', 'track'), h2 = el('h2', null, d.title), cap = el('span', 'cap');
      var rec = { id: d.id, title: d.title, items: d.items, track: track, cards: [], imgs: [], col: 0, loaded: 0, row: row, cap: cap };
      var marks = d.id !== 'continue' && d.id !== 'new';
      h2.appendChild(cap);
      row.appendChild(h2);
      d.items.forEach(function (it, i) {
        var c = el('div', 'c'), img = null;
        c._col = i;
        if (it.poster) {
          img = el('img'); img.alt = ''; img.decoding = 'async';
          img.onerror = function () { if (img.parentNode) img.parentNode.replaceChild(el('div', 'nm', it.title), img); };
          c.appendChild(img);
        } else c.appendChild(el('div', 'nm', it.title));
        if (it.badge) c.appendChild(el('div', 'ep', it.badge));
        else if (it.kind === 'tv' && it.season) c.appendChild(el('div', 'ep', 'T' + it.season + ':E' + it.episode));
        if (it.progress) {
          var pb = el('div', 'pb'), fill = el('i');
          fill.style.width = (it.progress * 100).toFixed(1) + '%';
          pb.appendChild(fill); c.appendChild(pb);
        }
        if (marks && SEEN[itemKey(it)]) c.appendChild(el('div', 'wk', '✓'));
        track.appendChild(c); rec.cards.push(c); rec.imgs.push(img);
      });
      track._rec = rec;
      row.appendChild(track);
      (box || inner).appendChild(row);
      return rec;
    }

    // Posters load only near the focus, so the TV never decodes hundreds of images at once.
    function loadImages(rec, upTo) {
      upTo = Math.min(upTo, rec.items.length);
      for (var i = rec.loaded; i < upTo; i++) if (rec.imgs[i]) rec.imgs[i].src = rec.items[i].poster;
      if (upTo > rec.loaded) rec.loaded = upTo;
    }
    function loadAround() {
      for (var i = Math.max(0, r - 1); i <= Math.min(rows.length - 1, r + 2); i++) loadImages(rows[i], rows[i].col + 11);
    }

    function render(list, keep, quiet) {
      inner.textContent = '';
      SEEN = watchedSet();
      rows = list.map(function (d) { return buildRow(d); });
      r = 0;
      msg.textContent = !rows.length && mode === 'home' ? 'Carregando…' : '';
      var ri = 0, ci = 0;
      if (keep) rows.forEach(function (row, i) {
        if (row.id !== keep.id) return;
        ri = i; ci = Math.min(keep.col || 0, row.items.length - 1);
        row.items.forEach(function (it, j) { if (keep.item && itemKey(it) === keep.item) ci = j; });
      });
      if (!rows.length) { if (!quiet && mode === 'home') focusTop(topIdx); return; }
      if (quiet) { r = ri; rows[ri].col = ci; place(); return; }
      focusRow(ri, ci);
      if (keep && keep.area === 'top') focusTop(keep.top);
    }

    function currentKey() {
      var row = rows[r];
      return { id: row && row.id, col: row ? row.col : 0, item: row ? itemKey(row.items[row.col]) : null, area: area, top: topIdx };
    }

    // Open a tab: rows already cached show at once, the rest arrive together in one more render.
    function showTab(name, keep, focusTabs) {
      tab = name;
      Array.prototype.forEach.call(topBtns, function (b) { b.classList.toggle('sel', b.getAttribute('data-act') === name); });
      var seq = ++tabSeq;
      app.classList.toggle('explore', name === 'explore');
      if (name === 'explore') { startExplore(keep, focusTabs); return; }
      render(rowsOf(name), keep, false);
      if (focusTabs) focusTop(topIdx);
      // Início first works out its personal rows (in the background), then fetches what is missing.
      var stale = name === 'home' && !persFresh();
      (stale ? computePersonal().catch(function () {}) : Promise.resolve()).then(function () {
        if (seq !== tabSeq) return;
        var miss = missingRows(name);
        if (!miss.length && !stale) return;
        return Promise.all(miss.map(function (d) { return fetchRow(d[0], d[2]).catch(function () { return []; }); })).then(function () {
          saveCache();
          if (seq !== tabSeq || mode !== 'home') return;
          var k = currentKey();
          render(rowsOf(name), k.id ? k : null, P ? true : false);
          if (P) return;
          if (k.area === 'top' || (!k.id && focusTabs)) focusTop(k.top);
          if (!rows.length) msg.textContent = 'Sem conexão com o catálogo. Use "Site completo".';
        });
      });
    }

    function trackOffset(row) {
      var max = Math.max(0, row.items.length * (CW + GAP) - GAP - VIEW_W + 40);
      return Math.max(0, Math.min((row.col - 1) * (CW + GAP), max));
    }
    function place() {
      var row = rows[r];
      row.track.style.transform = 'translate3d(' + (-trackOffset(row)) + 'px,0,0)';
      inner.style.transform = 'translate3d(0,' + (-r * RH) + 'px,0)';
      loadAround();
    }
    function clearFocus() {
      var row = rows[r];
      if (row && row.cards[row.col]) row.cards[row.col].classList.remove('f');
      for (var i = 0; i < topBtns.length; i++) topBtns[i].classList.remove('f');
      q.classList.remove('f');
      for (var j = 0; j < fChips.length; j++) fChips[j].classList.remove('f');
    }
    function focusRow(ri, ci, noScroll) {
      if (!rows.length) return;
      clearFocus();
      area = 'rows';
      r = Math.max(0, Math.min(ri, rows.length - 1));
      var row = rows[r];
      row.col = Math.max(0, Math.min(ci == null ? row.col : ci, row.items.length - 1));
      row.cards[row.col].classList.add('f');
      if (!noScroll) place();
      if (document.activeElement === q) q.blur();
      showHero(row.items[row.col]);
      if (tab === 'explore' && mode === 'home' && r >= rows.length - 2) moreExplore();
    }
    function focusTop(i) {
      clearFocus();
      area = 'top';
      topIdx = Math.max(0, Math.min(i == null ? topIdx : i, topBtns.length - 1));
      topBtns[topIdx].classList.add('f');
    }
    function focusSearchBox() {
      clearFocus();
      area = 'q';
      q.classList.add('f');
      q.focus();
    }

    function metaLine(it) {
      if (it.kind === 'person') return 'Pessoa' + (it.role ? '  ·  ' + it.role : '');
      var bits = [];
      if (it.kind === 'tv' && it.season) bits.push('Parou em T' + it.season + ':E' + it.episode);
      bits.push(it.kind === 'tv' ? 'Série' : 'Filme');
      if (it.year) bits.push(it.year);
      if (it.rating) bits.push('★ ' + it.rating);
      if (it.genres && it.genres.length) bits.push(it.genres.join(', '));
      return bits.join('  ·  ');
    }
    function showHero(it) {
      if (!it) return;
      heroTitle.textContent = it.title || '';
      heroMeta.textContent = metaLine(it);
      heroDesc.textContent = it.overview || '';
      // The backdrop changes only when the focus rests, so moving fast stays smooth.
      clearTimeout(bgTimer);
      bgTimer = setTimeout(function () { setBackdrop(it.backdrop); }, 450);
    }
    function setBackdrop(url) {
      if (url === bgUrl) return;
      bgUrl = url;
      var next = bgImgs[1 - bgOn], cur = bgImgs[bgOn];
      if (!url) { cur.classList.remove('on'); return; }
      next.onload = function () {
        if (bgUrl !== url) return;
        next.classList.add('on'); cur.classList.remove('on'); bgOn = 1 - bgOn;
      };
      next.onerror = function () { if (bgUrl === url) cur.classList.remove('on'); };
      next.src = url;
    }

    // --- opening titles ------------------------------------------------------------------------------
    function busy(text) { load.textContent = text; load.classList.add('on'); }
    function isBusy() { return load.classList.contains('on'); }
    function toast(text) { busy(text); setTimeout(function () { load.classList.remove('on'); }, 2500); }

    function go(url) {
      try {
        sessionStorage.setItem(NAV_KEY, JSON.stringify({ mode: mode, tab: tab, key: currentKey(), home: lastHomeKey,
          panel: savePos(), pages: tab === 'explore' ? EX.page : 0 }));
      } catch (e) {}
      busy('Abrindo…');
      location.href = url;
    }
    function movieUrl(it) { return '/m/' + slug(it.title) + '-' + it.tmdb + '?w=1'; }
    function seriesUrl(it) { return '/s/' + slug(it.title) + '-' + it.tmdb; }
    function episodeUrl(it, s, e) { return seriesUrl(it) + '?w=1&s=' + s + '&e=' + e; }

    function openItem(it) {
      if (!it || isBusy()) return;
      if (it.kind === 'person') { openPerson(it, false); return; }
      // "Continue watching" plays right away; everything else opens the title's page first.
      if (it.resume && it.kind === 'movie') { go(movieUrl(it)); return; }
      if (it.resume && it.season) { go(episodeUrl(it, it.season, it.episode)); return; }
      openPanel(it, false);
    }

    // --- pages: a title (details, seasons and episodes, Franquia, Parecidos, Elenco) or a person -----------------
    // Pages stack in the history: Back goes to the previous page, then to where you were.
    var panel = $('lt-panel'), pTitle = document.querySelector('#lt-pbody h1'), pSub = $('lt-psub'), pBg = $('lt-pbg');
    var pDesc = $('lt-pdesc'), pBtns = $('lt-pbtns'), pSeasons = $('lt-seasons'), epList = $('lt-eplist');
    var pSw = $('lt-sw'), pEps = $('lt-eps'), pRows = $('lt-prows'), pScroll = $('lt-pscroll'), pPhoto = $('lt-pphoto');
    var pageSeq = 0;

    function slim(it) {
      return { kind: it.kind, tmdb: it.tmdb, title: it.title, year: it.year, rating: it.rating, genres: it.genres,
        overview: it.overview, poster: it.poster, backdrop: it.backdrop, role: it.role };
    }
    function newPage(type, it) {
      return { type: type, it: it, key: itemKey(it), kind: it.kind, seasons: [], si: 0, ei: 0, eps: [], chips: [],
        btns: [], bi: 0, rows: [], zones: [], z: 0 };
    }
    function savePos() {
      return P ? { z: P.z, si: P.si, ei: P.ei, bi: P.bi, cols: P.rows.map(function (x) { return x.col; }) } : null;
    }
    // Before opening another page, the current history entry remembers where the focus was.
    function pushPage(st) {
      if (P) history.replaceState(Object.assign({}, history.state || {}, { pos: savePos() }), '');
      st.base = mode; st.q = q.value;
      history.pushState(st, '');
    }
    function clearPage() {
      pSeasons.textContent = ''; epList.textContent = ''; pRows.textContent = '';
      pScroll.style.transform = 'translate3d(0,0,0)';
      pPhoto.style.display = 'none'; pPhoto.removeAttribute('src');
      pBg.removeAttribute('src');
    }
    function showPage() { load.classList.remove('on'); panel.classList.add('on'); }
    function listLabel(on) { return on ? '✓  Na Minha lista' : '+  Minha lista'; }

    function openPanel(it, fromHistory, pos) {
      busy('Carregando…');
      var seq = ++pageSeq;
      tmc('/' + it.kind + '/' + it.tmdb, 'append_to_response=credits,recommendations').then(function (d) {
        if (seq !== pageSeq) return;
        var full = fromTmdb(d, it.kind) || it;
        var seasons = it.kind === 'tv' ? (d.seasons || []).filter(function (s) { return s.season_number > 0 && s.episode_count > 0; })
          .map(function (s) { return { n: s.season_number, count: s.episode_count, eps: null }; }) : [];
        if (!fromHistory) { pushPage({ lite: 'panel', it: slim(full) }); pushRecent(full); }
        P = newPage('title', full);
        P.seasons = seasons;
        var bits = [];
        if (full.year) bits.push(full.year);
        if (d.runtime) bits.push(Math.floor(d.runtime / 60) + 'h ' + (d.runtime % 60) + 'min');
        if (seasons.length) bits.push(seasons.length + (seasons.length > 1 ? ' temporadas' : ' temporada'));
        if (full.rating) bits.push('★ ' + full.rating);
        if (full.genres.length) bits.push(full.genres.join(', '));
        clearPage();
        pTitle.textContent = full.title;
        pSub.textContent = bits.join('  ·  ');
        pDesc.textContent = full.overview || '';
        if (full.backdrop) pBg.src = full.backdrop;

        var label;
        if (it.kind === 'movie') {
          var p = progressOf('movie', it.tmdb);
          label = p && p.time > 60 && p.time / p.duration < 0.95 ? '▶  Continuar de ' + clock(p.time) : '▶  Assistir';
        } else {
          P.prog = lastEpisode(it.tmdb);
          if (P.prog) seasons.forEach(function (x, i) { if (x.n === P.prog.season) P.si = i; });
          var first = seasons[0];
          label = P.prog ? '▶  Continuar T' + P.prog.season + ':E' + P.prog.episode : first ? '▶  Assistir T' + first.n + ':E1' : '▶  Assistir';
        }
        pBtns.textContent = '';
        pBtns.style.display = '';
        P.btns = [el('div', 'chip', label), el('div', 'chip', listLabel(inList(full)))];
        P.btns.forEach(function (b, i) {
          b.addEventListener('click', function () { P.z = 0; P.bi = i; panelOk(); });
          pBtns.appendChild(b);
        });
        P.zones = ['btns'].concat(seasons.length ? ['seasons', 'eps'] : []);
        pSw.style.display = pEps.style.display = seasons.length ? '' : 'none';
        P.chips = seasons.map(function (x, i) {
          var c = el('div', 'chip', 'Temporada ' + x.n);
          c.addEventListener('click', function () {
            P.z = P.zones.indexOf('seasons');
            if (P.si !== i) { P.si = i; P.ei = 0; drawSeason(); }
            paintPanel();
          });
          pSeasons.appendChild(c);
          return c;
        });
        if (pos) {
          P.si = Math.min(pos.si || 0, Math.max(0, seasons.length - 1)); P.ei = pos.ei || 0; P.bi = Math.min(pos.bi || 0, P.btns.length - 1);
          if (pos.z != null && pos.z < P.zones.length) P.z = pos.z;
        }
        showPage();
        if (seasons.length) drawSeason(pos ? P.ei : null);
        paintPanel();
        titleRows(d, it.kind).then(function (list) { if (seq === pageSeq && P) drawPageRows(list, pos); });
      }).catch(function () {
        if (seq !== pageSeq) return;
        load.classList.remove('on');
        if (!fromHistory) go(it.kind === 'movie' ? movieUrl(it).replace('?w=1', '') : seriesUrl(it));
      });
    }

    // Franquia (movies of one saga, in release order), Parecidos and Elenco (direction or creation first).
    function titleRows(d, kind) {
      var recs = ((d.recommendations || {}).results || []).map(function (t) { return fromTmdb(t, kind); })
        .filter(function (x) { return x && x.poster; });
      var cast = [], seen = {};
      function addPerson(c, role) { if (!seen[c.id]) { seen[c.id] = 1; cast.push(personItem(c, role)); } }
      if (kind === 'movie') ((d.credits || {}).crew || []).forEach(function (c) { if (c.job === 'Director') addPerson(c, 'Direção'); });
      else (d.created_by || []).forEach(function (c) { addPerson(c, 'Criação'); });
      ((d.credits || {}).cast || []).slice(0, 15).forEach(function (c) { addPerson(c, c.character || 'Atuação'); });
      var franchise = d.belongs_to_collection ? tmc('/collection/' + d.belongs_to_collection.id).then(function (c) {
        var parts = (c.parts || []).filter(function (x) { return x.poster_path; }).sort(function (a, b) {
          return (a.release_date || '9999') < (b.release_date || '9999') ? -1 : 1;
        }).map(function (t) { return fromTmdb(t, 'movie'); });
        var name = String(c.name || '').replace(/\s*[:\-–]?\s*Cole[cç][aã]o\s*[:\-–]?\s*/i, ' ').trim();
        return parts.length > 1 ? { id: 'p-col', title: 'Franquia · ' + (name || c.name), items: parts } : null;
      }, function () { return null; }) : Promise.resolve(null);
      var similar = recs.length ? Promise.resolve(recs) : tmc('/' + kind + '/' + d.id + '/similar').then(function (j) {
        return (j.results || []).map(function (t) { return fromTmdb(t, kind); }).filter(function (x) { return x && x.poster; });
      }, function () { return []; });
      return Promise.all([franchise, similar]).then(function (x) {
        var out = [];
        if (x[0]) out.push(x[0]);
        if (x[1].length) out.push({ id: 'p-sim', title: 'Parecidos', items: x[1] });
        if (cast.length) out.push({ id: 'p-cast', title: 'Elenco', items: cast });
        return out;
      });
    }

    function openPerson(it, fromHistory, pos) {
      busy('Carregando…');
      var seq = ++pageSeq;
      tmc('/person/' + it.tmdb, 'append_to_response=combined_credits').then(function (d) {
        if (seq !== pageSeq) return;
        var me = { kind: 'person', tmdb: d.id, title: d.name || it.title, role: DEPT[d.known_for_department] || it.role || '',
          poster: d.profile_path ? IMG + 'w342' + d.profile_path : it.poster, overview: '', genres: [], backdrop: '' };
        if (!fromHistory) pushPage({ lite: 'person', p: slim(me) });
        P = newPage('person', me);
        var all = personTitles(d.combined_credits || {});
        clearPage();
        pTitle.textContent = me.title;
        pSub.textContent = [me.role, all.length + ' títulos'].filter(Boolean).join('  ·  ');
        pDesc.textContent = String(d.biography || '').slice(0, 400);
        if (me.poster) { pPhoto.src = me.poster; pPhoto.style.display = 'block'; }
        pBtns.style.display = pSw.style.display = pEps.style.display = 'none';
        showPage();
        var list = [], mv = all.filter(function (x) { return x.kind === 'movie'; }), tv = all.filter(function (x) { return x.kind === 'tv'; });
        if (mv.length) list.push({ id: 'p-mv', title: 'Filmes', items: mv.slice(0, 40) });
        if (tv.length) list.push({ id: 'p-tv', title: 'Séries', items: tv.slice(0, 40) });
        if (!list.length) pDesc.textContent = 'Nenhum título encontrado.';
        drawPageRows(list, pos);
      }).catch(function () {
        if (seq !== pageSeq) return;
        load.classList.remove('on');
        toast('Não deu para abrir agora');
      });
    }

    function drawPageRows(list, pos) {
      pRows.textContent = '';
      SEEN = watchedSet();
      P.rows = list.map(function (d) { return buildRow(d, pRows); });
      P.rows.forEach(function (rec, i) {
        P.zones.push('r' + i);
        if (pos && pos.cols && pos.cols[i] != null) rec.col = Math.max(0, Math.min(pos.cols[i], rec.items.length - 1));
        loadImages(rec, rec.col + 11);
      });
      if (pos && pos.z != null && pos.z < P.zones.length) P.z = pos.z;
      paintPanel();
    }

    // Episodes of a season load when the season is shown (names in Portuguese, watched ones marked).
    function drawSeason(keepEi) {
      var S = P.seasons[P.si], sel = P.si, watched = watchedOf(P.it.tmdb), page = P;
      function draw() {
        if (P !== page || P.si !== sel) return;
        epList.textContent = '';
        P.eps = S.eps.map(function (e, i) {
          var row = el('div', 'epi');
          row._i = i;
          row.appendChild(el('div', 'w', watched[S.n + '-' + e.n] ? '✓' : ''));
          row.appendChild(el('div', 'n', String(e.n)));
          row.appendChild(el('div', 't', e.name));
          if (e.date) row.appendChild(el('div', 'd', e.date.split('-').reverse().join('/')));
          row.addEventListener('click', function () { P.z = P.zones.indexOf('eps'); P.ei = i; panelOk(); });
          epList.appendChild(row);
          return row;
        });
        if (keepEi == null && P.prog && P.prog.season === S.n) {
          S.eps.forEach(function (e, i) { if (e.n === P.prog.episode) P.ei = i; });
        }
        P.ei = Math.max(0, Math.min(P.ei, P.eps.length - 1));
        paintPanel();
      }
      if (S.eps) { draw(); return; }
      P.eps = [];
      epList.textContent = '';
      epList.appendChild(el('div', 'epi', 'Carregando episódios…'));
      tmc('/tv/' + P.it.tmdb + '/season/' + S.n).then(function (j) {
        S.eps = (j.episodes || []).map(function (e) {
          return { n: e.episode_number, name: e.name || 'Episódio ' + e.episode_number, date: e.air_date || '' };
        });
      }, function () {
        S.eps = [];
        for (var i = 1; i <= S.count; i++) S.eps.push({ n: i, name: 'Episódio ' + i, date: '' });
      }).then(draw);
    }

    function zone() { return P.zones[P.z] || ''; }
    function capText(it) {
      if (!it) return '';
      return it.title + (it.kind === 'person' ? (it.role ? ' · ' + it.role : '') : it.year ? ' · ' + it.year : '');
    }
    function paintPanel(noScroll) {
      var z = zone(), cur = z.charAt(0) === 'r' ? P.rows[+z.slice(1)] : null;
      var y = cur && !noScroll ? Math.max(0, cur.row.offsetTop - 300) : 0;
      P.btns.forEach(function (b, i) { b.classList.toggle('f', z === 'btns' && i === P.bi); });
      P.chips.forEach(function (c, i) { c.classList.toggle('sel', i === P.si); c.classList.toggle('f', z === 'seasons' && i === P.si); });
      P.eps.forEach(function (e, i) { e.classList.toggle('f', z === 'eps' && i === P.ei); });
      P.rows.forEach(function (rec, i) {
        var on = z === 'r' + i;
        rec.cards.forEach(function (c, j) { c.classList.toggle('f', on && j === rec.col); });
        rec.cap.textContent = on ? capText(rec.items[rec.col]) : '';
      });
      if (noScroll) return;
      if (P.chips.length) pSeasons.style.transform = 'translate3d(' + (-Math.max(0, P.chips[P.si].offsetLeft - 900)) + 'px,0,0)';
      epList.style.transform = 'translate3d(0,' + (-Math.max(0, P.ei - 2) * EP_H) + 'px,0)';
      if (cur) {
        cur.track.style.transform = 'translate3d(' + (-trackOffset(cur)) + 'px,0,0)';
        loadImages(cur, cur.col + 11);
      }
      pScroll.style.transform = 'translate3d(0,' + (-y) + 'px,0)';
    }

    function panelOk() {
      var z = zone(), it = P.it;
      if (z === 'btns') {
        if (P.bi === 1) { P.btns[1].textContent = listLabel(toggleList(it)); listDirty = true; return; }
        if (P.kind === 'movie') go(movieUrl(it));
        else if (P.prog) go(episodeUrl(it, P.prog.season, P.prog.episode));
        else if (P.seasons.length) go(episodeUrl(it, P.seasons[0].n, 1));
        else go(seriesUrl(it));
      } else if (z === 'seasons') { P.z++; paintPanel(); }
      else if (z === 'eps') {
        if (P.eps.length && P.seasons[P.si].eps) go(episodeUrl(it, P.seasons[P.si].n, P.seasons[P.si].eps[P.ei].n));
      } else if (z.charAt(0) === 'r') {
        var rec = P.rows[+z.slice(1)];
        openItem(rec.items[rec.col]);
      }
    }

    var listDirty = false;
    function closePanel() { panel.classList.remove('on'); clearPage(); P = null; pageSeq++; }

    function panelKey(k) {
      if (k === 13) { panelOk(); return; }
      var z = zone();
      if (k === 33 || k === 34) {
        if (z === 'eps') P.ei = Math.max(0, Math.min(P.eps.length - 1, P.ei + (k === 34 ? 5 : -5)));
        else P.z = Math.max(0, Math.min(P.zones.length - 1, P.z + (k === 34 ? 5 : -5)));
      } else if (k === 38) { if (z === 'eps' && P.ei > 0) P.ei--; else if (P.z > 0) P.z--; }
      else if (k === 40) { if (z === 'eps' && P.ei < P.eps.length - 1) P.ei++; else if (P.z < P.zones.length - 1) P.z++; }
      else {
        var dx = k === 39 ? 1 : -1;
        if (z === 'btns') P.bi = Math.max(0, Math.min(P.btns.length - 1, P.bi + dx));
        else if (z === 'seasons') {
          var si = P.si + dx;
          if (si >= 0 && si < P.seasons.length) { P.si = si; P.ei = 0; drawSeason(0); }
        } else if (z.charAt(0) === 'r') {
          var rec = P.rows[+z.slice(1)];
          rec.col = Math.max(0, Math.min(rec.items.length - 1, rec.col + dx));
        }
      }
      paintPanel();
    }

    // --- explore: every title of the catalog, filtered like the site ------------------------------------------
    var FKEY = 'rafa_lite_filter';
    var F = readJSON(FKEY) || {};
    F.type = F.type || 'movie'; F.genre = F.genre || ''; F.year = F.year || ''; F.prov = F.prov || ''; F.sort = F.sort || 'popularity.desc';
    F.lang = F.lang || ''; F.vote = F.vote || '';
    var filtersEl = $('lt-filters'), fChips = [], fIdx = 0, EX = { items: [], page: 0, total: 1, loading: false, seq: 0 };
    var FILTERS = ['type', 'genre', 'year', 'lang', 'vote', 'prov', 'sort'];
    var LANGS = [['pt', 'Português'], ['en', 'Inglês'], ['es', 'Espanhol'], ['ko', 'Coreano'], ['ja', 'Japonês'], ['fr', 'Francês'],
      ['it', 'Italiano'], ['de', 'Alemão'], ['hi', 'Hindi'], ['zh', 'Chinês'], ['tr', 'Turco'], ['th', 'Tailandês'],
      ['sv', 'Sueco'], ['da', 'Dinamarquês'], ['no', 'Norueguês'], ['ru', 'Russo']];
    function optionsOf(f) {
      if (f === 'type') return [['movie', 'Filmes'], ['tv', 'Séries']];
      if (f === 'genre') return [['', 'Todos']].concat((F.type === 'tv' ? TV_GENRES : MOVIE_GENRES).map(function (g) { return [String(g), GENRES[g]]; }));
      if (f === 'year') {
        // Decades first (value "d1990"), then single years.
        var ys = [['', 'Todos']], now = new Date().getFullYear();
        for (var d = Math.floor(now / 10) * 10; d >= 1930; d -= 10) ys.push(['d' + d, 'Anos ' + (d >= 2000 ? d : String(d).slice(2))]);
        for (var y = now + 1; y >= 1930; y--) ys.push([String(y), String(y)]);
        return ys;
      }
      if (f === 'lang') return [['', 'Todos']].concat(LANGS);
      if (f === 'vote') return [['', 'Qualquer'], ['6', '6+'], ['7', '7+'], ['8', '8+']];
      if (f === 'prov') return [['', 'Todos']].concat(SERVICES.map(function (x) { return [String(x[0]), x[1]]; }));
      return SORTS;
    }
    var F_LABEL = { type: 'Tipo', genre: 'Gênero', year: 'Ano', lang: 'Idioma', vote: 'Nota mínima', prov: 'Serviço', sort: 'Ordem' };
    function labelOf(f) {
      var v = F[f], opts = optionsOf(f);
      for (var i = 0; i < opts.length; i++) if (opts[i][0] === v) return opts[i][1];
      return opts[0][1];
    }
    function drawFilters() {
      filtersEl.textContent = '';
      fChips = FILTERS.map(function (f, i) {
        var c = el('div', 'chip');
        c.appendChild(el('span', null, F_LABEL[f]));
        c.appendChild(document.createTextNode(labelOf(f)));
        c.addEventListener('click', function () { fIdx = i; openPick(f); });
        filtersEl.appendChild(c);
        return c;
      });
    }
    function focusFilters(i) {
      clearFocus();
      area = 'filters';
      fIdx = Math.max(0, Math.min(i == null ? fIdx : i, fChips.length - 1));
      fChips[fIdx].classList.add('f');
    }
    function exploreQuery(page) {
      var tv = F.type === 'tv', today = new Date().toISOString().slice(0, 10);
      var sort = F.sort === 'date.desc' ? (tv ? 'first_air_date.desc' : 'primary_release_date.desc') : F.sort;
      var qs = ['include_adult=false', 'sort_by=' + sort, 'page=' + page], date = tv ? 'first_air_date' : 'primary_release_date';
      var minVotes = F.sort === 'vote_average.desc' ? 200 : F.vote ? 50 : F.sort === 'date.desc' ? 1 : 0;
      if (minVotes) qs.push('vote_count.gte=' + minVotes);
      if (F.sort === 'date.desc') qs.push(date + '.lte=' + today);
      if (F.genre) qs.push('with_genres=' + F.genre);
      if (/^d\d{4}$/.test(F.year)) {
        var d0 = +F.year.slice(1);
        qs.push(date + '.gte=' + d0 + '-01-01', date + '.lte=' + (d0 + 9) + '-12-31');
      } else if (F.year) qs.push((tv ? 'first_air_date_year=' : 'primary_release_year=') + F.year);
      if (F.lang) qs.push('with_original_language=' + F.lang);
      if (F.vote) qs.push('vote_average.gte=' + F.vote);
      if (F.prov) qs.push('watch_region=BR&with_watch_providers=' + F.prov);
      return qs.join('&');
    }
    function exploreRows() {
      var out = [], n = 9;
      for (var i = 0; i < EX.items.length; i += n) {
        out.push({ id: 'x' + i, title: i ? '' : (EX.count ? EX.count.toLocaleString('pt-BR') + ' títulos' : 'Resultados'),
          items: EX.items.slice(i, i + n) });
      }
      return out;
    }
    function loadExplorePage() {
      if (EX.loading || EX.page >= EX.total) return Promise.resolve(false);
      EX.loading = true;
      var seq = EX.seq;
      return tm('/discover/' + F.type, exploreQuery(EX.page + 1)).then(function (j) {
        EX.loading = false;
        if (seq !== EX.seq) return false;
        EX.page = j.page || EX.page + 1;
        EX.total = Math.min(j.total_pages || 1, 500);
        EX.count = j.total_results || 0;
        (j.results || []).forEach(function (t) { var it = fromTmdb(t, F.type); if (it) EX.items.push(it); });
        return true;
      }, function () { EX.loading = false; return false; });
    }
    function startExplore(keep, focusTabs, pages) {
      drawFilters();
      EX = { items: [], page: 0, total: 1, loading: false, seq: EX.seq + 1, count: 0 };
      render([], null, true);
      heroTitle.textContent = heroMeta.textContent = heroDesc.textContent = '';
      msg.textContent = 'Carregando…';
      if (focusTabs !== false && area !== 'rows') { if (area === 'filters') focusFilters(); }
      var want = Math.max(1, pages || (keep && keep.pages) || 1), seq = EX.seq;
      (function next() {
        loadExplorePage().then(function (ok) {
          if (seq !== EX.seq) return;
          if (ok && EX.page < want) { next(); return; }
          var wasArea = area;
          render(exploreRows(), keep && keep.id ? keep : null, wasArea !== 'rows' && !(keep && keep.id));
          msg.textContent = EX.items.length ? '' : 'Nenhum título com esses filtros';
          if (keep && keep.area === 'top') focusTop(keep.top);
          else if (wasArea === 'filters' || (keep && keep.area === 'filters')) focusFilters();
          else if (wasArea === 'top' || focusTabs) focusTop();
          keep = null;
        });
      })();
    }
    function moreExplore() {
      var seq = EX.seq;
      loadExplorePage().then(function (ok) {
        if (!ok || seq !== EX.seq || tab !== 'explore' || mode !== 'home') return;
        var k = currentKey();
        render(exploreRows(), k.area === 'rows' ? k : null, k.area !== 'rows');
        if (k.area === 'top') focusTop(k.top); else if (k.area === 'filters') focusFilters();
      });
    }

    // Option picker for a filter.
    var pick = $('lt-pick'), pickList = $('lt-plist'), PK = null;
    function openPick(f) {
      var opts = optionsOf(f), cur = 0;
      opts.forEach(function (o, i) { if (o[0] === F[f]) cur = i; });
      PK = { f: f, opts: opts, i: cur, rows: [] };
      pick.querySelector('h2').textContent = F_LABEL[f];
      pickList.textContent = '';
      PK.rows = opts.map(function (o, i) {
        var row = el('div', 'epi' + (i === cur ? ' sel' : ''));
        row._i = i;
        row.appendChild(el('div', 't', o[1]));
        row.addEventListener('click', function () { PK.i = i; choosePick(); });
        pickList.appendChild(row);
        return row;
      });
      pick.classList.add('on');
      history.pushState({ lite: 'pick' }, '');
      paintPick();
    }
    function paintPick() {
      PK.rows.forEach(function (row, i) { row.classList.toggle('f', i === PK.i); });
      pickList.style.transform = 'translate3d(0,' + (-Math.max(0, PK.i - 4) * EP_H) + 'px,0)';
    }
    function closePick() { pick.classList.remove('on'); PK = null; }
    function choosePick() {
      var f = PK.f, v = PK.opts[PK.i][0];
      history.back(); // closes the picker through popstate
      if (F[f] === v) return;
      F[f] = v;
      if (f === 'type') F.genre = '';
      try { localStorage.setItem(FKEY, JSON.stringify(F)); } catch (e) {}
      area = 'filters';
      startExplore(null, false);
    }
    function pickKey(k) {
      if (k === 13) { choosePick(); return; }
      if (k === 38 && PK.i > 0) PK.i--;
      else if (k === 40 && PK.i < PK.opts.length - 1) PK.i++;
      else if (k === 37 || k === 33) PK.i = Math.max(0, PK.i - 10);
      else if (k === 39 || k === 34) PK.i = Math.min(PK.opts.length - 1, PK.i + 10);
      paintPick();
    }

    // --- search ------------------------------------------------------------------------------------------
    var searchTimer = null, searchSeq = 0, lastHomeKey = null, lastQuery = null;
    function enterSearch() {
      lastHomeKey = currentKey();
      mode = 'search';
      app.classList.add('search');
      history.pushState({ lite: 'search', q: '' }, '');
      q.value = '';
      showRecent();
      heroTitle.textContent = heroMeta.textContent = heroDesc.textContent = '';
      msg.textContent = 'Digite o nome de um filme, série ou pessoa';
      focusSearchBox();
    }
    // Before typing, the search shows the titles you opened lately.
    function showRecent() {
      var rec = recentItems();
      render(rec.length ? [{ id: 's-recent', title: 'Abertos recentemente', items: rec }] : [], null, true);
    }
    function exitSearch() {
      mode = 'home';
      app.classList.remove('search');
      clearTimeout(searchTimer); searchSeq++;
      q.blur(); q.value = '';
      showTab(tab, lastHomeKey);
    }
    function runSearch(keep) {
      var text = q.value.trim(), seq = ++searchSeq;
      lastQuery = text;
      if (history.state && history.state.lite === 'search') history.replaceState({ lite: 'search', q: text }, '');
      if (text.length < 2) {
        showRecent();
        heroTitle.textContent = heroMeta.textContent = '';
        msg.textContent = 'Digite o nome de um filme, série ou pessoa';
        return;
      }
      msg.textContent = 'Buscando…';
      tm('/search/multi', 'include_adult=false&query=' + encodeURIComponent(text)).then(function (j) {
        if (seq !== searchSeq || mode !== 'search') return;
        // Filmes, Séries and Pessoas; the row with the most popular match goes on top.
        var groups = { movie: [], tv: [], person: [] }, best = { movie: -1, tv: -1, person: -1 };
        (j.results || []).forEach(function (t) {
          var it = t.media_type === 'person' ? personItem(t) : fromTmdb(t);
          if (!it || !it.poster) return;
          groups[it.kind].push(it);
          best[it.kind] = Math.max(best[it.kind], t.popularity || 0);
        });
        var list = [['movie', 's-movie', 'Filmes'], ['tv', 's-series', 'Séries'], ['person', 's-people', 'Pessoas']]
          .filter(function (g) { return groups[g[0]].length; })
          .sort(function (a, b) { return best[b[0]] - best[a[0]]; })
          .map(function (g) { return { id: g[1], title: g[2], items: groups[g[0]] }; });
        render(list, keep, area === 'q');
        msg.textContent = list.length ? '' : 'Nada encontrado para "' + text + '"';
        if (area === 'q') heroTitle.textContent = heroMeta.textContent = '';
      }, function () { if (seq === searchSeq) msg.textContent = 'Sem conexão. Tente de novo.'; });
    }
    q.addEventListener('input', function () { clearTimeout(searchTimer); searchTimer = setTimeout(runSearch, 600); });

    // --- keys, pointer and history -------------------------------------------------------------------------
    function topAction(i) {
      var act = topBtns[i].getAttribute('data-act');
      topIdx = i;
      if (act === 'search') { if (mode === 'search') focusSearchBox(); else enterSearch(); }
      else if (act === 'full') go('/?full=1');
      else {
        if (mode === 'search') { tab = act; lastHomeKey = { area: 'top', top: i }; history.back(); return; } // exitSearch shows it
        showTab(act, null, false);
      }
    }
    Array.prototype.forEach.call(topBtns, function (b, i) {
      b.addEventListener('click', function () { if (!isBusy()) topAction(i); });
    });

    window.addEventListener('keydown', function (e) {
      var k = e.keyCode;
      // 33/34: the remote's channel buttons (CH ▲ ▼) jump 5 rows.
      if (k !== 37 && k !== 38 && k !== 39 && k !== 40 && k !== 13 && k !== 33 && k !== 34) return;
      if (isBusy()) { e.preventDefault(); return; }
      if (PK) { e.preventDefault(); pickKey(k); return; }
      if (P) { e.preventDefault(); panelKey(k); return; }
      if (k === 33 || k === 34) {
        e.preventDefault();
        if (area === 'rows' && rows[r]) {
          if (k === 33 && r === 0) k = 38;
          else { focusRow(r + (k === 34 ? 5 : -5)); return; }
        } else if (k === 34 && area !== 'q') k = 40;
        else return;
      }
      if (area === 'filters') {
        e.preventDefault();
        if (k === 37) focusFilters(fIdx - 1);
        else if (k === 39) focusFilters(fIdx + 1);
        else if (k === 38) focusTop();
        else if (k === 40) { if (rows.length) focusRow(0, rows[0].col); }
        else if (k === 13) openPick(FILTERS[fIdx]);
        return;
      }
      if (area === 'q') {
        if (document.activeElement !== q) {
          // On-screen keyboard closed: OK opens it again, Down goes to the results, Up to the tabs.
          e.preventDefault();
          if (k === 13) q.focus();
          else if (k === 40 && rows.length) focusRow(0, rows[0].col);
          else if (k === 38) focusTop(0);
          return;
        }
        if (k === 40 || k === 13) {
          e.preventDefault();
          clearTimeout(searchTimer);
          if (k === 13 && q.value.trim() !== lastQuery) runSearch();
          if (rows.length) focusRow(0, rows[0].col); else q.blur();
        }
        return;
      }
      e.preventDefault();
      if (area === 'top') {
        if (k === 37) focusTop(topIdx - 1);
        else if (k === 39) focusTop(topIdx + 1);
        else if (k === 40) { if (mode === 'search') focusSearchBox(); else if (tab === 'explore') focusFilters(); else if (rows.length) focusRow(r); }
        else if (k === 13) topAction(topIdx);
        return;
      }
      var row = rows[r];
      if (!row) { if (mode === 'search') focusSearchBox(); else if (tab === 'explore') focusFilters(); else focusTop(); return; }
      if (k === 37) focusRow(r, row.col - 1);
      else if (k === 39) focusRow(r, row.col + 1);
      else if (k === 40) focusRow(r + 1);
      else if (k === 38) {
        if (r > 0) focusRow(r - 1);
        else if (mode === 'search') focusSearchBox();
        else if (tab === 'explore') focusFilters();
        else focusTop();
      } else if (k === 13) openItem(row.items[row.col]);
    }, true);

    // Magic Remote pointer: hovering highlights without scrolling (scrolling under a still pointer
    // would keep changing the hovered card), the wheel moves between rows and a click opens.
    document.addEventListener('mousemove', function (e) {
      if ((!e.movementX && !e.movementY) || isBusy() || PK) return;
      var t = e.target;
      if (P) {
        var ep = t.closest && t.closest('.epi');
        if (ep && ep._i != null && !(zone() === 'eps' && P.ei === ep._i)) { P.z = P.zones.indexOf('eps'); P.ei = ep._i; paintPanel(true); return; }
        var pc = t.closest && t.closest('#lt-prows .c');
        var pi = pc ? P.rows.indexOf(pc.parentNode._rec) : -1;
        if (pi >= 0 && !(zone() === 'r' + pi && P.rows[pi].col === pc._col)) { P.z = P.zones.indexOf('r' + pi); P.rows[pi].col = pc._col; paintPanel(true); }
        return;
      }
      var c = t.closest && t.closest('.c');
      if (c && !c.classList.contains('f')) {
        var ri = rows.indexOf(c.parentNode._rec);
        if (ri >= 0) focusRow(ri, c._col, true);
        return;
      }
      var b = t.closest && t.closest('.bt');
      if (b && !b.classList.contains('f')) focusTop(Array.prototype.indexOf.call(topBtns, b));
    }, { passive: true });
    inner.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.c');
      if (!c || isBusy() || P) return;
      var ri = rows.indexOf(c.parentNode._rec);
      if (ri < 0) return;
      focusRow(ri, c._col, true);
      openItem(rows[ri].items[c._col]);
    });
    pRows.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.c');
      var pi = c ? P.rows.indexOf(c.parentNode._rec) : -1;
      if (pi < 0 || isBusy()) return;
      P.z = P.zones.indexOf('r' + pi); P.rows[pi].col = c._col;
      openItem(P.rows[pi].items[c._col]);
    });
    var wheelAt = 0;
    window.addEventListener('wheel', function (e) {
      if (isBusy() || PK || Date.now() - wheelAt < 250) return;
      if (P) { wheelAt = Date.now(); panelKey(e.deltaY > 0 ? 40 : 38); return; }
      if (!rows.length) return;
      wheelAt = Date.now();
      focusRow((area === 'rows' ? r : 0) + (e.deltaY > 0 ? 1 : -1));
    }, { passive: true });

    // Back (history.back() on webOS) walks the history: picker, then pages one by one, then the search.
    // Under the app sits a "root" entry: reaching it means Back on the screen itself, see backToTop().
    window.addEventListener('popstate', function (e) {
      var st = e.state || {};
      if (PK && st.lite !== 'pick') { closePick(); return; }
      if (st.lite === 'panel' || st.lite === 'person') {
        var key = itemKey(st.lite === 'panel' ? st.it : st.p);
        if (!P || P.key !== key) { if (st.lite === 'panel') openPanel(st.it, true, st.pos); else openPerson(st.p, true, st.pos); }
        return;
      }
      if (P) {
        closePanel();
        if (listDirty && mode === 'home' && tab === 'home') render(rowsOf('home'), currentKey());
        else if (rows.length) focusRow(r);
        listDirty = false;
      }
      if (mode === 'search' && st.lite !== 'search') exitSearch();
      if (st.lite === 'root') backToTop();
    });
    function tabIndex(name) {
      for (var i = 0; i < topBtns.length; i++) if (topBtns[i].getAttribute('data-act') === name) return i;
      return 1;
    }
    function armBack() { history.pushState({ lite: 'home' }, ''); }
    // Back on a row goes up to the tabs; on the tabs of another tab, to Início; on Início's tabs, out of the app.
    function backToTop() {
      if (area !== 'top') {
        if (rows[r] && rows[r].cards[rows[r].col]) rows[r].cards[rows[r].col].classList.remove('f');
        r = 0;
        if (rows.length) place();
        focusTop(tabIndex(tab));
        armBack();
      } else if (tab !== 'home') {
        armBack();
        topIdx = tabIndex('home');
        showTab('home', null, true);
      } else {
        try { if (window.PalmSystem && window.PalmSystem.platformBack) { window.PalmSystem.platformBack(); return; } } catch (err) {}
        window.close();
      }
    }
    // Coming back to the app after leaving it with Back: arm the guard again.
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && history.state && history.state.lite === 'root') armBack();
    });

    // Coming back from the player: the page may be restored from the back/forward cache.
    window.addEventListener('pageshow', function (e) {
      load.classList.remove('on');
      if (e.persisted && mode === 'home' && !P && tab !== 'explore') render(rowsOf(tab), currentKey());
    });

    // --- start -------------------------------------------------------------------------------------------
    var st = history.state || {}, saved = readJSON(NAV_KEY, sessionStorage) || {};
    if (!st.lite) { history.replaceState({ lite: 'root' }, ''); armBack(); }
    else if (st.lite === 'root') armBack();
    try { sessionStorage.removeItem(NAV_KEY); } catch (e) {}
    lastHomeKey = saved.home || null;
    if (saved.tab && TABS[saved.tab]) tab = saved.tab;
    if (saved.key && saved.key.top != null) topIdx = saved.key.top;
    if (st.lite === 'search' || ((st.lite === 'panel' || st.lite === 'person') && st.base === 'search')) {
      mode = 'search';
      app.classList.add('search');
      Array.prototype.forEach.call(topBtns, function (b) { b.classList.toggle('sel', b.getAttribute('data-act') === tab); });
      q.value = st.q || '';
      runSearch(saved.mode === 'search' ? saved.key : null);
    } else {
      var keep = saved.mode === 'home' ? saved.key : null;
      if (keep && saved.pages) keep.pages = saved.pages;
      showTab(tab, keep);
    }
    if (st.lite === 'panel' && st.it) openPanel(st.it, true, saved.panel || st.pos);
    if (st.lite === 'person' && st.p) openPerson(st.p, true, saved.panel || st.pos);
  }
})();
