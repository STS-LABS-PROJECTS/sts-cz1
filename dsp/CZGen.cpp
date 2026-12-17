// STS-CZ1 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine: written first in GenExpr for the instrument's Max for Live version and translated to C++; this is
// now its source. tools/cz-render.cpp renders it without a host (see the README).
#include "CZGen.h"
#include <cstring>
#include <cmath>
#include <algorithm>

static inline double gx_min(double a, double b) { return a < b ? a : (b < a ? b : a); }
static inline double gx_max(double a, double b) { return a > b ? a : (b > a ? b : a); }
static inline double gx_sign(double x) { return x > 0 ? 1.0 : x < 0 ? -1.0 : x; }
static inline double gx_clamp(double x, double a, double b) { return x < a ? a : x > b ? b : x; }
static inline double gx_mix(double a, double b, double t) { return a + (b - a) * t; }
static inline double gx_fract(double x) { return x - std::floor(x); }
static inline double gx_fixdenorm(double x) { return std::fabs(x) < 1e-30 ? 0.0 : x; }
static inline double gx_fixnan(double x) { return std::isfinite(x) ? x : 0.0; }
static inline double gx_peek(const GxBuf& b, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return 0.0;
  return b.data[(int) fc * b.len + (int) fi];
}
static inline void gx_poke(GxBuf& b, double v, double i, double c = 0)
{
  const double fi = std::floor(i), fc = std::floor(c);
  if (!b.data || fi < 0 || fi >= b.len || fc < 0 || fc >= b.ch) return;
  b.data[(int) fc * b.len + (int) fi] = v;
}
static inline double gx_dim(const GxBuf& b) { return b.data ? b.len : 0; }
static inline double gx_channels(const GxBuf& b) { return b.data ? b.ch : 0; }

