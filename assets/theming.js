/* ─────────────────────────────────────────────────────────────────────────────
   Theming — live preview of a component with a theme switcher.
   Usage: <div data-theming="button"></div>  +  <script src="…/theming.js">
   Every preview is plain HTML/CSS driven by two CSS variables:
     --p1  Primary 1 (default #C84C0E)
     --p2  Primary 2 (default #0B4B66)
   ───────────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  /* Themes from Branding Studio (studio-branding/src/ui/Branding.tsx PRESETS + src/lib/theme.ts):
     Primary 1, Primary 2 (heading), Primary 1 bg, font and corner style. */
  var FONTS = {
    roboto: { name: 'Roboto', stack: "'Roboto', sans-serif" },
    'dm-sans': { name: 'DM Sans', stack: "'DM Sans', sans-serif" },
    'public-sans': { name: 'Public Sans', stack: "'Public Sans', sans-serif" },
    inter: { name: 'Inter', stack: "'Inter', sans-serif" }
  };
  /* Input fields and dropdowns keep 6px corners in every theme (input). The File Uploader field follows the theme (upload). */
  var RADII = {
    classic: { name: 'Classic', btn: 0, toggle: 0, tag: 4, cb: 0, input: 6, upload: 0, alert: 0, toast: 0, callout: 0, acc: 4, seltag: 2, lg: 4, footer: 0, nav: 0, otp: 0, tooltip: 4, panel: 0, menu: 0, sheet: 0, chip: 4, tab: 4 },
    /* Horizon: radius scale starts at Radius 2 (6px); Radius 3 = 8, Radius 5 = 12. No pills. */
    rounded: { name: 'Rounded', btn: 6, toggle: 6, tag: 6, cb: 6, input: 6, upload: 6, alert: 8, toast: 8, callout: 8, acc: 8, seltag: 6, lg: 12, footer: 12, nav: 12, otp: 6, tooltip: 8, panel: 8, menu: 8, sheet: 12, chip: 6, tab: 6 },
    pill:    { name: 'Pill',    btn: 9999, toggle: 9999, tag: 9999, cb: 8, input: 6, upload: 8, alert: 8, toast: 8, callout: 8, acc: 8, seltag: 8, lg: 12, footer: 12, nav: 12, otp: 8, tooltip: 8, panel: 8, menu: 8, sheet: 12, chip: 9999, tab: 8 },
    /* eGov Global (lnp.egov.org.in tokens): 8px buttons, fields, chips and tags, 16px cards and panels. No pills. */
    soft:    { name: 'Soft',    btn: 8, toggle: 8, tag: 8, cb: 6, input: 6, upload: 8, alert: 8, toast: 8, callout: 8, acc: 8, seltag: 8, lg: 16, footer: 16, nav: 16, otp: 8, tooltip: 8, panel: 8, menu: 8, sheet: 16, chip: 8, tab: 8 }
  };
  var RADIUS_KEYS = ['btn', 'toggle', 'tag', 'cb', 'input', 'upload', 'alert', 'toast', 'callout', 'acc', 'seltag', 'lg', 'footer', 'nav', 'otp', 'tooltip', 'panel', 'menu', 'sheet', 'chip', 'tab'];
  var THEMES = [
    /* eGov Global: bright eGov Orange fills, and Primary 1 for icons that sit beside a text label (decorative under WCAG 1.4.11). Button text, strokes and links all use Primary 2: Global Deep #0B3D5E nudged one step to #0B3C5D so text on orange is 4.54:1 (was 4.48:1). Primary 2 (Global Deep) for Primary 1 text and lines, as orange on white is 2.54:1. Primary 2 bg is Light Grey so it is not mistaken for the DIGIT Info bg. */
    { id: 'egov', name: 'eGov Global', p1: '#F58522', onp1: '#0B3C5D', p1ink: '#0B3C5D', p2: '#0B3C5D', p1bg: '#FAF4E8', p2bg: '#E8ECF2', info: '#0057BD', infobg: '#EFF8FF', font: 'dm-sans', radius: 'soft' }
  ];
  function themeById(id) { return THEMES.filter(function (t) { return t.id === id; })[0] || THEMES[0]; }
  var TOKEN_LABEL = { p1: 'Primary 1', p1ink: 'Primary 1 (text and lines)', icon: 'Primary 1', onp1: 'Button text', txt: 'Content text', txt2: 'Content text (secondary)', p2: 'Primary 2', p2tint: 'Primary 2 (tint)', info: 'Info', infobg: 'Info bg' };
  var STORE_KEY = 'digit-theming';
  var NAMES = { button: 'Button', 'alert-card': 'Alert Card', 'input-fields': 'Input Fields', radio: 'Radio' };

  /* ── colour helpers ─────────────────────────────────────────────────────── */
  function hexToRgb(h) {
    h = h.replace('#', '');
    return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
  }
  function rgbToHex(c) {
    return '#' + c.map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join('').toUpperCase();
  }
  function mixWhite(hex, amt) { // amt 0..1 of white
    return rgbToHex(hexToRgb(hex).map(function (v) { return v + (255 - v) * amt; }));
  }
  function lum(hex) {
    var c = hexToRgb(hex).map(function (v) {
      v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    var x = lum(a), y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  function validHex(h) { return /^#[0-9A-Fa-f]{6}$/.test(h); }

  /* ── icons ──────────────────────────────────────────────────────────────── */
  var I = {
    check:   '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    caret:   '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 10l5 5 5-5z" fill="currentColor"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    right:   '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M10 7l5 5-5 5z" fill="currentColor"/></svg>',
    close:   '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    people:  '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>',
    person:  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>',
    edit:    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
    view:    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17a5 5 0 110-10 5 5 0 010 10zm0-8a3 3 0 100 6 3 3 0 000-6z"/></svg>',
    filter:  '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M4.25 5.61C6.27 8.2 10 13 10 13v6c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-6s3.72-4.8 5.74-7.39A1 1 0 0018.95 4H5.04a1 1 0 00-.79 1.61z"/></svg>',
    upload:  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M5 20h14v-2H5v2zm0-10h4v6h6v-6h4l-7-7-7 7z"/></svg>',
    menu:    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>',
    home:    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>',
    globe:   '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.93 6h-2.95a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14a8.2 8.2 0 010-4h3.38a16.5 16.5 0 000 4H4.26zm.81 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 015.07 16zm2.95-8H5.07a7.99 7.99 0 014.33-3.56A15.65 15.65 0 008.02 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66a14.7 14.7 0 010-4h4.68a14.7 14.7 0 010 4zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 01-4.33 3.56zM16.36 14a16.5 16.5 0 000-4h3.38a8.2 8.2 0 010 4h-3.38z"/></svg>',
    module:  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20 2H4a2 2 0 00-2 2v18l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2z"/></svg>',
    help:    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26A2 2 0 1010 9H8a4 4 0 118 0c0 .88-.36 1.68-.93 2.25z"/></svg>',
    logout:  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5a2 2 0 00-2 2v4h2V5h14v14H5v-4H3v4a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z"/></svg>',
    search:  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>',
    success: '<svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    info:    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>',
    alertOutline: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7v6.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="16.6" r="1.4" fill="currentColor"/></svg>',
    arrowL:  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>',
    arrowR:  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>',
    infoOut: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    doc:     '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-2 14H7v-2h10v2zm0-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>',
    alert:   '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>'
  };

  /* ── small builders ─────────────────────────────────────────────────────── */
  function btn(kind, label, extra) {
    return '<span class="thm-btn thm-' + kind + '"' + (extra ? ' style="' + extra + '"' : '') + '>' + label + '</span>';
  }
  function field(text, focused) {
    return '<div class="thm-field' + (focused ? ' thm-field-focus' : '') + '"><span>' + text + '</span><span class="thm-muted">' + I.caret + '</span></div>';
  }
  function cb(state, label) { // state: on | mixed | off
    var inner = state === 'on' ? I.check : state === 'mixed' ? '<span class="thm-cb-dash"></span>' : '';
    return '<div class="thm-row"><span class="thm-cb thm-cb-' + state + '">' + inner + '</span><span>' + label + '</span></div>';
  }
  function radio(on, label) {
    return '<div class="thm-row"><span class="thm-radio' + (on ? ' thm-radio-on' : '') + '"></span><span>' + label + '</span></div>';
  }

  /* ── component previews + token maps ────────────────────────────────────── */
  var C = {
    button: {
      tokens: [['Primary button fill and stroke', 'p1'], ['Primary button label', 'onp1'], ['Secondary button stroke and label', 'p1ink'], ['Tertiary button label', 'p1ink'], ['Link button label and underline', 'p1ink']],
      radius: [['Primary and secondary button corners', 'btn']],
      font: 'Button labels',
      html: function () {
        return '<div class="thm-wrap">' + btn('primary', 'Submit') + btn('secondary', 'Cancel') + btn('tertiary', 'Skip') + '<span class="thm-link">Learn More</span></div>';
      }
    },
    checkbox: {
      tokens: [['Checked checkbox stroke and tick', 'p1ink'], ['Indeterminate checkbox stroke and fill', 'p1ink']],
      radius: [['Checkbox corners', 'cb']],
      font: 'Checkbox labels',
      html: function () { return '<div class="thm-col">' + cb('off', 'Unchecked') + cb('mixed', 'Indeterminate') + cb('on', 'Checked') + '</div>'; }
    },
    radio: {
      tokens: [['Selected radio ring and dot', 'p1ink']],
      radius: [],
      font: 'Radio labels',
      html: function () { return '<div class="thm-col">' + radio(true, 'Option A') + radio(false, 'Option B') + radio(false, 'Option C') + '</div>'; }
    },
    switch: {
      tokens: [['Switch track when on', 'p1ink']],
      radius: [],
      font: 'Switch labels',
      html: function () {
        return '<div class="thm-col"><div class="thm-row"><span class="thm-switch thm-switch-on"><span></span></span><span>Active</span></div>' +
               '<div class="thm-row"><span class="thm-switch"><span></span></span><span>Inactive</span></div></div>';
      }
    },
    toggles: {
      tokens: [['Selected toggle item fill', 'p1'], ['Selected toggle item label', 'onp1']],
      radius: [['Toggle corners', 'toggle']],
      font: 'Toggle item labels',
      html: function () {
        return '<div class="thm-toggle"><span>Toggle 1</span><span class="on">Toggle 2</span><span>Toggle 3</span></div>';
      }
    },
    stepper: {
      tokens: [['Completed and current step circle', 'p1'], ['Number and tick in those circles', 'onp1'], ['Connector between completed steps', 'p1']],
      radius: [],
      font: 'Step labels and numbers',
      html: function () {
        var s = function (st, n, label) {
          return '<div class="thm-step thm-step-' + st + '"><span class="thm-step-dot">' + (st === 'done' ? I.check : n) + '</span><span class="thm-step-label">' + label + '</span></div>';
        };
        return '<div class="thm-stepper">' + s('done', 1, 'Step 1') + '<span class="thm-step-line on"></span>' + s('current', 2, 'Step 2') +
               '<span class="thm-step-line"></span>' + s('todo', 3, 'Step 3') + '<span class="thm-step-line"></span>' + s('todo', 4, 'Step 4') + '</div>';
      }
    },
    tabs: {
      tokens: [['Active tab stroke and label', 'p1ink']],
      radius: [['Tab top corners', 'tab']],
      font: 'Tab labels',
      html: function () { return '<div class="thm-tabs"><span>Tab 1</span><span class="on">Tab 2</span><span>Tab 3</span></div>'; }
    },
    'selection-tags': {
      tokens: [['Selected tag fill and stroke', 'p1'], ['Selected tag label', 'onp1']],
      radius: [['Selection tag corners', 'seltag']],
      font: 'Tag labels',
      html: function () {
        return '<div class="thm-seltags"><span class="on">Option 1</span><span>Option 2</span><span>Option 3</span><span>Option 4</span></div>';
      }
    },
    'dropdown-single-select': {
      tokens: [['Dropdown field stroke when open', 'p1ink'], ['Selected option fill', 'p1'], ['Selected option text', 'onp1']],
      radius: [['Dropdown field corners', 'input']],
      font: 'Label, field value and option text',
      html: function () {
        return '<div class="thm-dd"><div class="thm-label">Label</div>' + field('Option B', true) +
               '<div class="thm-menu"><div>Option A</div><div class="on">Option B</div><div>Option C</div><div>Option D</div></div></div>';
      }
    },
    'dropdown-multi-select': {
      tokens: [['Dropdown field stroke when open', 'p1ink'], ['Selected option fill', 'p1'], ['Selected option text', 'onp1']],
      radius: [['Dropdown field corners', 'input']],
      font: 'Label, field value and option text',
      html: function () {
        var o = function (on, t) { return '<div class="' + (on ? 'on' : '') + '"><span class="thm-cb thm-cb-' + (on ? 'inv' : 'off') + ' thm-cb-sm">' + (on ? I.check : '') + '</span>' + t + '</div>'; };
        return '<div class="thm-dd"><div class="thm-label">Country of birth</div>' + field('2 Selected', true) +
               '<div class="thm-menu thm-menu-cb">' + o(false, 'Australia') + o(true, 'Austria') + o(true, 'Bahamas') + o(false, 'Canada') + '</div></div>';
      }
    },
    'file-uploader': {
      tokens: [['Remove (X) button on file previews', 'p2']],
      radius: [['Upload field corners', 'upload']],
      contains: ['button'],
      font: 'Label and field text',
      html: function () {
        var th = '<div class="thm-thumb"><span class="thm-thumb-x">' + I.close + '</span></div>';
        return '<div class="thm-dd" style="width:360px"><div class="thm-label">Upload document</div><div class="thm-wrap" style="flex-wrap:nowrap;gap:12px">' +
               '<div class="thm-field" style="flex:1;border-radius:var(--r-upload,0)"><span>2 Uploaded</span></div>' + btn('secondary', I.upload + 'Upload') + '</div>' +
               '<div class="thm-wrap" style="margin-top:12px;gap:12px">' + th + th + '</div></div>';
      }
    },
    breadcrumbs: {
      tokens: [['Links to previous levels', 'p1ink']],
      note: 'The current page is in grey in every theme.',
      radius: [],
      font: 'Breadcrumb links and current page',
      html: function () {
        return '<div class="thm-crumbs"><a>Home</a><i>/</i><a>Previous1</a><i>/</i><a>Previous2</a><i>/</i><span>Current</span></div>';
      }
    },
    'alert-card': {
      tokens: [['Alert card icon, title and stroke', 'info'], ['Alert card background', 'infobg']],
      radius: [['Alert card corners', 'alert']],
      font: 'Alert title and message',
      infoPair: true,
      html: function () {
        return '<div class="thm-alert"><div class="thm-alert-head"><span>' + I.info + '</span><b>Info</b></div>' +
               '<p>Application process will take a minute to complete. You can expect the service to get completed in 24 hrs from the time of payment.</p></div>';
      }
    },
    toast: {
      tokens: [['Info toast background', 'info']],
      radius: [['Toast corners', 'toast']],
      font: 'Toast message',
      infoOnWhite: true,
      html: function () {
        return '<div class="thm-toast"><span>' + I.info + '</span><span style="flex:1">Info Toast Message</span><span>' + I.close + '</span></div>';
      }
    },
    popups: {
      tokens: [],
      radius: [['Popup card corners', 'lg']],
      contains: ['button', 'alert-card'],
      font: 'Heading, sub heading and body text',
      html: function () {
        return '<div class="thm-pop">' +
          '<div class="thm-pop-head"><span class="thm-pop-icon">' + I.alertOutline + '</span>' +
            '<div class="thm-pop-titles"><div class="thm-pop-h">Heading</div><div class="thm-pop-sub">Sub Heading</div></div>' +
            '<span class="thm-pop-x">' + I.close + '</span></div>' +
          '<p class="thm-pop-body">Please contact the administrator if you have forgotten your password.</p>' +
          '<div class="thm-pop-info"><div class="thm-pop-info-h"><span>' + I.info + '</span><b>Info</b></div><div class="thm-pop-info-t">This is an Info Card</div></div>' +
          '<div class="thm-pop-actions">' + btn('secondary', 'Cancel') + btn('primary', 'Submit') + '</div></div>';
      }
    },
    'panel-card': {
      tokens: [],
      radius: [['Panel card corners', 'lg'], ['Green panel corners', 'panel']],
      contains: ['button'],
      font: 'Message and description',
      html: function () {
        return '<div class="thm-card" style="width:380px;padding:0;overflow:hidden"><div class="thm-success" style="margin:24px 24px 0;border-radius:var(--r-panel,0)">' + I.success + '<div>Success Message !</div></div>' +
               '<p class="thm-p" style="padding:24px 24px 0;color:var(--txt2b)">The data has been recorded successfully.</p>' +
               '<div class="thm-wrap thm-end" style="padding:16px 24px 24px">' + btn('secondary', 'Go Back') + btn('primary', 'Continue') + '</div></div>';
      }
    },
    footer: {
      tokens: [],
      radius: [['Footer top corners', 'footer']],
      contains: ['button'],
      font: 'Footer text',
      html: function () {
        return '<div class="thm-footer"><span class="thm-muted" style="font-size:14px">Powered by DIGIT</span><div class="thm-wrap">' + btn('secondary', I.arrowL + 'Back') + btn('primary', 'Next' + I.arrowR) + '</div></div>';
      }
    },
    'filter-card': {
      tokens: [['Filter heading', 'p2'], ['Filter heading icon', 'icon'], ['Clear Filters link', 'p1ink']],
      radius: [['Filter card corners', 'lg']],
      contains: ['button', 'input-fields', 'radio'],
      font: 'Heading and link text',
      html: function () {
        return '<div class="thm-card" style="width:320px"><div class="thm-card-head"><span class="thm-icon">' + I.filter + '</span><div class="thm-h thm-p2">Filter</div><span class="thm-x">' + I.close + '</span></div>' +
               '<div class="thm-label">Name</div><div class="thm-field" style="margin-bottom:16px"><span></span></div>' +
               '<div class="thm-label">Gender</div><div class="thm-col" style="gap:10px;margin-bottom:20px">' + radio(false, 'Label') + radio(false, 'Label') + '</div>' +
               btn('primary', 'Apply Filters', 'width:100%;justify-content:center') + '<div class="thm-p1" style="text-align:center;margin-top:16px;font-weight:500">Clear Filters</div></div>';
      }
    },
    'landing-page-card': {
      tokens: [['Card title', 'p2'], ['Card icon', 'icon'], ['Menu links', 'p1ink'], ['Menu link icons', 'icon']],
      radius: [['Card corners', 'lg']],
      font: 'Card title, metrics and menu links',
      html: function () {
        var l = function (ic, t) { return '<div class="thm-row thm-p1" style="font-weight:500"><span class="thm-icon" style="display:inline-flex">' + ic + '</span>' + t + '</div>'; };
        return '<div class="thm-card" style="width:300px"><div class="thm-card-head" style="align-items:center;gap:16px;padding-bottom:16px;border-bottom:1px solid #D6D5D4"><span class="thm-icon thm-ic40" style="display:inline-flex">' + I.people + '</span><div class="thm-h thm-p2" style="flex:1;font-size:20px">Dashboards</div></div>' +
               '<div class="thm-metrics"><div><b>40</b><span>Lorem Ipsum</span></div><div><b>40</b><span>Lorem Ipsum</span></div></div>' +
               '<div class="thm-col" style="gap:24px">' + l(I.person, 'Create User') + l(I.edit, 'Edit User') + l(I.view, 'View User') + '</div></div>';
      }
    },
    timeline: {
      tokens: [['Completed and in-progress markers', 'p1'], ['Tick in completed markers', 'onp1'], ['Connector between completed events', 'p1'], ['View Details link', 'p1ink']],
      radius: [],
      font: 'Event titles, dates and link',
      html: function () {
        return '<div class="thm-timeline">' +
          '<div class="thm-tl thm-tl-done"><span class="thm-tl-dot">' + I.check + '</span><div><b>Completed</b><div class="thm-muted">18 / 02 / 2023 11:00 PM</div></div></div>' +
          '<div class="thm-tl thm-tl-prog"><span class="thm-tl-dot"></span><div><b>In progress</b><div class="thm-muted">18 / 02 / 2023 11:00 PM</div><div class="thm-link" style="margin-top:6px">View Details</div></div></div>' +
          '<div class="thm-tl thm-tl-todo"><span class="thm-tl-dot"></span><div><b class="thm-muted">Upcoming</b></div></div></div>';
      }
    },
    'side-panel': {
      tokens: [['Header title', 'p2']],
      radius: [['Side panel corners', 'lg']],
      contains: ['button'],
      font: 'Header title and body text',
      html: function () {
        return '<div class="thm-card" style="width:320px;padding:0"><div class="thm-card-head" style="padding:20px 24px;border-bottom:1px solid #D6D5D4;margin:0"><div class="thm-h thm-p2" style="flex:1;font-size:24px">Header</div><span class="thm-x">' + I.close + '</span></div>' +
               '<p class="thm-p" style="padding:16px 24px">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>' +
               '<div style="padding:16px 24px;border-top:1px solid #D6D5D4" class="thm-col">' + btn('primary', 'Save', 'justify-content:center') + btn('secondary', 'Cancel', 'justify-content:center') + '</div></div>';
      }
    },
    accordion: {
      tokens: [['Title icon (optional, beside the title)', 'icon']],
      radius: [['Accordion section corners', 'acc']],
      font: 'Title and content text',
      html: function () {
        /* Same as the main Accordion image (measured): no icon, 16px bold title, inset divider, 16px grey body, 24px padding.
           Below it, the same accordion collapsed with the optional title icon. */
        return '<div style="width:828px;max-width:100%"><div class="thm-acc">' +
          '<div class="thm-acc-head" style="border:0;padding:28px 24px 26px;gap:16px"><b style="font-size:16px;color:var(--txt)">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</b>' +
          '<span style="display:inline-flex;color:var(--txt)">' + I.chevron.replace('width="20" height="20"', 'width="24" height="24"') + '</span></div>' +
          '<div style="height:1px;background:#D6D5D4;margin:0 24px"></div>' +
          '<div class="thm-acc-body" style="padding:24px 24px 26px;font-size:16px;line-height:1.37;color:var(--txt2b)">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</div></div>' +
          /* With the optional icon beside the title (collapsed) */
          '<div class="thm-acc" style="margin-top:16px">' +
          '<div class="thm-acc-head" style="border:0;padding:24px;gap:16px"><span class="thm-icon" style="display:inline-flex">' + I.doc + '</span><b style="font-size:16px;color:var(--txt)">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</b>' +
          '<span style="display:inline-flex;color:var(--txt);transform:rotate(-90deg)">' + I.chevron.replace('width="20" height="20"', 'width="24" height="24"') + '</span></div></div></div>';
      }
    },
    callout: {
      tokens: [],
      radius: [['Callout corners', 'callout']],
      contains: ['button'],
      font: 'Message',
      html: function () {
        return '<div class="thm-callout"><span class="thm-callout-arrow"></span><p class="thm-p" style="margin:0 0 16px">Fill in the forms to register households.</p>' +
               '<div class="thm-wrap thm-end">' + btn('secondary', I.arrowL + 'Previous') + btn('primary', 'Next' + I.caret) + '</div></div>';
      }
    },
    header: {
      tokens: [['Header bar background', 'p2']],
      radius: [],
      font: 'Logo text, city and language labels',
      html: function () {
        return '<div class="thm-header"><span>' + I.menu + '</span><b class="thm-logo">DIGIT</b><span class="thm-sep"></span><span>Logo Placeholder</span>' +
               '<span style="flex:1"></span><span class="thm-row" style="gap:2px">City' + I.caret + '</span><span class="thm-row" style="gap:2px">Language' + I.caret + '</span><span class="thm-avatar">A</span></div>';
      }
    },
    hamburger: {
      tokens: [['Drawer background', 'p2']],
      radius: [],
      contains: ['button'],
      font: 'Profile and menu item text',
      html: function () {
        var r = function (ic, t) { return '<div class="thm-nav-item">' + ic + '<span style="flex:1">' + t + '</span>' + I.right + '</div>'; };
        return '<div class="thm-drawer"><div class="thm-profile"><span class="thm-avatar thm-avatar-lg">' + I.person + '</span><b>Profile Name</b><span>+258 6387387</span></div>' +
               r(I.home, 'City') + r(I.globe, 'Language') + r(I.module, 'SideNav') + '<div style="flex:1;min-height:40px"></div>' +
               '<div class="thm-nav-item" style="border:0">' + I.upload + '<span>User Manual</span></div>' +
               '<div style="padding:12px 16px 16px"><span class="thm-btn thm-logout">' + I.logout + 'Logout</span></div></div>';
      }
    },
    'side-nav': {
      modes: [['light', 'Light'], ['dark', 'Dark']],
      tokens: function (mode) {
        return mode === 'light'
          ? [['Menu item text and icons', 'p2'], ['Search icon', 'p2'], ['Active menu item fill', 'p1'], ['Active menu item text and icon', 'onp1'], ['Help, Settings and Logout text and icons', 'p2']]
          : [['Navigation background', 'p2'], ['Active menu item fill', 'p1'], ['Active menu item text and icon', 'onp1'], ['Logout button label', 'p1ink'], ['Help, Settings and Logout section background', 'p2tint']];
      },
      radius: [['Side nav exposed corners', 'nav']],
      font: 'Search and menu item text',
      html: function (mode) {
        var r = function (ic, t, on) { return '<div class="thm-nav-item' + (on ? ' on' : '') + '">' + ic + '<span style="flex:1">' + t + '</span></div>'; };
        return '<div class="thm-drawer thm-sidenav' + (mode === 'light' ? ' thm-drawer-light' : '') + '" style="width:240px"><div style="padding:12px"><div class="thm-search"><span>Search</span>' + I.search + '</div></div>' +
               r(I.home, 'Home', true) + r(I.module, 'Module 1') + r(I.module, 'Module 2') + r(I.module, 'Module 3') + '<div style="flex:1;min-height:24px"></div>' +
               '<div class="thm-nav-bottom">' + r(I.help, 'Help') + r(I.module, 'Settings') + r(I.logout, 'Logout') + '</div>' +
               (mode === 'light' ? '<div class="thm-powered">Powered by <b>DIGIT</b></div>' : '') + '</div>';
      }
    },
    loader: {
      tokens: [['Loader dots', 'p2'], ['Loading text', 'p2']],
      radius: [],
      font: 'Loading text',
      html: function () { return '<div class="thm-col" style="align-items:center;gap:0"><span class="thm-loader"><span></span><span></span><span></span><span></span><span></span></span><span class="thm-p2" style="font-weight:500;font-size:20px;line-height:1.14">Loading...</span></div>'; }
    },
    'input-fields': {
      tokens: [['Field stroke when focused', 'p1ink']],
      radius: [['Input field corners', 'input']],
      font: 'Label, value, help text and character count',
      html: function () {
        return '<div class="thm-dd"><div class="thm-label thm-row" style="gap:6px;font-size:16px">Label<span class="thm-muted" style="display:inline-flex">' + I.infoOut + '</span></div>' +
               '<div class="thm-field thm-field-focus"><span>Value</span></div>' +
               '<div class="thm-help"><span>Help text</span><span>5/50</span></div></div>';
      }
    },
    'otp-input': {
      tokens: [['Focused box stroke', 'p1ink']],
      radius: [['OTP box corners', 'otp']],
      font: 'Label and digits',
      html: function () {
        var b = function (v, on) { return '<span class="thm-otp' + (on ? ' on' : '') + '">' + v + '</span>'; };
        return '<div class="thm-col" style="align-items:center;gap:12px"><span style="font-size:18px">Enter OTP</span><div class="thm-wrap" style="gap:12px">' +
               b('2') + b('2') + b('2') + b('', true) + b('') + b('') + '</div></div>';
      }
    },
    panel: {
      tokens: [],
      radius: [['Panel corners', 'panel']],
      font: 'Message, description and number',
      html: function () {
        return '<div class="thm-success thm-panel">' + I.success + '<div style="font-size:24px">Success Message !</div>' +
               '<div style="font-weight:400;font-size:14px">Description</div><div style="font-size:18px;margin-top:-4px">949749795479</div></div>';
      }
    },
    tooltip: {
      tokens: [],
      radius: [['Tooltip corners', 'tooltip']],
      font: 'Tooltip title and text',
      html: function () {
        return '<div class="thm-tip"><b>Tooltip</b><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt</p><span class="thm-tip-arrow"></span></div>';
      }
    },
    'bottom-sheet': {
      tokens: [],
      radius: [['Bottom sheet top corners', 'sheet']],
      font: 'Heading and body text',
      html: function () {
        return '<div class="thm-sheet"><span class="thm-sheet-handle"></span><div class="thm-h" style="color:var(--txt)">Bottom Sheet</div>' +
               '<p class="thm-p" style="margin:12px 0 0">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p></div>';
      }
    },
    'menu-card': {
      tokens: [['Menu icon', 'icon'], ['Menu title', 'p2']],
      radius: [['Menu card corners', 'menu']],
      font: 'Menu title and description',
      html: function () {
        return '<div class="thm-menucard"><div class="thm-row" style="gap:8px"><span class="thm-icon thm-ic40" style="display:inline-flex">' + I.doc + '</span><b class="thm-p2" style="font-size:20px">Menu 2</b></div>' +
               '<p class="thm-p" style="margin:12px 0 0">Use this checklist to supervise the team formation for Registration &amp; Distribution</p></div>';
      }
    },
    chips: {
      tokens: [],
      radius: [['Chip corners', 'chip']],
      font: 'Chip labels',
      html: function () {
        var ch = function (t, err) { return '<span class="thm-chip' + (err ? ' thm-chip-err' : '') + '">' + t + '<span class="thm-chip-x">' + I.close + '</span></span>'; };
        return '<div class="thm-wrap" style="gap:12px">' + ch('Lorem Ipsum') + ch('Lorem Ipsum', true) + '</div>';
      }
    },
    tags: {
      tokens: [['Tag stroke, label and icon', 'p2']],
      radius: [['Tag corners', 'tag']],
      font: 'Tag labels',
      html: function () {
        return '<div class="thm-wrap"><span class="thm-tag">' + I.person + 'Household Head</span><span class="thm-tag">Monochrome Tag</span></div>';
      }
    }
  };

  /* ── styles ─────────────────────────────────────────────────────────────── */
  var CSS = [
    '.thm{font-family:"Open Sans",sans-serif}',
    /* demo frame, in the style of IBM Carbon component demos, using this site's tokens */
    '.thm-frame{border:1px solid #E5E7EB;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.06)}',
    '.thm-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;background:#F4F5F7;border-bottom:1px solid #E5E7EB}',
    '.thm-pick{display:flex;align-items:center;gap:10px;font:600 14px "DM Sans",sans-serif;color:#111827}',
    '.thm-ts{position:relative}',
    '.thm-modes{display:flex;align-items:center;gap:10px;font:600 14px "DM Sans",sans-serif;color:#111827}',
    '.thm-seg{display:inline-flex;border:1px solid #D1D5DB;border-radius:8px;padding:3px;gap:3px;background:#fff}',
    '.thm-seg button{border:0;background:transparent;padding:6px 14px;border-radius:6px;font:500 14px "DM Sans",sans-serif;color:#4B5563;cursor:pointer}',
    '.thm-seg button:hover{background:#F4F5F7;color:#111827}',
    '.thm-seg button[aria-pressed="true"]{background:#0E165D;color:#fff}',
    '.thm-seg button:focus-visible{outline:3px solid #2563EB;outline-offset:1px}',
    '.thm-ts-btn{display:inline-flex;align-items:center;gap:10px;height:38px;min-width:200px;padding:0 12px;border:1px solid #D1D5DB;border-radius:8px;background:#fff;font:500 14px "DM Sans",sans-serif;color:#111827;cursor:pointer}',
    '.thm-ts-btn:hover{border-color:#9CA3AF;background:#F9FAFB}',
    '.thm-ts-btn:focus-visible,.thm-ts-opt:focus-visible{outline:3px solid #2563EB;outline-offset:2px}',
    '.thm-ts-name{flex:1;text-align:left}',
    '.thm-ts-chev{width:7px;height:7px;border-right:2px solid #4B5563;border-bottom:2px solid #4B5563;transform:translateY(-2px) rotate(45deg)}',
    '.thm-ts-btn[aria-expanded="true"] .thm-ts-chev{transform:translateY(2px) rotate(-135deg)}',
    '.thm-ts-list{position:absolute;z-index:20;top:calc(100% + 4px);left:0;min-width:100%;margin:0;padding:4px 0;list-style:none;background:#fff;border:1px solid #D1D5DB;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.1)}',
    '.thm-ts-list[hidden]{display:none}',
    '.thm-ts-opt{display:flex;align-items:center;gap:10px;padding:8px 12px;font:500 14px "DM Sans",sans-serif;color:#111827;cursor:pointer}',
    '.thm-ts-opt:hover,.thm-ts-opt:focus{background:#F4F5F7}',
    '.thm-ts-opt[aria-selected="true"]{font-weight:700}',
    '.thm-ts-tick{margin-left:auto;color:#111827;visibility:hidden;display:inline-flex}.thm-ts-opt[aria-selected="true"] .thm-ts-tick{visibility:visible}',
    '.thm-dots{display:inline-flex}.thm-dots i{width:12px;height:12px;border-radius:50%;border:1.5px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.15)}.thm-dots i+i{margin-left:-4px}',
    '.thm-stage{font-family:var(--thm-font,Roboto,sans-serif);color:var(--txt);background:#FAFAFA;padding:56px 24px;display:flex;justify-content:center;align-items:center;overflow-x:auto;min-height:300px}',
    '.thm-meta{display:flex;flex-wrap:wrap;gap:8px 20px;padding:12px 16px;border-top:1px solid #E5E7EB;font-size:13px;color:#4B5563;background:#fff}',
    '.thm-meta span{display:inline-flex;align-items:center;gap:6px}',
    '.thm-tokens-title{font:600 18px "DM Sans",sans-serif;color:#111827;margin:28px 0 12px}',
    '.thm-table{width:100%;border-collapse:separate;border-spacing:0;font-size:14px;border:1px solid #E5E7EB;border-radius:12px;overflow:hidden}',
    '.thm-table thead th:first-child{border-top-left-radius:11px}.thm-table thead th:last-child{border-top-right-radius:11px}',
    '.thm-table tbody tr:last-child td{border-bottom:0}',
    '.thm-table th{text-align:left;font:600 14px "DM Sans",sans-serif;color:#111827;background:#F4F5F7;padding:10px 16px;border-bottom:1px solid #E5E7EB}',
    '.thm-table td{padding:10px 16px;border-bottom:1px solid #E5E7EB;color:#4B5563;vertical-align:middle}',
    '.thm-sw{display:inline-block;width:14px;height:14px;border-radius:3px;vertical-align:-2px;margin-right:8px;box-shadow:0 0 0 1px rgba(0,0,0,.15)}',
    '.thm-rad{display:inline-block;width:22px;height:16px;border:2px solid #4B5563;vertical-align:-3px;margin-right:8px}',
    '.thm-table code{font:12px "JetBrains Mono",monospace;color:#6B7280}',
    '.thm-contains{margin:12px 0 0;font-size:14px;color:#4B5563}.thm-contains a{color:#0E165D;font-weight:600;text-decoration:underline}.thm-contains a:focus-visible{outline:3px solid #2563EB;outline-offset:2px}',
    '@media (max-width:640px){.thm-ts-btn{min-width:0;width:100%}.thm-pick,.thm-ts{flex:1}.thm-ts-list{min-width:100%}}',
    /* component primitives */
    '.thm-stage *{box-sizing:border-box}',
    '.thm-wrap{display:flex;flex-wrap:wrap;gap:16px;align-items:center}.thm-end{justify-content:flex-end}',
    '.thm-col{display:flex;flex-direction:column;gap:16px}',
    '.thm-row{display:flex;align-items:center;gap:12px;font-size:16px}',
    '.thm-muted{color:var(--txt2)}.thm-p1{color:var(--p1ink)}.thm-icon{color:var(--p1)}.thm-p2{color:var(--p2)}',
    '.thm-btn{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 24px;font-family:inherit;font-weight:500;font-size:16px;border:1px solid var(--p1ink);border-radius:var(--r-btn,0);white-space:nowrap}',
    '.thm-primary{background:var(--p1);border-color:var(--p1);color:var(--onp1)}',
    '.thm-secondary{background:#fff;color:var(--p1ink)}',
    '.thm-tertiary{background:transparent;border-color:transparent;color:var(--p1ink)}',
    '.thm-link{color:var(--p1ink);text-decoration:underline;font-weight:500;font-size:16px}',
    '.thm-cb{border-radius:var(--r-cb,0);width:24px;height:24px;border:2px solid #505A5F;display:inline-flex;align-items:center;justify-content:center;background:#fff;flex-shrink:0}',
    '.thm-cb-on,.thm-cb-mixed{border-color:var(--p1ink);color:var(--p1ink)}',
    '.thm-cb-dash{width:12px;height:12px;background:var(--p1ink)}',
    '.thm-cb-inv{border-color:#fff;background:transparent;color:#fff}',
    '.thm-cb-sm{width:18px;height:18px;border-width:1.5px;border-radius:0}.thm-cb-sm svg{width:13px;height:13px}',
    '.thm-radio{width:24px;height:24px;border-radius:50%;border:2px solid #505A5F;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;background:#fff}',
    '.thm-radio-on{border-color:var(--p1ink)}.thm-radio-on::after{content:"";width:12px;height:12px;border-radius:50%;background:var(--p1ink)}',
    '.thm-switch{width:44px;height:24px;border-radius:12px;background:#C5C5C5;position:relative;display:inline-block}',
    '.thm-switch span{position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25)}',
    '.thm-switch-on{background:var(--p1ink)}.thm-switch-on span{left:22px}',
    '.thm-toggle{display:inline-flex;border:1px solid #D6D5D4;background:#fff;border-radius:var(--r-toggle,0);overflow:hidden}',
    '.thm-toggle span{padding:10px 20px;font-size:16px;border-right:1px solid #D6D5D4}.thm-toggle span:last-child{border-right:0}',
    '.thm-toggle .on{background:var(--p1);color:var(--onp1);font-weight:500}',
    '.thm-stepper{display:flex;align-items:flex-start}',
    '.thm-step{display:flex;flex-direction:column;align-items:center;gap:8px;width:72px}',
    '.thm-step-dot{width:32px;height:32px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:500;border:2px solid #D6D5D4;color:var(--txt2);background:#fff}',
    '.thm-step-done .thm-step-dot,.thm-step-current .thm-step-dot{background:var(--p1);border-color:var(--p1);color:var(--onp1)}',
    '.thm-step-label{font-size:14px;color:var(--txt2)}.thm-step-done .thm-step-label{color:var(--txt)}.thm-step-current .thm-step-label{color:var(--txt0);font-weight:700}',
    '.thm-step-line{width:56px;height:3px;background:#D6D5D4;margin:15px -20px 0}.thm-step-line.on{background:var(--p1)}',
    '.thm-tabs{display:flex;gap:2px}',
    '.thm-tabs span{padding:10px 24px;border:1px solid #6B6B6B;border-bottom-width:1px;font-size:15px;color:var(--txt2);background:#fff;border-radius:var(--r-tab,0) var(--r-tab,0) 0 0}',
    '.thm-tabs .on{border-color:var(--p1ink);border-bottom:2px solid var(--p1ink);color:var(--p1ink);font-weight:700;position:relative;z-index:1}',
    '.thm-seltags{border-radius:var(--r-lg,0);display:grid;grid-template-columns:repeat(2,140px);gap:16px;padding:20px;border:1px solid #D6D5D4;background:#fff}',
    '.thm-seltags span{border-radius:var(--r-seltag,0);height:40px;display:flex;align-items:center;justify-content:center;border:1px solid #D6D5D4;font-size:16px;background:#fff}',
    '.thm-seltags .on{background:var(--p1);border-color:var(--p1);color:var(--onp1);font-weight:700}',
    '.thm-dd{width:320px}',
    '.thm-label{font-size:16px;margin-bottom:6px;color:var(--txt0)}',
    '.thm-field{border-radius:var(--r-input,0);height:40px;border:1px solid #505A5F;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 8px 0 12px;font-size:16px}',
    '.thm-field-focus{border-color:var(--p1ink)}',
    '.thm-menu{border-radius:var(--r-input,0);overflow:hidden;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.16);margin-top:2px}',
    '.thm-menu>div{padding:10px 12px;font-size:16px;display:flex;align-items:center;gap:10px}',
    '.thm-menu>.on{background:var(--p1);color:var(--onp1);font-weight:700}',
    '.thm-thumb{width:72px;height:72px;background:repeating-linear-gradient(135deg,#C5C5C5 0 6px,#D6D5D4 6px 12px);position:relative}',
    '.thm-thumb-x{position:absolute;top:0;right:0;width:22px;height:22px;background:var(--p2);color:#fff;display:inline-flex;align-items:center;justify-content:center}.thm-thumb-x svg{width:14px;height:14px}',
    '.thm-crumbs{display:flex;gap:10px;font-size:18px;align-items:center}.thm-crumbs a{color:var(--p1ink)}.thm-crumbs i{font-style:normal;color:var(--txt2)}.thm-crumbs span{color:var(--txt2)}',
    '.thm-card{background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.16);padding:24px;font-size:16px;border-radius:var(--r-lg,0)}',
    '.thm-card-head{display:flex;gap:10px;align-items:flex-start;margin-bottom:16px}',
    '.thm-h{font-weight:700;font-size:24px;line-height:1.14;color:var(--txt0)}.thm-h.thm-p2{color:var(--p2)}',
    '.thm-sub{font-size:16px;font-weight:500;margin-top:4px}',
    '.thm-x{margin-left:auto;color:var(--txt);display:inline-flex}',
    '.thm-p{font-size:16px;line-height:1.37;margin:0 0 16px;color:var(--txt)}',
    '.thm-info{border-radius:var(--r-alert,0);display:flex;gap:10px;background:var(--infobg);border:1px solid var(--info);border-left:6px solid var(--info);padding:12px 16px;margin-bottom:20px;color:var(--txt);font-size:14px}.thm-info>span{color:var(--info)}.thm-info b{color:var(--info);font-size:16px}',
    '.thm-alert{border-radius:var(--r-alert,0);width:400px;background:var(--infobg);border:1px solid var(--info);border-left:4px solid var(--info);padding:16px}',
    '.thm-alert-head{display:flex;align-items:center;gap:8px;color:var(--info);font-size:16px;margin-bottom:8px}.thm-alert-head span{display:inline-flex}.thm-alert-head svg{width:24px;height:24px}',
    '.thm-alert p{margin:0;font-size:14px;line-height:20px;color:var(--txt2)}',
    '.thm-toast{width:440px;max-width:100%;display:flex;align-items:center;gap:16px;background:var(--info);color:#fff;padding:14px 20px;font-size:18px;border-radius:var(--r-toast,0)}.thm-toast svg{width:24px;height:24px}',
    '.thm-pop{width:340px;background:#fff;padding:24px;box-shadow:0 1px 4px rgba(0,0,0,.16);border-radius:var(--r-lg,0);color:var(--txt)}',
    '.thm-pop-head{display:flex;align-items:flex-start;gap:12px;margin-bottom:16px}',
    '.thm-pop-icon{color:#B91900;display:inline-flex;margin-top:1px}',
    '.thm-pop-titles{flex:1}',
    '.thm-pop-h{font-size:24px;font-weight:700;line-height:1.14;color:var(--txt)}',
    '.thm-pop-sub{font-size:16px;font-weight:500;line-height:1.37;margin-top:4px;color:var(--txt)}',
    '.thm-pop-x{display:inline-flex;color:var(--txt)}.thm-pop-x svg{width:22px;height:22px}',
    '.thm-pop-body{margin:0 0 20px;font-size:16px;line-height:1.37;color:var(--txt)}',
    '.thm-pop-info{border-radius:var(--r-alert,0);background:var(--infobg);border:1px solid var(--info);border-left:6px solid var(--info);padding:16px 20px;margin-bottom:20px}',
    '.thm-pop-info-h{display:flex;align-items:center;gap:10px;color:var(--info);margin-bottom:10px}.thm-pop-info-h svg{width:22px;height:22px}.thm-pop-info-h b{font-size:18px}',
    '.thm-pop-info-t{font-size:14px;line-height:1.37;color:var(--txt2b)}',
    '.thm-pop-actions{display:grid;grid-template-columns:1fr 1fr;gap:16px}',
    '.thm-pop-actions .thm-btn{justify-content:center;height:44px;font-size:18px;padding:0 12px}',
    '.thm-success{background:#00703C;color:#fff;display:flex;flex-direction:column;align-items:center;gap:8px;padding:24px;font-weight:700;font-size:20px}',
    '.thm-footer{border-radius:var(--r-footer,0) var(--r-footer,0) 0 0;width:100%;max-width:640px;display:flex;align-items:center;justify-content:space-between;gap:16px;background:#fff;padding:16px 24px;box-shadow:0 -1px 4px rgba(0,0,0,.12);flex-wrap:wrap}',
    '.thm-tile{width:44px;height:44px;background:var(--p1);color:var(--onp1);display:inline-flex;align-items:center;justify-content:center}',
    '.thm-metrics{display:flex;gap:32px;padding:8px 16px 24px;margin-bottom:24px;border-bottom:1px solid #D6D5D4}.thm-metrics div{display:flex;flex-direction:column;gap:4px}.thm-metrics b{font-size:20px;color:var(--txt)}.thm-metrics span{font-size:14px;color:var(--txt2b)}.thm-ic40 svg{width:40px;height:40px}',
    '.thm-timeline{display:flex;flex-direction:column;width:320px}',
    '.thm-tl{display:flex;gap:14px;position:relative;padding-bottom:28px;font-size:16px}.thm-tl:last-child{padding-bottom:0}',
    '.thm-tl::before{content:"";position:absolute;left:11px;top:26px;bottom:2px;width:2px;background:#C5C5C5}.thm-tl:last-child::before{display:none}',
    '.thm-tl-done::before{background:var(--p1)}',
    '.thm-tl-dot{width:24px;height:24px;border-radius:50%;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;background:#C5C5C5}',
    '.thm-tl-done .thm-tl-dot{background:var(--p1);color:var(--onp1)}.thm-tl-done .thm-tl-dot svg{width:14px;height:14px}',
    '.thm-tl-prog .thm-tl-dot{background:#fff;border:2px solid var(--p1)}.thm-tl-prog .thm-tl-dot::after{content:"";width:10px;height:10px;border-radius:50%;background:var(--p1)}',
    '.thm-tl .thm-muted{font-size:14px;margin-top:4px}',
    '.thm-acc{background:#fff;border:1px solid #D6D5D4;border-radius:var(--r-acc,0);overflow:hidden}',
    '.thm-acc-head{display:flex;align-items:center;gap:12px;padding:16px;border-bottom:1px solid #D6D5D4;margin:0 0 0}.thm-acc-head b{flex:1;font-size:16px}',
    '.thm-acc-body{padding:16px;font-size:16px;line-height:1.37}',
    '.thm-callout{position:relative;border-radius:var(--r-callout,0);background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.16);padding:20px 24px;width:340px;margin-top:12px}',
    '.thm-callout-arrow{position:absolute;top:-10px;left:28px;width:20px;height:20px;background:#fff;transform:rotate(45deg);box-shadow:-2px -2px 3px rgba(0,0,0,.06)}',
    '.thm-header{width:100%;max-width:760px;min-width:560px;height:56px;background:var(--p2);color:#fff;display:flex;align-items:center;gap:16px;padding:0 20px;font-size:15px}',
    '.thm-logo{font-size:20px;letter-spacing:1px}.thm-sep{width:1px;height:24px;background:rgba(255,255,255,.6)}',
    '.thm-avatar{width:32px;height:32px;border-radius:50%;background:#fff;color:var(--p2);display:inline-flex;align-items:center;justify-content:center;font-weight:700}',
    '.thm-avatar-lg{width:56px;height:56px;background:#D6D5D4;color:#fff}.thm-avatar-lg svg{width:36px;height:36px}',
    '.thm-drawer{width:260px;min-height:440px;background:var(--p2);color:#fff;display:flex;flex-direction:column;font-size:15px}',
    '.thm-profile{display:flex;flex-direction:column;align-items:center;gap:4px;padding:20px 16px;border-bottom:1px solid rgba(255,255,255,.25);font-size:13px}.thm-profile b{font-size:16px;margin-top:6px}',
    '.thm-nav-item{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.25)}',
    '.thm-drawer .thm-nav-item.on{background:var(--p1);color:var(--onp1);font-weight:700;border-bottom-color:transparent}',
    '.thm-search{display:flex;justify-content:space-between;align-items:center;border:1px solid #fff;padding:6px 8px;font-size:14px;color:rgba(255,255,255,.8)}',
    '.thm-nav-bottom{background:var(--p2tint)}.thm-nav-bottom .thm-nav-item{border:0;padding:8px 16px;font-size:14px}',
    '.thm-sidenav{border-radius:0 var(--r-nav,0) var(--r-nav,0) 0;overflow:hidden}',
    '.thm-drawer-light{background:#FAFAFA;color:var(--p2);border:1px solid #D6D5D4}',
    '.thm-drawer-light .thm-nav-item{border-bottom:0}',
    '.thm-drawer-light .thm-nav-item.on{color:var(--onp1)}',
    '.thm-sidenav .thm-nav-item.on{position:relative}',
    '.thm-sidenav .thm-nav-item.on::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#fff;border-radius:0 3px 3px 0}',
    '.thm-drawer-light .thm-search{border-color:#D6D5D4;background:#fff;color:var(--txt2)}.thm-drawer-light .thm-search svg{color:var(--p2)}',
    '.thm-drawer-light .thm-nav-bottom{background:transparent;border-top:1px solid #D6D5D4;padding:4px 0}',
    '.thm-drawer-light .thm-nav-bottom .thm-nav-item:last-child{background:#EEEEEE}',
    '.thm-powered{padding:14px 16px;text-align:center;font-size:12px;color:var(--txt2b);border-top:1px solid #E5E7EB;margin:0 16px}',
    '.thm-logout{background:#fff;color:var(--p1ink);border-color:#fff;width:100%;justify-content:center}',
    '.thm-loader{position:relative;display:block;width:100px;height:100px}.thm-loader span{position:absolute;top:50%;left:50%;border-radius:50%;background:var(--p2);transform:translateY(-30px);animation:thm-orbit 1.767s infinite both}.thm-loader span:nth-child(1){width:14px;height:14px;margin:-7px 0 0 -7px;animation-delay:0.000s}.thm-loader span:nth-child(2){width:12px;height:12px;margin:-6px 0 0 -6px;animation-delay:0.083s}.thm-loader span:nth-child(3){width:10px;height:10px;margin:-5px 0 0 -5px;animation-delay:0.167s}.thm-loader span:nth-child(4){width:8px;height:8px;margin:-4px 0 0 -4px;animation-delay:0.250s}.thm-loader span:nth-child(5){width:6px;height:6px;margin:-3px 0 0 -3px;animation-delay:0.333s}@keyframes thm-orbit{0%{transform:rotate(0deg) translateY(-30px);animation-timing-function:cubic-bezier(.333,0,.667,1)}84.9%,100%{transform:rotate(360deg) translateY(-30px)}}',
    '',
    '@keyframes thm-pulse{0%,80%,100%{opacity:.25;transform:scale(.8)}40%{opacity:1;transform:scale(1)}}',
    '@media (prefers-reduced-motion:reduce){.thm-loader span{animation:none}}',
    '.thm-tag{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border:1px solid var(--p2);color:var(--p2);background:#fff;border-radius:var(--r-tag,4px);font-size:14px;font-weight:500}',
    '.thm-help{display:flex;justify-content:space-between;font-size:14px;color:var(--txt2b);margin-top:6px}',
    '.thm-otp{width:48px;height:48px;border:1px solid #505A5F;background:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:20px;border-radius:var(--r-otp,0)}.thm-otp.on{border:2px solid var(--p1ink)}',
    '.thm-panel{width:360px;border-radius:var(--r-panel,0)}',
    '.thm-tip{position:relative;width:240px;background:#505A5F;color:#fff;padding:10px 12px;font-size:14px;border-radius:var(--r-tooltip,0)}.thm-tip p{margin:6px 0 0;line-height:1.37}',
    '.thm-tip-arrow{position:absolute;right:-8px;top:50%;margin-top:-6px;border-left:8px solid #505A5F;border-top:6px solid transparent;border-bottom:6px solid transparent}',
    '.thm-sheet{width:520px;max-width:100%;background:#fff;padding:12px 24px 28px;box-shadow:0 -2px 8px rgba(0,0,0,.12);border-radius:var(--r-sheet,0) var(--r-sheet,0) 0 0;display:flex;flex-direction:column}',
    '.thm-sheet-handle{width:64px;height:5px;border-radius:3px;background:#D6D5D4;align-self:center;margin-bottom:16px}',
    '.thm-menucard{width:480px;max-width:100%;background:#fff;padding:16px 20px;box-shadow:0 1px 4px rgba(0,0,0,.16);border-radius:var(--r-menu,0)}',
    '.thm-chip{display:inline-flex;align-items:center;gap:10px;padding:6px 6px 6px 12px;border:1px solid #505A5F;background:#fff;color:var(--txt);font-size:14px;font-weight:500;border-radius:var(--r-chip,0)}',
    '.thm-chip-x{display:inline-flex;width:20px;height:20px;align-items:center;justify-content:center;background:#505A5F;color:#fff;border-radius:50%}.thm-chip-x svg{width:14px;height:14px}',
    '.thm-chip-err{border-color:#B91900;color:#B91900}.thm-chip-err .thm-chip-x{background:#B91900}',
    '@media (max-width:640px){.thm-stage{justify-content:flex-start;padding:24px 16px}}'
  ].join('\n');

  function injectAssets() {
    if (document.getElementById('thm-style')) return;
    var st = document.createElement('style'); st.id = 'thm-style'; st.textContent = CSS;
    document.head.appendChild(st);
    var lk = document.createElement('link'); lk.rel = 'stylesheet';
    lk.href = 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=DM+Sans:wght@400;500;700&family=Public+Sans:wght@400;500;700&family=Inter:wght@400;500;700&display=swap';
    document.head.appendChild(lk);
  }

  /* ── state ──────────────────────────────────────────────────────────────── */
  function loadState() {
    var s = { id: 'egov' };
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (raw && THEMES.some(function (t) { return t.id === raw.id; })) s.id = raw.id;
    } catch (e) {}
    return s;
  }
  function saveState(s) { try { localStorage.setItem(STORE_KEY, JSON.stringify({ id: s.id })); } catch (e) {} }
  function colors(s) {
    var t = themeById(s.id);
    return { p1: t.p1, onp1: t.onp1 || '#FFFFFF', p1ink: t.p1ink || t.p1, txt: t.txt, txt2: t.txt2, p2: t.p2, info: t.info, infobg: t.infobg, font: t.font, radius: t.radius };
  }
  /** Sets a theme's colours, font and corners on a preview stage. */
  function setVars(node, c) {
    node.style.setProperty('--p1', c.p1);
    node.style.setProperty('--onp1', c.onp1 || '#FFFFFF');
    /* Content text, kept apart from button text. Themes without their own keep the DIGIT greys. */
    node.style.setProperty('--txt', c.txt || '#363636');
    node.style.setProperty('--txt0', c.txt || '#0B0C0C');
    node.style.setProperty('--txt2', c.txt2 || '#6B6B6B');
    node.style.setProperty('--txt2b', c.txt2 || '#505A5F');
    node.style.setProperty('--p1ink', c.p1ink || c.p1);
    node.style.setProperty('--p2', c.p2);
    node.style.setProperty('--p2tint', mixWhite(c.p2, 0.15));
    node.style.setProperty('--info', c.info);
    node.style.setProperty('--infobg', c.infobg);
    node.style.setProperty('--thm-font', FONTS[c.font].stack);
    RADIUS_KEYS.forEach(function (k) { node.style.setProperty('--r-' + k, RADII[c.radius][k] + 'px'); });
  }
  /** Table rows for the theme's corner radius (only parts that have corners) and font. */
  function radiusRows(c, comp) {
    var r = RADII[c.radius];
    var shape = function (px) { return '<span class="thm-rad" style="border-radius:' + (px >= 999 ? 999 : Math.round(px * 0.5)) + 'px"></span>'; };
    var val = function (kind) {
      var px = r[kind];
      return shape(px) + '<code>' + pxLabel(px) + '</code>';
    };
    return (comp.radius || []).map(function (x) {
      return '<tr><td>' + x[0] + '</td><td>Radius</td><td>' + val(x[1]) + '</td></tr>';
    }).join('') +
      '<tr><td>' + (comp.font || 'Text') + '</td><td>Font</td><td><code style="font-family:' + FONTS[c.font].stack.replace(/'/g, '&#39;') + ';font-size:13px;color:#111827">' + FONTS[c.font].name + '</code></td></tr>';
  }
  function pxLabel(px) { return px >= 999 ? 'Pill · ' + px + 'px' : px === 0 ? '0px (square)' : px + 'px'; }
  function styleLabel(c) { return FONTS[c.font].name + ' · ' + RADII[c.radius].name + ' corners'; }

  /* Molecules list only their own parts; the atoms inside them link to their own Theming section. */
  function containsNote(keys) {
    var links = keys.map(function (k) { return '<a href="' + k + '.html#theming">' + (NAMES[k] || k) + '</a>'; });
    var list = links.length > 1 ? links.slice(0, -1).join(', ') + ' and ' + links[links.length - 1] : links[0];
    return 'Contains ' + list + '. ' + (links.length > 1 ? 'Colours and corners for each come from that component’s own Theming section.' : (NAMES[keys[0]] || keys[0]) + ' colours and corners come from the ' + (NAMES[keys[0]] || keys[0]) + ' Theming section.');
  }

  /* ── render one mount ───────────────────────────────────────────────────── */
  var uid = 0;
  function mount(el) {
    var key = el.getAttribute('data-theming');
    var comp = C[key];
    if (!comp) return;
    var id = 'thm' + (++uid);
    /* A theme page opens every playground in that page's theme (data-theme); the choice isn't stored. */
    var state = el.getAttribute('data-theme') ? { id: el.getAttribute('data-theme') } : loadState();
    var mode = comp.modes ? comp.modes[0][0] : null;
    function tokens() { return typeof comp.tokens === 'function' ? comp.tokens(mode) : comp.tokens; }

    function pal(t) {
      return '<span class="thm-dots" aria-hidden="true"><i style="background:' + t.p1 + '"></i><i style="background:' + t.p2 + '"></i></span>';
    }
    var options = THEMES.map(function (t) {
      return '<li class="thm-ts-opt" role="option" tabindex="-1" id="' + id + '-' + t.id + '" data-id="' + t.id + '" aria-selected="false">' + pal(t) +
        '<span>' + t.name + '</span><span class="thm-ts-tick" aria-hidden="true">' + I.check + '</span></li>';
    }).join('');

    el.innerHTML =
      '<div class="thm">' +
        '<div class="thm-frame">' +
          '<div class="thm-toolbar">' +
            '<div class="thm-pick">' +
              '<span id="' + id + '-lbl">Theme</span>' +
              '<div class="thm-ts">' +
                '<button type="button" class="thm-ts-btn" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="' + id + '-lbl ' + id + '-cur">' +
                  '<span class="thm-ts-pal"></span><span class="thm-ts-name" id="' + id + '-cur"></span><span class="thm-ts-chev" aria-hidden="true"></span></button>' +
                '<ul class="thm-ts-list" role="listbox" aria-labelledby="' + id + '-lbl" hidden>' + options + '</ul>' +
              '</div>' +
            '</div>' +
            (comp.modes ? '<div class="thm-modes"><span id="' + id + '-mlbl">Mode</span><div class="thm-seg" role="group" aria-labelledby="' + id + '-mlbl">' +
              comp.modes.map(function (m, i) { return '<button type="button" data-mode="' + m[0] + '" aria-pressed="' + (i === 0) + '">' + m[1] + '</button>'; }).join('') + '</div></div>' : '') +
          '</div>' +
          '<div class="thm-stage" role="img" aria-label="Live preview of the component in the selected theme">' + comp.html(mode) + '</div>' +
          '<div class="thm-meta" aria-live="polite"></div>' +
        '</div>' +
        '<h3 class="thm-tokens-title">Theme tokens</h3>' +
        '<table class="thm-table"><thead><tr><th scope="col">Element</th><th scope="col">Token</th><th scope="col">Value</th></tr></thead><tbody></tbody></table>' +
      '</div>';

    var stage = el.querySelector('.thm-stage');
    var meta = el.querySelector('.thm-meta');
    var tbody = el.querySelector('tbody');
    var ddBtn = el.querySelector('.thm-ts-btn');
    var ddList = el.querySelector('.thm-ts-list');
    var ddOpts = el.querySelectorAll('.thm-ts-opt');

    function apply() {
      var toks = tokens();
      var c = colors(state);
      var v = { p1: c.p1, icon: c.p1, onp1: c.onp1, p1ink: c.p1ink, p2: c.p2, p2tint: mixWhite(c.p2, 0.15), info: c.info, infobg: c.infobg };
      setVars(stage, c);
      var t = themeById(state.id);
      ddBtn.querySelector('.thm-ts-pal').innerHTML = pal(t);
      ddBtn.querySelector('.thm-ts-name').textContent = t.name;
      Array.prototype.forEach.call(ddOpts, function (o) { o.setAttribute('aria-selected', o.getAttribute('data-id') === state.id ? 'true' : 'false'); });

      var parts = [];
      parts.push('<span>Font: <b>' + FONTS[c.font].name + '</b></span>');
      if ((comp.radius || []).length) {
        var seen = [];
        comp.radius.forEach(function (x) { var l = pxLabel(RADII[c.radius][x[1]]); if (seen.indexOf(l) < 0) seen.push(l); });
        parts.push('<span>Corners: <b>' + seen.join(', ') + '</b></span>');
      }
      meta.innerHTML = parts.join('');

      tbody.innerHTML = toks.map(function (t) {
        var hex = v[t[1]];
        return '<tr><td>' + t[0] + '</td><td>' + ((t[1] === 'p1ink' || t[1] === 'onp1' ) && c[t[1]] === c.p2 && c.p2 !== '#FFFFFF' ? 'Primary 2' : t[1] === 'p1ink' ? 'Primary 1' : TOKEN_LABEL[t[1]]) + '</td><td><span class="thm-sw" style="background:' + hex + '"></span><code>' + hex + '</code></td></tr>';
      }).join('') + radiusRows(c, comp);
      /* Lets the accessibility check below the playground re-run for the theme now shown. */
      el.dispatchEvent(new CustomEvent('thm-applied', { detail: { theme: state.id, tokens: toks, comp: comp } }));
    }

    /* Mode switch (Light / Dark) for components that have modes */
    Array.prototype.forEach.call(el.querySelectorAll('.thm-seg button'), function (b, i, all) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-mode');
        Array.prototype.forEach.call(all, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        stage.innerHTML = comp.html(mode);
        apply();
      });
    });

    /* Theme dropdown: a listbox, so each option can show the theme's colours */
    function openList(focusSel) {
      ddList.hidden = false; ddBtn.setAttribute('aria-expanded', 'true');
      var cur = ddList.querySelector('[aria-selected="true"]') || ddOpts[0];
      if (focusSel) cur.focus();
    }
    function closeList(refocus) {
      ddList.hidden = true; ddBtn.setAttribute('aria-expanded', 'false');
      if (refocus) ddBtn.focus();
    }
    function pick(o) { state.id = o.getAttribute('data-id'); if (!el.getAttribute('data-theme')) saveState(state); apply(); closeList(true); }
    ddBtn.addEventListener('click', function () { if (ddList.hidden) openList(true); else closeList(false); });
    ddBtn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); openList(true); }
    });
    Array.prototype.forEach.call(ddOpts, function (o, i) {
      o.addEventListener('click', function () { pick(o); });
      o.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowDown') n = Math.min(i + 1, ddOpts.length - 1);
        else if (e.key === 'ArrowUp') n = Math.max(i - 1, 0);
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = ddOpts.length - 1;
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(o); return; }
        else if (e.key === 'Escape') { e.preventDefault(); closeList(true); return; }
        else if (e.key === 'Tab') { closeList(false); return; }
        if (n !== null) { e.preventDefault(); ddOpts[n].focus(); }
      });
    });
    document.addEventListener('click', function (e) { if (!el.querySelector('.thm-ts').contains(e.target)) closeList(false); });

    apply();
  }

  /* Shared with the Themes page (docs/foundation/themes.html), so it lists the same values. */
  window.DIGIT_THEMING = { themes: THEMES, fonts: FONTS, radii: RADII, components: C, contrast: contrast,
    /** Styles a node as a preview stage in the given theme (colours, font, corners). */
    applyTheme: function (node, themeId) { injectAssets(); setVars(node, themeById(themeId)); } };

  function init() {
    injectAssets();
    Array.prototype.forEach.call(document.querySelectorAll('[data-theming]'), mount);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
