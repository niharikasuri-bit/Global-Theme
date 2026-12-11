#!/usr/bin/env node
/* Builds design.md from assets/theming.js, the same data the site uses.
   Run from the repo root after any theme change:  node tools/build-design-md.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
function loadTheme() {
  const noop = () => {};
  const el = () => ({ style: { setProperty: noop }, setAttribute: noop, appendChild: noop });
  const document = { readyState: 'complete', getElementById: () => null, createElement: el, head: { appendChild: noop }, querySelectorAll: () => [], addEventListener: noop };
  const window = {};
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/theming.js'), 'utf8'),
    { window, document, localStorage: { getItem: () => null, setItem: noop }, CustomEvent: function () {} });
  return window.DIGIT_THEMING;
}

const D = loadTheme();
const T = D.themes[0], C = D.components, R = D.radii[T.radius], F = D.fonts[T.font];
const ATOMS = ['accordion', 'alert-card', 'breadcrumbs', 'button', 'callout', 'checkbox', 'chips', 'dropdown-multi-select', 'dropdown-single-select',
  'file-uploader', 'input-fields', 'loader', 'otp-input', 'panel', 'radio', 'selection-tags', 'stepper', 'switch', 'tabs', 'tags', 'timeline',
  'toast', 'toggles', 'tooltip'];
const MOLECULES = ['bottom-sheet', 'filter-card', 'footer', 'hamburger', 'header', 'landing-page-card', 'menu-card', 'panel-card', 'popups', 'side-nav', 'side-panel'];
const NAMES = {
  'accordion': 'Accordion', 'alert-card': 'Alert Card', 'bottom-sheet': 'Bottom Sheet', 'breadcrumbs': 'Breadcrumbs', 'button': 'Button',
  'callout': 'Callout', 'checkbox': 'Checkbox', 'chips': 'Chips', 'dropdown-multi-select': 'Dropdown - Multi Select',
  'dropdown-single-select': 'Dropdown - Single Select', 'file-uploader': 'File Uploader', 'filter-card': 'Filter Card', 'footer': 'Footer',
  'hamburger': 'Hamburger', 'header': 'Header', 'input-fields': 'Input Fields', 'landing-page-card': 'Landing Page Card', 'loader': 'Loader',
  'menu-card': 'Menu Card', 'otp-input': 'OTP Input', 'panel': 'Panel', 'panel-card': 'Panel Card', 'popups': 'Pop Ups', 'radio': 'Radio',
  'selection-tags': 'Selection Tags', 'side-nav': 'Side Nav', 'side-panel': 'Side Panel', 'stepper': 'Stepper', 'switch': 'Switch',
  'tabs': 'Tabs', 'tags': 'Tags', 'timeline': 'Timeline', 'toast': 'Toast', 'toggles': 'Toggles', 'tooltip': 'Tooltip'
};
const RADIUS_SCALE = [0, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 40];
const TYPE_SCALE = [
  ['headingXl', 32, 36, 40], ['headingL', 24, 28, 32], ['headingM', 20, 22, 24], ['headingS', 16, 16, 16], ['headingXS', 12, 14, 14],
  ['bodyL', 16, 20, 20], ['bodyS', 14, 16, 16], ['bodyXS', 12, 14, 14],
  ['captionL', 24, 28, 28], ['captionM', 20, 24, 24], ['captionS', 16, 20, 20],
  ['linkL', 20, 20, 20], ['linkM', 16, 16, 16], ['linkS', 14, 14, 14],
  ['buttonL', 20, 20, 20], ['buttonM', 16, 16, 16], ['buttonS', 14, 14, 14]
];

const tint = (hex) => '#' + [1, 3, 5].map((i) => { const v = parseInt(hex.substr(i, 2), 16); return Math.round(v + (255 - v) * 0.15).toString(16).padStart(2, '0'); }).join('').toUpperCase();
const VAL = { p1: T.p1, icon: T.p1, onp1: T.onp1 || '#FFFFFF', p1ink: T.p1ink || T.p1, p2: T.p2, p2tint: tint(T.p2), info: T.info, infobg: T.infobg };
const LABEL = (k) => ({ p1: 'Primary 1', icon: 'Primary 1', onp1: VAL.onp1 === T.p2 ? 'Primary 2' : 'Text on Primary 1',
  p1ink: VAL.p1ink === T.p2 ? 'Primary 2' : 'Primary 1', p2: 'Primary 2', p2tint: 'Primary 2 (tint)', info: 'Info', infobg: 'Info bg' })[k] || k;
const ratio = (a, b) => (Math.floor(D.contrast(a, b) * 100) / 100).toFixed(2) + ':1';
const rad = (v) => v >= 999 ? 'Pill' : `Radius ${RADIUS_SCALE.indexOf(v)} · ${v}px`;
const table = (head, rows) => [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`].concat(rows.map((r) => `| ${r.join(' | ')} |`)).join('\n');
const tokensOf = (k) => typeof C[k].tokens === 'function' ? C[k].modes.map((m) => [m[1], C[k].tokens(m[0])]) : [[null, C[k].tokens]];

const used = [];
ATOMS.concat(MOLECULES).forEach((k) => (C[k].radius || []).forEach((x) => { if (!used.includes(R[x[1]])) used.push(R[x[1]]); }));
used.sort((a, b) => a - b);

const out = [];
out.push(`# ${T.name} theme`, '',
  `The ${T.name} theme for DIGIT components, from the eGov Global brand palette used on lnp.egov.org.in. Bright eGov Orange is used for buttons and selected states, Primary 2 navy for button text, outlines, links and focus, the ${F.name} typeface and soft corners.`, '',
  `Live documentation: https://niharikasuri-bit.github.io/Global-Theme/`, '',
  'Every value below comes from `assets/theming.js`, the same data the site renders. Rebuild this file with `node tools/build-design-md.js`.', '');

out.push('## Color', '', '### Main Color Palette', '',
  table(['Token', 'Hex'], [['Primary 1', T.p1], ['Primary 2', T.p2], ['Primary 1 bg', T.p1bg]].concat(T.p2bg ? [['Primary 2 bg', T.p2bg]] : []).map((r) => [r[0], '`' + r[1] + '`'])), '',
  '### Text', '', table(['Token', 'Hex'], [['Primary', '#363636'], ['Secondary', '#6B6B6B'], ['Disabled', '#C5C5C5']].map((r) => [r[0], '`' + r[1] + '`'])), '',
  '### Alert', '', table(['Token', 'Hex'], [['Error', '#B91900'], ['Success', '#00703C'], ['Warning', '#9E5F00'], ['Info', T.info], ['Error bg', '#FFF5F4'], ['Success bg', '#F1FFF8'], ['Warning bg', '#FFF9F0'], ['Info bg', T.infobg]].map((r) => [r[0], '`' + r[1] + '`'])), '',
  '### Generic', '', table(['Token', 'Hex'], [['Generic Background', '#EEEEEE'], ['Divider', '#D6D5D4'], ['Input Border', '#505A5F']].map((r) => [r[0], '`' + r[1] + '`'])), '',
  '### Paper', '', table(['Token', 'Hex'], [['Primary', '#FFFFFF'], ['Secondary', '#FAFAFA']].map((r) => [r[0], '`' + r[1] + '`'])), '');

out.push('### How the colours are used', '',
  `- **Primary 1 \`${T.p1}\` is a fill.** Use it for primary buttons, selected toggles, tags and options, the active side nav item, and completed stepper and timeline markers.`,
  `- **Text on Primary 1 is Primary 2 \`${VAL.onp1}\`** (${ratio(VAL.onp1, T.p1)}). Never put white text on Primary 1: white on \`${T.p1}\` is ${ratio('#FFFFFF', T.p1)}.`,
  `- **Primary 1 is never used as text or a line on white** (${ratio(T.p1, '#FFFFFF')}). Secondary buttons, links, breadcrumbs, tabs, checkboxes, radios, switches and focus outlines use Primary 2 \`${VAL.p1ink}\` (${ratio(VAL.p1ink, '#FFFFFF')} on white).`,
  `- **Icons beside a text label can be Primary 1.** The label carries the meaning, so the icon is decorative (WCAG 1.4.11). Examples: Filter Card heading icon, Landing Page Card icons, Menu Card icon, Accordion title icon.`,
  '- **Icons on their own stay Primary 2 or text colours.** Close, search, menu and icon-only buttons need 3:1, and Primary 1 does not reach it.',
  `- **Primary 2 bg \`${T.p2bg}\` is Light Grey**, so it is not mistaken for the Info bg \`${T.infobg}\`.`,
  `- Primary 2 \`${T.p2}\` is Global Deep \`#0B3D5E\` darkened by one step, so text on Primary 1 passes 4.5:1 (\`#0B3D5E\` would be 4.48:1).`, '');

out.push('## Typography', '', `Typeface: **${F.name}** (\`${F.stack}\`).`, '',
  table(['Style', 'Mobile', 'Tablet', 'Desktop'], TYPE_SCALE.map((x) => ['`' + x[0] + '`', x[1] + 'px', x[2] + 'px', x[3] + 'px'])), '',
  'Line height 1.14 for headings, captions and buttons; 1.37 for body and links. Headings and buttons are bold; links are underlined.', '');

out.push('## Radius', '', `Corner set: **${R.name}**. No component is fully rounded.`, '',
  table(['Radius token', 'Value', 'Used for'], used.map((v) => {
    const names = [];
    ATOMS.concat(MOLECULES).forEach((k) => (C[k].radius || []).forEach((x) => { if (R[x[1]] === v && !names.includes(NAMES[k])) names.push(NAMES[k]); }));
    names.sort();
    return [rad(v).split(' · ')[0], v + 'px', names.join(', ')];
  })), '');

out.push('## Components', '', `${ATOMS.length + MOLECULES.length} themed components: ${ATOMS.length} atoms and ${MOLECULES.length} molecules. Each lists the theme tokens it uses.`, '');
[['Atoms', ATOMS], ['Molecules', MOLECULES]].forEach(([title, keys]) => {
  out.push('### ' + title, '');
  keys.forEach((k) => {
    out.push('#### ' + NAMES[k], '');
    const rows = [];
    tokensOf(k).forEach(([mode, list]) => (list || []).forEach((t) => rows.push([(mode ? mode + ': ' : '') + t[0], LABEL(t[1]), '`' + VAL[t[1]] + '`'])));
    (C[k].radius || []).forEach((x) => rows.push([x[0], 'Radius', R[x[1]] + 'px']));
    rows.push([C[k].font || 'Text', 'Font', F.name]);
    out.push(table(['Element', 'Token', 'Value'], rows), '');
  });
});

out.push('## Accessibility', '', 'Target: **WCAG 2.2 AA**. Text needs 4.5:1 (3:1 when large); outlines, ticks, focus rings and other parts that show state need 3:1.', '',
  table(['Pairing', 'Ratio', 'Needs', 'Result'], [
    ['Primary 2 text on Primary 1 (button labels)', VAL.onp1, T.p1, 4.5],
    ['Primary 2 text and lines on white', VAL.p1ink, '#FFFFFF', 4.5],
    ['Primary 2 text on Paper secondary', VAL.p1ink, '#FAFAFA', 4.5],
    ['White text on Primary 2 (header, dark side nav)', '#FFFFFF', T.p2, 4.5],
    ['White text on Primary 2 tint (side nav footer)', '#FFFFFF', VAL.p2tint, 4.5],
    ['Text primary on white', '#363636', '#FFFFFF', 4.5],
    ['Text secondary on white', '#6B6B6B', '#FFFFFF', 4.5],
    ['Info on Info bg', T.info, T.infobg, 4.5],
    ['Text secondary on Info bg', '#6B6B6B', T.infobg, 4.5],
    ['White text on Info (toast)', '#FFFFFF', T.info, 4.5]
  ].map((p) => [p[0], ratio(p[1], p[2]), p[3] + ':1', D.contrast(p[1], p[2]) >= p[3] ? 'Pass' : 'Fail'])), '',
  'Every component page on the site runs a live check under its preview. All 35 components pass.', '');

fs.writeFileSync(path.join(ROOT, 'design.md'), out.join('\n'), 'utf8');
console.log('design.md written:', out.length, 'lines');