static double f_cu(double v_sh, double v_d)
{
  double v_x = 0, v_r = 0;
v_x = (gx_clamp(v_d, (0.0), (1.0)) * (4.0));
v_r = (0.0);
if (((((((v_sh) > ((-(0.5)))) ? 1.0 : 0.0)) && ((((v_sh) < ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_r = ((((((v_x) < ((1.0))) ? 1.0 : 0.0)) ? (((0.50000000000000000) + ((0.055000000000000049) * v_x))) : (((((((v_x) < ((2.0))) ? 1.0 : 0.0)) ? (((0.55500000000000005) + ((0.049999999999999933) * ((v_x - (1.0)))))) : (((((((v_x) < ((3.0))) ? 1.0 : 0.0)) ? (((0.60499999999999998) + ((0.030000000000000027) * ((v_x - (2.0)))))) : (((0.63500000000000001) + ((0.020000000000000018) * ((v_x - (3.0))))))))))))));
}
if (((((((v_sh) > ((0.5))) ? 1.0 : 0.0)) && ((((v_sh) < ((1.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_r = ((((((v_x) < ((1.0))) ? 1.0 : 0.0)) ? (((0.25000000000000000) + ((-(0.0050000000000000044)) * v_x))) : (((((((v_x) < ((2.0))) ? 1.0 : 0.0)) ? (((0.24500000000000000) + ((-(0.089999999999999997)) * ((v_x - (1.0)))))) : (((((((v_x) < ((3.0))) ? 1.0 : 0.0)) ? (((0.15500000000000000) + ((-(0.080000000000000002)) * ((v_x - (2.0)))))) : (((0.074999999999999997) + ((-(0.069999999999999993)) * ((v_x - (3.0))))))))))))));
}
if (((((((v_sh) > ((1.5))) ? 1.0 : 0.0)) && ((((v_sh) < ((2.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_r = ((((((v_x) < ((1.0))) ? 1.0 : 0.0)) ? (((0.50000000000000000) + ((-(0.12500000000000000)) * v_x))) : (((((((v_x) < ((2.0))) ? 1.0 : 0.0)) ? (((0.37500000000000000) + ((-(0.13000000000000000)) * ((v_x - (1.0)))))) : (((((((v_x) < ((3.0))) ? 1.0 : 0.0)) ? (((0.24500000000000000) + ((-(0.12000000000000000)) * ((v_x - (2.0)))))) : (((0.12500000000000000) + ((-(0.12000000000000000)) * ((v_x - (3.0))))))))))))));
}
if (((((((v_sh) > ((2.5))) ? 1.0 : 0.0)) && ((((v_sh) < ((3.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_r = ((((((v_x) < ((1.0))) ? 1.0 : 0.0)) ? (((0.25000000000000000) + ((0.085000000000000020) * v_x))) : (((((((v_x) < ((2.0))) ? 1.0 : 0.0)) ? (((0.33500000000000002) + ((0.089999999999999969) * ((v_x - (1.0)))))) : (((((((v_x) < ((3.0))) ? 1.0 : 0.0)) ? (((0.42499999999999999) + ((0.090000000000000024) * ((v_x - (2.0)))))) : (((0.51500000000000001) + ((-(0.015000000000000013)) * ((v_x - (3.0))))))))))))));
}
if (((((((v_sh) > ((3.5))) ? 1.0 : 0.0)) && ((((v_sh) < ((4.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_r = ((((((v_x) < ((1.0))) ? 1.0 : 0.0)) ? (((0.50000000000000000) + ((-(0.11499999999999999)) * v_x))) : (((((((v_x) < ((2.0))) ? 1.0 : 0.0)) ? (((0.38500000000000001) + ((-(0.14000000000000001)) * ((v_x - (1.0)))))) : (((((((v_x) < ((3.0))) ? 1.0 : 0.0)) ? (((0.24500000000000000) + ((-(0.13000000000000000)) * ((v_x - (2.0)))))) : (((0.11500000000000000) + ((-(0.10000000000000001)) * ((v_x - (3.0))))))))))))));
}
if ((((v_sh) > ((4.5))) ? 1.0 : 0.0)) {
v_r = ((1.0) + ((15.0) * v_d));
}
return v_r;
return 0;
}

static double f_cv(double v_sh, double v_d)
{
  double v_x = 0, v_r = 0;
v_x = (gx_clamp(v_d, (0.0), (1.0)) * (4.0));
v_r = (0.0);
if (((((((v_sh) > ((-(0.5)))) ? 1.0 : 0.0)) && ((((v_sh) < ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_r = ((((((v_x) < ((1.0))) ? 1.0 : 0.0)) ? (((0.50000000000000000) + ((0.14500000000000002) * v_x))) : (((((((v_x) < ((2.0))) ? 1.0 : 0.0)) ? (((0.64500000000000002) + ((0.14000000000000001) * ((v_x - (1.0)))))) : (((((((v_x) < ((3.0))) ? 1.0 : 0.0)) ? (((0.78500000000000003) + ((0.10999999999999999) * ((v_x - (2.0)))))) : (((0.89500000000000002) + ((0.089999999999999969) * ((v_x - (3.0))))))))))))));
}
if (((((((v_sh) > ((0.5))) ? 1.0 : 0.0)) && ((((v_sh) < ((1.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_r = ((((((v_x) < ((1.0))) ? 1.0 : 0.0)) ? (((0.25000000000000000) + ((-(0.065000000000000002)) * v_x))) : (((((((v_x) < ((2.0))) ? 1.0 : 0.0)) ? (((0.18500000000000000) + ((0.019999999999999990) * ((v_x - (1.0)))))) : (((((((v_x) < ((3.0))) ? 1.0 : 0.0)) ? (((0.20499999999999999) + ((0.010000000000000009) * ((v_x - (2.0)))))) : (((0.21500000000000000) + ((0.0000000000000000) * ((v_x - (3.0))))))))))))));
}
if (((((((v_sh) > ((1.5))) ? 1.0 : 0.0)) && ((((v_sh) < ((2.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_r = (0.0);
}
if (((((((v_sh) > ((2.5))) ? 1.0 : 0.0)) && ((((v_sh) < ((3.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_r = ((((((v_x) < ((1.0))) ? 1.0 : 0.0)) ? (((0.75000000000000000) + ((-(0.035000000000000031)) * v_x))) : (((((((v_x) < ((2.0))) ? 1.0 : 0.0)) ? (((0.71499999999999997) + ((-(0.029999999999999916)) * ((v_x - (1.0)))))) : (((((((v_x) < ((3.0))) ? 1.0 : 0.0)) ? (((0.68500000000000005) + ((-(0.040000000000000036)) * ((v_x - (2.0)))))) : (((0.64500000000000002) + ((-(0.13500000000000001)) * ((v_x - (3.0))))))))))))));
}
if (((((((v_sh) > ((3.5))) ? 1.0 : 0.0)) && ((((v_sh) < ((4.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_r = (0.0);
}
return v_r;
return 0;
}

static double f_dcof(double v_sh, double v_u, double v_v)
{
  double v_r = 0;
v_r = (0.0);
if ((((v_sh) < ((0.5))) ? 1.0 : 0.0)) {
v_r = ((((((v_u) - ((0.0)))) * ((((((std::fabs((((0.5)) - ((0.0))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.0))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((0.5)))) - std::sin(((2.0 * 3.141592653589793) * ((0.0)))))) / (((2.0 * 3.141592653589793) * ((((0.5)) - ((0.0))))))))))) + ((((v_v) - (v_u))) * ((((((std::fabs((((0.5)) - ((0.5))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.5))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((0.5)))) - std::sin(((2.0 * 3.141592653589793) * ((0.5)))))) / (((2.0 * 3.141592653589793) * ((((0.5)) - ((0.5)))))))))))) + (((((1.0)) - (v_v))) * ((((((std::fabs((((1.0)) - ((0.5))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.5))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((1.0)))) - std::sin(((2.0 * 3.141592653589793) * ((0.5)))))) / (((2.0 * 3.141592653589793) * ((((1.0)) - ((0.5))))))))))));
} else if ((((v_sh) < ((1.5))) ? 1.0 : 0.0)) {
v_r = (((((((((0.5) - v_u)) - ((0.0)))) * ((((((std::fabs(((v_v) - ((0.0))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.0))))) : ((((std::sin(((2.0 * 3.141592653589793) * (v_v))) - std::sin(((2.0 * 3.141592653589793) * ((0.0)))))) / (((2.0 * 3.141592653589793) * (((v_v) - ((0.0))))))))))) + (((((0.5)) - (((0.5) - v_u)))) * ((((((std::fabs((((0.5)) - (v_v)))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * (v_v)))) : ((((std::sin(((2.0 * 3.141592653589793) * ((0.5)))) - std::sin(((2.0 * 3.141592653589793) * (v_v))))) / (((2.0 * 3.141592653589793) * ((((0.5)) - (v_v))))))))))) + ((((((1.0) - v_u)) - ((0.5)))) * ((((((std::fabs(((((0.5) + v_v)) - ((0.5))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.5))))) : ((((std::sin(((2.0 * 3.141592653589793) * (((0.5) + v_v)))) - std::sin(((2.0 * 3.141592653589793) * ((0.5)))))) / (((2.0 * 3.141592653589793) * (((((0.5) + v_v)) - ((0.5)))))))))))) + (((((1.0)) - (((1.0) - v_u)))) * ((((((std::fabs((((1.0)) - (((0.5) + v_v))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * (((0.5) + v_v))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((1.0)))) - std::sin(((2.0 * 3.141592653589793) * (((0.5) + v_v)))))) / (((2.0 * 3.141592653589793) * ((((1.0)) - (((0.5) + v_v))))))))))));
} else if ((((v_sh) < ((2.5))) ? 1.0 : 0.0)) {
v_r = ((((((v_u) - ((0.0)))) * ((((((std::fabs((((0.5)) - ((0.0))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.0))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((0.5)))) - std::sin(((2.0 * 3.141592653589793) * ((0.0)))))) / (((2.0 * 3.141592653589793) * ((((0.5)) - ((0.0))))))))))) + ((((((1.0) - v_u)) - (v_u))) * ((((((std::fabs((((0.5)) - ((0.5))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.5))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((0.5)))) - std::sin(((2.0 * 3.141592653589793) * ((0.5)))))) / (((2.0 * 3.141592653589793) * ((((0.5)) - ((0.5)))))))))))) + (((((1.0)) - (((1.0) - v_u)))) * ((((((std::fabs((((1.0)) - ((0.5))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.5))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((1.0)))) - std::sin(((2.0 * 3.141592653589793) * ((0.5)))))) / (((2.0 * 3.141592653589793) * ((((1.0)) - ((0.5))))))))))));
} else if ((((v_sh) < ((3.5))) ? 1.0 : 0.0)) {
v_r = ((((((v_u) - ((0.0)))) * ((((((std::fabs((((0.5)) - ((0.0))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.0))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((0.5)))) - std::sin(((2.0 * 3.141592653589793) * ((0.0)))))) / (((2.0 * 3.141592653589793) * ((((0.5)) - ((0.0))))))))))) + ((((v_v) - (v_u))) * ((((((std::fabs((((1.5)) - ((0.5))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.5))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((1.5)))) - std::sin(((2.0 * 3.141592653589793) * ((0.5)))))) / (((2.0 * 3.141592653589793) * ((((1.5)) - ((0.5)))))))))))) + (((((1.0)) - (v_v))) * ((((((std::fabs((((2.0)) - ((1.5))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((1.5))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((2.0)))) - std::sin(((2.0 * 3.141592653589793) * ((1.5)))))) / (((2.0 * 3.141592653589793) * ((((2.0)) - ((1.5))))))))))));
} else if ((((v_sh) < ((4.5))) ? 1.0 : 0.0)) {
v_r = (((((v_u) - ((0.0)))) * ((((((std::fabs((((0.5)) - ((0.0))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.0))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((0.5)))) - std::sin(((2.0 * 3.141592653589793) * ((0.0)))))) / (((2.0 * 3.141592653589793) * ((((0.5)) - ((0.0))))))))))) + (((((1.0)) - (v_u))) * ((((((std::fabs((((1.0)) - ((0.5))))) < ((0.000001))) ? 1.0 : 0.0)) ? (std::cos(((2.0 * 3.141592653589793) * ((0.5))))) : ((((std::sin(((2.0 * 3.141592653589793) * ((1.0)))) - std::sin(((2.0 * 3.141592653589793) * ((0.5)))))) / (((2.0 * 3.141592653589793) * ((((1.0)) - ((0.5))))))))))));
}
return v_r;
return 0;
}

static double f_pdw(double v_p, double v_sh, double v_u, double v_v)
{
  double v_q = 0, v_r = 0, v_x1 = 0, v_w = 0, v_dc = 0;
v_q = v_p;
v_r = (0.0);
if ((((v_sh) < ((0.5))) ? 1.0 : 0.0)) {
v_q = (((((v_p) < (v_u)) ? 1.0 : 0.0)) ? ((((0.5) * v_p) / v_u)) : (((((((v_p) < (v_v)) ? 1.0 : 0.0)) ? ((0.5)) : (((0.5) + (((0.5) * ((v_p - v_v))) / (((1.0) - v_v)))))))));
v_r = std::cos(((2.0 * 3.141592653589793) * v_q));
} else if ((((v_sh) < ((1.5))) ? 1.0 : 0.0)) {
v_x1 = ((0.5) - v_u);
if ((((v_p) < (v_x1)) ? 1.0 : 0.0)) {
v_q = ((v_v * v_p) / v_x1);
} else if ((((v_p) < ((0.5))) ? 1.0 : 0.0)) {
v_q = (v_v + (((((0.5) - v_v)) * ((v_p - v_x1))) / v_u));
} else if ((((v_p) < (((1.0) - v_u))) ? 1.0 : 0.0)) {
v_q = ((0.5) + ((v_v * ((v_p - (0.5)))) / v_x1));
} else {
v_q = (((0.5) + v_v) + (((((0.5) - v_v)) * (((v_p - (1.0)) + v_u))) / v_u));
}
v_r = std::cos(((2.0 * 3.141592653589793) * v_q));
} else if ((((v_sh) < ((2.5))) ? 1.0 : 0.0)) {
v_q = (((((v_p) < (v_u)) ? 1.0 : 0.0)) ? ((((0.5) * v_p) / v_u)) : (((((((v_p) < (((1.0) - v_u))) ? 1.0 : 0.0)) ? ((0.5)) : (((0.5) + (((0.5) * (((v_p - (1.0)) + v_u))) / v_u)))))));
v_r = std::cos(((2.0 * 3.141592653589793) * v_q));
} else if ((((v_sh) < ((3.5))) ? 1.0 : 0.0)) {
v_q = (((((v_p) < (v_u)) ? 1.0 : 0.0)) ? ((((0.5) * v_p) / v_u)) : (((((((v_p) < (v_v)) ? 1.0 : 0.0)) ? (((0.5) + (((v_p - v_u)) / ((v_v - v_u))))) : (((1.5) + (((0.5) * ((v_p - v_v))) / (((1.0) - v_v)))))))));
v_r = std::cos(((2.0 * 3.141592653589793) * v_q));
} else if ((((v_sh) < ((4.5))) ? 1.0 : 0.0)) {
v_q = (((((v_p) < (v_u)) ? 1.0 : 0.0)) ? ((((0.5) * v_p) / v_u)) : (((0.5) + (((0.5) * ((v_p - v_u))) / (((1.0) - v_u))))));
v_r = std::cos(((2.0 * 3.141592653589793) * v_q));
} else {
v_w = ((1.0) - v_p);
v_dc = (0.25);
if (((((((v_sh) > ((5.5))) ? 1.0 : 0.0)) && ((((v_sh) < ((6.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_w = (((((v_p) < ((0.5))) ? 1.0 : 0.0)) ? (((2.0) * v_p)) : (((2.0) - ((2.0) * v_p))));
}
if ((((v_sh) > ((6.5))) ? 1.0 : 0.0)) {
v_w = (((((v_p) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : (((2.0) - ((2.0) * v_p))));
v_dc = (0.375);
}
v_r = ((2.0) * (((((0.5) * (((1.0) - std::cos((((2.0 * 3.141592653589793) * v_u) * v_p))))) * v_w) - v_dc)));
}
return v_r;
return 0;
}

static double f_softlim(double v_x)
{
  double v_a = 0;
v_a = std::fabs(v_x);
return (((((v_a) <= ((0.7))) ? 1.0 : 0.0)) ? (v_x) : ((((((((v_x) > ((0.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0))))) * (((0.7) + ((0.3) * std::tanh((((v_a - (0.7))) / (0.3)))))))));
return 0;
}

static const char* const kParamNames[145] = { "l1_wa", "l1_wb", "l1_dcw", "l1_kfw", "l1_kfa", "l1_velw", "l1_vela", "l1_pdep", "l1_ar1", "l1_ar2", "l1_ar3", "l1_ar4", "l1_ar5", "l1_ar6", "l1_ar7", "l1_ar8", "l1_al1", "l1_al2", "l1_al3", "l1_al4", "l1_al5", "l1_al6", "l1_al7", "l1_al8", "l1_as", "l1_ae", "l1_wr1", "l1_wr2", "l1_wr3", "l1_wr4", "l1_wr5", "l1_wr6", "l1_wr7", "l1_wr8", "l1_wl1", "l1_wl2", "l1_wl3", "l1_wl4", "l1_wl5", "l1_wl6", "l1_wl7", "l1_wl8", "l1_ws", "l1_we", "l1_pr1", "l1_pr2", "l1_pr3", "l1_pr4", "l1_pr5", "l1_pr6", "l1_pr7", "l1_pr8", "l1_pl1", "l1_pl2", "l1_pl3", "l1_pl4", "l1_pl5", "l1_pl6", "l1_pl7", "l1_pl8", "l1_ps", "l1_pe", "l2_wa", "l2_wb", "l2_dcw", "l2_kfw", "l2_kfa", "l2_velw", "l2_vela", "l2_pdep", "l2_ar1", "l2_ar2", "l2_ar3", "l2_ar4", "l2_ar5", "l2_ar6", "l2_ar7", "l2_ar8", "l2_al1", "l2_al2", "l2_al3", "l2_al4", "l2_al5", "l2_al6", "l2_al7", "l2_al8", "l2_as", "l2_ae", "l2_wr1", "l2_wr2", "l2_wr3", "l2_wr4", "l2_wr5", "l2_wr6", "l2_wr7", "l2_wr8", "l2_wl1", "l2_wl2", "l2_wl3", "l2_wl4", "l2_wl5", "l2_wl6", "l2_wl7", "l2_wl8", "l2_ws", "l2_we", "l2_pr1", "l2_pr2", "l2_pr3", "l2_pr4", "l2_pr5", "l2_pr6", "l2_pr7", "l2_pr8", "l2_pl1", "l2_pl2", "l2_pl3", "l2_pl4", "l2_pl5", "l2_pl6", "l2_pl7", "l2_pl8", "l2_ps", "l2_pe", "lsel", "modm", "oct", "d_oct", "d_note", "d_fine", "vib_wave", "vib_delay", "vib_rate", "vib_depth", "chr", "wdest", "glide", "legato", "hq", "tune", "bend", "bendv", "vol", "voices", "wheel" };
static const double kParamMin[145] = { 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, -1, -3, -11, -60, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1, -1, 0.0, 0.0, 1.0, 0.0 };
static const double kParamMax[145] = { 7.0, 8.0, 1.0, 9.0, 9.0, 1.0, 1.0, 48.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 8.0, 8.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 8.0, 8.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 8.0, 8.0, 7.0, 8.0, 1.0, 9.0, 9.0, 1.0, 1.0, 48.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 8.0, 8.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 8.0, 8.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 99.0, 8.0, 8.0, 3.0, 2.0, 1.0, 3.0, 11.0, 60.0, 3.0, 99.0, 99.0, 99.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 12.0, 4.0, 8.0, 1.0 };

CZGen::CZGen()
{
  s_vs.assign((size_t) 256 * 1, 0.0); b_vs.data = s_vs.data(); b_vs.len = 256; b_vs.ch = 1;
  s_ep.assign((size_t) 108 * 1, 0.0); b_ep.data = s_ep.data(); b_ep.len = 108; b_ep.ch = 1;
  s_firl.assign((size_t) 94 * 1, 0.0); b_firl.data = s_firl.data(); b_firl.len = 94; b_firl.ch = 1;
  s_fqal.assign((size_t) 30 * 1, 0.0); b_fqal.data = s_fqal.data(); b_fqal.len = 30; b_fqal.ch = 1;
}

void CZGen::reset(double fs)
{
  fs_ = fs; ns_ = 2463534242u;
  g_l1_wa = 0.0;
  g_l1_wb = 0.0;
  g_l1_dcw = 0.0;
  g_l1_kfw = 0.0;
  g_l1_kfa = 0.0;
  g_l1_velw = 0.0;
  g_l1_vela = 0.5;
  g_l1_pdep = 24.0;
  g_l1_ar1 = 99.0;
  g_l1_ar2 = 60.0;
  g_l1_ar3 = 50.0;
  g_l1_ar4 = 50.0;
  g_l1_ar5 = 50.0;
  g_l1_ar6 = 50.0;
  g_l1_ar7 = 50.0;
  g_l1_ar8 = 50.0;
  g_l1_al1 = 99.0;
  g_l1_al2 = 0.0;
  g_l1_al3 = 0.0;
  g_l1_al4 = 0.0;
  g_l1_al5 = 0.0;
  g_l1_al6 = 0.0;
  g_l1_al7 = 0.0;
  g_l1_al8 = 0.0;
  g_l1_as = 1.0;
  g_l1_ae = 2.0;
  g_l1_wr1 = 70.0;
  g_l1_wr2 = 40.0;
  g_l1_wr3 = 60.0;
  g_l1_wr4 = 50.0;
  g_l1_wr5 = 50.0;
  g_l1_wr6 = 50.0;
  g_l1_wr7 = 50.0;
  g_l1_wr8 = 50.0;
  g_l1_wl1 = 60.0;
  g_l1_wl2 = 25.0;
  g_l1_wl3 = 0.0;
  g_l1_wl4 = 0.0;
  g_l1_wl5 = 0.0;
  g_l1_wl6 = 0.0;
  g_l1_wl7 = 0.0;
  g_l1_wl8 = 0.0;
  g_l1_ws = 2.0;
  g_l1_we = 3.0;
  g_l1_pr1 = 50.0;
  g_l1_pr2 = 50.0;
  g_l1_pr3 = 50.0;
  g_l1_pr4 = 50.0;
  g_l1_pr5 = 50.0;
  g_l1_pr6 = 50.0;
  g_l1_pr7 = 50.0;
  g_l1_pr8 = 50.0;
  g_l1_pl1 = 0.0;
  g_l1_pl2 = 0.0;
  g_l1_pl3 = 0.0;
  g_l1_pl4 = 0.0;
  g_l1_pl5 = 0.0;
  g_l1_pl6 = 0.0;
  g_l1_pl7 = 0.0;
  g_l1_pl8 = 0.0;
  g_l1_ps = 1.0;
  g_l1_pe = 1.0;
  g_l2_wa = 0.0;
  g_l2_wb = 0.0;
  g_l2_dcw = 0.0;
  g_l2_kfw = 0.0;
  g_l2_kfa = 0.0;
  g_l2_velw = 0.0;
  g_l2_vela = 0.5;
  g_l2_pdep = 24.0;
  g_l2_ar1 = 99.0;
  g_l2_ar2 = 60.0;
  g_l2_ar3 = 50.0;
  g_l2_ar4 = 50.0;
  g_l2_ar5 = 50.0;
  g_l2_ar6 = 50.0;
  g_l2_ar7 = 50.0;
  g_l2_ar8 = 50.0;
  g_l2_al1 = 99.0;
  g_l2_al2 = 0.0;
  g_l2_al3 = 0.0;
  g_l2_al4 = 0.0;
  g_l2_al5 = 0.0;
  g_l2_al6 = 0.0;
  g_l2_al7 = 0.0;
  g_l2_al8 = 0.0;
  g_l2_as = 1.0;
  g_l2_ae = 2.0;
  g_l2_wr1 = 70.0;
  g_l2_wr2 = 40.0;
  g_l2_wr3 = 60.0;
  g_l2_wr4 = 50.0;
  g_l2_wr5 = 50.0;
  g_l2_wr6 = 50.0;
  g_l2_wr7 = 50.0;
  g_l2_wr8 = 50.0;
  g_l2_wl1 = 60.0;
  g_l2_wl2 = 25.0;
  g_l2_wl3 = 0.0;
  g_l2_wl4 = 0.0;
  g_l2_wl5 = 0.0;
  g_l2_wl6 = 0.0;
  g_l2_wl7 = 0.0;
  g_l2_wl8 = 0.0;
  g_l2_ws = 2.0;
  g_l2_we = 3.0;
  g_l2_pr1 = 50.0;
  g_l2_pr2 = 50.0;
  g_l2_pr3 = 50.0;
  g_l2_pr4 = 50.0;
  g_l2_pr5 = 50.0;
  g_l2_pr6 = 50.0;
  g_l2_pr7 = 50.0;
  g_l2_pr8 = 50.0;
  g_l2_pl1 = 0.0;
  g_l2_pl2 = 0.0;
  g_l2_pl3 = 0.0;
  g_l2_pl4 = 0.0;
  g_l2_pl5 = 0.0;
  g_l2_pl6 = 0.0;
  g_l2_pl7 = 0.0;
  g_l2_pl8 = 0.0;
  g_l2_ps = 1.0;
  g_l2_pe = 1.0;
  g_lsel = 0.0;
  g_modm = 0.0;
  g_oct = 0.0;
  g_d_oct = 0.0;
  g_d_note = 0.0;
  g_d_fine = 0.0;
  g_vib_wave = 0.0;
  g_vib_delay = 0.0;
  g_vib_rate = 50.0;
  g_vib_depth = 0.0;
  g_chr = 0.5;
  g_wdest = 0.0;
  g_glide = 0.0;
  g_legato = 1.0;
  g_hq = 1.0;
  g_tune = 0.0;
  g_bend = 0.0;
  g_bendv = 2.0;
  g_vol = 1.0;
  g_voices = 8.0;
  g_wheel = 0.0;
  g_alive = 0.0;
  g_scpos = 0.0;
  g_inited = 0.0;
  g_firp = 0.0;
  g_fqp = 0.0;
  g_epc = 0.0;
  g_vibph = 0.0;
  g_lastk = 0.0;
  g_dcxl = 0.0;
  g_dcyl = 0.0;
  g_lpa = 0.0;
  g_lpb = 0.0;
  std::fill(s_vs.begin(), s_vs.end(), 0.0);
  std::fill(s_ep.begin(), s_ep.end(), 0.0);
  std::fill(s_firl.begin(), s_firl.end(), 0.0);
  std::fill(s_fqal.begin(), s_fqal.end(), 0.0);
}

const char* CZGen::paramName(int i) { return i >= 0 && i < kNumParams ? kParamNames[i] : nullptr; }
int CZGen::paramIndex(const char* name) const { for (int i = 0; i < kNumParams; i++) if (!std::strcmp(name, kParamNames[i])) return i; return -1; }
void CZGen::setIndex(int i, double v)
{
  if (i < 0 || i >= kNumParams) return;
  v = v < kParamMin[i] ? kParamMin[i] : v > kParamMax[i] ? kParamMax[i] : v;   // Math.min(max, Math.max(min, v))
  switch (i) { case 0: g_l1_wa = v; break; case 1: g_l1_wb = v; break; case 2: g_l1_dcw = v; break; case 3: g_l1_kfw = v; break; case 4: g_l1_kfa = v; break; case 5: g_l1_velw = v; break; case 6: g_l1_vela = v; break; case 7: g_l1_pdep = v; break; case 8: g_l1_ar1 = v; break; case 9: g_l1_ar2 = v; break; case 10: g_l1_ar3 = v; break; case 11: g_l1_ar4 = v; break; case 12: g_l1_ar5 = v; break; case 13: g_l1_ar6 = v; break; case 14: g_l1_ar7 = v; break; case 15: g_l1_ar8 = v; break; case 16: g_l1_al1 = v; break; case 17: g_l1_al2 = v; break; case 18: g_l1_al3 = v; break; case 19: g_l1_al4 = v; break; case 20: g_l1_al5 = v; break; case 21: g_l1_al6 = v; break; case 22: g_l1_al7 = v; break; case 23: g_l1_al8 = v; break; case 24: g_l1_as = v; break; case 25: g_l1_ae = v; break; case 26: g_l1_wr1 = v; break; case 27: g_l1_wr2 = v; break; case 28: g_l1_wr3 = v; break; case 29: g_l1_wr4 = v; break; case 30: g_l1_wr5 = v; break; case 31: g_l1_wr6 = v; break; case 32: g_l1_wr7 = v; break; case 33: g_l1_wr8 = v; break; case 34: g_l1_wl1 = v; break; case 35: g_l1_wl2 = v; break; case 36: g_l1_wl3 = v; break; case 37: g_l1_wl4 = v; break; case 38: g_l1_wl5 = v; break; case 39: g_l1_wl6 = v; break; case 40: g_l1_wl7 = v; break; case 41: g_l1_wl8 = v; break; case 42: g_l1_ws = v; break; case 43: g_l1_we = v; break; case 44: g_l1_pr1 = v; break; case 45: g_l1_pr2 = v; break; case 46: g_l1_pr3 = v; break; case 47: g_l1_pr4 = v; break; case 48: g_l1_pr5 = v; break; case 49: g_l1_pr6 = v; break; case 50: g_l1_pr7 = v; break; case 51: g_l1_pr8 = v; break; case 52: g_l1_pl1 = v; break; case 53: g_l1_pl2 = v; break; case 54: g_l1_pl3 = v; break; case 55: g_l1_pl4 = v; break; case 56: g_l1_pl5 = v; break; case 57: g_l1_pl6 = v; break; case 58: g_l1_pl7 = v; break; case 59: g_l1_pl8 = v; break; case 60: g_l1_ps = v; break; case 61: g_l1_pe = v; break; case 62: g_l2_wa = v; break; case 63: g_l2_wb = v; break; case 64: g_l2_dcw = v; break; case 65: g_l2_kfw = v; break; case 66: g_l2_kfa = v; break; case 67: g_l2_velw = v; break; case 68: g_l2_vela = v; break; case 69: g_l2_pdep = v; break; case 70: g_l2_ar1 = v; break; case 71: g_l2_ar2 = v; break; case 72: g_l2_ar3 = v; break; case 73: g_l2_ar4 = v; break; case 74: g_l2_ar5 = v; break; case 75: g_l2_ar6 = v; break; case 76: g_l2_ar7 = v; break; case 77: g_l2_ar8 = v; break; case 78: g_l2_al1 = v; break; case 79: g_l2_al2 = v; break; case 80: g_l2_al3 = v; break; case 81: g_l2_al4 = v; break; case 82: g_l2_al5 = v; break; case 83: g_l2_al6 = v; break; case 84: g_l2_al7 = v; break; case 85: g_l2_al8 = v; break; case 86: g_l2_as = v; break; case 87: g_l2_ae = v; break; case 88: g_l2_wr1 = v; break; case 89: g_l2_wr2 = v; break; case 90: g_l2_wr3 = v; break; case 91: g_l2_wr4 = v; break; case 92: g_l2_wr5 = v; break; case 93: g_l2_wr6 = v; break; case 94: g_l2_wr7 = v; break; case 95: g_l2_wr8 = v; break; case 96: g_l2_wl1 = v; break; case 97: g_l2_wl2 = v; break; case 98: g_l2_wl3 = v; break; case 99: g_l2_wl4 = v; break; case 100: g_l2_wl5 = v; break; case 101: g_l2_wl6 = v; break; case 102: g_l2_wl7 = v; break; case 103: g_l2_wl8 = v; break; case 104: g_l2_ws = v; break; case 105: g_l2_we = v; break; case 106: g_l2_pr1 = v; break; case 107: g_l2_pr2 = v; break; case 108: g_l2_pr3 = v; break; case 109: g_l2_pr4 = v; break; case 110: g_l2_pr5 = v; break; case 111: g_l2_pr6 = v; break; case 112: g_l2_pr7 = v; break; case 113: g_l2_pr8 = v; break; case 114: g_l2_pl1 = v; break; case 115: g_l2_pl2 = v; break; case 116: g_l2_pl3 = v; break; case 117: g_l2_pl4 = v; break; case 118: g_l2_pl5 = v; break; case 119: g_l2_pl6 = v; break; case 120: g_l2_pl7 = v; break; case 121: g_l2_pl8 = v; break; case 122: g_l2_ps = v; break; case 123: g_l2_pe = v; break; case 124: g_lsel = v; break; case 125: g_modm = v; break; case 126: g_oct = v; break; case 127: g_d_oct = v; break; case 128: g_d_note = v; break; case 129: g_d_fine = v; break; case 130: g_vib_wave = v; break; case 131: g_vib_delay = v; break; case 132: g_vib_rate = v; break; case 133: g_vib_depth = v; break; case 134: g_chr = v; break; case 135: g_wdest = v; break; case 136: g_glide = v; break; case 137: g_legato = v; break; case 138: g_hq = v; break; case 139: g_tune = v; break; case 140: g_bend = v; break; case 141: g_bendv = v; break; case 142: g_vol = v; break; case 143: g_voices = v; break; case 144: g_wheel = v; break; default: break; }
}
double CZGen::getIndex(int i) const { switch (i) { case 0: return g_l1_wa; case 1: return g_l1_wb; case 2: return g_l1_dcw; case 3: return g_l1_kfw; case 4: return g_l1_kfa; case 5: return g_l1_velw; case 6: return g_l1_vela; case 7: return g_l1_pdep; case 8: return g_l1_ar1; case 9: return g_l1_ar2; case 10: return g_l1_ar3; case 11: return g_l1_ar4; case 12: return g_l1_ar5; case 13: return g_l1_ar6; case 14: return g_l1_ar7; case 15: return g_l1_ar8; case 16: return g_l1_al1; case 17: return g_l1_al2; case 18: return g_l1_al3; case 19: return g_l1_al4; case 20: return g_l1_al5; case 21: return g_l1_al6; case 22: return g_l1_al7; case 23: return g_l1_al8; case 24: return g_l1_as; case 25: return g_l1_ae; case 26: return g_l1_wr1; case 27: return g_l1_wr2; case 28: return g_l1_wr3; case 29: return g_l1_wr4; case 30: return g_l1_wr5; case 31: return g_l1_wr6; case 32: return g_l1_wr7; case 33: return g_l1_wr8; case 34: return g_l1_wl1; case 35: return g_l1_wl2; case 36: return g_l1_wl3; case 37: return g_l1_wl4; case 38: return g_l1_wl5; case 39: return g_l1_wl6; case 40: return g_l1_wl7; case 41: return g_l1_wl8; case 42: return g_l1_ws; case 43: return g_l1_we; case 44: return g_l1_pr1; case 45: return g_l1_pr2; case 46: return g_l1_pr3; case 47: return g_l1_pr4; case 48: return g_l1_pr5; case 49: return g_l1_pr6; case 50: return g_l1_pr7; case 51: return g_l1_pr8; case 52: return g_l1_pl1; case 53: return g_l1_pl2; case 54: return g_l1_pl3; case 55: return g_l1_pl4; case 56: return g_l1_pl5; case 57: return g_l1_pl6; case 58: return g_l1_pl7; case 59: return g_l1_pl8; case 60: return g_l1_ps; case 61: return g_l1_pe; case 62: return g_l2_wa; case 63: return g_l2_wb; case 64: return g_l2_dcw; case 65: return g_l2_kfw; case 66: return g_l2_kfa; case 67: return g_l2_velw; case 68: return g_l2_vela; case 69: return g_l2_pdep; case 70: return g_l2_ar1; case 71: return g_l2_ar2; case 72: return g_l2_ar3; case 73: return g_l2_ar4; case 74: return g_l2_ar5; case 75: return g_l2_ar6; case 76: return g_l2_ar7; case 77: return g_l2_ar8; case 78: return g_l2_al1; case 79: return g_l2_al2; case 80: return g_l2_al3; case 81: return g_l2_al4; case 82: return g_l2_al5; case 83: return g_l2_al6; case 84: return g_l2_al7; case 85: return g_l2_al8; case 86: return g_l2_as; case 87: return g_l2_ae; case 88: return g_l2_wr1; case 89: return g_l2_wr2; case 90: return g_l2_wr3; case 91: return g_l2_wr4; case 92: return g_l2_wr5; case 93: return g_l2_wr6; case 94: return g_l2_wr7; case 95: return g_l2_wr8; case 96: return g_l2_wl1; case 97: return g_l2_wl2; case 98: return g_l2_wl3; case 99: return g_l2_wl4; case 100: return g_l2_wl5; case 101: return g_l2_wl6; case 102: return g_l2_wl7; case 103: return g_l2_wl8; case 104: return g_l2_ws; case 105: return g_l2_we; case 106: return g_l2_pr1; case 107: return g_l2_pr2; case 108: return g_l2_pr3; case 109: return g_l2_pr4; case 110: return g_l2_pr5; case 111: return g_l2_pr6; case 112: return g_l2_pr7; case 113: return g_l2_pr8; case 114: return g_l2_pl1; case 115: return g_l2_pl2; case 116: return g_l2_pl3; case 117: return g_l2_pl4; case 118: return g_l2_pl5; case 119: return g_l2_pl6; case 120: return g_l2_pl7; case 121: return g_l2_pl8; case 122: return g_l2_ps; case 123: return g_l2_pe; case 124: return g_lsel; case 125: return g_modm; case 126: return g_oct; case 127: return g_d_oct; case 128: return g_d_note; case 129: return g_d_fine; case 130: return g_vib_wave; case 131: return g_vib_delay; case 132: return g_vib_rate; case 133: return g_vib_depth; case 134: return g_chr; case 135: return g_wdest; case 136: return g_glide; case 137: return g_legato; case 138: return g_hq; case 139: return g_tune; case 140: return g_bend; case 141: return g_bendv; case 142: return g_vol; case 143: return g_voices; case 144: return g_wheel; default: return 0; } }
bool CZGen::set(const char* name, double v) { const int i = paramIndex(name); if (i < 0) return false; setIndex(i, v); return true; }
bool CZGen::bind(const char* name, double* data, int len, int ch)
{
  if (!std::strcmp(name, "meter")) { b_meter.data = data; b_meter.len = len; b_meter.ch = ch; return true; }
  if (!std::strcmp(name, "vtab")) { b_vtab.data = data; b_vtab.len = len; b_vtab.ch = ch; return true; }
  return false;
}
GxBuf* CZGen::data(const char* name)
{
  if (!std::strcmp(name, "vs")) return &b_vs;
  if (!std::strcmp(name, "ep")) return &b_ep;
  if (!std::strcmp(name, "firl")) return &b_firl;
  if (!std::strcmp(name, "fqal")) return &b_fqal;
  return nullptr;
}

void CZGen::tick(const double* in_, double* out_)
{
  for (int k = 0; k < kNumOut; k++) out_[k] = 0;
  double v_fs = 0, v_osn = 0, v_fos = 0, v_q = 0, v_nv = 0, v_ls = 0, v_on1 = 0, v_on2 = 0, v_mm = 0, v_c2wa = 0, v_c2wb = 0, v_c2dcw = 0, v_c2kfw = 0, v_c2kfa = 0, v_c2velw = 0, v_c2vela = 0, v_c2pdep = 0, v_det = 0, v_kfast = 0, v_gsec = 0, v_kgl = 0, v_vhz = 0, v_vph = 0, v_vw = 0, v_vlf = 0, v_vcents = 0, v_vdel = 0, v_wdcw = 0, v_wa1 = 0, v_wb1 = 0, v_wa2 = 0, v_wb2 = 0, v_mix0 = 0, v_mix1 = 0, v_mix2 = 0, v_mix3 = 0, v_nact = 0, v_lk = 0, v_kk = 0, v_vb = 0, v_tb = 0, v_vnote = 0, v_vvel = 0, v_vgate = 0, v_vtrig = 0, v_ltr0 = 0, v_gon0 = 0, v_act0 = 0, v_rs_0a = 0, v_re_0a = 0, v_rst_0a = 0, v_rs_0w = 0, v_re_0w = 0, v_rst_0w = 0, v_rs_0p = 0, v_re_0p = 0, v_rst_0p = 0, v_rs_1a = 0, v_re_1a = 0, v_rst_1a = 0, v_rs_1w = 0, v_re_1w = 0, v_rst_1w = 0, v_rs_1p = 0, v_re_1p = 0, v_rst_1p = 0, v_act1 = 0, v_vgo = 0, v_vrl = 0, v_vtg = 0, v_vpit = 0, v_vvl = 0, v_vtv = 0, v_kfs0 = 0, v_kfs1 = 0, v_kfw0 = 0, v_kfw1 = 0, v_eb_0a = 0, v_v_0a = 0, v_st_0a = 0, v_dn_0a = 0, v_er_0a = 0, v_el_0a = 0, v_es_0a = 0, v_ee_0a = 0, v_sp_0a = 0, v_eb_0w = 0, v_v_0w = 0, v_st_0w = 0, v_dn_0w = 0, v_er_0w = 0, v_el_0w = 0, v_es_0w = 0, v_ee_0w = 0, v_sp_0w = 0, v_eb_0p = 0, v_v_0p = 0, v_st_0p = 0, v_dn_0p = 0, v_er_0p = 0, v_el_0p = 0, v_es_0p = 0, v_ee_0p = 0, v_sp_0p = 0, v_eb_1a = 0, v_v_1a = 0, v_st_1a = 0, v_dn_1a = 0, v_er_1a = 0, v_el_1a = 0, v_es_1a = 0, v_ee_1a = 0, v_sp_1a = 0, v_eb_1w = 0, v_v_1w = 0, v_st_1w = 0, v_dn_1w = 0, v_er_1w = 0, v_el_1w = 0, v_es_1w = 0, v_ee_1w = 0, v_sp_1w = 0, v_eb_1p = 0, v_v_1p = 0, v_st_1p = 0, v_dn_1p = 0, v_er_1p = 0, v_el_1p = 0, v_es_1p = 0, v_ee_1p = 0, v_sp_1p = 0, v_vfade = 0, v_pbase = 0, v_f1 = 0, v_f2 = 0, v_d1 = 0, v_d2 = 0, v_g1 = 0, v_g2 = 0, v_ua1 = 0, v_va1 = 0, v_ub1 = 0, v_vb1 = 0, v_ua2 = 0, v_va2 = 0, v_ub2 = 0, v_vb2 = 0, v_za1 = 0, v_zb1 = 0, v_za2 = 0, v_zb2 = 0, v_z1 = 0, v_z2 = 0, v_ph1 = 0, v_ab1 = 0, v_ph2 = 0, v_ab2 = 0, v_dt1 = 0, v_dt2 = 0, v_ya = 0, v_yb = 0, v_yc = 0, v_yd = 0, v_os = 0, v_sh1 = 0, v_cu1 = 0, v_cv1 = 0, v_o1 = 0, v_nz = 0, v_sh2 = 0, v_cu2 = 0, v_cv2 = 0, v_o2 = 0, v_yv = 0, v_mb = 0, v_qa = 0, v_qs = 0, v_h0 = 0, v_qs2 = 0, v_h1 = 0, v_s0 = 0, v_s1 = 0, v_pa = 0, v_start = 0, v_so = 0, v_qst = 0, v_ax = 0, v_qsz = 0, v_sq = 0, v_cg = 0, v_cr = 0, v_lq3 = 0, v_lq1 = 0, v_lq2 = 0, v_hg = 0, v_ha1 = 0, v_ha2 = 0, v_ha3 = 0, v_hv3 = 0, v_hv1 = 0, v_hv2 = 0, v_p_sc = 0;
if ((((g_alive) < ((0.5))) ? 1.0 : 0.0)) {
v_fs = fs_;
v_osn = (((((g_hq) > ((0.5))) ? 1.0 : 0.0)) ? ((4.0)) : ((2.0)));
v_fos = (v_fs * v_osn);
if ((((g_inited) < ((0.5))) ? 1.0 : 0.0)) {
for (v_q = (0.0); (((v_q) < ((8.0))) ? 1.0 : 0.0); v_q += (1.0)) {
gx_poke(b_vs, (0.0), ((v_q * (32.0)) + (5.0)), (0.0));
}
g_inited = (1.0);
}
if ((((g_epc) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_ep, g_l1_ar1, (0.0), (0.0));
gx_poke(b_ep, g_l1_ar2, (1.0), (0.0));
gx_poke(b_ep, g_l1_ar3, (2.0), (0.0));
gx_poke(b_ep, g_l1_ar4, (3.0), (0.0));
gx_poke(b_ep, g_l1_ar5, (4.0), (0.0));
gx_poke(b_ep, g_l1_ar6, (5.0), (0.0));
gx_poke(b_ep, g_l1_ar7, (6.0), (0.0));
gx_poke(b_ep, g_l1_ar8, (7.0), (0.0));
gx_poke(b_ep, g_l1_al1, (8.0), (0.0));
gx_poke(b_ep, g_l1_al2, (9.0), (0.0));
gx_poke(b_ep, g_l1_al3, (10.0), (0.0));
gx_poke(b_ep, g_l1_al4, (11.0), (0.0));
gx_poke(b_ep, g_l1_al5, (12.0), (0.0));
gx_poke(b_ep, g_l1_al6, (13.0), (0.0));
gx_poke(b_ep, g_l1_al7, (14.0), (0.0));
gx_poke(b_ep, g_l1_al8, (15.0), (0.0));
gx_poke(b_ep, g_l1_as, (16.0), (0.0));
gx_poke(b_ep, g_l1_ae, (17.0), (0.0));
gx_poke(b_ep, g_l1_wr1, (18.0), (0.0));
gx_poke(b_ep, g_l1_wr2, (19.0), (0.0));
gx_poke(b_ep, g_l1_wr3, (20.0), (0.0));
gx_poke(b_ep, g_l1_wr4, (21.0), (0.0));
gx_poke(b_ep, g_l1_wr5, (22.0), (0.0));
gx_poke(b_ep, g_l1_wr6, (23.0), (0.0));
gx_poke(b_ep, g_l1_wr7, (24.0), (0.0));
gx_poke(b_ep, g_l1_wr8, (25.0), (0.0));
gx_poke(b_ep, g_l1_wl1, (26.0), (0.0));
gx_poke(b_ep, g_l1_wl2, (27.0), (0.0));
gx_poke(b_ep, g_l1_wl3, (28.0), (0.0));
gx_poke(b_ep, g_l1_wl4, (29.0), (0.0));
gx_poke(b_ep, g_l1_wl5, (30.0), (0.0));
gx_poke(b_ep, g_l1_wl6, (31.0), (0.0));
gx_poke(b_ep, g_l1_wl7, (32.0), (0.0));
gx_poke(b_ep, g_l1_wl8, (33.0), (0.0));
gx_poke(b_ep, g_l1_ws, (34.0), (0.0));
gx_poke(b_ep, g_l1_we, (35.0), (0.0));
gx_poke(b_ep, g_l1_pr1, (36.0), (0.0));
gx_poke(b_ep, g_l1_pr2, (37.0), (0.0));
gx_poke(b_ep, g_l1_pr3, (38.0), (0.0));
gx_poke(b_ep, g_l1_pr4, (39.0), (0.0));
gx_poke(b_ep, g_l1_pr5, (40.0), (0.0));
gx_poke(b_ep, g_l1_pr6, (41.0), (0.0));
gx_poke(b_ep, g_l1_pr7, (42.0), (0.0));
gx_poke(b_ep, g_l1_pr8, (43.0), (0.0));
gx_poke(b_ep, g_l1_pl1, (44.0), (0.0));
gx_poke(b_ep, g_l1_pl2, (45.0), (0.0));
gx_poke(b_ep, g_l1_pl3, (46.0), (0.0));
gx_poke(b_ep, g_l1_pl4, (47.0), (0.0));
gx_poke(b_ep, g_l1_pl5, (48.0), (0.0));
gx_poke(b_ep, g_l1_pl6, (49.0), (0.0));
gx_poke(b_ep, g_l1_pl7, (50.0), (0.0));
gx_poke(b_ep, g_l1_pl8, (51.0), (0.0));
gx_poke(b_ep, g_l1_ps, (52.0), (0.0));
gx_poke(b_ep, g_l1_pe, (53.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_ar1) : (g_l2_ar1))), (54.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_ar2) : (g_l2_ar2))), (55.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_ar3) : (g_l2_ar3))), (56.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_ar4) : (g_l2_ar4))), (57.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_ar5) : (g_l2_ar5))), (58.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_ar6) : (g_l2_ar6))), (59.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_ar7) : (g_l2_ar7))), (60.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_ar8) : (g_l2_ar8))), (61.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_al1) : (g_l2_al1))), (62.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_al2) : (g_l2_al2))), (63.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_al3) : (g_l2_al3))), (64.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_al4) : (g_l2_al4))), (65.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_al5) : (g_l2_al5))), (66.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_al6) : (g_l2_al6))), (67.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_al7) : (g_l2_al7))), (68.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_al8) : (g_l2_al8))), (69.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_as) : (g_l2_as))), (70.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_ae) : (g_l2_ae))), (71.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wr1) : (g_l2_wr1))), (72.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wr2) : (g_l2_wr2))), (73.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wr3) : (g_l2_wr3))), (74.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wr4) : (g_l2_wr4))), (75.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wr5) : (g_l2_wr5))), (76.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wr6) : (g_l2_wr6))), (77.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wr7) : (g_l2_wr7))), (78.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wr8) : (g_l2_wr8))), (79.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wl1) : (g_l2_wl1))), (80.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wl2) : (g_l2_wl2))), (81.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wl3) : (g_l2_wl3))), (82.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wl4) : (g_l2_wl4))), (83.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wl5) : (g_l2_wl5))), (84.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wl6) : (g_l2_wl6))), (85.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wl7) : (g_l2_wl7))), (86.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wl8) : (g_l2_wl8))), (87.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_ws) : (g_l2_ws))), (88.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_we) : (g_l2_we))), (89.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pr1) : (g_l2_pr1))), (90.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pr2) : (g_l2_pr2))), (91.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pr3) : (g_l2_pr3))), (92.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pr4) : (g_l2_pr4))), (93.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pr5) : (g_l2_pr5))), (94.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pr6) : (g_l2_pr6))), (95.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pr7) : (g_l2_pr7))), (96.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pr8) : (g_l2_pr8))), (97.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pl1) : (g_l2_pl1))), (98.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pl2) : (g_l2_pl2))), (99.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pl3) : (g_l2_pl3))), (100.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pl4) : (g_l2_pl4))), (101.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pl5) : (g_l2_pl5))), (102.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pl6) : (g_l2_pl6))), (103.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pl7) : (g_l2_pl7))), (104.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pl8) : (g_l2_pl8))), (105.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_ps) : (g_l2_ps))), (106.0), (0.0));
gx_poke(b_ep, ((((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pe) : (g_l2_pe))), (107.0), (0.0));
}
g_epc = std::fmod(((g_epc + (1.0))), (16.0));
v_nv = gx_clamp(std::floor((g_voices + (0.5))), (1.0), (8.0));
v_ls = std::floor((g_lsel + (0.5)));
v_on1 = (((((v_ls) != ((1.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_on2 = (((((v_ls) != ((0.0))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)));
v_mm = std::floor((g_modm + (0.5)));
v_c2wa = (((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wa) : (g_l2_wa));
v_c2wb = (((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_wb) : (g_l2_wb));
v_c2dcw = (((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_dcw) : (g_l2_dcw));
v_c2kfw = (((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_kfw) : (g_l2_kfw));
v_c2kfa = (((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_kfa) : (g_l2_kfa));
v_c2velw = (((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_velw) : (g_l2_velw));
v_c2vela = (((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_vela) : (g_l2_vela));
v_c2pdep = (((((g_lsel) > ((2.5))) ? 1.0 : 0.0)) ? (g_l1_pdep) : (g_l2_pdep));
v_det = (((((v_ls) > ((1.5))) ? 1.0 : 0.0)) ? (((((12.0) * g_d_oct) + g_d_note) + (g_d_fine * (0.016666666666666666)))) : ((0.0)));
v_kfast = ((1.0) - std::exp(((-(1.0)) / (((0.004) * v_fs)))));
v_gsec = ((((1.5) * g_glide) * g_glide) / (2.3));
v_kgl = (((((v_gsec) <= ((0.0002))) ? 1.0 : 0.0)) ? ((1.0)) : (((1.0) - std::exp(((-(1.0)) / ((v_gsec * v_fs)))))));
v_vhz = ((0.3) * std::pow((40.0), (g_vib_rate / (99.0))));
v_vph = (g_vibph + (v_vhz / v_fs));
v_vph = (v_vph - std::floor(v_vph));
g_vibph = v_vph;
v_vw = std::floor((g_vib_wave + (0.5)));
v_vlf = (((((v_vw) < ((0.5))) ? 1.0 : 0.0)) ? (((1.0) - ((4.0) * std::fabs((v_vph - (0.5)))))) : (((((((v_vw) < ((1.5))) ? 1.0 : 0.0)) ? ((((2.0) * v_vph) - (1.0))) : (((((((v_vw) < ((2.5))) ? 1.0 : 0.0)) ? (((1.0) - ((2.0) * v_vph))) : (((((((v_vph) < ((0.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((-(1.0)))))))))))));
v_vcents = ((((300.0) * ((g_vib_depth / (99.0)))) * ((g_vib_depth / (99.0)))) + ((((((g_wdest) < ((0.5))) ? 1.0 : 0.0)) ? (((100.0) * g_wheel)) : ((0.0)))));
v_vdel = (((4.0) * ((g_vib_delay / (99.0)))) * ((g_vib_delay / (99.0))));
v_wdcw = (((((g_wdest) > ((0.5))) ? 1.0 : 0.0)) ? (g_wheel) : ((0.0)));
v_wa1 = std::floor((g_l1_wa + (0.5)));
v_wb1 = std::floor((g_l1_wb + (0.5)));
v_wa2 = std::floor((v_c2wa + (0.5)));
v_wb2 = std::floor((v_c2wb + (0.5)));
v_mix0 = (0.0);
v_mix1 = (0.0);
v_mix2 = (0.0);
v_mix3 = (0.0);
v_nact = (0.0);
v_lk = g_lastk;
for (v_kk = (0.0); (((v_kk) < ((8.0))) ? 1.0 : 0.0); v_kk += (1.0)) {
v_vb = (v_kk * (32.0));
v_tb = (v_kk * (5.0));
v_vnote = gx_peek(b_vtab, v_tb, (0.0));
v_vvel = gx_peek(b_vtab, (v_tb + (1.0)), (0.0));
v_vgate = gx_peek(b_vtab, (v_tb + (2.0)), (0.0));
v_vtrig = gx_peek(b_vtab, (v_tb + (3.0)), (0.0));
v_ltr0 = gx_peek(b_vs, (v_vb + (1.0)), (0.0));
v_gon0 = gx_peek(b_vs, (v_vb + (0.0)), (0.0));
v_act0 = gx_peek(b_vs, (v_vb + (5.0)), (0.0));
if ((((v_kk) < (v_nv)) ? 1.0 : 0.0)) {
if ((((v_vtrig) != (v_ltr0)) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vtrig, (v_vb + (1.0)), (0.0));
gx_poke(b_vs, v_vvel, (v_vb + (4.0)), (0.0));
gx_poke(b_vs, (1.0), (v_vb + (0.0)), (0.0));
gx_poke(b_vs, v_vnote, (v_vb + (2.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (6.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (7.0)), (0.0));
if (((((((g_glide) <= ((0.0))) ? 1.0 : 0.0)) || ((((v_act0) < ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (3.0)), (0.0));
}
if ((((v_act0) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_vs, gx_fract((((0.6180339887) * v_kk) + (0.37))), (v_vb + (8.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (9.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (10.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (13.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (16.0)), (0.0));
gx_poke(b_vs, gx_fract((((0.6180339887) * v_kk) + (0.37))), (v_vb + (20.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (21.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (22.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (25.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (28.0)), (0.0));
}
gx_poke(b_vs, (0.0), (v_vb + (11.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (12.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (14.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (15.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (17.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (18.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (23.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (24.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (26.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (27.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (29.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (30.0)), (0.0));
gx_poke(b_vs, (1.0), (v_vb + (5.0)), (0.0));
v_lk = v_kk;
} else if (((((((v_vgate) < ((0.5))) ? 1.0 : 0.0)) && ((((v_gon0) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, (0.0), (v_vb + (0.0)), (0.0));
gx_poke(b_vs, (1.0), (v_vb + (7.0)), (0.0));
v_rs_0a = gx_peek(b_ep, (16.0), (0.0));
v_re_0a = gx_peek(b_ep, (17.0), (0.0));
v_rst_0a = gx_peek(b_vs, (v_vb + (11.0)), (0.0));
if (((((((v_rs_0a) > ((0.5))) ? 1.0 : 0.0)) && ((((v_rst_0a) < (v_rs_0a)) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, gx_min(v_rs_0a, (v_re_0a - (1.0))), (v_vb + (11.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (12.0)), (0.0));
}
v_rs_0w = gx_peek(b_ep, (34.0), (0.0));
v_re_0w = gx_peek(b_ep, (35.0), (0.0));
v_rst_0w = gx_peek(b_vs, (v_vb + (14.0)), (0.0));
if (((((((v_rs_0w) > ((0.5))) ? 1.0 : 0.0)) && ((((v_rst_0w) < (v_rs_0w)) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, gx_min(v_rs_0w, (v_re_0w - (1.0))), (v_vb + (14.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (15.0)), (0.0));
}
v_rs_0p = gx_peek(b_ep, (52.0), (0.0));
v_re_0p = gx_peek(b_ep, (53.0), (0.0));
v_rst_0p = gx_peek(b_vs, (v_vb + (17.0)), (0.0));
if (((((((v_rs_0p) > ((0.5))) ? 1.0 : 0.0)) && ((((v_rst_0p) < (v_rs_0p)) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, gx_min(v_rs_0p, (v_re_0p - (1.0))), (v_vb + (17.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (18.0)), (0.0));
}
v_rs_1a = gx_peek(b_ep, (70.0), (0.0));
v_re_1a = gx_peek(b_ep, (71.0), (0.0));
v_rst_1a = gx_peek(b_vs, (v_vb + (23.0)), (0.0));
if (((((((v_rs_1a) > ((0.5))) ? 1.0 : 0.0)) && ((((v_rst_1a) < (v_rs_1a)) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, gx_min(v_rs_1a, (v_re_1a - (1.0))), (v_vb + (23.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (24.0)), (0.0));
}
v_rs_1w = gx_peek(b_ep, (88.0), (0.0));
v_re_1w = gx_peek(b_ep, (89.0), (0.0));
v_rst_1w = gx_peek(b_vs, (v_vb + (26.0)), (0.0));
if (((((((v_rs_1w) > ((0.5))) ? 1.0 : 0.0)) && ((((v_rst_1w) < (v_rs_1w)) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, gx_min(v_rs_1w, (v_re_1w - (1.0))), (v_vb + (26.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (27.0)), (0.0));
}
v_rs_1p = gx_peek(b_ep, (106.0), (0.0));
v_re_1p = gx_peek(b_ep, (107.0), (0.0));
v_rst_1p = gx_peek(b_vs, (v_vb + (29.0)), (0.0));
if (((((((v_rs_1p) > ((0.5))) ? 1.0 : 0.0)) && ((((v_rst_1p) < (v_rs_1p)) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, gx_min(v_rs_1p, (v_re_1p - (1.0))), (v_vb + (29.0)), (0.0));
gx_poke(b_vs, (0.0), (v_vb + (30.0)), (0.0));
}
} else if (((((((v_vgate) > ((0.5))) ? 1.0 : 0.0)) && ((((v_gon0) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (2.0)), (0.0));
if ((((g_legato) < ((0.5))) ? 1.0 : 0.0)) {
gx_poke(b_vs, v_vnote, (v_vb + (3.0)), (0.0));
}
}
}
v_act1 = gx_peek(b_vs, (v_vb + (5.0)), (0.0));
if ((((v_act1) > ((0.5))) ? 1.0 : 0.0)) {
v_nact = (v_nact + (1.0));
v_vgo = gx_peek(b_vs, (v_vb + (0.0)), (0.0));
v_vrl = gx_peek(b_vs, (v_vb + (7.0)), (0.0));
v_vtg = gx_peek(b_vs, (v_vb + (2.0)), (0.0));
v_vpit = gx_peek(b_vs, (v_vb + (3.0)), (0.0));
v_vvl = gx_peek(b_vs, (v_vb + (4.0)), (0.0));
v_vtv = gx_peek(b_vs, (v_vb + (6.0)), (0.0));
v_vpit = (v_vpit + (((v_vtg - v_vpit)) * v_kgl));
gx_poke(b_vs, v_vpit, (v_vb + (3.0)), (0.0));
gx_poke(b_vs, (v_vtv + ((1.0) / v_fs)), (v_vb + (6.0)), (0.0));
v_kfs0 = std::pow((2.0), ((((g_l1_kfa / (9.0))) * ((v_vtg - (60.0)))) / (24.0)));
v_kfs1 = std::pow((2.0), ((((v_c2kfa / (9.0))) * ((v_vtg - (60.0)))) / (24.0)));
v_kfw0 = ((1.0) - (((0.6) * ((g_l1_kfw / (9.0)))) * gx_clamp((((v_vtg - (36.0))) / (48.0)), (0.0), (1.0))));
v_kfw1 = ((1.0) - (((0.6) * ((v_c2kfw / (9.0)))) * gx_clamp((((v_vtg - (36.0))) / (48.0)), (0.0), (1.0))));
v_eb_0a = (0.0);
v_v_0a = gx_peek(b_vs, (v_vb + (10.0)), (0.0));
v_st_0a = gx_peek(b_vs, (v_vb + (11.0)), (0.0));
v_dn_0a = gx_peek(b_vs, (v_vb + (12.0)), (0.0));
v_er_0a = gx_peek(b_ep, (v_eb_0a + v_st_0a), (0.0));
v_el_0a = (gx_peek(b_ep, ((v_eb_0a + (8.0)) + v_st_0a), (0.0)) / (99.0));
v_es_0a = gx_peek(b_ep, (v_eb_0a + (16.0)), (0.0));
v_ee_0a = gx_peek(b_ep, (v_eb_0a + (17.0)), (0.0));
v_sp_0a = ((std::exp(((-(4.0943445622221004)) + (v_er_0a * (0.11113232162832563)))) / v_fs) * v_kfs0);
if ((((v_dn_0a) < ((0.5))) ? 1.0 : 0.0)) {
if ((((std::fabs((v_el_0a - v_v_0a))) <= (v_sp_0a)) ? 1.0 : 0.0)) {
v_v_0a = v_el_0a;
if ((((((((((v_vgo) > ((0.5))) ? 1.0 : 0.0)) && ((((v_es_0a) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) && ((((v_st_0a) == ((v_es_0a - (1.0)))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_dn_0a = (0.0);
} else if ((((v_st_0a) >= ((v_ee_0a - (1.0)))) ? 1.0 : 0.0)) {
v_dn_0a = (1.0);
} else {
v_st_0a = (v_st_0a + (1.0));
}
} else {
v_v_0a = (v_v_0a + ((((((v_el_0a) > (v_v_0a)) ? 1.0 : 0.0)) ? (v_sp_0a) : (((0.0) - v_sp_0a)))));
}
}
if (((((((v_vrl) > ((0.5))) ? 1.0 : 0.0)) && ((((v_dn_0a) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_v_0a = (v_v_0a * v_kfast);
}
gx_poke(b_vs, v_v_0a, (v_vb + (10.0)), (0.0));
gx_poke(b_vs, v_st_0a, (v_vb + (11.0)), (0.0));
gx_poke(b_vs, v_dn_0a, (v_vb + (12.0)), (0.0));
v_eb_0w = (18.0);
v_v_0w = gx_peek(b_vs, (v_vb + (13.0)), (0.0));
v_st_0w = gx_peek(b_vs, (v_vb + (14.0)), (0.0));
v_dn_0w = gx_peek(b_vs, (v_vb + (15.0)), (0.0));
v_er_0w = gx_peek(b_ep, (v_eb_0w + v_st_0w), (0.0));
v_el_0w = (gx_peek(b_ep, ((v_eb_0w + (8.0)) + v_st_0w), (0.0)) / (99.0));
v_es_0w = gx_peek(b_ep, (v_eb_0w + (16.0)), (0.0));
v_ee_0w = gx_peek(b_ep, (v_eb_0w + (17.0)), (0.0));
v_sp_0w = (std::exp(((-(4.0943445622221004)) + (v_er_0w * (0.11113232162832563)))) / v_fs);
if ((((v_dn_0w) < ((0.5))) ? 1.0 : 0.0)) {
if ((((std::fabs((v_el_0w - v_v_0w))) <= (v_sp_0w)) ? 1.0 : 0.0)) {
v_v_0w = v_el_0w;
if ((((((((((v_vgo) > ((0.5))) ? 1.0 : 0.0)) && ((((v_es_0w) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) && ((((v_st_0w) == ((v_es_0w - (1.0)))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_dn_0w = (0.0);
} else if ((((v_st_0w) >= ((v_ee_0w - (1.0)))) ? 1.0 : 0.0)) {
v_dn_0w = (1.0);
} else {
v_st_0w = (v_st_0w + (1.0));
}
} else {
v_v_0w = (v_v_0w + ((((((v_el_0w) > (v_v_0w)) ? 1.0 : 0.0)) ? (v_sp_0w) : (((0.0) - v_sp_0w)))));
}
}
gx_poke(b_vs, v_v_0w, (v_vb + (13.0)), (0.0));
gx_poke(b_vs, v_st_0w, (v_vb + (14.0)), (0.0));
gx_poke(b_vs, v_dn_0w, (v_vb + (15.0)), (0.0));
v_eb_0p = (36.0);
v_v_0p = gx_peek(b_vs, (v_vb + (16.0)), (0.0));
v_st_0p = gx_peek(b_vs, (v_vb + (17.0)), (0.0));
v_dn_0p = gx_peek(b_vs, (v_vb + (18.0)), (0.0));
v_er_0p = gx_peek(b_ep, (v_eb_0p + v_st_0p), (0.0));
v_el_0p = (gx_peek(b_ep, ((v_eb_0p + (8.0)) + v_st_0p), (0.0)) / (99.0));
v_es_0p = gx_peek(b_ep, (v_eb_0p + (16.0)), (0.0));
v_ee_0p = gx_peek(b_ep, (v_eb_0p + (17.0)), (0.0));
v_sp_0p = (std::exp(((-(4.0943445622221004)) + (v_er_0p * (0.11113232162832563)))) / v_fs);
if ((((v_dn_0p) < ((0.5))) ? 1.0 : 0.0)) {
if ((((std::fabs((v_el_0p - v_v_0p))) <= (v_sp_0p)) ? 1.0 : 0.0)) {
v_v_0p = v_el_0p;
if ((((((((((v_vgo) > ((0.5))) ? 1.0 : 0.0)) && ((((v_es_0p) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) && ((((v_st_0p) == ((v_es_0p - (1.0)))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_dn_0p = (0.0);
} else if ((((v_st_0p) >= ((v_ee_0p - (1.0)))) ? 1.0 : 0.0)) {
v_dn_0p = (1.0);
} else {
v_st_0p = (v_st_0p + (1.0));
}
} else {
v_v_0p = (v_v_0p + ((((((v_el_0p) > (v_v_0p)) ? 1.0 : 0.0)) ? (v_sp_0p) : (((0.0) - v_sp_0p)))));
}
}
gx_poke(b_vs, v_v_0p, (v_vb + (16.0)), (0.0));
gx_poke(b_vs, v_st_0p, (v_vb + (17.0)), (0.0));
gx_poke(b_vs, v_dn_0p, (v_vb + (18.0)), (0.0));
v_eb_1a = (54.0);
v_v_1a = gx_peek(b_vs, (v_vb + (22.0)), (0.0));
v_st_1a = gx_peek(b_vs, (v_vb + (23.0)), (0.0));
v_dn_1a = gx_peek(b_vs, (v_vb + (24.0)), (0.0));
v_er_1a = gx_peek(b_ep, (v_eb_1a + v_st_1a), (0.0));
v_el_1a = (gx_peek(b_ep, ((v_eb_1a + (8.0)) + v_st_1a), (0.0)) / (99.0));
v_es_1a = gx_peek(b_ep, (v_eb_1a + (16.0)), (0.0));
v_ee_1a = gx_peek(b_ep, (v_eb_1a + (17.0)), (0.0));
v_sp_1a = ((std::exp(((-(4.0943445622221004)) + (v_er_1a * (0.11113232162832563)))) / v_fs) * v_kfs1);
if ((((v_dn_1a) < ((0.5))) ? 1.0 : 0.0)) {
if ((((std::fabs((v_el_1a - v_v_1a))) <= (v_sp_1a)) ? 1.0 : 0.0)) {
v_v_1a = v_el_1a;
if ((((((((((v_vgo) > ((0.5))) ? 1.0 : 0.0)) && ((((v_es_1a) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) && ((((v_st_1a) == ((v_es_1a - (1.0)))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_dn_1a = (0.0);
} else if ((((v_st_1a) >= ((v_ee_1a - (1.0)))) ? 1.0 : 0.0)) {
v_dn_1a = (1.0);
} else {
v_st_1a = (v_st_1a + (1.0));
}
} else {
v_v_1a = (v_v_1a + ((((((v_el_1a) > (v_v_1a)) ? 1.0 : 0.0)) ? (v_sp_1a) : (((0.0) - v_sp_1a)))));
}
}
if (((((((v_vrl) > ((0.5))) ? 1.0 : 0.0)) && ((((v_dn_1a) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_v_1a = (v_v_1a * v_kfast);
}
gx_poke(b_vs, v_v_1a, (v_vb + (22.0)), (0.0));
gx_poke(b_vs, v_st_1a, (v_vb + (23.0)), (0.0));
gx_poke(b_vs, v_dn_1a, (v_vb + (24.0)), (0.0));
v_eb_1w = (72.0);
v_v_1w = gx_peek(b_vs, (v_vb + (25.0)), (0.0));
v_st_1w = gx_peek(b_vs, (v_vb + (26.0)), (0.0));
v_dn_1w = gx_peek(b_vs, (v_vb + (27.0)), (0.0));
v_er_1w = gx_peek(b_ep, (v_eb_1w + v_st_1w), (0.0));
v_el_1w = (gx_peek(b_ep, ((v_eb_1w + (8.0)) + v_st_1w), (0.0)) / (99.0));
v_es_1w = gx_peek(b_ep, (v_eb_1w + (16.0)), (0.0));
v_ee_1w = gx_peek(b_ep, (v_eb_1w + (17.0)), (0.0));
v_sp_1w = (std::exp(((-(4.0943445622221004)) + (v_er_1w * (0.11113232162832563)))) / v_fs);
if ((((v_dn_1w) < ((0.5))) ? 1.0 : 0.0)) {
if ((((std::fabs((v_el_1w - v_v_1w))) <= (v_sp_1w)) ? 1.0 : 0.0)) {
v_v_1w = v_el_1w;
if ((((((((((v_vgo) > ((0.5))) ? 1.0 : 0.0)) && ((((v_es_1w) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) && ((((v_st_1w) == ((v_es_1w - (1.0)))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_dn_1w = (0.0);
} else if ((((v_st_1w) >= ((v_ee_1w - (1.0)))) ? 1.0 : 0.0)) {
v_dn_1w = (1.0);
} else {
v_st_1w = (v_st_1w + (1.0));
}
} else {
v_v_1w = (v_v_1w + ((((((v_el_1w) > (v_v_1w)) ? 1.0 : 0.0)) ? (v_sp_1w) : (((0.0) - v_sp_1w)))));
}
}
gx_poke(b_vs, v_v_1w, (v_vb + (25.0)), (0.0));
gx_poke(b_vs, v_st_1w, (v_vb + (26.0)), (0.0));
gx_poke(b_vs, v_dn_1w, (v_vb + (27.0)), (0.0));
v_eb_1p = (90.0);
v_v_1p = gx_peek(b_vs, (v_vb + (28.0)), (0.0));
v_st_1p = gx_peek(b_vs, (v_vb + (29.0)), (0.0));
v_dn_1p = gx_peek(b_vs, (v_vb + (30.0)), (0.0));
v_er_1p = gx_peek(b_ep, (v_eb_1p + v_st_1p), (0.0));
v_el_1p = (gx_peek(b_ep, ((v_eb_1p + (8.0)) + v_st_1p), (0.0)) / (99.0));
v_es_1p = gx_peek(b_ep, (v_eb_1p + (16.0)), (0.0));
v_ee_1p = gx_peek(b_ep, (v_eb_1p + (17.0)), (0.0));
v_sp_1p = (std::exp(((-(4.0943445622221004)) + (v_er_1p * (0.11113232162832563)))) / v_fs);
if ((((v_dn_1p) < ((0.5))) ? 1.0 : 0.0)) {
if ((((std::fabs((v_el_1p - v_v_1p))) <= (v_sp_1p)) ? 1.0 : 0.0)) {
v_v_1p = v_el_1p;
if ((((((((((v_vgo) > ((0.5))) ? 1.0 : 0.0)) && ((((v_es_1p) > ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) && ((((v_st_1p) == ((v_es_1p - (1.0)))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_dn_1p = (0.0);
} else if ((((v_st_1p) >= ((v_ee_1p - (1.0)))) ? 1.0 : 0.0)) {
v_dn_1p = (1.0);
} else {
v_st_1p = (v_st_1p + (1.0));
}
} else {
v_v_1p = (v_v_1p + ((((((v_el_1p) > (v_v_1p)) ? 1.0 : 0.0)) ? (v_sp_1p) : (((0.0) - v_sp_1p)))));
}
}
gx_poke(b_vs, v_v_1p, (v_vb + (28.0)), (0.0));
gx_poke(b_vs, v_st_1p, (v_vb + (29.0)), (0.0));
gx_poke(b_vs, v_dn_1p, (v_vb + (30.0)), (0.0));
if ((((((((((((((((v_vrl) > ((0.5))) ? 1.0 : 0.0)) && ((((((((v_dn_0a) > ((0.5))) ? 1.0 : 0.0)) || ((((v_on1) < ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)))) ? 1.0 : 0.0)) && ((((((((v_dn_1a) > ((0.5))) ? 1.0 : 0.0)) || ((((v_on2) < ((0.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)))) ? 1.0 : 0.0)) && ((((v_v_0a) < ((0.00001))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) && ((((v_v_1a) < ((0.00001))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
gx_poke(b_vs, (0.0), (v_vb + (5.0)), (0.0));
}
v_vfade = (((((v_vdel) <= ((0.001))) ? 1.0 : 0.0)) ? ((1.0)) : (gx_clamp((v_vtv / v_vdel), (0.0), (1.0))));
v_pbase = ((((v_vpit + ((12.0) * g_oct)) + g_tune) + (g_bend * g_bendv)) + (((v_vlf * v_vcents) * v_vfade) / (100.0)));
v_f1 = ((440.0) * std::pow((2.0), ((((v_pbase + (v_v_0p * g_l1_pdep)) - (69.0))) / (12.0))));
v_f2 = ((440.0) * std::pow((2.0), (((((v_pbase + v_det) + (v_v_1p * v_c2pdep)) - (69.0))) / (12.0))));
v_d1 = gx_clamp(((g_l1_dcw + ((v_v_0w * ((((1.0) - g_l1_velw) + (g_l1_velw * v_vvl)))) * v_kfw0)) + v_wdcw), (0.0), (1.0));
v_d2 = gx_clamp(((v_c2dcw + ((v_v_1w * ((((1.0) - v_c2velw) + (v_c2velw * v_vvl)))) * v_kfw1)) + v_wdcw), (0.0), (1.0));
v_d1 = gx_min(v_d1, gx_max((0.25), ((((0.5) * v_fos) / v_f1) / (120.0))));
v_d2 = gx_min(v_d2, gx_max((0.25), ((((0.5) * v_fos) / v_f2) / (120.0))));
v_g1 = (((v_on1 * v_v_0a) * ((((1.0) - g_l1_vela) + (g_l1_vela * v_vvl)))) * (0.25));
v_g2 = (((v_on2 * v_v_1a) * ((((1.0) - v_c2vela) + (v_c2vela * v_vvl)))) * (0.25));
v_ua1 = f_cu(v_wa1, v_d1);
v_va1 = f_cv(v_wa1, v_d1);
v_ub1 = f_cu((v_wb1 - (1.0)), v_d1);
v_vb1 = f_cv((v_wb1 - (1.0)), v_d1);
v_ua2 = f_cu(v_wa2, v_d2);
v_va2 = f_cv(v_wa2, v_d2);
v_ub2 = f_cu((v_wb2 - (1.0)), v_d2);
v_vb2 = f_cv((v_wb2 - (1.0)), v_d2);
v_za1 = f_dcof(v_wa1, v_ua1, v_va1);
v_zb1 = f_dcof((v_wb1 - (1.0)), v_ub1, v_vb1);
v_za2 = f_dcof(v_wa2, v_ua2, v_va2);
v_zb2 = f_dcof((v_wb2 - (1.0)), v_ub2, v_vb2);
v_z1 = (((((v_wb1) > ((0.5))) ? 1.0 : 0.0)) ? (((0.5) * ((v_za1 + v_zb1)))) : (v_za1));
v_z2 = (((((v_wb2) > ((0.5))) ? 1.0 : 0.0)) ? (((0.5) * ((v_za2 + v_zb2)))) : (v_za2));
v_ph1 = gx_peek(b_vs, (v_vb + (8.0)), (0.0));
v_ab1 = gx_peek(b_vs, (v_vb + (9.0)), (0.0));
v_ph2 = gx_peek(b_vs, (v_vb + (20.0)), (0.0));
v_ab2 = gx_peek(b_vs, (v_vb + (21.0)), (0.0));
v_dt1 = gx_min((v_f1 / v_fos), (0.45));
v_dt2 = gx_min((v_f2 / v_fos), (0.45));
v_ya = (0.0);
v_yb = (0.0);
v_yc = (0.0);
v_yd = (0.0);
for (v_os = (0.0); (((v_os) < (v_osn)) ? 1.0 : 0.0); v_os += (1.0)) {
v_ph1 = (v_ph1 + v_dt1);
if ((((v_ph1) >= ((1.0))) ? 1.0 : 0.0)) {
v_ph1 = (v_ph1 - std::floor(v_ph1));
v_ab1 = (((((v_wb1) > ((0.5))) ? 1.0 : 0.0)) ? (((1.0) - v_ab1)) : ((0.0)));
}
v_sh1 = (((((v_ab1) > ((0.5))) ? 1.0 : 0.0)) ? ((v_wb1 - (1.0))) : (v_wa1));
v_cu1 = (((((v_ab1) > ((0.5))) ? 1.0 : 0.0)) ? (v_ub1) : (v_ua1));
v_cv1 = (((((v_ab1) > ((0.5))) ? 1.0 : 0.0)) ? (v_vb1) : (v_va1));
v_o1 = (f_pdw(v_ph1, v_sh1, v_cu1, v_cv1) - v_z1);
v_nz = (((0.5) * noise_()) * ((((((v_mm) > ((1.5))) ? 1.0 : 0.0)) ? ((1.0)) : ((0.0)))));
v_ph2 = (v_ph2 + v_dt2);
if ((((v_ph2) >= ((1.0))) ? 1.0 : 0.0)) {
v_ph2 = (v_ph2 - std::floor(v_ph2));
v_ab2 = (((((v_wb2) > ((0.5))) ? 1.0 : 0.0)) ? (((1.0) - v_ab2)) : ((0.0)));
}
v_sh2 = (((((v_ab2) > ((0.5))) ? 1.0 : 0.0)) ? ((v_wb2 - (1.0))) : (v_wa2));
v_cu2 = (((((v_ab2) > ((0.5))) ? 1.0 : 0.0)) ? (v_ub2) : (v_ua2));
v_cv2 = (((((v_ab2) > ((0.5))) ? 1.0 : 0.0)) ? (v_vb2) : (v_va2));
v_o2 = (f_pdw(gx_fract(((v_ph2 + v_nz) + (1.0))), v_sh2, v_cu2, v_cv2) - v_z2);
if (((((((v_mm) > ((0.5))) ? 1.0 : 0.0)) && ((((v_mm) < ((1.5))) ? 1.0 : 0.0))) ? 1.0 : 0.0)) {
v_o2 = (v_o2 * v_o1);
}
v_yv = ((v_o1 * v_g1) + (v_o2 * v_g2));
if ((((v_os) < ((0.5))) ? 1.0 : 0.0)) {
v_ya = v_yv;
} else if ((((v_os) < ((1.5))) ? 1.0 : 0.0)) {
v_yb = v_yv;
} else if ((((v_os) < ((2.5))) ? 1.0 : 0.0)) {
v_yc = v_yv;
} else {
v_yd = v_yv;
}
}
gx_poke(b_vs, v_ph1, (v_vb + (8.0)), (0.0));
gx_poke(b_vs, v_ab1, (v_vb + (9.0)), (0.0));
gx_poke(b_vs, v_ph2, (v_vb + (20.0)), (0.0));
gx_poke(b_vs, v_ab2, (v_vb + (21.0)), (0.0));
v_mix0 = (v_mix0 + v_ya);
v_mix1 = (v_mix1 + v_yb);
v_mix2 = (v_mix2 + v_yc);
v_mix3 = (v_mix3 + v_yd);
v_mb = ((0.0) + (v_kk * (12.0)));
gx_poke(b_meter, (v_v_0a * v_on1), v_mb, (0.0));
gx_poke(b_meter, (v_v_1a * v_on2), (v_mb + (1.0)), (0.0));
gx_poke(b_meter, v_d1, (v_mb + (2.0)), (0.0));
gx_poke(b_meter, v_d2, (v_mb + (3.0)), (0.0));
gx_poke(b_meter, (v_v_0p * g_l1_pdep), (v_mb + (4.0)), (0.0));
gx_poke(b_meter, (v_v_1p * v_c2pdep), (v_mb + (5.0)), (0.0));
gx_poke(b_meter, v_f1, (v_mb + (6.0)), (0.0));
gx_poke(b_meter, ((v_st_0a + ((8.0) * v_st_0w)) + ((64.0) * v_st_0p)), (v_mb + (7.0)), (0.0));
gx_poke(b_meter, ((v_st_1a + ((8.0) * v_st_1w)) + ((64.0) * v_st_1p)), (v_mb + (8.0)), (0.0));
gx_poke(b_meter, v_v_0w, (v_mb + (9.0)), (0.0));
gx_poke(b_meter, v_v_1w, (v_mb + (10.0)), (0.0));
gx_poke(b_meter, v_f2, (v_mb + (11.0)), (0.0));
} else {
v_mb = ((0.0) + (v_kk * (12.0)));
gx_poke(b_meter, (0.0), v_mb, (0.0));
gx_poke(b_meter, (0.0), (v_mb + (1.0)), (0.0));
}
}
v_qa = std::fmod(((g_fqp + (1.0))), (15.0));
gx_poke(b_fqal, v_mix0, v_qa, (0.0));
gx_poke(b_fqal, v_mix0, (v_qa + (15.0)), (0.0));
v_qa = std::fmod(((v_qa + (1.0))), (15.0));
gx_poke(b_fqal, v_mix1, v_qa, (0.0));
gx_poke(b_fqal, v_mix1, (v_qa + (15.0)), (0.0));
v_qs = (v_qa + (1.0));
v_h0 = (((((((((0.0057584616084250233) * gx_peek(b_fqal, (v_qs + (2.0)), (0.0))) + ((-(0.048720975300308715)) * gx_peek(b_fqal, (v_qs + (4.0)), (0.0)))) + ((0.29296174238082340) * gx_peek(b_fqal, (v_qs + (6.0)), (0.0)))) + ((0.50000154262212038) * gx_peek(b_fqal, (v_qs + (7.0)), (0.0)))) + ((0.29296174238082345) * gx_peek(b_fqal, (v_qs + (8.0)), (0.0)))) + ((-(0.048720975300308743)) * gx_peek(b_fqal, (v_qs + (10.0)), (0.0)))) + ((0.0057584616084250285) * gx_peek(b_fqal, (v_qs + (12.0)), (0.0)))));
v_qa = std::fmod(((v_qa + (1.0))), (15.0));
gx_poke(b_fqal, v_mix2, v_qa, (0.0));
gx_poke(b_fqal, v_mix2, (v_qa + (15.0)), (0.0));
v_qa = std::fmod(((v_qa + (1.0))), (15.0));
gx_poke(b_fqal, v_mix3, v_qa, (0.0));
gx_poke(b_fqal, v_mix3, (v_qa + (15.0)), (0.0));
v_qs2 = (v_qa + (1.0));
v_h1 = (((((((((0.0057584616084250233) * gx_peek(b_fqal, (v_qs2 + (2.0)), (0.0))) + ((-(0.048720975300308715)) * gx_peek(b_fqal, (v_qs2 + (4.0)), (0.0)))) + ((0.29296174238082340) * gx_peek(b_fqal, (v_qs2 + (6.0)), (0.0)))) + ((0.50000154262212038) * gx_peek(b_fqal, (v_qs2 + (7.0)), (0.0)))) + ((0.29296174238082345) * gx_peek(b_fqal, (v_qs2 + (8.0)), (0.0)))) + ((-(0.048720975300308743)) * gx_peek(b_fqal, (v_qs2 + (10.0)), (0.0)))) + ((0.0057584616084250285) * gx_peek(b_fqal, (v_qs2 + (12.0)), (0.0)))));
g_fqp = v_qa;
v_s0 = (((((v_osn) > ((2.5))) ? 1.0 : 0.0)) ? (v_h0) : (v_mix0));
v_s1 = (((((v_osn) > ((2.5))) ? 1.0 : 0.0)) ? (v_h1) : (v_mix1));
v_pa = std::fmod(((g_firp + (1.0))), (47.0));
gx_poke(b_firl, v_s0, v_pa, (0.0));
gx_poke(b_firl, v_s0, (v_pa + (47.0)), (0.0));
v_pa = std::fmod(((v_pa + (1.0))), (47.0));
gx_poke(b_firl, v_s1, v_pa, (0.0));
gx_poke(b_firl, v_s1, (v_pa + (47.0)), (0.0));
g_firp = v_pa;
v_start = (v_pa + (1.0));
v_so = ((((((((((((((((((((((((0.00010451055827103651) * gx_peek(b_firl, (v_start + (2.0)), (0.0))) + ((-(0.00049581885120414968)) * gx_peek(b_firl, (v_start + (4.0)), (0.0)))) + ((0.0013718065034654988) * gx_peek(b_firl, (v_start + (6.0)), (0.0)))) + ((-(0.0030522379666525598)) * gx_peek(b_firl, (v_start + (8.0)), (0.0)))) + ((0.0059963595749628236) * gx_peek(b_firl, (v_start + (10.0)), (0.0)))) + ((-(0.010847625757932812)) * gx_peek(b_firl, (v_start + (12.0)), (0.0)))) + ((0.018581654022125804) * gx_peek(b_firl, (v_start + (14.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firl, (v_start + (16.0)), (0.0)))) + ((0.052465979242486326) * gx_peek(b_firl, (v_start + (18.0)), (0.0)))) + ((-(0.099016831949696085)) * gx_peek(b_firl, (v_start + (20.0)), (0.0)))) + ((0.31588379840625153) * gx_peek(b_firl, (v_start + (22.0)), (0.0)))) + ((0.50000093938913315) * gx_peek(b_firl, (v_start + (23.0)), (0.0)))) + ((0.31588379840625158) * gx_peek(b_firl, (v_start + (24.0)), (0.0)))) + ((-(0.099016831949696071)) * gx_peek(b_firl, (v_start + (26.0)), (0.0)))) + ((0.052465979242486339) * gx_peek(b_firl, (v_start + (28.0)), (0.0)))) + ((-(0.030992063476643916)) * gx_peek(b_firl, (v_start + (30.0)), (0.0)))) + ((0.018581654022125808) * gx_peek(b_firl, (v_start + (32.0)), (0.0)))) + ((-(0.010847625757932808)) * gx_peek(b_firl, (v_start + (34.0)), (0.0)))) + ((0.0059963595749628271) * gx_peek(b_firl, (v_start + (36.0)), (0.0)))) + ((-(0.0030522379666525637)) * gx_peek(b_firl, (v_start + (38.0)), (0.0)))) + ((0.0013718065034654980) * gx_peek(b_firl, (v_start + (40.0)), (0.0)))) + ((-(0.00049581885120414968)) * gx_peek(b_firl, (v_start + (42.0)), (0.0)))) + ((0.00010451055827103799) * gx_peek(b_firl, (v_start + (44.0)), (0.0))));
if ((((g_chr) > ((0.001))) ? 1.0 : 0.0)) {
v_qst = std::pow((2.0), ((1.0) - (((16.0) - ((6.0) * g_chr)))));
v_ax = std::fabs(v_so);
v_qsz = (((((v_ax) < ((0.0625))) ? 1.0 : 0.0)) ? (v_qst) : (((((((v_ax) < ((0.125))) ? 1.0 : 0.0)) ? (((2.0) * v_qst)) : (((4.0) * v_qst))))));
v_sq = (std::floor(((v_so / v_qsz) + (0.5))) * v_qsz);
v_sq = (v_sq - (((((0.08) * g_chr) * v_sq) * v_sq) * v_sq));
v_cg = std::tan(((3.141592653589793 * gx_min((14000.0), ((0.45) * v_fs))) / v_fs));
v_cr = ((1.0) / (((1.0) + (v_cg * ((v_cg + 1.4142135623730951))))));
v_lq3 = (v_sq - g_lpb);
v_lq1 = ((v_cr * g_lpa) + ((v_cg * v_cr) * v_lq3));
v_lq2 = (g_lpb + (v_cg * v_lq1));
g_lpa = (((2.0) * v_lq1) - g_lpa);
g_lpb = (((2.0) * v_lq2) - g_lpb);
v_so = v_lq2;
} else {
g_lpa = (0.0);
g_lpb = v_so;
}
v_so = ((v_so * g_vol) * g_vol);
v_hg = std::tan(((3.141592653589793 * (18.0)) / v_fs));
v_ha1 = ((1.0) / (((1.0) + (v_hg * ((v_hg + 1.4142135623730951))))));
v_ha2 = (v_hg * v_ha1);
v_ha3 = (v_hg * v_ha2);
v_hv3 = (v_so - g_dcyl);
v_hv1 = ((v_ha1 * g_dcxl) + (v_ha2 * v_hv3));
v_hv2 = ((g_dcyl + (v_ha2 * g_dcxl)) + (v_ha3 * v_hv3));
g_dcxl = (((2.0) * v_hv1) - g_dcxl);
g_dcyl = (((2.0) * v_hv2) - g_dcyl);
v_so = ((v_so - (1.4142135623730951 * v_hv1)) - v_hv2);
out_[0] = f_softlim(v_so);
out_[1] = f_softlim(v_so);
v_p_sc = std::fmod(((g_scpos + (1.0))), (512.0));
g_scpos = v_p_sc;
gx_poke(b_meter, v_so, ((128.0) + v_p_sc), (0.0));
gx_poke(b_meter, v_p_sc, (102.0), (0.0));
gx_poke(b_meter, v_fs, (100.0), (0.0));
gx_poke(b_meter, v_nact, (101.0), (0.0));
gx_poke(b_meter, v_lk, (105.0), (0.0));
g_lastk = v_lk;
g_alive = (0.0);
}
}
