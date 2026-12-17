// STS-CZ1 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/cz-render.cpp renders it without a host (see the README).
#pragma once
#include <vector>
#include <cmath>
#include <algorithm>

/** a buffer the engine reads and writes: channels × length, channel-major (Buffer: bound by the owner; Data: owned) */
struct GxBuf { double* data = nullptr; int len = 0; int ch = 1; };

class CZGen
{
public:
  static constexpr int kNumIn = 1, kNumOut = 2, kNumParams = 145;
  CZGen();
  /** all state as when gen~ compiles: Params to their defaults, Histories to their initial values, Data to zero, the noise seed */
  void reset(double fs);
  /** sets a Param by name (clamped as gen~ does); false if unknown */
  bool set(const char* name, double v);
  int paramIndex(const char* name) const;          // -1 if unknown
  void setIndex(int i, double v);                  // clamped
  double getIndex(int i) const;
  static const char* paramName(int i);
  /** binds a Buffer (by its gen~ name) to memory the owner keeps; false if unknown */
  bool bind(const char* name, double* data, int len, int ch = 1);
  GxBuf* data(const char* name);                   // a Data, or nullptr
  void tick(const double* in_, double* out_);

  double fs_ = 48000;
  double g_l1_wa = 0.0;
  double g_l1_wb = 0.0;
  double g_l1_dcw = 0.0;
  double g_l1_kfw = 0.0;
  double g_l1_kfa = 0.0;
  double g_l1_velw = 0.0;
  double g_l1_vela = 0.5;
  double g_l1_pdep = 24.0;
  double g_l1_ar1 = 99.0;
  double g_l1_ar2 = 60.0;
  double g_l1_ar3 = 50.0;
  double g_l1_ar4 = 50.0;
  double g_l1_ar5 = 50.0;
  double g_l1_ar6 = 50.0;
  double g_l1_ar7 = 50.0;
  double g_l1_ar8 = 50.0;
  double g_l1_al1 = 99.0;
  double g_l1_al2 = 0.0;
  double g_l1_al3 = 0.0;
  double g_l1_al4 = 0.0;
  double g_l1_al5 = 0.0;
  double g_l1_al6 = 0.0;
  double g_l1_al7 = 0.0;
  double g_l1_al8 = 0.0;
  double g_l1_as = 1.0;
  double g_l1_ae = 2.0;
  double g_l1_wr1 = 70.0;
  double g_l1_wr2 = 40.0;
  double g_l1_wr3 = 60.0;
  double g_l1_wr4 = 50.0;
  double g_l1_wr5 = 50.0;
  double g_l1_wr6 = 50.0;
  double g_l1_wr7 = 50.0;
  double g_l1_wr8 = 50.0;
  double g_l1_wl1 = 60.0;
  double g_l1_wl2 = 25.0;
  double g_l1_wl3 = 0.0;
  double g_l1_wl4 = 0.0;
  double g_l1_wl5 = 0.0;
  double g_l1_wl6 = 0.0;
  double g_l1_wl7 = 0.0;
  double g_l1_wl8 = 0.0;
  double g_l1_ws = 2.0;
  double g_l1_we = 3.0;
  double g_l1_pr1 = 50.0;
  double g_l1_pr2 = 50.0;
  double g_l1_pr3 = 50.0;
  double g_l1_pr4 = 50.0;
  double g_l1_pr5 = 50.0;
  double g_l1_pr6 = 50.0;
  double g_l1_pr7 = 50.0;
  double g_l1_pr8 = 50.0;
  double g_l1_pl1 = 0.0;
  double g_l1_pl2 = 0.0;
  double g_l1_pl3 = 0.0;
  double g_l1_pl4 = 0.0;
  double g_l1_pl5 = 0.0;
  double g_l1_pl6 = 0.0;
  double g_l1_pl7 = 0.0;
  double g_l1_pl8 = 0.0;
  double g_l1_ps = 1.0;
  double g_l1_pe = 1.0;
  double g_l2_wa = 0.0;
  double g_l2_wb = 0.0;
  double g_l2_dcw = 0.0;
  double g_l2_kfw = 0.0;
  double g_l2_kfa = 0.0;
  double g_l2_velw = 0.0;
  double g_l2_vela = 0.5;
  double g_l2_pdep = 24.0;
  double g_l2_ar1 = 99.0;
  double g_l2_ar2 = 60.0;
  double g_l2_ar3 = 50.0;
  double g_l2_ar4 = 50.0;
  double g_l2_ar5 = 50.0;
  double g_l2_ar6 = 50.0;
  double g_l2_ar7 = 50.0;
  double g_l2_ar8 = 50.0;
  double g_l2_al1 = 99.0;
  double g_l2_al2 = 0.0;
  double g_l2_al3 = 0.0;
  double g_l2_al4 = 0.0;
  double g_l2_al5 = 0.0;
  double g_l2_al6 = 0.0;
  double g_l2_al7 = 0.0;
  double g_l2_al8 = 0.0;
  double g_l2_as = 1.0;
  double g_l2_ae = 2.0;
  double g_l2_wr1 = 70.0;
  double g_l2_wr2 = 40.0;
  double g_l2_wr3 = 60.0;
  double g_l2_wr4 = 50.0;
  double g_l2_wr5 = 50.0;
  double g_l2_wr6 = 50.0;
  double g_l2_wr7 = 50.0;
  double g_l2_wr8 = 50.0;
  double g_l2_wl1 = 60.0;
  double g_l2_wl2 = 25.0;
  double g_l2_wl3 = 0.0;
  double g_l2_wl4 = 0.0;
  double g_l2_wl5 = 0.0;
  double g_l2_wl6 = 0.0;
  double g_l2_wl7 = 0.0;
  double g_l2_wl8 = 0.0;
  double g_l2_ws = 2.0;
  double g_l2_we = 3.0;
  double g_l2_pr1 = 50.0;
  double g_l2_pr2 = 50.0;
  double g_l2_pr3 = 50.0;
  double g_l2_pr4 = 50.0;
  double g_l2_pr5 = 50.0;
  double g_l2_pr6 = 50.0;
  double g_l2_pr7 = 50.0;
  double g_l2_pr8 = 50.0;
  double g_l2_pl1 = 0.0;
  double g_l2_pl2 = 0.0;
  double g_l2_pl3 = 0.0;
  double g_l2_pl4 = 0.0;
  double g_l2_pl5 = 0.0;
  double g_l2_pl6 = 0.0;
  double g_l2_pl7 = 0.0;
  double g_l2_pl8 = 0.0;
  double g_l2_ps = 1.0;
  double g_l2_pe = 1.0;
  double g_lsel = 0.0;
  double g_modm = 0.0;
  double g_oct = 0.0;
  double g_d_oct = 0.0;
  double g_d_note = 0.0;
  double g_d_fine = 0.0;
  double g_vib_wave = 0.0;
  double g_vib_delay = 0.0;
  double g_vib_rate = 50.0;
  double g_vib_depth = 0.0;
  double g_chr = 0.5;
  double g_wdest = 0.0;
  double g_glide = 0.0;
  double g_legato = 1.0;
  double g_hq = 1.0;
  double g_tune = 0.0;
  double g_bend = 0.0;
  double g_bendv = 2.0;
  double g_vol = 1.0;
  double g_voices = 8.0;
  double g_wheel = 0.0;
  double g_alive = 0.0;
  double g_scpos = 0.0;
  double g_inited = 0.0;
  double g_firp = 0.0;
  double g_fqp = 0.0;
  double g_epc = 0.0;
  double g_vibph = 0.0;
  double g_lastk = 0.0;
  double g_dcxl = 0.0;
  double g_dcyl = 0.0;
  double g_lpa = 0.0;
  double g_lpb = 0.0;
  std::vector<double> s_vs; GxBuf b_vs;
  std::vector<double> s_ep; GxBuf b_ep;
  std::vector<double> s_firl; GxBuf b_firl;
  std::vector<double> s_fqal; GxBuf b_fqal;
  GxBuf b_meter;
  GxBuf b_vtab;
private:
  unsigned int ns_ = 2463534242u;
  double noise_() { ns_ ^= ns_ << 13; ns_ ^= ns_ >> 17; ns_ ^= ns_ << 5; return ns_ / 2147483648.0 - 1.0; }
};
