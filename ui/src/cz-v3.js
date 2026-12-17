// STS-CZ1 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-CZ1 plugin face, v3 — the pages on the line's kit (ui/src/sts-v3-kit.js, sts-v3-synth.js):
//   SOUND — the phase distortion: on the left the cosine's phase read straight (faint) and bent by the wave's map; on
//           the right the line's two cycles in depth from no bend (front) to the whole DCW (back), the slice the line
//           plays now lit; drag sideways for its DCW. The deck: the lines, the modulation, the octave and the detune,
//           and each line's waves, DCW and key / velocity follow
//   ENV   — a line's three eight-step envelopes in depth (DCO, DCW, DCA), the chosen one in front with its steps to drag,
//           the step the voice is at lit; the deck chooses the line and the envelope and holds its rates and levels
//   PLAY  — the voices, each with its two lines bent as the engine bends them now; voices, vibrato, pitch, output
// Names start cz / v3.

// ---- SOUND -------------------------------------------------------------------------------------------------------------------------
function czSoundScreen() {
  var x = V3X, y = V3Y, w = V3W, n = czLine, L = 'l' + n + '_', d = czDcw(n), wa = Math.round(vals[L + 'wa']), wb = Math.round(vals[L + 'wb']), lv = leadVoice(), live = lv >= 0, i, j;
  var lines = ['LINE 1', 'LINE 2', 'LINES 1 + 2', 'LINES 1 + 1′'][Math.round(vals.lsel)];
  v3ScreenHead(lines, CZW[wa] + (wb ? ' · ' + CZW[wb - 1] : '') + (vals.modm > 0.5 ? ' · ' + spec.modm.e[Math.round(vals.modm)].toUpperCase() : '') + ' · DCW ' + Math.round(d * 100) + '%');
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim));
  var C = n === 1 ? V3C.amber : V3C.cream, on = czLineOn(n);
  // the bend: the phase each wave reads (one cycle of the first wave), straight and bent
  var px = x + 40, py = y + 64, pw = 200, ph = 150;
  g.new_path(); g.move_to(px, py + ph); g.line_to(px + pw, py); rgba(C, 0.25); g.set_line_width(1); g.stroke();
  var pts = []; for (i = 0; i <= 160; i++) { var p = i / 160, q = phaseMap(p, wa, d); pts.push([px + pw * p, py + ph - ph * Math.min(1, q)]); }
  v3path(pts); glowOn(live ? V3C.cyan : C, 5, 0.8); rgba(live ? V3C.cyan : C, 1); g.set_line_width(2.2); g.set_line_join('round'); g.stroke(); glowOff();
  text('PHASE', px, py + ph + 18, F3B, 11, V3C.amberText, 1, 0, 1.4); text(wa >= 5 ? 'WINDOW' : 'BENT', px + pw, py + ph + 18, F3B, 11, V3C.amberText, 1, 1, 1.4);
  // the waves in depth: from no bend (front) to the whole DCW (back)
  var ns = 12, x0 = x + 300, sw = 400, y0 = y + 196, dx = 14, dy = -9, amp = 40, N = 256, cur = Math.round(d * (ns - 1));
  for (j = ns - 1; j >= 0; j--) {
    var dd = j / (ns - 1), ys = czTwo(n, dd, N), bx = x0 + j * dx, by = y0 + j * dy, sp = [];
    for (i = 0; i < N; i += 2) sp.push([bx + sw * i / (N - 2), by - amp * ys[i] * 0.85]);
    v3path(sp); g.line_to(sp[sp.length - 1][0], by + amp * 1.1); g.line_to(sp[0][0], by + amp * 1.1); g.close_path(); rgba(BLACK, 1); g.fill();
    v3path(sp);
    if (j === cur) { glowOn(live ? V3C.cyan : C, 6, 0.85); rgba(live ? V3C.cyan : C, on ? 1 : 0.4); g.set_line_width(2.4); }
    else { rgba(C, (0.1 + 0.4 * (1 - Math.abs(j - cur) / ns)) * (on ? 1 : 0.4)); g.set_line_width(0.9); }
    g.set_line_join('round'); g.stroke(); glowOff();
  }
  { var cys = czTwo(n, cur / (ns - 1), N), cpt = []; for (i = 0; i < N; i += 2) cpt.push([x0 + cur * dx + sw * i / (N - 2), y0 + cur * dy - amp * cys[i] * 0.85]);   // the slice played, over the ones in front of it
    v3path(cpt); glowOn(live ? V3C.cyan : C, 6, 0.85); rgba(live ? V3C.cyan : C, on ? 1 : 0.4); g.set_line_width(2.4); g.set_line_join('round'); g.stroke(); glowOff(); }
  var ax0 = x0 + sw + 34, ay0 = y0 + 10, ax1 = ax0 + (ns - 1) * dx, ay1 = ay0 + (ns - 1) * dy;
  g.new_path(); g.move_to(ax0, ay0); g.line_to(ax1, ay1); rgba(C, 0.3); g.set_line_width(1); g.stroke();
  text('0', ax0 + 8, ay0 + 4, F3NM, 11, V3C.amberText, 1, 0, 0); text('100%', ax1 + 8, ay1 + 4, F3NM, 11, V3C.amberText, 1, 0, 0); text('DCW', ax1 + 8, ay1 - 12, F3B, 11, V3C.amberText, 1, 0, 1.4);
  R.push({ id: 'czbend', kind: 'czbend', x: x0 - 10, y: y + 52, w: sw + (ns - 1) * dx + 20, h: 186 });
  if (live) dirty = true;
  g.restore();
  // the line shown: its keys at the screen's foot (right), its DCW big above them
  if (V3A.headA > 0.01) {
    g.save(); if (g.set_alpha) g.set_alpha(V3A.headA);
    text('DCW', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4);
    v3big(Math.round(d * 100) + ' %', x + w - 22, y + 66, 32, live ? V3C.cyan : V3C.amber, 1);
    if (live) { text(noteName(eng.v[lv].hz[0] > 0 ? 69 + 12 * Math.log(eng.v[lv].hz[0] / 440) / Math.LN2 : 60), x + w - 22, y + 90, F3N, 14, V3C.cyan, 1, 1, 0); }
    g.restore();
  }
  [1, 2].forEach(function (k, i2) {
    var bx2 = x + w - 160 + i2 * 72, by2 = y + V3H - 40, id = 'czl:' + k, sel = k === czLine, hv = v3hov(id), col = k === 1 ? V3C.amber : V3C.cream;
    R.push({ id: id, kind: 'czline', extra: k, x: bx2, y: by2, w: 64, h: 26 });
    rr(bx2 + 0.5, by2 + 0.5, 63, 25, 3); rgba(col, sel ? 0.9 : 0.3 + 0.4 * hv); g.set_line_width(1); g.stroke();
    if (sel) fillBox(bx2, by2, 64, 26, 3, col, 0.15);
    text('LINE ' + k, bx2 + 32, by2 + 17, F3B, 11, col, sel ? 1 : 0.6, 0.5, 1.2);
  });
}
function czLineRow(n, y0, big) {
  var L = 'l' + n + '_', on = czLineOn(n), x = 340, w = 736, cy = big ? y0 + 104 : y0 + 90, capY = big ? y0 + 154 : y0 + 126;
  v3title(x, x + w, y0 + (big ? 12 : 6), 'LINE ' + n, on ? '' : 'NOT PLAYING');
  var sy = big ? y0 + 26 : y0 + 20;
  v3stepper('wa' + n, L + 'wa', x, sy, 230, 28, CZWS, CZW); v3stepper('wb' + n, L + 'wb', x + 242, sy, 230, 28, ['OFF'].concat(CZWS), ['Off'].concat(CZW));
  var lx = x + 486, lw = w - 486, ys = czTwo(n, czDcw(n), 128), pts = [];
  v3lcd(lx, sy, lw, 28); for (var i = 0; i < 128; i++) pts.push([lx + 8 + (lw - 16) * i / 127, sy + 14 - 10 * ys[i] * 0.9]);
  v3path(pts); glowOn(V3C.amber, 2.4, 0.8); rgba(V3C.amber, on ? 1 : 0.4); g.set_line_width(1.3); g.set_line_join('round'); g.stroke(); glowOff();
  [['dcw', 'DCW', big ? 28 : 22], ['kfw', 'KEY DCW', 16], ['kfa', 'KEY DCA', 16], ['velw', 'VEL DCW', 16], ['vela', 'VEL DCA', 16], ['pdep', 'P DEPTH', 16]].forEach(function (q, j) {
    v3knob(L + q[0], x + w / 6 * (j + 0.5), cy, q[2], q[1], capY, { dim: !on });
  });
}
function czSoundDeck() {
  var T0 = V3TOP, EY = V3EY;
  // LINES: which play, how line 2 meets line 1, the octave; a voice dump
  v3title(24, 300, T0 + 12, 'LINES');
  v3seg('sw:lsel', 'lsel', 24, T0 + 26, 276, 30, ['1', '2', '1 + 2', '1 + 1′'], 4, { noLed: true });
  v3seg('sw:modm', 'modm', 24, T0 + 66, 276, 30, ['NO MOD', 'RING', 'NOISE'], 4, { noLed: true });
  v3knob('oct', 80, T0 + 156, 20, 'OCTAVE', T0 + 194);
  v3btn('b:syx', 150, T0 + 140, 150, 30, 'LOAD .SYX', false, { noLed: true });
  czLineRow(1, T0, true);
  // DETUNE: line 2 against line 1
  v3title(24, 300, EY + 6, 'DETUNE', 'LINE 2');
  [['d_oct', 'OCTAVE'], ['d_note', 'NOTE'], ['d_fine', 'FINE']].forEach(function (q, j) { v3knob(q[0], 24 + 276 / 3 * (j + 0.5), EY + 90, 18, q[1], EY + 126); });
  czLineRow(2, EY, false);
}

