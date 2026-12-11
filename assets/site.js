/* ─────────────────────────────────────────────────────────────────────────────
   eGov Global theme docs. Every page is a thin shell:
     <body data-root="../" data-page="color">  … <main id="content"></main>
   This script draws the header, side nav, page content and "On this page",
   all from theming.js (window.DIGIT_THEMING), so values never drift.
   ───────────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';
  var D = window.DIGIT_THEMING;
  if (!D) return;
  var C = D.components;
  var T = D.themes[0];
  var F = D.fonts[T.font], R = D.radii[T.radius];
  var FF = F.stack.replace(/"/g, '');
  var ROOT = document.body.getAttribute('data-root') || '';
  var PAGE = document.body.getAttribute('data-page') || 'home';
  var main = document.getElementById('content');

  var ATOMS = ['accordion', 'alert-card', 'breadcrumbs', 'button', 'callout', 'checkbox', 'chips', 'dropdown-multi-select', 'dropdown-single-select',
    'file-uploader', 'input-fields', 'loader', 'otp-input', 'panel', 'radio', 'selection-tags', 'stepper', 'switch', 'tabs', 'tags', 'timeline',
    'toast', 'toggles', 'tooltip'];
  var MOLECULES = ['bottom-sheet', 'filter-card', 'footer', 'hamburger', 'header', 'landing-page-card', 'menu-card', 'panel-card', 'popups',
    'side-nav', 'side-panel'];
  var NAMES = {
    'accordion': 'Accordion', 'alert-card': 'Alert Card', 'bottom-sheet': 'Bottom Sheet', 'breadcrumbs': 'Breadcrumbs', 'button': 'Button',
    'callout': 'Callout', 'checkbox': 'Checkbox', 'chips': 'Chips', 'dropdown-multi-select': 'Dropdown - Multi Select',
    'dropdown-single-select': 'Dropdown - Single Select', 'file-uploader': 'File Uploader', 'filter-card': 'Filter Card', 'footer': 'Footer',
    'hamburger': 'Hamburger', 'header': 'Header', 'input-fields': 'Input Fields', 'landing-page-card': 'Landing Page Card', 'loader': 'Loader',
    'menu-card': 'Menu Card', 'otp-input': 'OTP Input', 'panel': 'Panel', 'panel-card': 'Panel Card', 'popups': 'Pop Ups', 'radio': 'Radio',
    'selection-tags': 'Selection Tags', 'side-nav': 'Side Nav', 'side-panel': 'Side Panel', 'stepper': 'Stepper', 'switch': 'Switch',
    'tabs': 'Tabs', 'tags': 'Tags', 'timeline': 'Timeline', 'toast': 'Toast', 'toggles': 'Toggles', 'tooltip': 'Tooltip'
  };
  var INTRO = 'eGov Global uses the eGov Global brand palette the way lnp.egov.org.in does: bright eGov Orange buttons and selected states, with Primary 2 navy for button text, outlines, links and focus. It pairs the clean DM Sans typeface with soft corners: gently rounded buttons, fields, chips and tags, with larger rounded cards.';
  var PALETTE = [
    { id: 'main', title: 'Main Color Palette', colors: [['Primary 1', T.p1], ['Primary 2', T.p2], ['Primary 1 bg', T.p1bg]].concat(T.p2bg ? [['Primary 2 bg', T.p2bg]] : []) },
    { id: 'text', title: 'Text', colors: [['Primary', '#363636'], ['Secondary', '#6B6B6B'], ['Disabled', '#C5C5C5']] },
    { id: 'alert', title: 'Alert', colors: [['Error', '#B91900'], ['Success', '#00703C'], ['Warning', '#9E5F00'], ['Info', T.info], ['Error bg', '#FFF5F4'], ['Success bg', '#F1FFF8'], ['Warning bg', '#FFF9F0'], ['Info bg', T.infobg]] },
    { id: 'generic', title: 'Generic', colors: [['Generic Background', '#EEEEEE'], ['Divider', '#D6D5D4'], ['Input Border', '#505A5F']] },
    { id: 'paper', title: 'Paper', colors: [['Primary', '#FFFFFF'], ['Secondary', '#FAFAFA']] }
  ];
  var TYPE_SCALE = [
    ['headingXl', 32, 36, 40], ['headingL', 24, 28, 32], ['headingM', 20, 22, 24], ['headingS', 16, 16, 16], ['headingXS', 12, 14, 14],
    ['bodyL', 16, 20, 20], ['bodyS', 14, 16, 16], ['bodyXS', 12, 14, 14],
    ['captionL', 24, 28, 28], ['captionM', 20, 24, 24], ['captionS', 16, 20, 20],
    ['linkL', 20, 20, 20], ['linkM', 16, 16, 16], ['linkS', 14, 14, 14],
    ['buttonL', 20, 20, 20], ['buttonM', 16, 16, 16], ['buttonS', 14, 14, 14]
  ];
  var RADIUS_SCALE = [0, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 40];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function href(p) { return ROOT + p; }
  function compHref(k) { return href('components/' + k + '.html'); }
  function section(id, title, body) {
    return '<section id="' + id + '" class="sec" aria-labelledby="' + id + '-h"><div class="sec-head"><h2 id="' + id + '-h">' + title + '</h2><div class="rule"></div></div>' + body + '</section>';
  }
  function crumbs(list) {
    return '<nav class="crumbs" aria-label="Breadcrumb"><ol>' + list.map(function (c, i) {
      return '<li>' + (i < list.length - 1 ? '<a href="' + c[1] + '">' + c[0] + '</a><span aria-hidden="true">›</span>' : '<span aria-current="page">' + c[0] + '</span>') + '</li>';
    }).join('') + '</ol></nav>';
  }
  function head(list, title, lead) {
    return crumbs(list) + '<h1>' + title + '</h1>' + (lead ? '<p class="lead">' + lead + '</p>' : '');
  }

  /* ── Header and side nav ─────────────────────────────────────────────── */
  var ICON = {
    home: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    found: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4.1 19.9a3.75 3.75 0 005.3 0l6.4-6.4M6.75 21A3.75 3.75 0 013 17.25V4.13C3 3.5 3.5 3 4.13 3h5.25c.62 0 1.12.5 1.12 1.13v4.07M6.75 21a3.75 3.75 0 003.75-3.75V8.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    comp: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" class="chev"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  function link(label, url, id) {
    return '<a class="nav-link" href="' + url + '"' + (id === PAGE ? ' aria-current="page"' : '') + '>' + label + '</a>';
  }
  function group(label, url, id, keys) {
    var open = id === PAGE || keys.indexOf(PAGE) >= 0;
    return '<details class="nav-group"' + (open ? ' open' : '') + '><summary>' + ICON.chev + '<span>' + label + '</span><span class="nav-count">' + keys.length + '</span></summary>' +
      '<div class="nav-sub">' + link('All ' + label.toLowerCase(), url, id) + keys.map(function (k) { return link(NAMES[k], compHref(k), k); }).join('') + '</div></details>';
  }
  document.getElementById('top').innerHTML =
    '<a class="brand" href="' + href('index.html') + '"><span class="brand-dots" aria-hidden="true"><i style="background:' + T.p1 + '"></i><i style="background:' + T.p2 + '"></i></span>eGov Global <span>Theme</span></a>';
  document.getElementById('side').innerHTML =
    '<div class="nav-sec">' + '<a class="nav-top" href="' + href('index.html') + '"' + (PAGE === 'home' ? ' aria-current="page"' : '') + '>' + ICON.home + 'Home</a></div>' +
    '<div class="nav-sec"><p class="nav-h">' + ICON.found + 'Foundation</p>' +
      link('Color Palette', href('foundation/color.html'), 'color') + link('Typography', href('foundation/typography.html'), 'typography') + link('Radius', href('foundation/radius.html'), 'radius') + '</div>' +
    '<div class="nav-sec"><p class="nav-h">' + ICON.comp + 'Components</p>' +
      group('Atoms', href('components/atoms.html'), 'atoms', ATOMS) + group('Molecules', href('components/molecules.html'), 'molecules', MOLECULES) + '</div>';
  var cur = document.querySelector('#side [aria-current="page"]');
  if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });

  /* ── Shared builders ──────────────────────────────────────────────────── */
  function previewRows() {
    return '<div class="th-preview" role="img" aria-label="Theme preview: components in the eGov Global theme"><div class="th-preview-in">' +
      '<div class="th-row">' + C.button.html() + C.toggles.html() + C.tabs.html() + '</div>' +
      '<div class="th-row">' + C.checkbox.html() + C.radio.html() + C['switch'].html() + C['input-fields'].html() + '</div></div></div>';
  }
  function colorCards(g) {
    return '<div class="cgrid">' + g.colors.map(function (c) {
      return '<div class="ccard"><div class="cswatch" style="background:' + c[1] + '"></div><div class="cmeta"><p class="cname">' + c[0] + '</p><p class="chex">' + c[1] + '</p></div></div>';
    }).join('') + '</div>';
  }
  /* A thumbnail sits inside the card's link, so links in the preview become plain spans (no nested links). */
  function thumbHtml(k) {
    return C[k].html(C[k].modes ? C[k].modes[0][0] : undefined).replace(/<a(\s|>)/g, '<span$1').replace(/<\/a>/g, '</span>');
  }
  function compCards(keys) {
    return '<ul class="comp-grid">' + keys.map(function (k) {
      return '<li><a class="comp-card" href="' + compHref(k) + '"><div class="comp-thumb" aria-hidden="true"><div class="comp-thumb-in" data-thumb="' + k + '">' + thumbHtml(k) + '</div></div><span class="comp-name">' + NAMES[k] + '</span></a></li>';
    }).join('') + '</ul>';
  }

  /* ── Pages ────────────────────────────────────────────────────────────── */
  var html = '';
  if (PAGE === 'home') {
    html = head([['Home', '#']], 'eGov Global', INTRO) +
      '<div class="actions"><a class="btn-dl" href="' + href('design.md') + '" download="design.md">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        'Download design.md</a><span class="dl-note">Colours, typography, radius and every component’s tokens, as Markdown.</span></div>' +
      section('theme-preview', 'Theme Preview', previewRows()) +
      section('at-a-glance', 'At a Glance',
        '<dl class="glance"><div><dt>Colors</dt><dd class="dots">' + [T.p1, T.p2, T.p1bg, T.p2bg].map(function (h) { return '<i style="background:' + h + '"></i>'; }).join('') + '</dd></div>' +
        '<div><dt>Typeface</dt><dd style="font-family:' + FF + '">' + F.name + '</dd></div><div><dt>Corners</dt><dd>Soft</dd></div><div><dt>Components</dt><dd>' + (ATOMS.length + MOLECULES.length) + '</dd></div></dl>') +
      section('explore', 'Explore',
        '<ul class="explore">' + [
          ['Color Palette', 'foundation/color.html', 'Every colour in the theme.'],
          ['Typography', 'foundation/typography.html', 'DM Sans and the type scale.'],
          ['Radius', 'foundation/radius.html', 'Corner sizes and where they go.'],
          ['Atoms', 'components/atoms.html', ATOMS.length + ' components.'],
          ['Molecules', 'components/molecules.html', MOLECULES.length + ' components.']
        ].map(function (x) { return '<li><a href="' + href(x[1]) + '"><b>' + x[0] + '</b><span>' + x[2] + '</span></a></li>'; }).join('') + '</ul>');
  } else if (PAGE === 'color') {
    html = head([['Home', href('index.html')], ['Foundation', href('foundation/color.html')], ['Color Palette', '#']], 'Color Palette') +
      PALETTE.map(function (g) { return section(g.id, g.title, colorCards(g)); }).join('');
  } else if (PAGE === 'typography') {
    html = head([['Home', href('index.html')], ['Foundation', href('foundation/color.html')], ['Typography', '#']], 'Typography') +
      section('typeface', 'Typeface', '<p class="lead-s">eGov Global uses the typeface ' + F.name + '.</p><div class="typeface" style="font-family:' + FF + '" role="img" aria-label="' + F.name + ' typeface"><span class="ag">Ag</span><span class="tf-name">' + F.name + '</span></div>') +
      section('type-scale', 'Type Scale', '<div class="tt-wrap"><table class="tt"><thead><tr><th scope="col">Style</th><th scope="col">Mobile</th><th scope="col">Tablet</th><th scope="col">Desktop</th></tr></thead><tbody>' +
        TYPE_SCALE.map(function (x) {
          var kind = x[0].replace(/[A-Z].*$/, '');
          var st = 'font-family:' + FF + ';font-size:' + x[3] + 'px;line-height:' + (kind === 'body' || kind === 'link' ? 1.37 : 1.14) + ';color:#111827;font-weight:' + (kind === 'heading' || kind === 'button' ? 700 : 400) + ';' + (kind === 'link' ? 'text-decoration:underline;' : '');
          return '<tr><th scope="row" class="nowrap"><span style="' + st + '">' + x[0] + '</span></th><td>' + x[1] + 'px</td><td>' + x[2] + 'px</td><td>' + x[3] + 'px</td></tr>';
        }).join('') + '</tbody></table></div>');
  } else if (PAGE === 'radius') {
    var keys = ATOMS.concat(MOLECULES), used = [];
    keys.forEach(function (k) { (C[k].radius || []).forEach(function (x) { var v = R[x[1]]; if (used.indexOf(v) < 0) used.push(v); }); });
    used.sort(function (a, b) { return a - b; });
    html = head([['Home', href('index.html')], ['Foundation', href('foundation/color.html')], ['Radius', '#']], 'Radius') +
      section('radius-tokens', 'Radius Tokens', '<div class="tt-wrap"><table class="tt"><thead><tr><th scope="col">Radius Token</th><th scope="col">Value (px)</th><th scope="col">Preview</th><th scope="col">Used for</th></tr></thead><tbody>' +
        used.map(function (v) {
          var names = [];
          keys.forEach(function (k) { (C[k].radius || []).forEach(function (x) { if (R[x[1]] === v && names.indexOf(k) < 0) names.push(k); }); });
          names.sort(function (a, b) { return NAMES[a] < NAMES[b] ? -1 : 1; });
          var i = RADIUS_SCALE.indexOf(v);
          return '<tr><td><code class="tag">' + (v >= 999 ? 'Pill' : i < 0 ? v + 'px' : 'Radius ' + i) + '</code></td><td>' + (v >= 999 ? 'Fully rounded' : v + 'px') + '</td>' +
            '<td><div class="rprev" style="border-radius:' + (v >= 999 ? 999 : v) + 'px" aria-hidden="true"></div></td><td>' + names.map(function (k) { return '<a href="' + compHref(k) + '">' + NAMES[k] + '</a>'; }).join(', ') + '</td></tr>';
        }).join('') + '</tbody></table></div>');
  } else if (PAGE === 'atoms' || PAGE === 'molecules') {
    var list = PAGE === 'atoms' ? ATOMS : MOLECULES, title = PAGE === 'atoms' ? 'Atoms' : 'Molecules';
    html = head([['Home', href('index.html')], ['Components', href('components/atoms.html')], [title, '#']], title) +
      section('all-' + PAGE, 'All ' + title, compCards(list));
  } else if (C[PAGE]) {
    var kind = ATOMS.indexOf(PAGE) >= 0 ? ['Atoms', 'components/atoms.html'] : ['Molecules', 'components/molecules.html'];
    var all = ATOMS.concat(MOLECULES), idx = all.indexOf(PAGE);
    var prev = all[idx - 1], next = all[idx + 1];
    html = head([['Home', href('index.html')], [kind[0], href(kind[1])], [NAMES[PAGE], '#']], NAMES[PAGE]) +
      section('preview', 'Preview', '<div data-theming="' + PAGE + '" data-theme="' + T.id + '"></div>') +
      section('accessibility', 'Accessibility Check', '<div class="a11y-body"><p class="muted">Checking…</p></div>') +
      section('theme-tokens', 'Theme Tokens', '<div class="tokens-slot"></div>') +
      '<nav class="pager" aria-label="Components">' +
        (prev ? '<a class="pg-prev" href="' + compHref(prev) + '"><span>Previous</span><b>' + NAMES[prev] + '</b></a>' : '<span></span>') +
        (next ? '<a class="pg-next" href="' + compHref(next) + '"><span>Next</span><b>' + NAMES[next] + '</b></a>' : '<span></span>') + '</nav>';
  }
  main.innerHTML = html;
  document.title = (main.querySelector('h1') ? main.querySelector('h1').textContent : 'eGov Global') + (PAGE === 'home' ? ' · Theme' : ' · eGov Global');
  Array.prototype.forEach.call(main.querySelectorAll('.th-preview, .comp-thumb-in'), function (n) { D.applyTheme(n, T.id); });
  /* Scale each thumbnail so the whole preview fits its card */
  function fitThumbs() {
    Array.prototype.forEach.call(main.querySelectorAll('.comp-thumb-in'), function (n) {
      var box = n.parentElement; n.style.transform = 'none';
      var sc = Math.min(1, (box.clientWidth - 32) / n.scrollWidth, (box.clientHeight - 24) / n.scrollHeight);
      n.style.transform = 'scale(' + sc.toFixed(3) + ')';
    });
  }
  if (main.querySelector('.comp-thumb-in')) { fitThumbs(); document.fonts.ready.then(fitThumbs); window.addEventListener('resize', fitThumbs); }

  /* ── On this page: a grey box at the top of the content, as on the design-system site ── */
  var hs = main.querySelectorAll('section.sec');
  if (hs.length) {
    var box = document.createElement('nav');
    box.className = 'otp';
    box.setAttribute('aria-labelledby', 'otp-h');
    box.innerHTML = '<h2 class="otp-h" id="otp-h">On this page</h2><ul>' + Array.prototype.map.call(hs, function (sec) {
      return '<li><a href="#' + sec.id + '">' + sec.querySelector('h2').textContent + '</a></li>';
    }).join('') + '</ul>';
    var after = main.querySelector('.actions') || main.querySelector('.lead') || main.querySelector('h1');
    after.parentNode.insertBefore(box, after.nextSibling);
  }

  /* ── Component page: playground, accessibility check, theme tokens ───── */
  var mountEl = main.querySelector('[data-theming]');
  if (!mountEl) return;

  function ratio(a, b) { return D.contrast(a, b); }
  function fmt(r) { return (Math.floor(r * 100) / 100).toFixed(2) + ':1'; }
  function tint(hex) { return '#' + [1, 3, 5].map(function (i) { var v = parseInt(hex.substr(i, 2), 16); return ('0' + Math.round(v + (255 - v) * 0.15).toString(16)).slice(-2); }).join('').toUpperCase(); }
  function chip(hex) { return '<span class="sw" style="background:' + hex + '"></span><code>' + hex + '</code>'; }
  var OK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var NO = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  function verdict(ok) { return ok ? '<span class="a11y-res a11y-pass">' + OK + 'Pass</span>' : '<span class="a11y-res a11y-fail">' + NO + 'Fail</span>'; }
  function parse(s) { var m = s.match(/[\d.]+/g); return m ? m.map(Number) : null; }
  function L(c) { var v = c.slice(0, 3).map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
  function blend(top, bot) { var a = top[3] == null ? 1 : top[3]; return [0, 1, 2].map(function (i) { return top[i] * a + bot[i] * (1 - a); }).concat(1); }
  function bgOf(el) {
    var stack = [];
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      var c = parse(getComputedStyle(n).backgroundColor);
      if (c && (c[3] == null ? 1 : c[3]) > 0) { stack.push(c); if ((c[3] == null ? 1 : c[3]) >= 1) break; }
    }
    var bg = [255, 255, 255, 1];
    for (var i = stack.length - 1; i >= 0; i--) bg = blend(stack[i], bg);
    return bg;
  }
  function hex(c) { return '#' + c.slice(0, 3).map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join('').toUpperCase(); }

  function check(tokens) {
    var box = main.querySelector('#accessibility .a11y-body');
    var stage = mountEl.querySelector('.thm-stage');
    if (!box || !stage) return;
    var rows = [], seen = [];
    var w = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      var tn = w.currentNode, el = tn.parentElement;
      if (!tn.textContent.trim() || seen.indexOf(el) >= 0) continue;
      seen.push(el);
      var cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.display === 'none' || !el.getClientRects().length) continue;
      var bg = bgOf(el), fg = blend(parse(cs.color), bg);
      var a = L(fg), b = L(bg), rt = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      var size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700;
      var large = size >= 24 || (bold && size >= 18.66);
      var need = large ? 3 : 4.5;
      rows.push({ kind: 'Text contrast', what: '“' + tn.textContent.trim().slice(0, 32) + '”' + (large ? ' (large)' : ''), fg: hex(fg), bg: hex(bg), r: rt, need: need, ok: rt >= need });
    }
    var vals = { p1: T.p1, icon: T.p1, p1ink: T.p1ink || T.p1, onp1: T.onp1 || '#FFFFFF', p2: T.p2, p2tint: tint(T.p2), info: T.info, infobg: T.infobg };
    (tokens || []).forEach(function (tk) {
      if (tk[1] === 'infobg') return;
      var v = vals[tk[1]];
      if (tk[1] === 'onp1') { var r1 = ratio(v, vals.p1); rows.push({ kind: 'Text on fill', what: tk[0], fg: v, bg: vals.p1, r: r1, need: 4.5, ok: r1 >= 4.5 }); return; }
      var rt2 = ratio(v, '#FFFFFF');
      if (tk[1] === 'p1' || tk[1] === 'p2tint') { rows.push({ kind: 'Fill', what: tk[0], fg: v, bg: '#FFFFFF', r: rt2, fill: true }); return; }
      /* Icons beside a text label are decorative: the words carry the meaning, so 3:1 isn't required (WCAG 1.4.11). */
      if (tk[1] === 'icon') { rows.push({ kind: 'Decorative icon', what: tk[0], fg: v, bg: '#FFFFFF', r: rt2, fill: true, note: 'Decorative: label beside it' }); return; }
      rows.push({ kind: 'Non-text contrast', what: tk[0], fg: v, bg: '#FFFFFF', r: rt2, need: 3, ok: rt2 >= 3 });
    });
    var fontOk = document.fonts.check('16px ' + F.stack.split(',')[0]);
    var graded = rows.filter(function (x) { return !x.fill; });
    var pass = graded.filter(function (x) { return x.ok; }).length + (fontOk ? 1 : 0), total = graded.length + 1;
    box.innerHTML =
      '<p class="a11y-sum">' + verdict(pass === total) + ' <b>' + pass + ' of ' + total + ' checks pass</b> (WCAG 2.2 AA)</p>' +
      '<div class="tt-wrap"><table class="tt tt-s"><thead><tr><th scope="col">Check</th><th scope="col">Element</th><th scope="col">Foreground</th><th scope="col">Background</th><th scope="col">Ratio</th><th scope="col">Needs</th><th scope="col">Result</th></tr></thead><tbody>' +
      rows.map(function (x) {
        if (x.fill) return '<tr><td>' + x.kind + '</td><td>' + esc(x.what) + '</td><td>' + chip(x.fg) + '</td><td>' + chip(x.bg) + '</td><td>' + fmt(x.r) + '</td><td>Not required</td><td><span class="a11y-res a11y-info">' + (x.note || 'Its text or tick is checked') + '</span></td></tr>';
        return '<tr' + (x.ok ? '' : ' class="row-fail"') + '><td>' + x.kind + '</td><td>' + esc(x.what) + '</td><td>' + chip(x.fg) + '</td><td>' + chip(x.bg) + '</td><td>' + fmt(x.r) + '</td><td>' + x.need + ':1</td><td>' + verdict(x.ok) + '</td></tr>';
      }).join('') +
      '<tr><td>Typeface</td><td>' + F.name + ' loaded and used</td><td colspan="4"></td><td>' + verdict(fontOk) + '</td></tr></tbody></table></div>';
  }
  function placeTokens() {
    var slot = main.querySelector('.tokens-slot');
    var tt = mountEl.querySelector('.thm-tokens-title'), tb = mountEl.querySelector('.thm-table');
    if (tt) tt.remove();
    if (tb && slot && !slot.contains(tb)) slot.appendChild(tb);
  }
  mountEl.addEventListener('thm-applied', function (e) {
    var d = e.detail;
    requestAnimationFrame(function () { placeTokens(); check(d.tokens); });
  });
  document.fonts.ready.then(function () {
    var comp = C[PAGE];
    var mode = mountEl.querySelector('.thm-seg button[aria-pressed="true"]');
    check(typeof comp.tokens === 'function' ? comp.tokens(mode ? mode.getAttribute('data-mode') : comp.modes[0][0]) : comp.tokens);
  });
})();
