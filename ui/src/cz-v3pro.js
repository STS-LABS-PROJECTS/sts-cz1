// STS-CZ1 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-CZ1 plugin face, v3 — the CZ1's own part of the line's plugin layer (ui/src/sts-pro.js): its colours (magenta on
// the screen, orchid for line 2), its Quick Controls, the engine's own numbers for what the screen draws (the device's
// phase maps and waves — ui/src/device.js phaseMap / waveAt, from the engine's tables — each line's two waves taking
// turns, the eight-step envelopes at the engine's rate law), the overlays that follow the touch, and its hooks. The pages
// are ui/src/cz-v3.js. ui/build.mjs appends this file after the device's code (ui/src/device.js) and sts-pro.js.
var V3P = { name: 'CZ1', screen: '#ff4fbf', deep: '#a3226f', light: '#ffc2ee', dim: '#b8508f', led: '#ff3db8', dimAcid: '#8a2c63', light2: '#ffc2ee' };
var V3PAGES = [['SOUND', 0], ['ENV', 2], ['PLAY', 3]], PAGES = V3PAGES;
var czLine = 1;   // the line the SOUND screen bends (its keys sit at the screen's foot)

// ---- the Quick Controls ---------------------------------------------------------------------------------------------------------
var QC_DEFAULT = ['l1_dcw', 'l2_dcw', 'l1_velw', 'vib_depth', 'vol'], QC = QC_DEFAULT.slice();
var QC_NAMES = { lsel: 'Lines', modm: 'Modulation', oct: 'Octave', d_oct: 'Line 2 octave', d_note: 'Line 2 note', d_fine: 'Line 2 fine', vib_rate: 'Vibrato rate', vib_depth: 'Vibrato depth', vib_delay: 'Vibrato delay',
  glide: 'Portamento', bendv: 'Bend range', chr: 'Character', vol: 'Volume', tune: 'Tune' };
var V3QCLAB = { oct: 'OCTAVE', d_oct: 'L2 OCTAVE', d_note: 'L2 NOTE', d_fine: 'L2 FINE', vib_rate: 'VIB RATE', vib_depth: 'VIB DEPTH', vib_delay: 'VIB DELAY', glide: 'PORTA', bendv: 'BEND', chr: 'CHARACTER', vol: 'VOLUME', tune: 'TUNE' };
var QC_GROUPS = [];
[1, 2].forEach(function (n) {
  var L = 'l' + n + '_', ks = [];
  [['dcw', 'DCW', 'DCW'], ['kfw', 'key › DCW', 'KEY DCW'], ['kfa', 'key › DCA', 'KEY DCA'], ['velw', 'velocity › DCW', 'VEL DCW'], ['vela', 'velocity › DCA', 'VEL DCA'], ['pdep', 'pitch env depth', 'P DEPTH']].forEach(function (q) { ks.push(L + q[0]); QC_NAMES[L + q[0]] = 'Line ' + n + ' ' + q[1]; V3QCLAB[L + q[0]] = 'L' + n + ' ' + q[2]; });
  QC_GROUPS.push(['Line ' + n, ks]);
});
QC_GROUPS.push(['Pitch', ['oct', 'd_oct', 'd_note', 'd_fine', 'glide', 'bendv', 'tune']], ['Vibrato', ['vib_rate', 'vib_depth', 'vib_delay']], ['Output', ['chr', 'vol']]);
var QC_CHOICES = []; QC_GROUPS.forEach(function (gq) { QC_CHOICES = QC_CHOICES.concat(gq[1]); });

/** what the engine plays now (the cyan arc): a line's DCW, from the lead voice */
function modNow(k) { var m = /^l([12])_dcw$/.exec(k), lv = leadVoice(); if (!m || lv < 0) return null; return clamp01(eng.v[lv].d[+m[1] - 1]) * 100; }
function v3ProductVal(k) {
  var m = /^l[12]_[awp]([se])$/.exec(k); if (m) { var v = Math.round(vals[k]); return m[1] === 's' ? (v ? 'STEP ' + v : 'OFF') : 'STEP ' + v; }
  if (k === 'd_fine') { var f = Math.round(vals[k]); return (f > 0 ? '+' : f < 0 ? '−' : '') + Math.round(Math.abs(f) * 100 / 60) + ' ct'; }
  return null;
}