// ---- ENV ---------------------------------------------------------------------------------------------------------------------------
function czEnvScreen() {
  var x = V3X, y = V3Y, w = V3W, n = envSel.n, t = envSel.t, L = 'l' + n + '_' + t, lv = leadVoice();
  var E0 = czEnvT(n, t);
  v3ScreenHead('LINE ' + n + ' ' + CZET[t], (E0.sus ? 'SUSTAIN STEP ' + E0.sus : 'NO SUSTAIN') + ' · END STEP ' + E0.end + ' · ' + secs(E0.tot).toUpperCase());
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim));
  var ord = ['p', 'w', 'a'].filter(function (q) { return q !== t; }).concat([t]), span = 0.05;
  ['p', 'w', 'a'].forEach(function (q) { span = Math.max(span, czSx(czEnvT(n, q).tot)); });
  var x0 = x + 40, w0 = 640, b0 = y + 226, h0 = 130, dx = 40, dy = -24;
  ord.forEach(function (q, j) {
    var dep = 2 - j, bx = x0 + dep * dx, bb = b0 + dep * dy, Y = function (l) { return bb - h0 * l; }, G = czEnvG(n, q, bx, w0, Y, span), P = G.pts, front = q === t, col = q === 'a' ? V3C.amber : q === 'w' ? V3C.cream : V3C.amberText, last = P[P.length - 1];
    v3path(P); g.line_to(last[0], bb); g.line_to(P[0][0], bb); g.close_path(); rgba(BLACK, 1); g.fill();
    if (front) { if (G.sus) fillBox(G.sus[0], bb - h0, G.sus[1] - G.sus[0], h0, 0, V3C.cyan, 0.07); v3path(P); g.line_to(last[0], bb); g.line_to(P[0][0], bb); g.close_path(); vgrad(bb - h0, bb, [[0, col, 0.3], [1, col, 0.02]]); g.fill(); }
    hline(bx, bx + w0, bb, col, front ? 0.35 : 0.14);
    v3path(P); if (front) glowOn(col, 6, 0.8); rgba(col, front ? 1 : 0.3); g.set_line_width(front ? 2.4 : 1.1); g.set_line_join('round'); g.stroke(); glowOff();
    text(CZET[q], bx + w0 + 10, bb - 3, F3B, 12, front ? V3C.white : col, front ? 1 : 0.5, 0, 1.2);
    if (front) {
      var now0 = czStepNow(n, q);
      G.nodes.forEach(function (nd) {
        var id = 'cze:' + nd[2], hc = Math.max(v3hov(id), drag && drag.id === 'cze' && drag.n === nd[2] ? 1 : 0), isNow = nd[2] === now0;
        R.push({ id: id, kind: 'cze', n: nd[2], ph: h0, x: nd[0] - 10, y: nd[1] - 10, w: 20, h: 20 });
        v3circle(nd[0], nd[1], 4.5 + 1.5 * hc); rgba(BLACK, 1); g.fill_preserve();
        if (isNow) { glowOn(V3C.cyan, 5, 0.9); rgba(V3C.cyan, 1); g.set_line_width(2.2); g.stroke(); glowOff(); dirty = true; }
        else { rgba(hc > 0.5 ? V3C.white : nd[2] === G.E.sus ? V3C.cyan : V3C.cream, 1); g.set_line_width(1.8); g.stroke(); }
        text('' + nd[2], nd[0], nd[1] - 11, F3NM, 11, nd[2] === G.E.sus ? V3C.cyan : V3C.amberText, 1, 0.5, 0);
      });
    }
  });
  // the voice now: each envelope's level beside its name
  if (lv >= 0) {
    var e = eng.v[lv], vals3 = { a: e.a[n - 1], w: e.w[n - 1], p: e.p[n - 1] };
    text('NOW', x + w - 22, y + 112, F3B, 11, V3C.cyan, 0.7, 1, 1.4);
    [['a', 'DCA'], ['w', 'DCW'], ['p', 'DCO']].forEach(function (q, i) { text(q[1] + ' ' + (q[0] === 'p' ? (vals3.p >= 0 ? '+' : '−') + Math.abs(vals3.p).toFixed(1) + ' st' : Math.round(clamp01(vals3[q[0]]) * 100) + '%'), x + w - 22, y + 132 + i * 18, F3NM, 13, V3C.cyan, 1, 1, 0); });
    dirty = true;
  }
  g.restore();
}
function czEnvDeck() {
  var T0 = V3TOP, EY = V3EY, n = envSel.n, t = envSel.t, L = 'l' + n + '_' + t, i;
  // which envelope: the line and DCO / DCW / DCA (the device's own keys)
  v3title(24, 300, T0 + 12, 'ENVELOPE');
  [1, 2].forEach(function (k, j) { v3btn('es:' + k + ':' + t, 24 + j * 141, T0 + 26, 135, 30, 'LINE ' + k, k === n, { noLed: true }); });
  ['p', 'w', 'a'].forEach(function (q, j) { v3btn('es:' + n + ':' + q, 24 + j * 94, T0 + 66, 88, 30, CZET[q], q === t, { noLed: true }); });
  v3knob(L + 's', 90, T0 + 156, 20, 'SUSTAIN', T0 + 194); v3knob(L + 'e', 234, T0 + 156, 20, 'END', T0 + 194);
  // RATE and LEVEL: the eight steps (steps past END dim)
  var end = Math.round(vals[L + 'e']);
  v3title(340, 1076, T0 + 12, 'RATE', 'LINE ' + n + ' ' + CZET[t]);
  for (i = 1; i <= 8; i++) v3knob(L + 'r' + i, 340 + 736 / 8 * (i - 0.5), T0 + 104, 20, 'STEP ' + i, T0 + 150, { dim: i > end });
  v3title(340, 1076, EY + 6, 'LEVEL');
  for (i = 1; i <= 8; i++) v3knob(L + 'l' + i, 340 + 736 / 8 * (i - 0.5), EY + 84, 20, 'STEP ' + i, EY + 126, { dim: i > end });
  v3title(24, 300, EY + 6, 'DEPTH', 'LINE ' + n);
  v3knob('l' + n + '_pdep', 90, EY + 84, 20, 'PITCH ENV', EY + 126); v3knob('l' + n + '_dcw', 234, EY + 84, 20, 'DCW', EY + 126);
}

