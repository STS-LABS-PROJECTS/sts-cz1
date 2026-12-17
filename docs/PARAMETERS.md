# STS-CZ1 — parameters

Every parameter the host sees, in host order (the order is the parameter id: `dsp/CZParams.h`). Ranges are in the
parameter's own units; the interface may show some of them in friendlier ones (a cutoff in Hz, a time in ms).
All 145 are automatable and saved with your project.

- [Global](#global)
- [Line 1](#line-1)
- [Line 1 envelopes](#line-1-envelopes)
- [Line 2](#line-2)
- [Line 2 envelopes](#line-2-envelopes)
- [Detune](#detune)
- [Vibrato](#vibrato)

## Global

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 124 | Line Select | 1 · 2 · 1+2 · 1+1' | 1 |
| 125 | Modulation | Off · Ring · Noise | Off |
| 126 | Octave | −1 … 1 | 0 |
| 134 | Character | 0 … 100 % | 50 % |
| 135 | Wheel | Vibrato · DCW | Vibrato |
| 136 | Voice Mode | Mono · Poly | Poly |
| 137 | Poly Voices | 2 … 8 | 8 |
| 138 | Legato | Off · On | On |
| 139 | Hold | Off · On | Off |
| 140 | Glide | 0 … 100 % | 0 % |
| 141 | Bend Range | 0 … 12 | 2 |
| 142 | Oversampling | 2× · 4× | 4× |
| 143 | Volume | 0 … 100 % | 25 % |
| 144 | Master Tune | −100 … 100 % | 0 % |

## Line 1

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 0 | Line 1 Wave A | Saw · Square · Pulse · Double Sine · Saw-Pulse · Reso 1 · Reso 2 · Reso 3 | Saw |
| 1 | Line 1 Wave B | Off · Saw · Square · Pulse · Double Sine · Saw-Pulse · Reso 1 · Reso 2 · Reso 3 | Off |
| 2 | Line 1 DCW | 0 … 100 % | 0 % |
| 3 | Line 1 DCW Key Follow | 0 … 9 | 0 |
| 4 | Line 1 DCA Key Follow | 0 … 9 | 0 |
| 5 | Line 1 Velocity > DCW | 0 … 100 % | 0 % |
| 6 | Line 1 Velocity > DCA | 0 … 100 % | 50 % |
| 7 | Line 1 DCO Env Depth | 0 … 48 | 24 |

## Line 1 envelopes

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 8 | L1 DCA Rate 1 | 0 … 99 | 99 |
| 9 | L1 DCA Rate 2 | 0 … 99 | 60 |
| 10 | L1 DCA Rate 3 | 0 … 99 | 50 |
| 11 | L1 DCA Rate 4 | 0 … 99 | 50 |
| 12 | L1 DCA Rate 5 | 0 … 99 | 50 |
| 13 | L1 DCA Rate 6 | 0 … 99 | 50 |
| 14 | L1 DCA Rate 7 | 0 … 99 | 50 |
| 15 | L1 DCA Rate 8 | 0 … 99 | 50 |
| 16 | L1 DCA Level 1 | 0 … 99 | 99 |
| 17 | L1 DCA Level 2 | 0 … 99 | 0 |
| 18 | L1 DCA Level 3 | 0 … 99 | 0 |
| 19 | L1 DCA Level 4 | 0 … 99 | 0 |
| 20 | L1 DCA Level 5 | 0 … 99 | 0 |
| 21 | L1 DCA Level 6 | 0 … 99 | 0 |
| 22 | L1 DCA Level 7 | 0 … 99 | 0 |
| 23 | L1 DCA Level 8 | 0 … 99 | 0 |
| 24 | L1 DCA Sustain | 0 … 8 | 1 |
| 25 | L1 DCA End | 1 … 8 | 2 |
| 26 | L1 DCW Rate 1 | 0 … 99 | 70 |
| 27 | L1 DCW Rate 2 | 0 … 99 | 40 |
| 28 | L1 DCW Rate 3 | 0 … 99 | 60 |
| 29 | L1 DCW Rate 4 | 0 … 99 | 50 |
| 30 | L1 DCW Rate 5 | 0 … 99 | 50 |
| 31 | L1 DCW Rate 6 | 0 … 99 | 50 |
| 32 | L1 DCW Rate 7 | 0 … 99 | 50 |
| 33 | L1 DCW Rate 8 | 0 … 99 | 50 |
| 34 | L1 DCW Level 1 | 0 … 99 | 60 |
| 35 | L1 DCW Level 2 | 0 … 99 | 25 |
| 36 | L1 DCW Level 3 | 0 … 99 | 0 |
| 37 | L1 DCW Level 4 | 0 … 99 | 0 |
| 38 | L1 DCW Level 5 | 0 … 99 | 0 |
| 39 | L1 DCW Level 6 | 0 … 99 | 0 |
| 40 | L1 DCW Level 7 | 0 … 99 | 0 |
| 41 | L1 DCW Level 8 | 0 … 99 | 0 |
| 42 | L1 DCW Sustain | 0 … 8 | 2 |
| 43 | L1 DCW End | 1 … 8 | 3 |
| 44 | L1 DCO Rate 1 | 0 … 99 | 50 |
| 45 | L1 DCO Rate 2 | 0 … 99 | 50 |
| 46 | L1 DCO Rate 3 | 0 … 99 | 50 |
| 47 | L1 DCO Rate 4 | 0 … 99 | 50 |
| 48 | L1 DCO Rate 5 | 0 … 99 | 50 |
| 49 | L1 DCO Rate 6 | 0 … 99 | 50 |
| 50 | L1 DCO Rate 7 | 0 … 99 | 50 |
| 51 | L1 DCO Rate 8 | 0 … 99 | 50 |
| 52 | L1 DCO Level 1 | 0 … 99 | 0 |
| 53 | L1 DCO Level 2 | 0 … 99 | 0 |
| 54 | L1 DCO Level 3 | 0 … 99 | 0 |
| 55 | L1 DCO Level 4 | 0 … 99 | 0 |
| 56 | L1 DCO Level 5 | 0 … 99 | 0 |
| 57 | L1 DCO Level 6 | 0 … 99 | 0 |
| 58 | L1 DCO Level 7 | 0 … 99 | 0 |
| 59 | L1 DCO Level 8 | 0 … 99 | 0 |
| 60 | L1 DCO Sustain | 0 … 8 | 1 |
| 61 | L1 DCO End | 1 … 8 | 1 |

## Line 2

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 62 | Line 2 Wave A | Saw · Square · Pulse · Double Sine · Saw-Pulse · Reso 1 · Reso 2 · Reso 3 | Saw |
| 63 | Line 2 Wave B | Off · Saw · Square · Pulse · Double Sine · Saw-Pulse · Reso 1 · Reso 2 · Reso 3 | Off |
| 64 | Line 2 DCW | 0 … 100 % | 0 % |
| 65 | Line 2 DCW Key Follow | 0 … 9 | 0 |
| 66 | Line 2 DCA Key Follow | 0 … 9 | 0 |
| 67 | Line 2 Velocity > DCW | 0 … 100 % | 0 % |
| 68 | Line 2 Velocity > DCA | 0 … 100 % | 50 % |
| 69 | Line 2 DCO Env Depth | 0 … 48 | 24 |

## Line 2 envelopes

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 70 | L2 DCA Rate 1 | 0 … 99 | 99 |
| 71 | L2 DCA Rate 2 | 0 … 99 | 60 |
| 72 | L2 DCA Rate 3 | 0 … 99 | 50 |
| 73 | L2 DCA Rate 4 | 0 … 99 | 50 |
| 74 | L2 DCA Rate 5 | 0 … 99 | 50 |
| 75 | L2 DCA Rate 6 | 0 … 99 | 50 |
| 76 | L2 DCA Rate 7 | 0 … 99 | 50 |
| 77 | L2 DCA Rate 8 | 0 … 99 | 50 |
| 78 | L2 DCA Level 1 | 0 … 99 | 99 |
| 79 | L2 DCA Level 2 | 0 … 99 | 0 |
| 80 | L2 DCA Level 3 | 0 … 99 | 0 |
| 81 | L2 DCA Level 4 | 0 … 99 | 0 |
| 82 | L2 DCA Level 5 | 0 … 99 | 0 |
| 83 | L2 DCA Level 6 | 0 … 99 | 0 |
| 84 | L2 DCA Level 7 | 0 … 99 | 0 |
| 85 | L2 DCA Level 8 | 0 … 99 | 0 |
| 86 | L2 DCA Sustain | 0 … 8 | 1 |
| 87 | L2 DCA End | 1 … 8 | 2 |
| 88 | L2 DCW Rate 1 | 0 … 99 | 70 |
| 89 | L2 DCW Rate 2 | 0 … 99 | 40 |
| 90 | L2 DCW Rate 3 | 0 … 99 | 60 |
| 91 | L2 DCW Rate 4 | 0 … 99 | 50 |
| 92 | L2 DCW Rate 5 | 0 … 99 | 50 |
| 93 | L2 DCW Rate 6 | 0 … 99 | 50 |
| 94 | L2 DCW Rate 7 | 0 … 99 | 50 |
| 95 | L2 DCW Rate 8 | 0 … 99 | 50 |
| 96 | L2 DCW Level 1 | 0 … 99 | 60 |
| 97 | L2 DCW Level 2 | 0 … 99 | 25 |
| 98 | L2 DCW Level 3 | 0 … 99 | 0 |
| 99 | L2 DCW Level 4 | 0 … 99 | 0 |
| 100 | L2 DCW Level 5 | 0 … 99 | 0 |
| 101 | L2 DCW Level 6 | 0 … 99 | 0 |
| 102 | L2 DCW Level 7 | 0 … 99 | 0 |
| 103 | L2 DCW Level 8 | 0 … 99 | 0 |
| 104 | L2 DCW Sustain | 0 … 8 | 2 |
| 105 | L2 DCW End | 1 … 8 | 3 |
| 106 | L2 DCO Rate 1 | 0 … 99 | 50 |
| 107 | L2 DCO Rate 2 | 0 … 99 | 50 |
| 108 | L2 DCO Rate 3 | 0 … 99 | 50 |
| 109 | L2 DCO Rate 4 | 0 … 99 | 50 |
| 110 | L2 DCO Rate 5 | 0 … 99 | 50 |
| 111 | L2 DCO Rate 6 | 0 … 99 | 50 |
| 112 | L2 DCO Rate 7 | 0 … 99 | 50 |
| 113 | L2 DCO Rate 8 | 0 … 99 | 50 |
| 114 | L2 DCO Level 1 | 0 … 99 | 0 |
| 115 | L2 DCO Level 2 | 0 … 99 | 0 |
| 116 | L2 DCO Level 3 | 0 … 99 | 0 |
| 117 | L2 DCO Level 4 | 0 … 99 | 0 |
| 118 | L2 DCO Level 5 | 0 … 99 | 0 |
| 119 | L2 DCO Level 6 | 0 … 99 | 0 |
| 120 | L2 DCO Level 7 | 0 … 99 | 0 |
| 121 | L2 DCO Level 8 | 0 … 99 | 0 |
| 122 | L2 DCO Sustain | 0 … 8 | 1 |
| 123 | L2 DCO End | 1 … 8 | 1 |

## Detune

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 127 | Detune Octave | −3 … 3 | 0 |
| 128 | Detune Note | −11 … 11 | 0 |
| 129 | Detune Fine | −60 … 60 | 0 |

## Vibrato

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 130 | Vibrato Wave | Triangle · Saw Up · Saw Down · Square | Triangle |
| 131 | Vibrato Delay | 0 … 99 | 0 |
| 132 | Vibrato Rate | 0 … 99 | 50 |
| 133 | Vibrato Depth | 0 … 99 | 0 |


[← back to the README](../README.md)
