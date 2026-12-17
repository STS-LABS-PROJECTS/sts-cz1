// STS-CZ1 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// Port of the STS-CZ1 v8ui brain (see CZBrain.h). Names follow ui/src/device.js, line by line.
#include "CZBrain.h"
#include <algorithm>
#include <cmath>
#include <cstring>

static int jsRound(double x) { return (int) std::floor(x + 0.5); }   // Math.round

CZBrain::CZBrain(CZGen& e) : mE(e)
{
  for (int i = 0; i < kNumParams; i++) { mVals[i] = kCZParams[i].init; mGen[i] = kCZParams[i].gen ? mE.paramIndex(kCZParams[i].gen) : -1; }
  gBend = mE.paramIndex("bend"); gWheel = mE.paramIndex("wheel"); gVoices = mE.paramIndex("voices");
  mE.bind("meter", mMeter, kCZMeterBuf); mE.bind("vtab", mVtab, kCZVtabBuf);
  std::memset(mPhys, 0, sizeof mPhys);
}

void CZBrain::reset(double fs)
{
  mE.reset(fs);
  std::memset(mMeter, 0, sizeof mMeter); std::memset(mVtab, 0, sizeof mVtab);
  for (int i = 0; i < kCZVoices; i++) { mV[i] = Voice(); mVtab[i * kCZVtStride] = 60; }
  mClock = 0; mNKeys = 0; std::memset(mPhys, 0, sizeof mPhys);
  for (int i = 0; i < kNumParams; i++) forward(i);
  brainReset();
}

void CZBrain::forward(int idx) { const CZParamSpec& p = kCZParams[idx]; if (mGen[idx] >= 0) mE.setIndex(mGen[idx], mVals[idx] * p.scale + p.off); }
void CZBrain::setParam(int idx, double v)
{
  if (idx < 0 || idx >= kNumParams) return;
  const double was = mVals[idx]; mVals[idx] = v; forward(idx);
  if (was != v) changed(idx);
}
// ui/src/device.js changed()
void CZBrain::changed(int k)
{
  if (k == kVmode || k == kPvoices) brainReset();
  else if (k == kHold) holdChanged();
}

// ---- ui/src/device.js ------------------------------------------------------------------------------------------
int CZBrain::vmode() const { return jsRound(mVals[kVmode]); }
bool CZBrain::active(int v) const { return mMeter[kCZMVoice + v * kCZMVStride] > 0.00001; }
void CZBrain::put(int v, bool attack)
{
  const Voice& x = mV[v]; double* r = mVtab + v * kCZVtStride;
  r[0] = x.note < 0 ? 60 : x.note; r[1] = x.vel; r[2] = x.gate; r[4] = 0;
  if (attack) r[3] = (double) ((int) r[3] + 1);
}
void CZBrain::start(int v, int note, double vel) { mV[v].note = note; mV[v].vel = vel; mV[v].gate = 1; mV[v].at = ++mClock; put(v, true); }
void CZBrain::stop(int v) { if (mV[v].gate) { mV[v].gate = 0; mV[v].off = ++mClock; put(v, false); } }
bool CZBrain::poly() const { return jsRound(mVals[kVmode]) == 1; }
int CZBrain::nvo() const { return poly() ? std::max(2, std::min(kCZVoices, jsRound(mVals[kPvoices]))) : 1; }
/** the engine's share: how many voice rows run */
void CZBrain::mode() { setGen(gVoices, nvo()); }
// MONO: k the key to sound (null: release); with LEGATO a key over a held one only moves the pitch
void CZBrain::mono(const Key* k, bool strike)
{
  if (!k) { stop(0); return; }
  if (!strike && mV[0].gate && mVals[kLegato] > 0.5) { mV[0].note = k->n; put(0, false); } else start(0, k->n, k->v);
}
int CZBrain::oldestHeld(int n) const { int v = 0; for (int j = 1; j < n; j++) if (mV[j].at < mV[v].at) v = j; return v; }
void CZBrain::polyOn(int note, double vel)
{
  const int n = nvo(); int v = -1, j;
  for (j = 0; j < n && v < 0; j++) if (mV[j].note == note && (mV[j].gate || active(j))) v = j;   // the same key again
  if (v < 0) { for (j = 0; j < n; j++) if (!mV[j].gate && (v < 0 || mV[j].off < mV[v].off)) v = j; }   // the voice let go the longest ago
  if (v < 0) v = oldestHeld(n);
  start(v, note, vel);
}
void CZBrain::polyOff(int n) { for (int j = 0; j < kCZVoices; j++) if (mV[j].gate && mV[j].note == n) stop(j); }
void CZBrain::removeKey(int n) { int w = 0; for (int i = 0; i < mNKeys; i++) if (mKeys[i].n != n) mKeys[w++] = mKeys[i]; mNKeys = w; }
void CZBrain::down(int n, double vel)
{
  removeKey(n); if (mNKeys < 128) mKeys[mNKeys++] = Key { n, vel };
  if (poly()) polyOn(n, vel); else mono(&mKeys[mNKeys - 1], mNKeys < 2);
}
void CZBrain::up(int n)
{
  const int sounding = mV[0].gate ? mV[0].note : -1;
  removeKey(n);
  if (poly()) polyOff(n);
  else if (!mNKeys) mono(nullptr, false);
  else if (sounding == n) mono(&mKeys[mNKeys - 1], false);   // the sounding key let go: back to the last one held
}
void CZBrain::keyOn(int n, double vel) { mPhys[n] = true; down(n, vel); }
void CZBrain::keyOff(int n) { if (!mPhys[n]) return; mPhys[n] = false; if (mVals[kHold] > 0.5) return; up(n); }
void CZBrain::holdChanged()
{
  if (mVals[kHold] > 0.5) return;
  Key copy[128]; const int n = mNKeys; std::memcpy(copy, mKeys, sizeof(Key) * n);
  for (int i = 0; i < n; i++) if (!mPhys[copy[i].n]) up(copy[i].n);
}
void CZBrain::brainReset() { allOff(); mode(); }
void CZBrain::allOff() { mNKeys = 0; std::memset(mPhys, 0, sizeof mPhys); for (int j = 0; j < kCZVoices; j++) stop(j); }

// ---- the keys (ui/src/device.js) ---------------------------------------------------------------------------------
void CZBrain::midinote(int n, int v)
{
  if (n < 0 || n > 127) return;
  if (v > 0) keyOn(n, v / 127.0); else keyOff(n);
}
void CZBrain::bend(double c) { setGen(gBend, std::max(-1.0, std::min(1.0, c))); }
void CZBrain::cc(int n, int v)
{
  if (n == 1) setGen(gWheel, v / 127.0);
  else if ((n == 123 || n == 120) && v == 0) allOff();
}
void CZBrain::allNotesOff() { allOff(); }