// ---- PLAY --------------------------------------------------------------------------------------------------------------------------
function czSounding(v) { return vlevel(eng.v[v]) > 0.003; }
function czPlayScreen() {
  var x = V3X, y = V3Y, w = V3W, act = 0, v, poly = Math.round(vals.vmode) === 1, nv = poly ? Math.round(vals.pvoices) : 1;
  for (v = 0; v < Q.VOICES; v++) if (czSounding(v)) act++;
  v3ScreenHead(poly ? 'POLY ' + nv : 'MONO', (vals.legato > 0.5 ? 'LEGATO · ' : '') + (vals.hold > 0.5 ? 'HOLD · ' : '') + 'PORTA ' + fmt('glide', vals.glide).toUpperCase() + ' · VIBRATO ' + Math.round(vals.vib_depth));
  if (V3A.headA > 0.01) { glowOn(act ? V3C.cyan : V3C.amber, 3, 0.8); text(act + ' / ' + nv, x + w - 104, y + 36, F3N, 20, act ? V3C.cyan : V3C.amber, V3A.headA, 1, 0); glowOff(); text('SOUNDING', x + w - 22, y + 35, F3B, 11, act ? V3C.cyan : V3C.amber, 0.6 * V3A.headA, 1, 1.2); }
  // each voice: its two lines at the DCW the engine gives them now, as tall as their DCA
  var gx = x + 22, gy = y + 52, gw = w - 44, gh = 186, cols = 4, gap = 12, cw = (gw - gap * (cols - 1)) / cols, ch = (gh - gap) / 2;
  for (v = 0; v < 8; v++) {
    var e = eng.v[v], on = czSounding(v), over = v >= nv, cx = gx + (v % cols) * (cw + gap), cy = gy + Math.floor(v / cols) * (ch + gap);
    rr(cx + 0.5, cy + 0.5, cw - 1, ch - 1, 3); rgba(on ? V3C.cyan : V3C.amber, on ? 0.55 : over ? 0.07 : 0.14); g.set_line_width(1); g.stroke();
    text('VOICE ' + (v + 1), cx + 10, cy + 17, F3B, 11, V3C.amber, over ? 0.25 : 0.6, 0, 1.2);
    if (over) { text('OFF', cx + cw - 10, cy + 17, F3B, 11, V3C.amber, 0.25, 1, 1.2); continue; }
    if (!on) { text('IDLE', cx + cw - 10, cy + 17, F3B, 11, V3C.amber, 0.35, 1, 1.2); continue; }
    dirty = true;
    text(e.hz[0] > 0 ? noteName(69 + 12 * Math.log(e.hz[0] / 440) / Math.LN2) : '', cx + cw - 10, cy + 18, F3N, 14, V3C.cyan, 1, 1, 0);
    [1, 2].forEach(function (n) {
      if (!czLineOn(n)) return;
      var ys = czTwo(n, clamp01(e.d[n - 1]), 96), a = clamp01(e.a[n - 1]), mid = cy + ch / 2 + 6, am = (ch / 2 - 18) * a, pts = [];
      for (var i = 0; i < 96; i++) pts.push([cx + 10 + (cw - 20) * i / 95, mid - am * ys[i] * 0.9]);
      v3path(pts); glowOn(n === 1 ? V3C.cyan : V3C.cream, 3, 0.7); rgba(n === 1 ? V3C.cyan : V3C.cream, 0.95); g.set_line_width(1.5); g.set_line_join('round'); g.stroke(); glowOff();
    });
  }
}
function czPlayDeck() {
  var T0 = V3TOP, EY = V3EY, poly = Math.round(vals.vmode) === 1, v;
  // VOICES: mono or poly (how many), legato, hold
  v3title(24, 400, T0 + 12, 'VOICES');
  v3seg('sw:vmode', 'vmode', 24, T0 + 26, 236, 30, ['MONO', 'POLY'], 4);
  v3tog('legato', 268, T0 + 26, 132, 30, 'LEGATO'); v3tog('hold', 268, T0 + 66, 132, 30, 'HOLD');
  for (v = 0; v < 8; v++) {
    var lx = 36 + v * 30, ly = T0 + 82, s = czSounding(v), lv0 = clamp01(vlevel(eng.v[v]) * 1.6);
    v3circle(lx, ly, 5); rgba(V3C.ledOff, 1); g.fill();
    if (s) { glowOn(V3C.ledOn, 3 + 6 * lv0, 0.9); v3circle(lx, ly, 5); rgba(V3C.ledOn, 0.35 + 0.65 * lv0); g.fill(); glowOff(); dirty = true; }
  }
  v3knob('pvoices', 130, T0 + 160, 22, 'POLY VOICES', T0 + 198, { dim: !poly });
  // VIBRATO: its wave, delay, rate, depth; where the wheel goes
  v3title(440, 1076, T0 + 12, 'VIBRATO');
  v3seg('sw:vib_wave', 'vib_wave', 440, T0 + 26, 300, 30, ['TRI', 'SAW↑', 'SAW↓', 'SQR'], 4, { noLed: true });
  v3seg('sw:wdest', 'wdest', 776, T0 + 26, 300, 30, ['WHEEL › VIBRATO', 'WHEEL › DCW'], 4, { noLed: true });
  [['vib_delay', 'DELAY'], ['vib_rate', 'RATE'], ['vib_depth', 'DEPTH']].forEach(function (q, j) { v3knob(q[0], 440 + 636 / 3 * (j + 0.5), T0 + 128, 24, q[1], T0 + 176); });
  // PITCH and OUTPUT
  v3title(24, 520, EY + 6, 'PITCH');
  [['glide', 'PORTA', 24], ['bendv', 'BEND', 18], ['tune', 'TUNE', 18]].forEach(function (q, j) { v3knob(q[0], 24 + 496 / 3 * (j + 0.5), EY + 90, q[2], q[1], EY + 130); });
  v3title(560, 1076, EY + 6, 'OUTPUT');
  v3knob('vol', 640, EY + 90, 24, 'VOLUME', EY + 130); v3knob('chr', 790, EY + 90, 20, 'CHARACTER', EY + 130);
  v3seg('sw:hq', 'hq', 900, EY + 76, 176, 30, ['OS 2×', 'OS 4×'], 4, { noLed: true });
}