// ---- the engine's numbers, for drawing only -------------------------------------------------------------------------------
var CZW = ['SAW', 'SQUARE', 'PULSE', 'DOUBLE SINE', 'SAW-PULSE', 'RESO 1', 'RESO 2', 'RESO 3'], CZWS = ['SAW', 'SQR', 'PULSE', 'DBL', 'S-P', 'RES 1', 'RES 2', 'RES 3'];
var CZET = { p: 'DCO', w: 'DCW', a: 'DCA' };
function czLineOn(n) { var s = Math.round(vals.lsel); return n === 1 ? s !== 1 : s !== 0; }
/** a line's DCW now: the lead voice's, else the knob */
function czDcw(n) { var lv = leadVoice(); return lv >= 0 ? clamp01(eng.v[lv].d[n - 1]) : vals['l' + n + '_dcw'] / 100; }
/** a line's two cycles at bend d (its second wave takes the second cycle; OFF repeats the first) */
function czTwo(n, d, N) {
  var L = 'l' + n + '_', wa = Math.round(vals[L + 'wa']), wb = Math.round(vals[L + 'wb']) - 1, out = [];
  for (var i = 0; i < N; i++) { var t = 2 * i / N, c = Math.floor(t), p = t - c, sh = c === 0 || wb < 0 ? wa : wb; out.push(waveAt(p, sh, d)); }
  return out;
}
/** an eight-step envelope's corners: each step's time at its rate law across the level it travels, the sustain held
 *  0.6 s for the picture; time on a root scale */
function czEnvT(n, t) {
  var L = 'l' + n + '_' + t, end = Math.round(vals[L + 'e']), sus = Math.round(vals[L + 's']), lv = 0, pts = [[0, 0, 0]], tt = 0;
  for (var i = 1; i <= end; i++) { var l = vals[L + 'l' + i] / 99; tt += rateT(vals[L + 'r' + i]) * Math.max(Math.abs(l - lv), 0.002); pts.push([tt, l, i]); if (i === sus) { tt += 0.6; pts.push([tt, l, -i]); } lv = l; }
  return { pts: pts, end: end, sus: sus, tot: tt };
}
function czSx(t) { return Math.sqrt(Math.max(0, t)); }
function czEnvG(n, t, x, w, Y, span) {
  var E = czEnvT(n, t), u = w / Math.max(0.05, span === undefined ? czSx(E.tot) : span), pts = [], nodes = [], sus = null, seg = {};
  E.pts.forEach(function (q, j) { var px = [x + u * czSx(q[0]), Y(q[1])]; pts.push(px); if (q[2] > 0) { nodes.push([px[0], px[1], q[2]]); seg[q[2]] = [j - 1, j]; } if (q[2] < 0) sus = [pts[j - 1][0], px[0]]; });
  return { pts: pts, nodes: nodes, sus: sus, seg: seg, u: u, E: E };
}
/** the step a line's envelope is at now (1 … 8), from the lead voice; 0 none */
function czStepNow(n, t) { var lv = leadVoice(); if (lv < 0) return 0; var s = eng.v[lv].st[n - 1]; return (t === 'a' ? s % 8 : t === 'w' ? Math.floor(s / 8) % 8 : Math.floor(s / 64) % 8) + 1; }

// ---- the overlays that follow the touch ---------------------------------------------------------------------------------------
function v3ProductTouchKind(k) {
  if (/^l[12]_[awp][rl]\d$/.test(k)) return 'env';
  if (/^l[12]_(dcw|wa|wb)$/.test(k)) return page === 0 ? 'route' : 'readout';
  return 'readout';
}
function v3RouteText(k) { var nm = QC_NAMES[k] || (spec[k] ? spec[k].n : k); return nm.toUpperCase() + '  ' + fmt(k, vals[k]); }
function v3ProductTouch(tc, H) {
  var k = tc.key, m = /^l([12])_([awp])([rl])(\d)$/.exec(k);
  if (tc.kind === 'env' && m) {
    var n = +m[1], t = m[2], st = +m[4], L = 'l' + n + '_' + t, x = H.x0 + 70, w = H.w0 - 140, y = H.y0 + 68, h = 108, Y = function (l) { return y + h - 3 - (h - 6) * l; }, G = czEnvG(n, t, x, w, Y);
    var nd = G.nodes.filter(function (q) { return q[2] === st; })[0], items = [];
    for (var i = 1; i <= Math.round(vals[L + 'e']); i++) items.push([L + m[3] + i, m[3].toUpperCase() + i, '' + Math.round(vals[L + m[3] + i])]);
    v3envTouch(H, G, st, nd ? [nd[0] + 12, nd[1] - 10, 0] : null, null, 'LINE ' + n + ' ' + CZET[t] + (m[3] === 'r' ? ' RATE' : ' LEVEL'), items);
    return true;
  }
  return false;
}

// ---- the CZ1's hooks into the line's plugin layer (ui/src/sts-pro.js) ---------------------------------------------------------
function productPage() { if (page === 0) v3Page(czSoundScreen, czSoundDeck); else if (page === 2) v3Page(czEnvScreen, czEnvDeck); else v3Page(czPlayScreen, czPlayDeck); }
function productPanelOpen() { return false; }
function productUiGet(o) { o.czLine = czLine; o.envSel = envSel; }
function productUiSet(o) { if (o.czLine === 1 || o.czLine === 2) czLine = o.czLine; if (o.envSel && (o.envSel.n === 1 || o.envSel.n === 2) && /^[pwa]$/.test(o.envSel.t)) envSel = { n: o.envSel.n, t: o.envSel.t }; }
function productClick(r, x, y, cmd, sh) {
  if (r.kind === 'czline') { czLine = r.extra; dirty = true; return true; }
  if (r.kind === 'czbend') { gestureStart(); var k = 'l' + czLine + '_dcw'; drag = { id: 'czbend', k0: k, x: x, v: vals[k], w: r.w }; v3ShowTouch(k); return true; }
  if (r.kind === 'cze') { gestureStart(); var L = 'l' + envSel.n + '_' + envSel.t; drag = { id: 'cze', n: r.n, x: x, y: y, r: vals[L + 'r' + r.n], l: vals[L + 'l' + r.n], ph: r.ph }; v3ShowTouch(L + 'l' + r.n); return true; }
  return false;
}
function productDrag(x, y, but, cmd, sh) {
  if (drag.id === 'czbend') {   // the screen dragged sideways: the line's DCW
    if (!but) { drag = null; gestureEnd(); v3EndTouch(); dirty = true; return true; }
    setVal(drag.k0, Math.max(0, Math.min(100, drag.v + (x - drag.x) / drag.w * 100 * (sh ? 0.1 : 1)))); v3ShowTouch(drag.k0); return true;
  }
  if (drag.id === 'cze') {   // a step's corner: up and down its level, sideways its rate (right = slower)
    if (!but) { drag = null; gestureEnd(); v3EndTouch(); dirty = true; return true; }
    var L = 'l' + envSel.n + '_' + envSel.t, f = sh ? 6 : 1, dx = (x - drag.x) / f, dy = (drag.y - y) / f;
    setVal(L + 'l' + drag.n, Math.max(0, Math.min(99, Math.round(drag.l + dy / drag.ph * 99))));
    setVal(L + 'r' + drag.n, Math.max(0, Math.min(99, Math.round(drag.r - dx * 0.4))));
    v3ShowTouch(L + (Math.abs(dx) > Math.abs(dy) ? 'r' : 'l') + drag.n); return true;
  }
  return false;
}
function productTip(id) {
  if (id.indexOf('bt:') === 0) return [{ 0: 'SOUND', 2: 'ENV', 3: 'PLAY' }[+id.slice(3)], { 0: 'The two lines: their waves, DCW and key and velocity follow; the lines, the modulation, the octave and the detune', 2: 'The eight-step envelopes (DCO, DCW, DCA) of each line: drag a step on the screen', 3: 'The voices, the vibrato, the pitch and the output' }[+id.slice(3)]];
  if (id === 'czbend') return ['Phase distortion', 'Drag sideways for the line’s DCW (Shift: finer)'];
  if (id.indexOf('czl:') === 0) return ['Line ' + id.slice(4), 'Show this line on the screen'];
  if (id.indexOf('cze:') === 0) return ['Step ' + id.slice(4), 'Drag up or down for its level, sideways for its rate (Shift: finer)'];
  if (id === 'b:syx') return ['Load .syx', 'Opens a voice dump as a bank of presets'];
  return undefined;
}
