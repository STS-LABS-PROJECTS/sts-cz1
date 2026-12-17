// STS-CZ1 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-CZ1 · developed by Stereotape Syndicate — STS LABS
// made by the plugin build
var VERSION = "1.0.0";
var STS_MARK = [["M",0.5,0],["C",0.63261,0,0.75978,0.05268,0.85355,0.14645],["C",0.94732,0.24021,1,0.36739,1,0.5],["C",1,0.63261,0.94732,0.75978,0.85355,0.85355],["C",0.75978,0.94732,0.63261,1,0.5,1],["C",0.36739,1,0.24021,0.94732,0.14645,0.85355],["C",0.05268,0.75978,0,0.63261,0,0.5],["C",0,0.36739,0.05268,0.24021,0.14645,0.14645],["C",0.24021,0.05268,0.36739,0,0.5,0],["Z"],["M",0.5,0.11803],["C",0.45831,0.11803,0.41733,0.12485,0.37854,0.13786],["L",0.43927,0.31893],["C",0.41505,0.32705,0.3927,0.33996,0.37355,0.35687],["L",0.24711,0.21374],["C",0.24122,0.21894,0.23549,0.22433,0.22991,0.22991],["C",0.17643,0.28338,0.14045,0.35108,0.12565,0.42412],["L",0.31282,0.46206],["C",0.30775,0.4871,0.30775,0.5129,0.31282,0.53794],["L",0.12565,0.57588],["C",0.14045,0.64891,0.17643,0.71661,0.22991,0.77009],["C",0.23549,0.77567,0.24123,0.78106,0.24711,0.78626],["L",0.37355,0.64313],["C",0.3927,0.66004,0.41505,0.67295,0.43927,0.68107],["L",0.37854,0.86214],["C",0.41733,0.87515,0.45831,0.88197,0.5,0.88197],["C",0.54169,0.88197,0.58267,0.87515,0.62146,0.86214],["L",0.56073,0.68107],["C",0.58495,0.67295,0.6073,0.66004,0.62645,0.64313],["L",0.75289,0.78626],["C",0.75877,0.78106,0.76451,0.77567,0.77009,0.77009],["C",0.82357,0.71661,0.85955,0.64891,0.87435,0.57588],["L",0.68718,0.53794],["C",0.69225,0.5129,0.69225,0.4871,0.68718,0.46206],["L",0.87435,0.42412],["C",0.85955,0.35108,0.82357,0.28338,0.77009,0.22991],["C",0.76451,0.22433,0.75877,0.21894,0.75289,0.21374],["L",0.62645,0.35687],["C",0.6073,0.33996,0.58495,0.32705,0.56073,0.31893],["L",0.62146,0.13786],["C",0.58267,0.12485,0.54168,0.11803,0.5,0.11803],["Z"]];
var Q = {"VOICES":8,"VT_STRIDE":5,"M_VOICE":0,"M_VSTRIDE":12,"M_FS":100,"M_ACTIVE":101,"M_SCPOS":102,"METER_STEP":103,"M_STEPN":104,"M_LAST":105,"SCOPE":128,"SCOPE_LEN":512,"PAT_STRIDE":5,"ARP":100};
var PARAMS = [{"k":"l1_wa","n":"Line 1 Wave A","s":"L1 Wave A","type":"enum","e":["Saw","Square","Pulse","Double Sine","Saw-Pulse","Reso 1","Reso 2","Reso 3"],"init":0,"gen":"l1_wa"},{"k":"l1_wb","n":"Line 1 Wave B","s":"L1 Wave B","type":"enum","e":["Off","Saw","Square","Pulse","Double Sine","Saw-Pulse","Reso 1","Reso 2","Reso 3"],"init":0,"gen":"l1_wb"},{"k":"l1_dcw","n":"Line 1 DCW","s":"L1 DCW","type":"float","min":0,"max":100,"init":0,"gen":"l1_dcw","scale":0.01,"unit":"pct"},{"k":"l1_kfw","n":"Line 1 DCW Key Follow","s":"L1 DCW KF","type":"float","min":0,"max":9,"init":0,"gen":"l1_kfw","scale":1,"unit":"int"},{"k":"l1_kfa","n":"Line 1 DCA Key Follow","s":"L1 DCA KF","type":"float","min":0,"max":9,"init":0,"gen":"l1_kfa","scale":1,"unit":"int"},{"k":"l1_velw","n":"Line 1 Velocity > DCW","s":"L1 Vel>DCW","type":"float","min":0,"max":100,"init":0,"gen":"l1_velw","scale":0.01,"unit":"pct"},{"k":"l1_vela","n":"Line 1 Velocity > DCA","s":"L1 Vel>DCA","type":"float","min":0,"max":100,"init":50,"gen":"l1_vela","scale":0.01,"unit":"pct"},{"k":"l1_pdep","n":"Line 1 DCO Env Depth","s":"L1 DCO Dep","type":"float","min":0,"max":48,"init":24,"gen":"l1_pdep","scale":1,"unit":"int","unit2":"st"},{"k":"l1_ar1","n":"L1 DCA Rate 1","s":"DCA1 R1","type":"float","min":0,"max":99,"init":99,"gen":"l1_ar1","scale":1,"unit":"int"},{"k":"l1_ar2","n":"L1 DCA Rate 2","s":"DCA1 R2","type":"float","min":0,"max":99,"init":60,"gen":"l1_ar2","scale":1,"unit":"int"},{"k":"l1_ar3","n":"L1 DCA Rate 3","s":"DCA1 R3","type":"float","min":0,"max":99,"init":50,"gen":"l1_ar3","scale":1,"unit":"int"},{"k":"l1_ar4","n":"L1 DCA Rate 4","s":"DCA1 R4","type":"float","min":0,"max":99,"init":50,"gen":"l1_ar4","scale":1,"unit":"int"},{"k":"l1_ar5","n":"L1 DCA Rate 5","s":"DCA1 R5","type":"float","min":0,"max":99,"init":50,"gen":"l1_ar5","scale":1,"unit":"int"},{"k":"l1_ar6","n":"L1 DCA Rate 6","s":"DCA1 R6","type":"float","min":0,"max":99,"init":50,"gen":"l1_ar6","scale":1,"unit":"int"},{"k":"l1_ar7","n":"L1 DCA Rate 7","s":"DCA1 R7","type":"float","min":0,"max":99,"init":50,"gen":"l1_ar7","scale":1,"unit":"int"},{"k":"l1_ar8","n":"L1 DCA Rate 8","s":"DCA1 R8","type":"float","min":0,"max":99,"init":50,"gen":"l1_ar8","scale":1,"unit":"int"},{"k":"l1_al1","n":"L1 DCA Level 1","s":"DCA1 L1","type":"float","min":0,"max":99,"init":99,"gen":"l1_al1","scale":1,"unit":"int"},{"k":"l1_al2","n":"L1 DCA Level 2","s":"DCA1 L2","type":"float","min":0,"max":99,"init":0,"gen":"l1_al2","scale":1,"unit":"int"},{"k":"l1_al3","n":"L1 DCA Level 3","s":"DCA1 L3","type":"float","min":0,"max":99,"init":0,"gen":"l1_al3","scale":1,"unit":"int"},{"k":"l1_al4","n":"L1 DCA Level 4","s":"DCA1 L4","type":"float","min":0,"max":99,"init":0,"gen":"l1_al4","scale":1,"unit":"int"},{"k":"l1_al5","n":"L1 DCA Level 5","s":"DCA1 L5","type":"float","min":0,"max":99,"init":0,"gen":"l1_al5","scale":1,"unit":"int"},{"k":"l1_al6","n":"L1 DCA Level 6","s":"DCA1 L6","type":"float","min":0,"max":99,"init":0,"gen":"l1_al6","scale":1,"unit":"int"},{"k":"l1_al7","n":"L1 DCA Level 7","s":"DCA1 L7","type":"float","min":0,"max":99,"init":0,"gen":"l1_al7","scale":1,"unit":"int"},{"k":"l1_al8","n":"L1 DCA Level 8","s":"DCA1 L8","type":"float","min":0,"max":99,"init":0,"gen":"l1_al8","scale":1,"unit":"int"},{"k":"l1_as","n":"L1 DCA Sustain","s":"DCA1 Sus","type":"float","min":0,"max":8,"init":1,"gen":"l1_as","scale":1,"unit":"int"},{"k":"l1_ae","n":"L1 DCA End","s":"DCA1 End","type":"float","min":1,"max":8,"init":2,"gen":"l1_ae","scale":1,"unit":"int"},{"k":"l1_wr1","n":"L1 DCW Rate 1","s":"DCW1 R1","type":"float","min":0,"max":99,"init":70,"gen":"l1_wr1","scale":1,"unit":"int"},{"k":"l1_wr2","n":"L1 DCW Rate 2","s":"DCW1 R2","type":"float","min":0,"max":99,"init":40,"gen":"l1_wr2","scale":1,"unit":"int"},{"k":"l1_wr3","n":"L1 DCW Rate 3","s":"DCW1 R3","type":"float","min":0,"max":99,"init":60,"gen":"l1_wr3","scale":1,"unit":"int"},{"k":"l1_wr4","n":"L1 DCW Rate 4","s":"DCW1 R4","type":"float","min":0,"max":99,"init":50,"gen":"l1_wr4","scale":1,"unit":"int"},{"k":"l1_wr5","n":"L1 DCW Rate 5","s":"DCW1 R5","type":"float","min":0,"max":99,"init":50,"gen":"l1_wr5","scale":1,"unit":"int"},{"k":"l1_wr6","n":"L1 DCW Rate 6","s":"DCW1 R6","type":"float","min":0,"max":99,"init":50,"gen":"l1_wr6","scale":1,"unit":"int"},{"k":"l1_wr7","n":"L1 DCW Rate 7","s":"DCW1 R7","type":"float","min":0,"max":99,"init":50,"gen":"l1_wr7","scale":1,"unit":"int"},{"k":"l1_wr8","n":"L1 DCW Rate 8","s":"DCW1 R8","type":"float","min":0,"max":99,"init":50,"gen":"l1_wr8","scale":1,"unit":"int"},{"k":"l1_wl1","n":"L1 DCW Level 1","s":"DCW1 L1","type":"float","min":0,"max":99,"init":60,"gen":"l1_wl1","scale":1,"unit":"int"},{"k":"l1_wl2","n":"L1 DCW Level 2","s":"DCW1 L2","type":"float","min":0,"max":99,"init":25,"gen":"l1_wl2","scale":1,"unit":"int"},{"k":"l1_wl3","n":"L1 DCW Level 3","s":"DCW1 L3","type":"float","min":0,"max":99,"init":0,"gen":"l1_wl3","scale":1,"unit":"int"},{"k":"l1_wl4","n":"L1 DCW Level 4","s":"DCW1 L4","type":"float","min":0,"max":99,"init":0,"gen":"l1_wl4","scale":1,"unit":"int"},{"k":"l1_wl5","n":"L1 DCW Level 5","s":"DCW1 L5","type":"float","min":0,"max":99,"init":0,"gen":"l1_wl5","scale":1,"unit":"int"},{"k":"l1_wl6","n":"L1 DCW Level 6","s":"DCW1 L6","type":"float","min":0,"max":99,"init":0,"gen":"l1_wl6","scale":1,"unit":"int"},{"k":"l1_wl7","n":"L1 DCW Level 7","s":"DCW1 L7","type":"float","min":0,"max":99,"init":0,"gen":"l1_wl7","scale":1,"unit":"int"},{"k":"l1_wl8","n":"L1 DCW Level 8","s":"DCW1 L8","type":"float","min":0,"max":99,"init":0,"gen":"l1_wl8","scale":1,"unit":"int"},{"k":"l1_ws","n":"L1 DCW Sustain","s":"DCW1 Sus","type":"float","min":0,"max":8,"init":2,"gen":"l1_ws","scale":1,"unit":"int"},{"k":"l1_we","n":"L1 DCW End","s":"DCW1 End","type":"float","min":1,"max":8,"init":3,"gen":"l1_we","scale":1,"unit":"int"},{"k":"l1_pr1","n":"L1 DCO Rate 1","s":"DCO1 R1","type":"float","min":0,"max":99,"init":50,"gen":"l1_pr1","scale":1,"unit":"int"},{"k":"l1_pr2","n":"L1 DCO Rate 2","s":"DCO1 R2","type":"float","min":0,"max":99,"init":50,"gen":"l1_pr2","scale":1,"unit":"int"},{"k":"l1_pr3","n":"L1 DCO Rate 3","s":"DCO1 R3","type":"float","min":0,"max":99,"init":50,"gen":"l1_pr3","scale":1,"unit":"int"},{"k":"l1_pr4","n":"L1 DCO Rate 4","s":"DCO1 R4","type":"float","min":0,"max":99,"init":50,"gen":"l1_pr4","scale":1,"unit":"int"},{"k":"l1_pr5","n":"L1 DCO Rate 5","s":"DCO1 R5","type":"float","min":0,"max":99,"init":50,"gen":"l1_pr5","scale":1,"unit":"int"},{"k":"l1_pr6","n":"L1 DCO Rate 6","s":"DCO1 R6","type":"float","min":0,"max":99,"init":50,"gen":"l1_pr6","scale":1,"unit":"int"},{"k":"l1_pr7","n":"L1 DCO Rate 7","s":"DCO1 R7","type":"float","min":0,"max":99,"init":50,"gen":"l1_pr7","scale":1,"unit":"int"},{"k":"l1_pr8","n":"L1 DCO Rate 8","s":"DCO1 R8","type":"float","min":0,"max":99,"init":50,"gen":"l1_pr8","scale":1,"unit":"int"},{"k":"l1_pl1","n":"L1 DCO Level 1","s":"DCO1 L1","type":"float","min":0,"max":99,"init":0,"gen":"l1_pl1","scale":1,"unit":"int"},{"k":"l1_pl2","n":"L1 DCO Level 2","s":"DCO1 L2","type":"float","min":0,"max":99,"init":0,"gen":"l1_pl2","scale":1,"unit":"int"},{"k":"l1_pl3","n":"L1 DCO Level 3","s":"DCO1 L3","type":"float","min":0,"max":99,"init":0,"gen":"l1_pl3","scale":1,"unit":"int"},{"k":"l1_pl4","n":"L1 DCO Level 4","s":"DCO1 L4","type":"float","min":0,"max":99,"init":0,"gen":"l1_pl4","scale":1,"unit":"int"},{"k":"l1_pl5","n":"L1 DCO Level 5","s":"DCO1 L5","type":"float","min":0,"max":99,"init":0,"gen":"l1_pl5","scale":1,"unit":"int"},{"k":"l1_pl6","n":"L1 DCO Level 6","s":"DCO1 L6","type":"float","min":0,"max":99,"init":0,"gen":"l1_pl6","scale":1,"unit":"int"},{"k":"l1_pl7","n":"L1 DCO Level 7","s":"DCO1 L7","type":"float","min":0,"max":99,"init":0,"gen":"l1_pl7","scale":1,"unit":"int"},{"k":"l1_pl8","n":"L1 DCO Level 8","s":"DCO1 L8","type":"float","min":0,"max":99,"init":0,"gen":"l1_pl8","scale":1,"unit":"int"},{"k":"l1_ps","n":"L1 DCO Sustain","s":"DCO1 Sus","type":"float","min":0,"max":8,"init":1,"gen":"l1_ps","scale":1,"unit":"int"},{"k":"l1_pe","n":"L1 DCO End","s":"DCO1 End","type":"float","min":1,"max":8,"init":1,"gen":"l1_pe","scale":1,"unit":"int"},{"k":"l2_wa","n":"Line 2 Wave A","s":"L2 Wave A","type":"enum","e":["Saw","Square","Pulse","Double Sine","Saw-Pulse","Reso 1","Reso 2","Reso 3"],"init":0,"gen":"l2_wa"},{"k":"l2_wb","n":"Line 2 Wave B","s":"L2 Wave B","type":"enum","e":["Off","Saw","Square","Pulse","Double Sine","Saw-Pulse","Reso 1","Reso 2","Reso 3"],"init":0,"gen":"l2_wb"},{"k":"l2_dcw","n":"Line 2 DCW","s":"L2 DCW","type":"float","min":0,"max":100,"init":0,"gen":"l2_dcw","scale":0.01,"unit":"pct"},{"k":"l2_kfw","n":"Line 2 DCW Key Follow","s":"L2 DCW KF","type":"float","min":0,"max":9,"init":0,"gen":"l2_kfw","scale":1,"unit":"int"},{"k":"l2_kfa","n":"Line 2 DCA Key Follow","s":"L2 DCA KF","type":"float","min":0,"max":9,"init":0,"gen":"l2_kfa","scale":1,"unit":"int"},{"k":"l2_velw","n":"Line 2 Velocity > DCW","s":"L2 Vel>DCW","type":"float","min":0,"max":100,"init":0,"gen":"l2_velw","scale":0.01,"unit":"pct"},{"k":"l2_vela","n":"Line 2 Velocity > DCA","s":"L2 Vel>DCA","type":"float","min":0,"max":100,"init":50,"gen":"l2_vela","scale":0.01,"unit":"pct"},{"k":"l2_pdep","n":"Line 2 DCO Env Depth","s":"L2 DCO Dep","type":"float","min":0,"max":48,"init":24,"gen":"l2_pdep","scale":1,"unit":"int","unit2":"st"},{"k":"l2_ar1","n":"L2 DCA Rate 1","s":"DCA2 R1","type":"float","min":0,"max":99,"init":99,"gen":"l2_ar1","scale":1,"unit":"int"},{"k":"l2_ar2","n":"L2 DCA Rate 2","s":"DCA2 R2","type":"float","min":0,"max":99,"init":60,"gen":"l2_ar2","scale":1,"unit":"int"},{"k":"l2_ar3","n":"L2 DCA Rate 3","s":"DCA2 R3","type":"float","min":0,"max":99,"init":50,"gen":"l2_ar3","scale":1,"unit":"int"},{"k":"l2_ar4","n":"L2 DCA Rate 4","s":"DCA2 R4","type":"float","min":0,"max":99,"init":50,"gen":"l2_ar4","scale":1,"unit":"int"},{"k":"l2_ar5","n":"L2 DCA Rate 5","s":"DCA2 R5","type":"float","min":0,"max":99,"init":50,"gen":"l2_ar5","scale":1,"unit":"int"},{"k":"l2_ar6","n":"L2 DCA Rate 6","s":"DCA2 R6","type":"float","min":0,"max":99,"init":50,"gen":"l2_ar6","scale":1,"unit":"int"},{"k":"l2_ar7","n":"L2 DCA Rate 7","s":"DCA2 R7","type":"float","min":0,"max":99,"init":50,"gen":"l2_ar7","scale":1,"unit":"int"},{"k":"l2_ar8","n":"L2 DCA Rate 8","s":"DCA2 R8","type":"float","min":0,"max":99,"init":50,"gen":"l2_ar8","scale":1,"unit":"int"},{"k":"l2_al1","n":"L2 DCA Level 1","s":"DCA2 L1","type":"float","min":0,"max":99,"init":99,"gen":"l2_al1","scale":1,"unit":"int"},{"k":"l2_al2","n":"L2 DCA Level 2","s":"DCA2 L2","type":"float","min":0,"max":99,"init":0,"gen":"l2_al2","scale":1,"unit":"int"},{"k":"l2_al3","n":"L2 DCA Level 3","s":"DCA2 L3","type":"float","min":0,"max":99,"init":0,"gen":"l2_al3","scale":1,"unit":"int"},{"k":"l2_al4","n":"L2 DCA Level 4","s":"DCA2 L4","type":"float","min":0,"max":99,"init":0,"gen":"l2_al4","scale":1,"unit":"int"},{"k":"l2_al5","n":"L2 DCA Level 5","s":"DCA2 L5","type":"float","min":0,"max":99,"init":0,"gen":"l2_al5","scale":1,"unit":"int"},{"k":"l2_al6","n":"L2 DCA Level 6","s":"DCA2 L6","type":"float","min":0,"max":99,"init":0,"gen":"l2_al6","scale":1,"unit":"int"},{"k":"l2_al7","n":"L2 DCA Level 7","s":"DCA2 L7","type":"float","min":0,"max":99,"init":0,"gen":"l2_al7","scale":1,"unit":"int"},{"k":"l2_al8","n":"L2 DCA Level 8","s":"DCA2 L8","type":"float","min":0,"max":99,"init":0,"gen":"l2_al8","scale":1,"unit":"int"},{"k":"l2_as","n":"L2 DCA Sustain","s":"DCA2 Sus","type":"float","min":0,"max":8,"init":1,"gen":"l2_as","scale":1,"unit":"int"},{"k":"l2_ae","n":"L2 DCA End","s":"DCA2 End","type":"float","min":1,"max":8,"init":2,"gen":"l2_ae","scale":1,"unit":"int"},{"k":"l2_wr1","n":"L2 DCW Rate 1","s":"DCW2 R1","type":"float","min":0,"max":99,"init":70,"gen":"l2_wr1","scale":1,"unit":"int"},{"k":"l2_wr2","n":"L2 DCW Rate 2","s":"DCW2 R2","type":"float","min":0,"max":99,"init":40,"gen":"l2_wr2","scale":1,"unit":"int"},{"k":"l2_wr3","n":"L2 DCW Rate 3","s":"DCW2 R3","type":"float","min":0,"max":99,"init":60,"gen":"l2_wr3","scale":1,"unit":"int"},{"k":"l2_wr4","n":"L2 DCW Rate 4","s":"DCW2 R4","type":"float","min":0,"max":99,"init":50,"gen":"l2_wr4","scale":1,"unit":"int"},{"k":"l2_wr5","n":"L2 DCW Rate 5","s":"DCW2 R5","type":"float","min":0,"max":99,"init":50,"gen":"l2_wr5","scale":1,"unit":"int"},{"k":"l2_wr6","n":"L2 DCW Rate 6","s":"DCW2 R6","type":"float","min":0,"max":99,"init":50,"gen":"l2_wr6","scale":1,"unit":"int"},{"k":"l2_wr7","n":"L2 DCW Rate 7","s":"DCW2 R7","type":"float","min":0,"max":99,"init":50,"gen":"l2_wr7","scale":1,"unit":"int"},{"k":"l2_wr8","n":"L2 DCW Rate 8","s":"DCW2 R8","type":"float","min":0,"max":99,"init":50,"gen":"l2_wr8","scale":1,"unit":"int"},{"k":"l2_wl1","n":"L2 DCW Level 1","s":"DCW2 L1","type":"float","min":0,"max":99,"init":60,"gen":"l2_wl1","scale":1,"unit":"int"},{"k":"l2_wl2","n":"L2 DCW Level 2","s":"DCW2 L2","type":"float","min":0,"max":99,"init":25,"gen":"l2_wl2","scale":1,"unit":"int"},{"k":"l2_wl3","n":"L2 DCW Level 3","s":"DCW2 L3","type":"float","min":0,"max":99,"init":0,"gen":"l2_wl3","scale":1,"unit":"int"},{"k":"l2_wl4","n":"L2 DCW Level 4","s":"DCW2 L4","type":"float","min":0,"max":99,"init":0,"gen":"l2_wl4","scale":1,"unit":"int"},{"k":"l2_wl5","n":"L2 DCW Level 5","s":"DCW2 L5","type":"float","min":0,"max":99,"init":0,"gen":"l2_wl5","scale":1,"unit":"int"},{"k":"l2_wl6","n":"L2 DCW Level 6","s":"DCW2 L6","type":"float","min":0,"max":99,"init":0,"gen":"l2_wl6","scale":1,"unit":"int"},{"k":"l2_wl7","n":"L2 DCW Level 7","s":"DCW2 L7","type":"float","min":0,"max":99,"init":0,"gen":"l2_wl7","scale":1,"unit":"int"},{"k":"l2_wl8","n":"L2 DCW Level 8","s":"DCW2 L8","type":"float","min":0,"max":99,"init":0,"gen":"l2_wl8","scale":1,"unit":"int"},{"k":"l2_ws","n":"L2 DCW Sustain","s":"DCW2 Sus","type":"float","min":0,"max":8,"init":2,"gen":"l2_ws","scale":1,"unit":"int"},{"k":"l2_we","n":"L2 DCW End","s":"DCW2 End","type":"float","min":1,"max":8,"init":3,"gen":"l2_we","scale":1,"unit":"int"},{"k":"l2_pr1","n":"L2 DCO Rate 1","s":"DCO2 R1","type":"float","min":0,"max":99,"init":50,"gen":"l2_pr1","scale":1,"unit":"int"},{"k":"l2_pr2","n":"L2 DCO Rate 2","s":"DCO2 R2","type":"float","min":0,"max":99,"init":50,"gen":"l2_pr2","scale":1,"unit":"int"},{"k":"l2_pr3","n":"L2 DCO Rate 3","s":"DCO2 R3","type":"float","min":0,"max":99,"init":50,"gen":"l2_pr3","scale":1,"unit":"int"},{"k":"l2_pr4","n":"L2 DCO Rate 4","s":"DCO2 R4","type":"float","min":0,"max":99,"init":50,"gen":"l2_pr4","scale":1,"unit":"int"},{"k":"l2_pr5","n":"L2 DCO Rate 5","s":"DCO2 R5","type":"float","min":0,"max":99,"init":50,"gen":"l2_pr5","scale":1,"unit":"int"},{"k":"l2_pr6","n":"L2 DCO Rate 6","s":"DCO2 R6","type":"float","min":0,"max":99,"init":50,"gen":"l2_pr6","scale":1,"unit":"int"},{"k":"l2_pr7","n":"L2 DCO Rate 7","s":"DCO2 R7","type":"float","min":0,"max":99,"init":50,"gen":"l2_pr7","scale":1,"unit":"int"},{"k":"l2_pr8","n":"L2 DCO Rate 8","s":"DCO2 R8","type":"float","min":0,"max":99,"init":50,"gen":"l2_pr8","scale":1,"unit":"int"},{"k":"l2_pl1","n":"L2 DCO Level 1","s":"DCO2 L1","type":"float","min":0,"max":99,"init":0,"gen":"l2_pl1","scale":1,"unit":"int"},{"k":"l2_pl2","n":"L2 DCO Level 2","s":"DCO2 L2","type":"float","min":0,"max":99,"init":0,"gen":"l2_pl2","scale":1,"unit":"int"},{"k":"l2_pl3","n":"L2 DCO Level 3","s":"DCO2 L3","type":"float","min":0,"max":99,"init":0,"gen":"l2_pl3","scale":1,"unit":"int"},{"k":"l2_pl4","n":"L2 DCO Level 4","s":"DCO2 L4","type":"float","min":0,"max":99,"init":0,"gen":"l2_pl4","scale":1,"unit":"int"},{"k":"l2_pl5","n":"L2 DCO Level 5","s":"DCO2 L5","type":"float","min":0,"max":99,"init":0,"gen":"l2_pl5","scale":1,"unit":"int"},{"k":"l2_pl6","n":"L2 DCO Level 6","s":"DCO2 L6","type":"float","min":0,"max":99,"init":0,"gen":"l2_pl6","scale":1,"unit":"int"},{"k":"l2_pl7","n":"L2 DCO Level 7","s":"DCO2 L7","type":"float","min":0,"max":99,"init":0,"gen":"l2_pl7","scale":1,"unit":"int"},{"k":"l2_pl8","n":"L2 DCO Level 8","s":"DCO2 L8","type":"float","min":0,"max":99,"init":0,"gen":"l2_pl8","scale":1,"unit":"int"},{"k":"l2_ps","n":"L2 DCO Sustain","s":"DCO2 Sus","type":"float","min":0,"max":8,"init":1,"gen":"l2_ps","scale":1,"unit":"int"},{"k":"l2_pe","n":"L2 DCO End","s":"DCO2 End","type":"float","min":1,"max":8,"init":1,"gen":"l2_pe","scale":1,"unit":"int"},{"k":"lsel","n":"Line Select","s":"Line Sel","type":"enum","e":["1","2","1+2","1+1'"],"init":0,"gen":"lsel"},{"k":"modm","n":"Modulation","s":"Mod","type":"enum","e":["Off","Ring","Noise"],"init":0,"gen":"modm"},{"k":"oct","n":"Octave","s":"Octave","type":"float","min":-1,"max":1,"init":0,"gen":"oct","scale":1,"unit":"int"},{"k":"d_oct","n":"Detune Octave","s":"Det Oct","type":"float","min":-3,"max":3,"init":0,"gen":"d_oct","scale":1,"unit":"int"},{"k":"d_note","n":"Detune Note","s":"Det Note","type":"float","min":-11,"max":11,"init":0,"gen":"d_note","scale":1,"unit":"int"},{"k":"d_fine","n":"Detune Fine","s":"Det Fine","type":"float","min":-60,"max":60,"init":0,"gen":"d_fine","scale":1,"unit":"int"},{"k":"vib_wave","n":"Vibrato Wave","s":"Vib Wave","type":"enum","e":["Triangle","Saw Up","Saw Down","Square"],"init":0,"gen":"vib_wave"},{"k":"vib_delay","n":"Vibrato Delay","s":"Vib Delay","type":"float","min":0,"max":99,"init":0,"gen":"vib_delay","scale":1,"unit":"int"},{"k":"vib_rate","n":"Vibrato Rate","s":"Vib Rate","type":"float","min":0,"max":99,"init":50,"gen":"vib_rate","scale":1,"unit":"int"},{"k":"vib_depth","n":"Vibrato Depth","s":"Vib Depth","type":"float","min":0,"max":99,"init":0,"gen":"vib_depth","scale":1,"unit":"int"},{"k":"chr","n":"Character","s":"Character","type":"float","min":0,"max":100,"init":50,"gen":"chr","scale":0.01,"unit":"pct"},{"k":"wdest","n":"Wheel","s":"Wheel","type":"enum","e":["Vibrato","DCW"],"init":0,"gen":"wdest"},{"k":"vmode","n":"Voice Mode","s":"Mode","type":"enum","e":["Mono","Poly"],"init":1,"gen":null},{"k":"pvoices","n":"Poly Voices","s":"Voices","type":"float","min":2,"max":8,"init":8,"gen":null,"scale":1,"unit":"int"},{"k":"legato","n":"Legato","s":"Legato","type":"enum","e":["Off","On"],"init":1,"gen":"legato"},{"k":"hold","n":"Hold","s":"Hold","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"glide","n":"Glide","s":"Glide","type":"float","min":0,"max":100,"init":0,"gen":"glide","scale":0.01,"unit":"pct"},{"k":"bendv","n":"Bend Range","s":"Bend","type":"float","min":0,"max":12,"init":2,"gen":"bendv","scale":1,"unit":"int"},{"k":"hq","n":"Oversampling","s":"Quality","type":"enum","e":["2×","4×"],"init":1,"gen":"hq"},{"k":"vol","n":"Volume","s":"Volume","type":"float","min":0,"max":100,"init":25,"gen":"vol","scale":0.04,"unit":"pct"},{"k":"tune","n":"Master Tune","s":"Tune","type":"float","min":-100,"max":100,"init":0,"gen":"tune","scale":0.01,"unit":"pct"}];
var KW = {"T0":60,"T99":0.001,"SAW_U":[0.5,0.555,0.605,0.635,0.655],"SAW_V":[0.5,0.645,0.785,0.895,0.985],"SQ_E":[0.25,0.245,0.155,0.075,0.005],"SQ_A":[0.25,0.185,0.205,0.215,0.215],"PU_U":[0.5,0.375,0.245,0.125,0.005],"SP_U":[0.5,0.385,0.245,0.115,0.015],"DB_U":[0.25,0.335,0.425,0.515,0.5],"DB_V":[0.75,0.715,0.685,0.645,0.51],"RESO_K":15,"ROOM":120,"DMIN":0.25,"NOISE":0.5,"PDEP":24,"FINE_C":1.6666666666666667,"AMP":0.25};
var FACTORY = [{"name":"Bass, Leads & Keys","presets":[{"n":"Init","s":{"l1_wa":0,"l1_wb":0,"l1_dcw":0,"l1_kfw":0,"l1_kfa":0,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":99,"l1_ar2":60,"l1_ar3":50,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":0,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":1,"l1_ae":2,"l1_wr1":70,"l1_wr2":40,"l1_wr3":60,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":60,"l1_wl2":25,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":2,"l1_we":3,"l1_pr1":50,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":70,"l2_wr2":40,"l2_wr3":60,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":60,"l2_wl2":25,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":2,"l2_we":3,"l2_pr1":50,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":0,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":0,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":25,"tune":0}},{"n":"Snap Saw Bass","s":{"l1_wa":0,"l1_wb":0,"l1_dcw":0,"l1_kfw":3,"l1_kfa":0,"l1_velw":50,"l1_vela":40,"l1_pdep":24,"l1_ar1":99,"l1_ar2":52,"l1_ar3":70,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":70,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":2,"l1_ae":3,"l1_wr1":99,"l1_wr2":62,"l1_wr3":55,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":85,"l1_wl2":20,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":2,"l1_we":3,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":0,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":0,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":0,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":33.13,"tune":0}},{"n":"Slap Ring Bass","s":{"l1_wa":3,"l1_wb":0,"l1_dcw":30,"l1_kfw":0,"l1_kfa":0,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":99,"l1_ar2":50,"l1_ar3":72,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":60,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":2,"l1_ae":3,"l1_wr1":99,"l1_wr2":60,"l1_wr3":50,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":60,"l1_wl2":0,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":0,"l1_we":2,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":1,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":80,"l2_pdep":24,"l2_ar1":99,"l2_ar2":64,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":0,"l2_ae":2,"l2_wr1":99,"l2_wr2":70,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":70,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":0,"l2_we":2,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":2,"modm":1,"oct":0,"d_oct":1,"d_note":0,"d_fine":0,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":0,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":34.88,"tune":0}},{"n":"Formant Sub","s":{"l1_wa":5,"l1_wb":0,"l1_dcw":0,"l1_kfw":0,"l1_kfa":0,"l1_velw":40,"l1_vela":50,"l1_pdep":24,"l1_ar1":99,"l1_ar2":55,"l1_ar3":70,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":75,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":2,"l1_ae":3,"l1_wr1":90,"l1_wr2":55,"l1_wr3":60,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":55,"l1_wl2":12,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":2,"l1_we":3,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":70,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":85,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":2,"modm":0,"oct":0,"d_oct":-1,"d_note":0,"d_fine":0,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":0,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":29.1,"tune":0}},{"n":"Hollow Square Lead","s":{"l1_wa":1,"l1_wb":0,"l1_dcw":35,"l1_kfw":0,"l1_kfa":0,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":90,"l1_ar2":55,"l1_ar3":62,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":90,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":2,"l1_ae":3,"l1_wr1":70,"l1_wr2":45,"l1_wr3":60,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":40,"l1_wl2":25,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":2,"l1_we":3,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":3,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":6,"vib_wave":0,"vib_delay":45,"vib_rate":60,"vib_depth":22,"chr":50,"wdest":0,"vmode":0,"pvoices":8,"legato":1,"hold":0,"glide":18,"bendv":2,"hq":1,"vol":24.33,"tune":0}},{"n":"Formant Scream","s":{"l1_wa":6,"l1_wb":0,"l1_dcw":0,"l1_kfw":0,"l1_kfa":0,"l1_velw":60,"l1_vela":50,"l1_pdep":24,"l1_ar1":85,"l1_ar2":55,"l1_ar3":60,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":85,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":2,"l1_ae":3,"l1_wr1":55,"l1_wr2":38,"l1_wr3":60,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":70,"l1_wl2":90,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":2,"l1_we":3,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":0,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":0,"vib_wave":0,"vib_delay":55,"vib_rate":62,"vib_depth":18,"chr":50,"wdest":1,"vmode":0,"pvoices":8,"legato":1,"hold":0,"glide":12,"bendv":2,"hq":1,"vol":36.13,"tune":0}},{"n":"Glass Pluck","s":{"l1_wa":2,"l1_wb":0,"l1_dcw":0,"l1_kfw":4,"l1_kfa":3,"l1_velw":40,"l1_vela":50,"l1_pdep":24,"l1_ar1":99,"l1_ar2":46,"l1_ar3":50,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":0,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":0,"l1_ae":2,"l1_wr1":99,"l1_wr2":56,"l1_wr3":50,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":70,"l1_wl2":10,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":0,"l1_we":2,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":0,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":0,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":34.6,"tune":0}},{"n":"Octave Harp","s":{"l1_wa":4,"l1_wb":2,"l1_dcw":0,"l1_kfw":0,"l1_kfa":4,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":99,"l1_ar2":42,"l1_ar3":50,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":0,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":0,"l1_ae":2,"l1_wr1":99,"l1_wr2":50,"l1_wr3":50,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":55,"l1_wl2":15,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":0,"l1_we":2,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":3,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":3,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":29.1,"tune":0}},{"n":"Tine Piano","s":{"l1_wa":2,"l1_wb":1,"l1_dcw":0,"l1_kfw":9,"l1_kfa":4,"l1_velw":50,"l1_vela":50,"l1_pdep":24,"l1_ar1":99,"l1_ar2":52,"l1_ar3":34,"l1_ar4":72,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":85,"l1_al2":68,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":3,"l1_ae":4,"l1_wr1":99,"l1_wr2":58,"l1_wr3":38,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":55,"l1_wl2":25,"l1_wl3":5,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":0,"l1_we":3,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":1,"l2_wb":1,"l2_dcw":0,"l2_kfw":1,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":48,"l2_ar3":32,"l2_ar4":72,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":40,"l2_al2":36,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":3,"l2_ae":4,"l2_wr1":99,"l2_wr2":52,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":55,"l2_wl2":15,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":0,"l2_we":2,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":2,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":3,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":26.37,"tune":0}},{"n":"Snap Clav","s":{"l1_wa":2,"l1_wb":0,"l1_dcw":0,"l1_kfw":5,"l1_kfa":0,"l1_velw":50,"l1_vela":60,"l1_pdep":24,"l1_ar1":99,"l1_ar2":60,"l1_ar3":80,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":70,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":2,"l1_ae":3,"l1_wr1":99,"l1_wr2":66,"l1_wr3":70,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":95,"l1_wl2":45,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":2,"l1_we":3,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":0,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":0,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":33.63,"tune":0}}]},{"name":"Brass, Strings & Bells","presets":[{"n":"Ensemble Strings","s":{"l1_wa":0,"l1_wb":0,"l1_dcw":25,"l1_kfw":0,"l1_kfa":0,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":56,"l1_ar2":55,"l1_ar3":50,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":0,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":1,"l1_ae":2,"l1_wr1":99,"l1_wr2":50,"l1_wr3":50,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":0,"l1_wl2":0,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":1,"l1_we":1,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":4,"l2_wb":0,"l2_dcw":30,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":54,"l2_ar2":55,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":2,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":6,"vib_wave":0,"vib_delay":40,"vib_rate":50,"vib_depth":18,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":18.58,"tune":0}},{"n":"Low Octave Strings","s":{"l1_wa":0,"l1_wb":2,"l1_dcw":15,"l1_kfw":0,"l1_kfa":0,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":52,"l1_ar2":52,"l1_ar3":50,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":0,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":1,"l1_ae":2,"l1_wr1":42,"l1_wr2":40,"l1_wr3":55,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":40,"l1_wl2":30,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":2,"l1_we":3,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":3,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":10,"vib_wave":0,"vib_delay":45,"vib_rate":45,"vib_depth":12,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":20.15,"tune":0}},{"n":"Brass Swell","s":{"l1_wa":0,"l1_wb":0,"l1_dcw":0,"l1_kfw":0,"l1_kfa":0,"l1_velw":40,"l1_vela":50,"l1_pdep":24,"l1_ar1":62,"l1_ar2":50,"l1_ar3":62,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":90,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":2,"l1_ae":3,"l1_wr1":48,"l1_wr2":40,"l1_wr3":60,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":75,"l1_wl2":60,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":2,"l1_we":3,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":3,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":8,"vib_wave":0,"vib_delay":50,"vib_rate":55,"vib_depth":20,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":18.83,"tune":0}},{"n":"Stab Horns","s":{"l1_wa":0,"l1_wb":0,"l1_dcw":0,"l1_kfw":0,"l1_kfa":0,"l1_velw":40,"l1_vela":50,"l1_pdep":24,"l1_ar1":88,"l1_ar2":58,"l1_ar3":74,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":80,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":2,"l1_ae":3,"l1_wr1":75,"l1_wr2":55,"l1_wr3":70,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":85,"l1_wl2":50,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":2,"l1_we":3,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":4,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":40,"l2_vela":50,"l2_pdep":24,"l2_ar1":86,"l2_ar2":58,"l2_ar3":74,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":70,"l2_al2":55,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":2,"l2_ae":3,"l2_wr1":72,"l2_wr2":55,"l2_wr3":70,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":70,"l2_wl2":35,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":2,"l2_we":3,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":2,"modm":0,"oct":0,"d_oct":1,"d_note":0,"d_fine":0,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":20.7,"tune":0}},{"n":"Ring Bell","s":{"l1_wa":0,"l1_wb":0,"l1_dcw":0,"l1_kfw":0,"l1_kfa":0,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":99,"l1_ar2":38,"l1_ar3":50,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":0,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":0,"l1_ae":2,"l1_wr1":99,"l1_wr2":50,"l1_wr3":50,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":0,"l1_wl2":0,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":1,"l1_we":1,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":15,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":46,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":0,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":2,"modm":1,"oct":0,"d_oct":2,"d_note":4,"d_fine":0,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":34.85,"tune":0}},{"n":"Glass Chime","s":{"l1_wa":3,"l1_wb":0,"l1_dcw":10,"l1_kfw":0,"l1_kfa":2,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":99,"l1_ar2":36,"l1_ar3":50,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":0,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":0,"l1_ae":2,"l1_wr1":99,"l1_wr2":55,"l1_wr3":50,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":40,"l1_wl2":0,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":0,"l1_we":2,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":44,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":80,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":0,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":2,"modm":1,"oct":0,"d_oct":1,"d_note":2,"d_fine":20,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":33.13,"tune":0}},{"n":"Squelch Seq","s":{"l1_wa":5,"l1_wb":0,"l1_dcw":0,"l1_kfw":0,"l1_kfa":0,"l1_velw":35,"l1_vela":30,"l1_pdep":24,"l1_ar1":99,"l1_ar2":58,"l1_ar3":80,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":70,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":2,"l1_ae":3,"l1_wr1":99,"l1_wr2":64,"l1_wr3":50,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":75,"l1_wl2":8,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":0,"l1_we":2,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":0,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":0,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":39.55,"tune":0}},{"n":"Pulse Arp","s":{"l1_wa":2,"l1_wb":1,"l1_dcw":0,"l1_kfw":0,"l1_kfa":0,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":99,"l1_ar2":58,"l1_ar3":50,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":0,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":0,"l1_ae":2,"l1_wr1":99,"l1_wr2":68,"l1_wr3":50,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":60,"l1_wl2":15,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":0,"l1_we":2,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":0,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":0,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":37.5,"tune":0}}]},{"name":"Pads, Textures & FX","presets":[{"n":"Formant Pad","s":{"l1_wa":7,"l1_wb":0,"l1_dcw":0,"l1_kfw":0,"l1_kfa":0,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":45,"l1_ar2":50,"l1_ar3":48,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":85,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":2,"l1_ae":3,"l1_wr1":38,"l1_wr2":34,"l1_wr3":36,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":70,"l1_wl2":25,"l1_wl3":50,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":3,"l1_we":4,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":99,"l2_ar2":60,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":99,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":0,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":1,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":3,"modm":0,"oct":0,"d_oct":0,"d_note":0,"d_fine":9,"vib_wave":0,"vib_delay":60,"vib_rate":40,"vib_depth":10,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":20.7,"tune":0}},{"n":"Glass Pad","s":{"l1_wa":3,"l1_wb":0,"l1_dcw":15,"l1_kfw":0,"l1_kfa":0,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":46,"l1_ar2":48,"l1_ar3":50,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":99,"l1_al2":0,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":1,"l1_ae":2,"l1_wr1":40,"l1_wr2":40,"l1_wr3":50,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":30,"l1_wl2":20,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":2,"l1_we":3,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":0,"l2_wb":0,"l2_dcw":10,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":42,"l2_ar2":48,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":70,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":38,"l2_wr2":50,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":25,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":2,"l2_pr1":99,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":0,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":1,"lsel":2,"modm":0,"oct":0,"d_oct":0,"d_note":7,"d_fine":9,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":20.15,"tune":0}},{"n":"Noise Riser","s":{"l1_wa":0,"l1_wb":0,"l1_dcw":0,"l1_kfw":0,"l1_kfa":0,"l1_velw":0,"l1_vela":50,"l1_pdep":24,"l1_ar1":60,"l1_ar2":40,"l1_ar3":50,"l1_ar4":50,"l1_ar5":50,"l1_ar6":50,"l1_ar7":50,"l1_ar8":50,"l1_al1":30,"l1_al2":0,"l1_al3":0,"l1_al4":0,"l1_al5":0,"l1_al6":0,"l1_al7":0,"l1_al8":0,"l1_as":1,"l1_ae":2,"l1_wr1":99,"l1_wr2":50,"l1_wr3":50,"l1_wr4":50,"l1_wr5":50,"l1_wr6":50,"l1_wr7":50,"l1_wr8":50,"l1_wl1":0,"l1_wl2":0,"l1_wl3":0,"l1_wl4":0,"l1_wl5":0,"l1_wl6":0,"l1_wl7":0,"l1_wl8":0,"l1_ws":1,"l1_we":1,"l1_pr1":99,"l1_pr2":50,"l1_pr3":50,"l1_pr4":50,"l1_pr5":50,"l1_pr6":50,"l1_pr7":50,"l1_pr8":50,"l1_pl1":0,"l1_pl2":0,"l1_pl3":0,"l1_pl4":0,"l1_pl5":0,"l1_pl6":0,"l1_pl7":0,"l1_pl8":0,"l1_ps":1,"l1_pe":1,"l2_wa":6,"l2_wb":0,"l2_dcw":0,"l2_kfw":0,"l2_kfa":0,"l2_velw":0,"l2_vela":50,"l2_pdep":24,"l2_ar1":40,"l2_ar2":50,"l2_ar3":50,"l2_ar4":50,"l2_ar5":50,"l2_ar6":50,"l2_ar7":50,"l2_ar8":50,"l2_al1":99,"l2_al2":0,"l2_al3":0,"l2_al4":0,"l2_al5":0,"l2_al6":0,"l2_al7":0,"l2_al8":0,"l2_as":1,"l2_ae":2,"l2_wr1":30,"l2_wr2":40,"l2_wr3":50,"l2_wr4":50,"l2_wr5":50,"l2_wr6":50,"l2_wr7":50,"l2_wr8":50,"l2_wl1":99,"l2_wl2":0,"l2_wl3":0,"l2_wl4":0,"l2_wl5":0,"l2_wl6":0,"l2_wl7":0,"l2_wl8":0,"l2_ws":1,"l2_we":2,"l2_pr1":28,"l2_pr2":50,"l2_pr3":50,"l2_pr4":50,"l2_pr5":50,"l2_pr6":50,"l2_pr7":50,"l2_pr8":50,"l2_pl1":99,"l2_pl2":0,"l2_pl3":0,"l2_pl4":0,"l2_pl5":0,"l2_pl6":0,"l2_pl7":0,"l2_pl8":0,"l2_ps":1,"l2_pe":2,"lsel":2,"modm":2,"oct":0,"d_oct":0,"d_note":0,"d_fine":0,"vib_wave":0,"vib_delay":0,"vib_rate":50,"vib_depth":0,"chr":50,"wdest":0,"vmode":1,"pvoices":8,"legato":1,"hold":0,"glide":0,"bendv":2,"hq":1,"vol":44.88,"tune":0}}]}];
var SOUND_KEYS = ["l1_wa","l1_wb","l1_dcw","l1_kfw","l1_kfa","l1_velw","l1_vela","l1_pdep","l1_ar1","l1_ar2","l1_ar3","l1_ar4","l1_ar5","l1_ar6","l1_ar7","l1_ar8","l1_al1","l1_al2","l1_al3","l1_al4","l1_al5","l1_al6","l1_al7","l1_al8","l1_as","l1_ae","l1_wr1","l1_wr2","l1_wr3","l1_wr4","l1_wr5","l1_wr6","l1_wr7","l1_wr8","l1_wl1","l1_wl2","l1_wl3","l1_wl4","l1_wl5","l1_wl6","l1_wl7","l1_wl8","l1_ws","l1_we","l1_pr1","l1_pr2","l1_pr3","l1_pr4","l1_pr5","l1_pr6","l1_pr7","l1_pr8","l1_pl1","l1_pl2","l1_pl3","l1_pl4","l1_pl5","l1_pl6","l1_pl7","l1_pl8","l1_ps","l1_pe","l2_wa","l2_wb","l2_dcw","l2_kfw","l2_kfa","l2_velw","l2_vela","l2_pdep","l2_ar1","l2_ar2","l2_ar3","l2_ar4","l2_ar5","l2_ar6","l2_ar7","l2_ar8","l2_al1","l2_al2","l2_al3","l2_al4","l2_al5","l2_al6","l2_al7","l2_al8","l2_as","l2_ae","l2_wr1","l2_wr2","l2_wr3","l2_wr4","l2_wr5","l2_wr6","l2_wr7","l2_wr8","l2_wl1","l2_wl2","l2_wl3","l2_wl4","l2_wl5","l2_wl6","l2_wl7","l2_wl8","l2_ws","l2_we","l2_pr1","l2_pr2","l2_pr3","l2_pr4","l2_pr5","l2_pr6","l2_pr7","l2_pr8","l2_pl1","l2_pl2","l2_pl3","l2_pl4","l2_pl5","l2_pl6","l2_pl7","l2_pl8","l2_ps","l2_pe","lsel","modm","oct","d_oct","d_note","d_fine","vib_wave","vib_delay","vib_rate","vib_depth","chr","wdest","vmode","pvoices","legato","hold","glide","bendv","hq","vol","tune"];
var PRODUCT = 'STS-CZ1', ON_ACCENT = [0.12, 0.02, 0.09];

//
// The STS family look, shared by the devices' faces (v8ui): colours, type, rounded panels, glow strokes, knobs,
// pills, segmented switches, number fields, icon buttons, selectors, the STS mark and wordmark. The device's own
// script defines what these read: R (hit regions), hover, drag, shown / vals / spec (parameter values), fmt()
// (value text), noteFlash, spin, VERSION, STS_MARK.

var LIME = [0.79, 1.0, 0.32], PINK = [1.0, 0.34, 0.56], CYAN = [0.32, 0.84, 1.0], BLUE = [0.47, 0.6, 1.0], AMBER = [1.0, 0.74, 0.32];
var ORANGE = [1.0, 0.56, 0.2], RED = [1.0, 0.38, 0.33], VIOLET = [0.66, 0.5, 1.0];
// each STS device has its own colour (STS-ACID lime): ACCENT, and the gradients of its mark and wordmark
var ACCENT = LIME, MARK_A = LIME, MARK_B = CYAN, WORD_B = [0.45, 1, 0.8];
var INK = [0.92, 0.93, 0.95], DIM = [0.52, 0.54, 0.6], FAINT = [0.33, 0.35, 0.4];
var F_BOLD = 'Ableton Sans Bold', F_MED = 'Ableton Sans Medium', F_LIGHT = 'Ableton Sans Light';
var g = mgraphics;
// where the face runs: 'live' (the Max for Live device) or 'plugin' (the VST3/CLAP build defines HOST_KIND before this file)
var HOST = typeof HOST_KIND !== 'undefined' ? HOST_KIND : 'live';
function rgba(c, a) { g.set_source_rgba(c[0], c[1], c[2], a === undefined ? 1 : a); }
function mix(c, d, t) { return [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t, c[2] + (d[2] - c[2]) * t]; }
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.new_path(); g.move_to(x + r, y); g.line_to(x + w - r, y); g.arc(x + w - r, y + r, r, -Math.PI / 2, 0); g.line_to(x + w, y + h - r);
  g.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); g.line_to(x + r, y + h); g.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); g.line_to(x, y + r);
  g.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI); g.close_path();
}
function vgrad(y0, y1, stops) { var p = g.pattern_create_linear(0, y0, 0, y1); stops.forEach(function (s) { p.add_color_stop_rgba(s[0], s[1][0], s[1][1], s[1][2], s[2]); }); g.set_source(p); }
function font(f, size) { g.select_font_face(f); g.set_font_size(size); }
/** text with letter spacing; align 0 left, 0.5 centre, 1 right; returns the width */
function text(str, x, y, f, size, col, a, align, track) {
  font(f, size); track = track || 0; str = '' + str;
  var w = 0, ws = []; for (var i = 0; i < str.length; i++) { var cw = g.text_measure(str[i])[0]; ws.push(cw); w += cw; } w += track * Math.max(0, str.length - 1);
  var cx = x - w * (align || 0);
  if (col) rgba(col, a);
  if (!track) { g.move_to(cx, y); g.show_text(str); return w; }
  for (var k = 0; k < str.length; k++) { g.move_to(cx, y); g.show_text(str[k]); cx += ws[k] + track; }
  return w;
}
/** stroke the current path as a soft glow + core */
function glowStroke(col, a, width) {
  g.set_line_cap('round');
  rgba(col, 0.06 * a); g.set_line_width(width * 5); g.stroke_preserve();
  rgba(col, 0.14 * a); g.set_line_width(width * 2.6); g.stroke_preserve();
  rgba(col, a); g.set_line_width(width); g.stroke();
}
/** a section of the face: no card around it (v2, flat) — an open zone with a hairline on its left */
function panel(x, y, w, h) {
  if (x > 12) { g.new_path(); g.move_to(x - 3.5, y + 10); g.line_to(x - 3.5, y + h - 10); rgba([1, 1, 1], 0.07); g.set_line_width(1); g.stroke(); }
}
/** a section with its name: a small accent dot and the label, nothing boxed */
function stsSection(x, w, name, col) {
  panel(x, 6, w, 157);
  if (name) { g.new_path(); g.arc(x + 12.5, 17, 1.8, 0, 2 * Math.PI); rgba(col || ACCENT, 0.9); g.fill(); text(name, x + 19, 20, F_BOLD, 7.5, DIM, 1, 0, 1.6); }
}
/** an LED (a lamp with a soft halo when lit) */
function stsLed(cx, cy, on, col) {
  if (on) { var h = g.pattern_create_radial(cx, cy, 0, cx, cy, 7); h.add_color_stop_rgba(0, col[0], col[1], col[2], 0.45); h.add_color_stop_rgba(1, col[0], col[1], col[2], 0); g.set_source(h); g.new_path(); g.arc(cx, cy, 7, 0, 2 * Math.PI); g.fill(); }
  g.new_path(); g.arc(cx, cy, 2.6, 0, 2 * Math.PI); rgba(on ? mix(col, [1, 1, 1], 0.3) : [0.2, 0.21, 0.23], 1); g.fill();
}
/** a flat key: a soft fill, tinted when on (no outline) */
function stsKey(x, y, w, h, on, col, hot) {
  rr(x, y, w, h, Math.min(5, h / 2)); if (on) rgba(col, hot ? 0.24 : 0.17); else rgba([1, 1, 1], hot ? 0.09 : 0.05); g.fill();
}
/** a switch with an LED and its label (the family's on / off control) */
function stsLedSwitch(id, x, y, w, label, on, col, key, value) {
  var hot = hover === id, h = 16; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: h });
  stsKey(x, y, w, h, on, col, hot); stsLed(x + 8.5, y + h / 2, on, col);
  if (value) text(value, x + 16 + (w - 20) / 2, y + 11.5, F_MED, 8.5, col, 1, 0.5, 0.2);
  else text(label, x + 16 + (w - 20) / 2, y + 11, F_BOLD, 7.5, on ? INK : DIM, 1, 0.5, 0.8);
}
/** the page tabs: words in a column, the page shown in the accent with a bar beside it (no boxes); the SEQ tab
 *  pulses with the steps while the sequencer runs */
function stsPageTabs(x, w, labels, seqIndex, running, onText) {
  panel(x, 6, w, 157);
  var th = 151 / labels.length;
  for (var i = 0; i < labels.length; i++) {
    var ty = 9 + i * th, sel = page === i, id = 'page:' + i, hot = hover === id;
    R.push({ id: id, kind: 'page', n: i, x: x, y: ty, w: w, h: th });
    if (sel) { rr(x + 1, ty + 5, 2.5, th - 10, 1.25); rgba(ACCENT, 1); g.fill(); rr(x + 5, ty + 2, w - 7, th - 4, 5); rgba(ACCENT, 0.1); g.fill(); }
    var run = i === seqIndex && !sel && running, pl = 0.55 + 0.45 * (seqCur >= 0 ? seqFlash[seqCur] : 0);
    var tc = sel ? ACCENT : run ? ACCENT : hot ? INK : DIM, ta = run ? pl : 1;
    if (th < 36) text(labels[i], x + w / 2 + 2, ty + th / 2 + 2.8, F_BOLD, 7.5, tc, ta, 0.5, 0.4);   // short tabs: the word across
    else { g.save(); g.translate(x + w / 2 + 4.6, ty + th / 2); g.rotate(-Math.PI / 2); text(labels[i], 0, 0, F_BOLD, 7.5, tc, ta, 0.5, 1.4); g.restore(); }
  }
}
/** the sequencer's mode switch — the same control, in the same place (the SEQ header's left end), on every device:
 *  OFF | SEQ (| ARP) */
function stsSeqMode(x, y, k, labels) { segmented('sw:' + k, k, x, y, 34 * labels.length, 16, labels, ACCENT); return x + 34 * labels.length + 4; }
/** the sequencer's clock: FREE (its own tempo) | LIVE (Live's transport; HOST in the plugin), then the tempo field */
function stsSeqSync(x, y, k, live) {
  segmented('sw:' + k, k, x, y, 60, 16, ['FREE', HOST === 'plugin' ? 'HOST' : 'LIVE'], ACCENT);
  field('f:bpm', 'bpm', x + 64, y, 52, 16, live ? 'SYNC' : vals.bpm.toFixed(1), 'BPM', live);
  return x + 120;
}


var A0 = 0.75 * Math.PI, SWEEP = 1.5 * Math.PI;
/** quiet: no label / value text under it (its label is drawn by someone else, e.g. a switch) */
function knob(k, cx, cy, r, label, col, quiet) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), bip = p.min < 0, id = 'k:' + k;
  var hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'knob', k: k, x: cx - r - 6, y: cy - r - 6, w: 2 * r + 12, h: 2 * r + 22 });
  var tr = r + 4.5, a = A0 + t * SWEEP, from = bip ? 1.5 * Math.PI : A0;
  g.set_line_cap('round');
  g.new_path(); g.arc(cx, cy, tr, A0, A0 + SWEEP); rgba([1, 1, 1], hot ? 0.12 : 0.065); g.set_line_width(2.2); g.stroke();
  if (Math.abs(a - from) > 0.01) { g.new_path(); if (a >= from) g.arc(cx, cy, tr, from, a); else g.arc(cx, cy, tr, a, from); glowStroke(col, hot ? 1 : 0.92, 2.2); }
  // body: a flat disc, lit softly from above (v2: no rim, no drop shadow)
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  // pointer
  var ca = Math.cos(a), sa = Math.sin(a);
  g.new_path(); g.move_to(cx + ca * r * 0.32, cy + sa * r * 0.32); g.line_to(cx + ca * r * 0.78, cy + sa * r * 0.78);
  g.set_line_cap('round'); rgba(INK, 0.95); g.set_line_width(r > 16 ? 2.4 : 2); g.stroke();
  // label, or the value while hovered / dragged
  var ly = cy + r + 15;
  if (quiet) return;
  if (hot) text(fmt(k, vals[k]), cx, ly, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function pill(id, x, y, w, h, label, on, col, kind, extra, size) {
  var hot = hover === id; R.push({ id: id, kind: kind || 'button', x: x, y: y, w: w, h: h, extra: extra });
  rr(x, y, w, h, h / 2);
  if (on) { vgrad(y, y + h, [[0, col, 0.95], [1, mix(col, [0, 0, 0], 0.18), 0.95]]); g.fill(); rr(x, y, w, h, h / 2); glowStroke(col, 0.5, 1); }
  else { rgba([1, 1, 1], hot ? 0.1 : 0.055); g.fill(); }
  if (label) text(label, x + w / 2, y + h / 2 + (size || 7.5) * 0.4, F_BOLD, size || 7.5, on ? [0.06, 0.07, 0.05] : (hot ? INK : DIM), 1, 0.5, size ? 0.6 : 1);
}
function segmented(id, k, x, y, w, h, labels, col) {
  var n = labels.length, sw = w / n, pos = shown[k], hot = hover === id;
  R.push({ id: id, kind: 'seg', k: k, x: x, y: y, w: w, h: h, n: n });
  rr(x, y, w, h, h / 2); rgba(hot ? [1, 1, 1] : [0, 0, 0], hot ? 0.07 : 0.3); g.fill();
  var kx = x + 2 + pos * sw; rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); vgrad(y, y + h, [[0, col, 1], [1, mix(col, [0, 0, 0], 0.2), 1]]); g.fill();
  rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); glowStroke(col, 0.35, 1);
  for (var i = 0; i < n; i++) { var on = Math.round(vals[k]) === i; text(labels[i], x + sw * (i + 0.5), y + h / 2 + 3, F_BOLD, 7.5, on ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 1); }
}
function field(id, k, x, y, w, h, value, unit, dim) {
  var hot = hover === id || (drag && drag.id === id); R.push({ id: id, kind: 'field', k: k, x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([0, 0, 0], 0.3); g.fill(); if (hot) { rr(x + 0.5, y + 0.5, w - 1, h - 1, 4); rgba(ACCENT, 0.5); g.set_line_width(1); g.stroke(); }
  var vw = text(value, x + 7, y + h / 2 + 3.5, F_MED, 10, dim ? FAINT : INK, 1, 0, 0);
  text(unit, x + 11 + vw, y + h / 2 + 3, F_BOLD, 7.5, dim ? FAINT : DIM, 1, 0, 1);
}
function iconButton(id, x, y, w, h, draw) {
  var hot = hover === id; R.push({ id: id, kind: 'button', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([1, 1, 1], hot ? 0.1 : 0.045); g.fill();
  rgba(hot ? INK : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); draw(x + w / 2, y + h / 2);
}
function chevron(cx, cy, d, hot) { g.new_path(); g.move_to(cx - d * 2, cy - 3.5); g.line_to(cx + d * 2, cy); g.line_to(cx - d * 2, cy + 3.5); rgba(hot ? ACCENT : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); g.stroke(); }
function arrow(cx, cy, d) { g.new_path(); g.move_to(cx - d * 4, cy); g.line_to(cx + d * 4, cy); g.move_to(cx + d * 1, cy - 3); g.line_to(cx + d * 4, cy); g.line_to(cx + d * 1, cy + 3); g.stroke(); }

var spin = 0;
function stsMark(cx, cy, size, angle) {
  var ca = Math.cos(angle), sa = Math.sin(angle), px = function (u, v) { var X = (u - 0.5) * size, Y = (v - 0.5) * size; return [cx + X * ca - Y * sa, cy + X * sa + Y * ca]; };
  g.new_path();
  for (var i = 0; i < STS_MARK.length; i++) {
    var c = STS_MARK[i], a1, a2, a3;
    if (c[0] === 'M') { a1 = px(c[1], c[2]); g.move_to(a1[0], a1[1]); }
    else if (c[0] === 'L') { a1 = px(c[1], c[2]); g.line_to(a1[0], a1[1]); }
    else if (c[0] === 'C') { a1 = px(c[1], c[2]); a2 = px(c[3], c[4]); a3 = px(c[5], c[6]); g.curve_to(a1[0], a1[1], a2[0], a2[1], a3[0], a3[1]); }
    else g.close_path();
  }
}
function markFill(cx, cy, size) { var p = g.pattern_create_linear(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2); p.add_color_stop_rgba(0, MARK_A[0], MARK_A[1], MARK_A[2], 1); p.add_color_stop_rgba(1, MARK_B[0], MARK_B[1], MARK_B[2], 1); g.set_source(p); }
function logo(x, y, word) {
  var cx = x + 11, cy = y + 11.5, size = 22.5;
  R.push({ id: 'logo', kind: 'button', x: x - 4, y: y - 4, w: 138, h: 28 });
  if (noteFlash > 0.02) { stsMark(cx, cy, size * (1.06 + 0.12 * (1 - noteFlash)), spin); rgba(ACCENT, 0.3 * noteFlash); g.fill(); }
  stsMark(cx, cy, size, spin); markFill(cx, cy, size); g.fill();
  // wordmark
  var tx = x + 28, by = y + 17.5;
  var w1 = text('STS', tx, by, F_LIGHT, 15, INK, 0.95, 0, 1.2);
  rr(tx + w1 + 2.5, by - 6.2, 5, 2.2, 1.1); rgba(ACCENT, 0.9); g.fill();
  var ax = tx + w1 + 10, lg = g.pattern_create_linear(ax, 0, ax + 44, 0); lg.add_color_stop_rgba(0, ACCENT[0], ACCENT[1], ACCENT[2], 1); lg.add_color_stop_rgba(1, WORD_B[0], WORD_B[1], WORD_B[2], 1);
  rgba(ACCENT, 0.08 + 0.3 * noteFlash); [[-0.7, 0], [0.7, 0], [0, -0.7], [0, 0.7]].forEach(function (d) { text(word, ax + d[0], by + d[1], F_BOLD, 15, null, 1, 0, 1.4); });
  g.set_source(lg); var wA = text(word, ax, by, F_BOLD, 15, null, 1, 0, 1.4);
  text('v' + VERSION.split('.').slice(0, 2).join('.'), ax + wA + 5, by - 0.5, F_BOLD, 7.5, DIM, 1, 0, 0.6);
}
function fit(t, maxw, f, size, track) {
  font(f, size); var wOf = function (q) { return g.text_measure(q)[0] + track * Math.max(0, q.length - 1); };
  if (wOf(t) <= maxw) return t; while (t.length > 1 && wOf(t + '…') > maxw) t = t.slice(0, -1); return t + '…';
}
// the browser, over the display: bank tabs, a two-column list, actions
function selector(id, x, y, w, h, label, col) {
  var hot = hover === id + ':prev' || hover === id + ':next' || hover === id;
  R.push({ id: id + ':prev', kind: 'gsel', key: id, d: -1, x: x, y: y, w: 18, h: h }, { id: id + ':next', kind: 'gsel', key: id, d: 1, x: x + w - 18, y: y, w: 18, h: h }, { id: id, kind: 'gsel', key: id, d: 1, x: x + 18, y: y, w: w - 36, h: h });
  rr(x, y, w, h, h / 2); rgba(hot ? col : [0, 0, 0], hot ? 0.12 : 0.3); g.fill();
  chevron(x + 10, y + h / 2, -1, hover === id + ':prev'); chevron(x + w - 10, y + h / 2, 1, hover === id + ':next');
  text(fit(label, w - 34, F_BOLD, h < 18 ? 7.5 : 8, 0.9), x + w / 2, y + h / 2 + 3, F_BOLD, h < 18 ? 7.5 : 8, col, 1, 0.5, 0.9);
}
function hz(f) { return f >= 1000 ? (f / 1000).toFixed(f >= 10000 ? 1 : 2) + ' kHz' : Math.round(f) + ' Hz'; }
function noteName(n) { n = Math.round(n); return NAMES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 2); }

//
// STS-CZ1 — reading voice dumps of the classic 1980s phase-distortion synths (.syx files the player owns) into
// presets. Written from the publicly documented MIDI format: each voice is 128 bytes sent as 256 nibbles (low nibble
// first) inside a system-exclusive message; a file may hold one voice or a whole bank (several messages).
//
//   0 line select (bits 0-1: 1, 2, 1+1', 1+2) and octave (bits 2-3: 0, +1, −1)   1 detune sign   2 fine   3 octave·12 + note
//   4 vibrato wave (08 / 04 / 20 / 02)   5, 8, 11 vibrato delay, rate, depth (first byte of three = the 0 … 99 value)
//   14-15 line 1 waveforms + modulation   16 / 18 line 1 DCA / DCW key follow (first byte = 0 … 9)
//   20 DCA1 end · 21-36 its 8 × (rate, level)   37 DCW1 end · 38-53   54 DCO1 end · 55-70
//   71-72 line 2 waveforms   73 / 75 its key follows   77 DCA2 end · 78-93   94 DCW2 end · 95-110   111 DCO2 end · 112-127
// Rates: bit 7 = "this step falls" (ignored: our steps know where they go). Levels: bit 7 = the SUSTAIN step.
// Each kind of envelope scales its bytes its own way (DCA rate 119·r/99, DCW rate 119·r/99 + 8, DCO rate 127·r/99;
// DCA / DCW level 127·l/99; DCO level 0 … 63 straight, 64 … 99 → bytes 0x44 …): the reader takes the panel value
// whose encoding is nearest the byte.
// The reader is ES5 so the same file runs in the v8ui (Max) and in Node's tests.

var CZSYX = (function () {
  function nearest(b, enc) { var best = 0, bd = 1e9; for (var v = 0; v <= 99; v++) { var d = Math.abs(enc(v) - b); if (d < bd) { bd = d; best = v; } } return best; }
  var RATE = { a: function (r) { return Math.floor(119 * r / 99); }, w: function (r) { return Math.floor(119 * r / 99) + 8; }, p: function (r) { return Math.floor(127 * r / 99); } };
  var LEVEL = { a: function (l) { return Math.floor(127 * l / 99); }, w: function (l) { return Math.floor(127 * l / 99); }, p: function (l) { return l < 64 ? l : l + 4; } };
  var WAVE_CODE = { 0: 0, 1: 1, 2: 2, 4: 3, 5: 4 };            // 3-bit codes → saw, square, pulse, double sine, saw-pulse; 6 = resonant
  var VIB = { 8: 0, 4: 1, 32: 2, 2: 3 };
  function wave(code, reso) { if (code === 6) return 5 + Math.max(0, Math.min(2, reso - 1)); return WAVE_CODE[code] !== undefined ? WAVE_CODE[code] : 0; }
  /** two waveform bytes → [A (0 … 7), B (0 = none, 1 … 8), modulation (0 none, 1 ring, 2 noise)] */
  function waves(b0, b1) {
    var reso = (b1 >> 6) & 3, a = wave((b0 >> 5) & 7, reso), b = (b0 & 2) ? 1 + wave((b0 >> 2) & 7, reso) : 0, m = (b1 >> 3) & 7;
    return [a, b, m === 4 ? 1 : m === 3 ? 2 : 0];
  }
  function envelope(d, off, endOff, t, out, key) {
    var sus = 0;
    for (var s = 0; s < 8; s++) {
      var rb = d[off + 2 * s] & 0x7f, lb = d[off + 2 * s + 1];
      if (lb & 0x80) sus = s + 1;
      out[key + 'r' + (s + 1)] = nearest(rb, RATE[t]); out[key + 'l' + (s + 1)] = nearest(lb & 0x7f, LEVEL[t]);
    }
    out[key + 'e'] = (d[endOff] & 7) + 1; out[key + 's'] = sus > out[key + 'e'] ? 0 : sus;
  }
  /** one voice (128 bytes) → a sound in the device's parameter units */
  function voice(d) {
    var s = {}, ls = d[0] & 3, oc = (d[0] >> 2) & 3;
    s.lsel = [0, 1, 3, 2][ls]; s.oct = oc === 1 ? 1 : oc === 2 ? -1 : 0;
    var sign = d[1] & 1 ? -1 : 1, fine = d[2] - (d[2] >> 4), on = d[3];
    s.d_fine = sign * Math.min(60, fine); s.d_oct = sign * Math.min(3, Math.floor(on / 12)); s.d_note = sign * (on % 12);
    s.vib_wave = VIB[d[4]] !== undefined ? VIB[d[4]] : 0; s.vib_delay = Math.min(99, d[5]); s.vib_rate = Math.min(99, d[8]); s.vib_depth = Math.min(99, d[11]);
    var w1 = waves(d[14], d[15]), w2 = waves(d[71], d[72]);
    s.l1_wa = w1[0]; s.l1_wb = w1[1]; s.modm = w1[2]; s.l2_wa = w2[0]; s.l2_wb = w2[1];
    s.l1_kfa = Math.min(9, d[16]); s.l1_kfw = Math.min(9, d[18]); s.l2_kfa = Math.min(9, d[73]); s.l2_kfw = Math.min(9, d[75]);
    envelope(d, 21, 20, 'a', s, 'l1_a'); envelope(d, 38, 37, 'w', s, 'l1_w'); envelope(d, 55, 54, 'p', s, 'l1_p');
    envelope(d, 78, 77, 'a', s, 'l2_a'); envelope(d, 95, 94, 'w', s, 'l2_w'); envelope(d, 112, 111, 'p', s, 'l2_p');
    // the hardware has no DCW knob and no velocity: the knob sits at 0 and the envelopes do the work
    s.l1_dcw = 0; s.l2_dcw = 0; s.l1_velw = 0; s.l2_velw = 0; s.l1_vela = 0; s.l2_vela = 0;
    return s;
  }
  /** every voice in a file's bytes: each system-exclusive message holding 256 nibbles (low first) gives one */
  function parse(bytes) {
    var out = [], i = 0, n = bytes.length;
    while (i < n) {
      if (bytes[i] !== 0xf0) { i++; continue; }
      var j = i + 1; while (j < n && bytes[j] !== 0xf7) j++;
      // the run of nibbles: the last 256 bytes below 0x10 before F7
      var end = j, k = end; while (k > i && bytes[k - 1] < 0x10) k--;
      if (end - k >= 256 && bytes[i + 1] === 0x44) {
        var st = end - 256, d = [];
        for (var q = 0; q < 128; q++) d.push((bytes[st + 2 * q] & 15) | ((bytes[st + 2 * q + 1] & 15) << 4));
        out.push(voice(d));
      }
      i = j + 1;
    }
    return out;
  }
  return { parse: parse, voice: voice };
})();

//
// STS-CZ1 — the keyboard brain: which voice plays which key.
//   MONO   one voice, the last key (SOLO). With LEGATO on, a key played while another is held only
//          moves the pitch (the envelope goes on, GLIDE slides); letting go returns to the last key still held the
//          same way. With LEGATO off every key strikes again.
//   POLY   POLY VOICES (2 … 8) in turn: a key held again takes its own voice, else the voice let go the longest ago.
//   HOLD keeps the released keys sounding until it is switched off.
// io: { get(k) → the parameter's value, write(i, [note, vel, gate, 0]) (no new attack), trigger(i, […]) (a new
// attack), active(i) → the voice still sounds, set(name, v) → an engine parameter }
function czBrain(io) {
  var NV = 8, clock = 0, V = [], held = [], phys = {}, i;
  for (i = 0; i < NV; i++) V.push({ note: -1, vel: 0, gate: 0, at: 0, off: 0 });
  function poly() { return Math.round(io.get('vmode')) === 1; }
  function nvo() { return poly() ? Math.max(2, Math.min(NV, Math.round(io.get('pvoices')))) : 1; }
  function put(v, attack) { var x = V[v], row = [x.note < 0 ? 60 : x.note, x.vel, x.gate, 0]; if (attack) io.trigger(v, row); else io.write(v, row); }
  function start(v, note, vel) { V[v].note = note; V[v].vel = vel; V[v].gate = 1; V[v].at = ++clock; put(v, true); }
  function stop(v) { if (V[v].gate) { V[v].gate = 0; V[v].off = ++clock; put(v, false); } }
  /** the engine's share: how many voice rows run */
  function mode() { io.set('voices', nvo()); }
  function mono(k, strike) {
    if (!k) { stop(0); return; }
    if (!strike && V[0].gate && io.get('legato') > 0.5) { V[0].note = k.n; put(0, false); } else start(0, k.n, k.v);
  }
  function oldestHeld(n) { var v = 0, j; for (j = 1; j < n; j++) if (V[j].at < V[v].at) v = j; return v; }
  function polyOn(note, vel) {
    var n = nvo(), v = -1, j;
    for (j = 0; j < n && v < 0; j++) if (V[j].note === note && (V[j].gate || io.active(j))) v = j;   // the same key again
    if (v < 0) { for (j = 0; j < n; j++) if (!V[j].gate && (v < 0 || V[j].off < V[v].off)) v = j; } // the voice let go the longest ago
    if (v < 0) v = oldestHeld(n);
    start(v, note, vel);
  }
  function polyOff(note) { for (var j = 0; j < NV; j++) if (V[j].gate && V[j].note === note) stop(j); }
  function down(note, vel) {
    held = held.filter(function (k) { return k.n !== note; }); held.push({ n: note, v: vel });
    if (poly()) polyOn(note, vel); else mono(held[held.length - 1], held.length < 2);
  }
  function up(note) {
    var sounding = V[0].gate ? V[0].note : -1;
    held = held.filter(function (k) { return k.n !== note; });
    if (poly()) polyOff(note);
    else if (!held.length) mono(null, false);
    else if (sounding === note) mono(held[held.length - 1], false);   // the sounding key let go: back to the last one held
  }
  return {
    voices: V,
    noteOn: function (n, vel) { phys[n] = 1; down(n, vel); },
    noteOff: function (n) { if (!phys[n]) return; delete phys[n]; if (io.get('hold') > 0.5) return; up(n); },
    /** HOLD switched off: let go of every key no finger is on */
    holdChanged: function () { if (io.get('hold') > 0.5) return; held.slice().forEach(function (k) { if (!phys[k.n]) up(k.n); }); },
    /** a change of voice mode or count: everything off, the engine's share refreshed */
    reset: function () { held = []; phys = {}; for (var j = 0; j < NV; j++) stop(j); mode(); },
    allOff: function () { held = []; phys = {}; for (var j = 0; j < NV; j++) stop(j); },
    refresh: mode,
  };
}

//
// STS-CZ1 — the whole device face + brain (one embedded v8ui), drawn with the STS kit. Adapted from
// STS-259's.
// Injected by the build: VERSION, STS_MARK, Q (the engine's layout), PARAMS, KW (the waveforms' map tables), CZSYX.
// The Live parameters stay as hidden live.* objects; this script draws every control, edits them through those
// objects, forwards them to gen~ (value × scale + off), plays MIDI through the keyboard brain (MONO,
// POLY, HOLD), writes the voice table and animates the display from the engine's meter buffer.
// The display: the output as it plays, and the shown line's phase map with the waveform it makes at the DCW the lead
// voice is playing (the map bends and the wave sharpens as the DCW envelope moves).
//
// Messages in:  bufnames <meter> <voice table> <pattern> · tplay <0/1> · midinote <pitch> <velocity> · bend <value> · cc <number> <value>
//               loadsyx <path>
// Messages out: outlet 0 <gen param> <value> (to gen~) · outlet 1 (the preset and .syx dialogs)

inlets = 1;
outlets = 2;
var PATCHER = this.patcher;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;

// STS-CZ1's colours in the family: magenta (its accent), black (the second colour), a pale orchid and a cool silver
var MAGENTA = [1.0, 0.24, 0.72], ORCHID = [1.0, 0.72, 0.92], SILVER = [0.82, 0.82, 0.88], SCR_BG = [0.04, 0.012, 0.035];
var ICE = ORCHID, SKY = SILVER;   // the names the shared pages draw with
ACCENT = MAGENTA; MARK_A = MAGENTA; MARK_B = ORCHID; WORD_B = [1, 0.62, 0.86];
var PRODUCT = PRODUCT || 'STS-CZ1';

// ==== brain =============================================================================================
var vals = {}, spec = {}, buf = { meter: null, vt: null, pat: null }, listeners = [];
var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
PARAMS.forEach(function (p) { vals[p.k] = p.init; spec[p.k] = p; });
var B = czBrain({
  get: function (k) { return vals[k]; },
  set: function (k, v) { outlet(0, k, v); },
  active: function (i) { if (!buf.meter) return false; var e = buf.meter.peek(1, Q.M_VOICE + i * Q.M_VSTRIDE, 2); if (!Array.isArray(e)) e = [e, 0]; return e[0] > 0.00001 || e[1] > 0.00001; },
  write: function (i, r) { if (buf.vt) { buf.vt.poke(1, i * Q.VT_STRIDE, [r[0], r[1], r[2]]); buf.vt.poke(1, i * Q.VT_STRIDE + 4, r[3]); } },
  trigger: function (i, r) { if (buf.vt) { var t = buf.vt.peek(1, i * Q.VT_STRIDE + 3, 1); t = Array.isArray(t) ? t[0] : t; buf.vt.poke(1, i * Q.VT_STRIDE, [r[0], r[1], r[2], (t | 0) + 1, r[3]]); } noteFlash = 1; },
});
function bufnames(m, v, pt) {
  buf.meter = new Buffer(m); outlet(0, 'meter', m);
  buf.vt = new Buffer(v); outlet(0, 'vtab', v);
  for (var i = 0; i < Q.VOICES; i++) buf.vt.poke(1, i * Q.VT_STRIDE, [60, 0, 0, 0, 0]);
  if (pt) { buf.pat = new Buffer(pt); outlet(0, 'pat', pt); }
  attach(); PARAMS.forEach(function (q) { forward(q); }); B.reset(); writePattern(); writeArp(); seqVoices(); startPresets();
  mgraphics.redraw();
}
function changed(k) {
  if (k === 'vmode' || k === 'pvoices') B.reset();
  else if (k === 'hold') B.holdChanged();
  seqParam(k);
}
function attach() {
  if (listeners.length) return;
  PARAMS.forEach(function (p) { listen('g_' + p.k, function (v) { var was = vals[p.k]; vals[p.k] = v; forward(p); if (was !== v) changed(p.k); dirty = true; }); });
  attachSteps();
}
function listen(name, fn) {
  var obj = PATCHER ? PATCHER.getnamed(name) : null; if (!obj) return;
  listeners.push(new MaxobjListener(obj, function (d) { fn(Array.isArray(d.value) ? d.value[0] : d.value); }));
  var v = obj.getvalueof(); fn(Array.isArray(v) ? v[0] : v);
}
function forward(p) { if (!p.gen) return; var v = vals[p.k]; outlet(0, p.gen, v * (p.scale === undefined ? 1 : p.scale) + (p.off || 0)); }
/** set a Live parameter (through its object, so Live records automation and undo) */
function setVal(k, v) {
  var p = spec[k]; v = p.type === 'enum' ? Math.max(0, Math.min(p.e.length - 1, Math.round(v))) : Math.max(p.min, Math.min(p.max, v));
  if (p.unit === 'int' || p.unit === 'note' || p.unit === 'st') v = Math.round(v);
  var obj = PATCHER ? PATCHER.getnamed('g_' + k) : null;
  if (obj) obj.message('float', v); else { var was = vals[k]; vals[k] = v; forward(p); if (was !== v) changed(k); }
  dirty = true;
}
function midinote(n, v) { if (seqMidi(n, v)) { if (v > 0) noteFlash = 1; return; } if (v > 0) B.noteOn(n, v / 127); else B.noteOff(n); }
/** pitch bend: 0..127 (MSB) or 0..16383 → −1..1 (the engine scales it by its range) */
function bend(v) { var c = v > 127 ? (v - 8192) / 8192 : (v - 64) / 64; outlet(0, 'bend', Math.max(-1, Math.min(1, c))); }
var wheelPos = 0;
function cc(n, v) { if (n === 1) { wheelPos = v / 127; outlet(0, 'wheel', wheelPos); dirty = true; } else if (n === 64) { } else if ((n === 123 || n === 120) && v === 0) B.allOff(); }
var liveReady = false;
function liveready() { liveReady = true; }

// ==== .syx: voice dumps the player owns, read into a bank of their own ===================================================
function syxBytes(path) {
  var f = new File(path, 'read'); if (!f.isopen) return null;
  var out = [], chunk; f.position = 0;
  while (f.position < f.eof) { chunk = f.readbytes(Math.min(4096, f.eof - f.position)); if (!chunk || !chunk.length) break; for (var i = 0; i < chunk.length; i++) out.push(chunk[i] & 255); }
  f.close(); return out;
}
/** the sounds of a dump as a bank: SYX · <file name>, presets named after the file and their place in it */
function syxBank(bytes, file) {
  var vs = CZSYX.parse(bytes), name = ('' + file).replace(/^.*[\/\\]/, '').replace(/\.syx$/i, '');
  return { name: 'SYX · ' + name, presets: vs.map(function (s, i) { return cleanPreset({ n: (vs.length > 1 ? name + ' ' + (i + 1) : name), s: s }); }) };
}
function loadsyx() {
  var parts = Array.prototype.slice.call(arguments); if (parts.length && ('' + parts[0]) === 'symbol') parts.shift();
  var path = parts.join(' '); if (!path) return;
  var bytes = null; try { bytes = syxBytes(path); } catch (e) { }
  if (!bytes) { say('could not read that file'); return; }
  var b = syxBank(bytes, path); if (!b.presets.length) { say('no voices in that file'); return; }
  banks.push(b); applyPreset(banks.length - 1, 0); say('loaded ' + b.presets.length + ' voice' + (b.presets.length > 1 ? 's' : '') + ' · ' + b.name);
  if (browse) browse.bank = banks.length - 1; dirty = true;
}

// ==== help ==============================================================================================
var lastInfo = '';
var INFO = {
  wa: 'Waveform A: SAW, SQUARE, PULSE, DOUBLE SINE, SAW-PULSE, or one of the three resonant waves (a formant swept by DCW under a saw, triangle or trapezoid window). At DCW 0 every non-resonant wave is a sine.',
  wb: 'Waveform B: with one chosen, A and B take turns every cycle — the line sounds an octave lower, with both timbres in it.',
  dcw: 'DCW knob: how far the phase is bent before the envelope adds to it (the hardware had only the envelope: leave it at 0 for its way).',
  kfw: 'DCW key follow: up the keyboard the DCW envelope opens less, so high notes do not turn shrill.', kfa: 'DCA key follow: up the keyboard the level envelope runs faster.',
  velw: 'Velocity → DCW: softer notes are darker.', vela: 'Velocity → DCA: softer notes are quieter.', pdep: 'DCO envelope depth: how many semitones its LEVEL 99 bends the pitch up.',
  lsel: 'Line select: line 1, line 2, both, or 1+1\' (line 2 a copy of line 1, detuned: the thick sound).', modm: 'Modulation of line 2 by line 1: RING (metallic, bell-like) or NOISE (its phase shaken: breath, grit).',
  oct: 'Octave of the whole voice.', d_oct: 'Line 2 detune, octaves.', d_note: 'Line 2 detune, semitones.', d_fine: 'Line 2 detune, fine (60 = about a semitone).',
  vib_wave: 'Vibrato wave.', vib_delay: 'Vibrato delay: it fades in after the note starts.', vib_rate: 'Vibrato rate.', vib_depth: 'Vibrato depth.',
  chr: 'Character: the converter\'s grain — coarser steps on quiet tails, a softened top, a 14 kHz roll-off. 0 = clean.', wdest: 'The mod wheel: VIBRATO (depth) or DCW (opens both lines).',
  vmode: 'MONO: one voice, the last key (with LEGATO, keys played over a held one only slide). POLY: up to eight voices.', pvoices: 'How many voices in POLY.',
  legato: 'Legato (MONO): a key played while another is held moves the pitch without a new attack.', hold: 'Keeps the keys sounding after you let go.',
  glide: 'Glide: how long the pitch takes to slide to a new key.', bendv: 'Pitch bend range in semitones.',
  hq: 'Oversampling: 4× keeps the brightest waves clean; 2× uses less CPU.', vol: 'Output level (25 % = 0 dB; 100 % = +24 dB).', tune: 'Master tune, ±1 semitone.',
  r: 'Step RATE: how fast this step moves to its LEVEL (99 = at once). A rate is a speed: a short move finishes sooner.', l: 'Step LEVEL, 0 … 99.',
  s: 'SUSTAIN: the step the envelope waits on while the key is held (OFF: it runs to its END). Letting go jumps to the step after it.', e: 'END: the last step; the envelope stops there.',
};
function infoOf(k) { var m = /^l[12]_(\w+?)(\d)?$/.exec(k); if (m) { var t = m[1]; if (/^[awp][rl]$/.test(t)) return INFO[t[1]]; if (/^[awp][se]$/.test(t)) return INFO[t[1]]; return INFO[t]; } return INFO[k]; }
function setInfo(id) {
  var k = !id ? '' : /^(k|sw|st):/.test(id) ? id.split(':')[1] : '';
  var t = spec[k] ? [spec[k].n, infoOf(k) || ''] : ['STS-CZ1', 'A classic 1980s phase-distortion synth: two lines of a bent sine, each with eight-step envelopes on pitch, waveform and level. Drag knobs and numbers (Shift = fine, double-click = reset).'];
  if (id && id.indexOf('es:') === 0) t = ['Envelope', 'Which of the six envelopes the editor shows: line 1 or 2, DCO (pitch), DCW (waveform) or DCA (level).'];
  if (id === 'b:syx') t = ['Load .syx', 'Reads voice dumps of the classic phase-distortion synths (your own .syx files) into a bank of presets.'];
  var si = seqInfo(id); if (si) t = si; else if (id && (id.indexOf('p:') === 0 || id.indexOf('br:') === 0)) t = BANK_INFO;
  if (t[0] + t[1] === lastInfo) return; lastInfo = t[0] + t[1];
  try { box.message('annotation_name', t[0]); box.message('annotation', t[1]); } catch (e) { }
}

// ==== animation state ====================================================================================
var W = 1706, H = 169, dirty = true, R = [], hover = null, drag = null, about = false, page = 0, envSel = { n: 1, t: 'w' };
var shown = {}; PARAMS.forEach(function (p) { shown[p.k] = p.init; });
var eng = { fs: 48000, active: 0, v: [] }, scope = [], noteFlash = 0, overlay = { text: '', label: '', a: 0 }, dShown = [0, 0];
for (var ev0 = 0; ev0 < 8; ev0++) eng.v.push({ a: [0, 0], d: [0, 0], p: [0, 0], hz: [0, 0], st: [0, 0], w: [0, 0] });
function readEngine() {
  if (!buf.meter) return;
  var h = buf.meter.peek(1, 0, Q.SCOPE); if (!Array.isArray(h)) return;
  for (var i = 0; i < Q.VOICES; i++) { var b = Q.M_VOICE + i * Q.M_VSTRIDE; eng.v[i] = { a: [h[b], h[b + 1]], d: [h[b + 2], h[b + 3]], p: [h[b + 4], h[b + 5]], hz: [h[b + 6], h[b + 11]], st: [h[b + 7], h[b + 8]], w: [h[b + 9], h[b + 10]] }; }
  readSeq(h);
  eng.fs = h[Q.M_FS] || 48000; eng.active = h[Q.M_ACTIVE];
  var raw = buf.meter.peek(1, Q.SCOPE, Q.SCOPE_LEN);
  if (Array.isArray(raw)) { var pos = h[Q.M_SCPOS] | 0; scope = []; for (var j = 0; j < Q.SCOPE_LEN; j++) scope.push(raw[(pos + 1 + j) % Q.SCOPE_LEN]); }
}
/** the loudest voice (the display follows it) */
function vlevel(e) { return Math.max(e.a[0], e.a[1]); }
function leadVoice() { var b = -1; for (var i = 0; i < Q.VOICES; i++) if (vlevel(eng.v[i]) > 0.002 && (b < 0 || vlevel(eng.v[i]) > vlevel(eng.v[b]))) b = i; return b; }
/** which line the display shows: line 2 on its page, else line 1 (or 2 when only line 2 plays) */
function shownLine() { return page === 1 || Math.round(vals.lsel) === 1 ? 2 : (page === 2 ? envSel.n : 1); }
function tick() {
  readEngine();
  var moving = false;
  PARAMS.forEach(function (p) { var d = vals[p.k] - shown[p.k], span = p.type === 'enum' ? 1 : p.max - p.min; if (Math.abs(d) > 1e-3 * span) { shown[p.k] += d * 0.38; moving = true; } else shown[p.k] = vals[p.k]; });
  if (noteFlash > 0.004) { noteFlash *= 0.86; moving = true; } else noteFlash = 0;
  // the DCW the display draws: the lead voice's, or the knob when nothing plays
  var lv = leadVoice();
  for (var n = 0; n < 2; n++) { var tgt = lv >= 0 ? eng.v[lv].d[n] : vals['l' + (n + 1) + '_dcw'] / 100, d2 = tgt - dShown[n]; if (Math.abs(d2) > 0.003) { dShown[n] += d2 * 0.5; moving = true; } else dShown[n] = tgt; }
  if (!drag && overlay.a > 0.004) { overlay.a *= 0.9; moving = true; } else if (!drag) overlay.a = 0;
  if (seqTick()) moving = true;
  if (eng.active > 0 || moving || dirty) { dirty = false; mgraphics.redraw(); }
}
var task = new Task(tick, this); task.interval = 40; task.repeat();

// ==== the waveforms (the engine's maps, drawn) ============================================================
function tab5(d, t) { var x = clamp01(d) * 4, i = Math.min(Math.floor(x), 3), f = x - i; return t[i] + (t[i + 1] - t[i]) * f; }
function pl(p, xs, ys) { for (var i = 1; i < xs.length; i++) if (p <= xs[i]) return xs[i] - xs[i - 1] < 1e-12 ? ys[i] : ys[i - 1] + (ys[i] - ys[i - 1]) * (p - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; }
/** the phase map q(p) of a waveform at bend d (the resonant waves: the window instead) */
function phaseMap(p, sh, d) {
  if (sh === 0) { var u = tab5(d, KW.SAW_U), v = tab5(d, KW.SAW_V); return pl(p, [0, u, v, 1], [0, 0.5, 0.5, 1]); }
  if (sh === 1) { var e = tab5(d, KW.SQ_E), a = tab5(d, KW.SQ_A); return pl(p, [0, 0.5 - e, 0.5, 1 - e, 1], [0, a, 0.5, 0.5 + a, 1]); }
  if (sh === 2) { var u2 = tab5(d, KW.PU_U); return pl(p, [0, u2, 1 - u2, 1], [0, 0.5, 0.5, 1]); }
  if (sh === 3) { var u3 = tab5(d, KW.DB_U), v3 = tab5(d, KW.DB_V); return pl(p, [0, u3, v3, 1], [0, 0.5, 1.5, 2]) / 2; }
  if (sh === 4) { var u4 = tab5(d, KW.SP_U); return pl(p, [0, u4, 1], [0, 0.5, 1]); }
  return sh === 5 ? 1 - p : sh === 6 ? (p < 0.5 ? 2 * p : 2 - 2 * p) : (p < 0.5 ? 1 : 2 - 2 * p);
}
function waveAt(p, sh, d) {
  if (sh < 5) return Math.cos(2 * Math.PI * (sh === 3 ? 2 * phaseMap(p, sh, d) : phaseMap(p, sh, d)));
  var k = 1 + KW.RESO_K * d, w = phaseMap(p, sh, d); return (1 - Math.cos(2 * Math.PI * k * p)) * w - (sh === 7 ? 0.75 : 0.5);
}

// ==== formatting ========================================================================================
function fmt(k, v) {
  var p = spec[k];
  if (p && p.type === 'enum') return p.e[Math.round(v)];
  v = Math.round(v * 100) / 100;
  var m = /^l[12]_([awp])([rlse])\d?$/.exec(k);
  if (m) { if (m[2] === 's') return Math.round(v) ? 'STEP ' + Math.round(v) : 'OFF'; if (m[2] === 'e') return 'STEP ' + Math.round(v); return '' + Math.round(v); }
  if (/_pdep$/.test(k)) return Math.round(v) + ' st';
  if (/_kf[aw]$/.test(k) || /^vib_/.test(k)) return '' + Math.round(v);
  if (k === 'oct' || k === 'd_oct') return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v)) + ' oct';
  if (k === 'd_note') return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v)) + ' st';
  if (k === 'd_fine') return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v)) + ' (' + Math.round(Math.abs(v) * 100 / 60) + ' ct)';
  if (k === 'chr') return v < 0.5 ? 'CLEAN' : '≈ ' + (16 - 6 * v / 100).toFixed(1) + ' bit';
  if (k === 'glide') return v < 0.5 ? 'OFF' : secs(1.5 * (v / 100) * (v / 100));
  if (k === 'bendv') return '±' + Math.round(v) + ' st';
  if (k === 'pvoices') return '' + Math.round(v);
  if (k === 'tune') return (v > 0.5 ? '+' : v < -0.5 ? '−' : '') + Math.abs(Math.round(v)) + ' ct';
  if (k === 'vol') { if (v < 0.5) return '−∞ dB'; var dbv = 40 * Math.log(v / 25) / Math.LN10; return (dbv > 0.05 ? '+' : dbv < -0.05 ? '−' : '') + Math.abs(dbv).toFixed(1) + ' dB'; }
  return Math.round(v) + '%';
}
function secs(t) { return t < 1 ? Math.round(t * 1000) + ' ms' : t.toFixed(t < 10 ? 2 : 1) + ' s'; }
/** a step's full-scale time at RATE r (the engine's law) */
function rateT(r) { return KW.T0 * Math.pow(KW.T99 / KW.T0, r / 99); }

// ==== controls ===========================================================================================
// The family's grid: big knobs on row A, small ones on row B, labels on y 100 and y 156, a hairline between the rows,
// header switches on y 11.
var LABEL_A = 100, LABEL_B = 156, RULE_Y = 108.5, SMALL = 12.5, PX = 364;
function cyA(r) { return LABEL_A - 15 - r; }
function cyB(r) { return LABEL_B - 15 - r; }
function rowRule(x, w) { g.new_path(); g.move_to(x + 14, RULE_Y); g.line_to(x + w - 14, RULE_Y); rgba([1, 1, 1], 0.05); g.set_line_width(1); g.stroke(); }
function sw(k, x, y, w, label, col) { stsLedSwitch('sw:' + k, x, y, w, label, vals[k] > 0.5, col || MAGENTA, k); }
function cap(t, x, y, col) { text(t, x, y, F_BOLD, 7.5, col || DIM, 1, 0.5, 1.2); }
/** a number cell (an envelope's RATE / LEVEL / SUSTAIN / END): drag up and down, double-click resets */
function cell(k, x, y, w, h, col, lit) {
  var id = 'k:' + k, hot = hover === id || (drag && drag.id === id), v = Math.round(vals[k]);
  R.push({ id: id, kind: 'knob', k: k, x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba(lit ? col : [0, 0, 0], lit ? 0.16 : 0.32); g.fill();
  if (hot) { rr(x + 0.5, y + 0.5, w - 1, h - 1, 4); rgba(col, 0.7); g.set_line_width(1); g.stroke(); }
  var s = /[se]$/.test(k) && !/_[awp]r/.test(k) ? (/_[awp]s$/.test(k) ? (v ? '' + v : 'OFF') : '' + v) : '' + v;
  text(s, x + w / 2, y + h / 2 + 3.5, F_MED, 10, hot ? col : INK, 1, 0.5, 0);
}

// ---- LINE 1 / LINE 2: waveforms, DCW, key follow, velocity; the line select (1) or the detune (2) ----------------
var WAVE_LABELS = ['SAW', 'SQR', 'PULSE', 'DBL', 'S-P', 'RES 1', 'RES 2', 'RES 3'];
function linePage(n) {
  var x = PX, w, L = 'l' + n + '_', copy = n === 2 && Math.round(vals.lsel) === 3;
  w = 530; stsSection(x, w, 'WAVEFORM · LINE ' + n, MAGENTA);
  segmented('sw:' + L + 'wa', L + 'wa', x + 14, 40, w - 28, 20, WAVE_LABELS, MAGENTA); cap('A', x + 8, 54, MAGENTA);
  segmented('sw:' + L + 'wb', L + 'wb', x + 14, 82, w - 28, 18, ['OFF'].concat(WAVE_LABELS), ORCHID);
  text('B · ALTERNATES WITH A EVERY CYCLE (AN OCTAVE DOWN)', x + w / 2, 113, F_BOLD, 7.5, vals[L + 'wb'] > 0.5 ? ORCHID : FAINT, 1, 0.5, 0.8);
  waveStrip(x + 14, 122, w - 28, 34, n);
  x += w + 6;
  w = 300; stsSection(x, w, 'DCW · WAVEFORM');
  knob(L + 'dcw', x + 64, cyA(28), 28, 'DCW', MAGENTA); knob(L + 'velw', x + 168, cyA(18), 18, 'VEL › DCW', ORCHID); knob(L + 'kfw', x + 250, cyA(18), 18, 'KEY FOLLOW', SILVER);
  rowRule(x, w); text('THE KNOB ADDS TO THE DCW ENVELOPE (PAGE ENV)', x + w / 2, 136, F_BOLD, 7.5, FAINT, 1, 0.5, 0.6);
  x += w + 6;
  w = 250; stsSection(x, w, 'DCA · DCO');
  knob(L + 'vela', x + 60, cyA(22), 22, 'VEL › DCA', MAGENTA); knob(L + 'kfa', x + 180, cyA(18), 18, 'DCA KEY FOLLOW', SILVER);
  rowRule(x, w); knob(L + 'pdep', x + w / 2, cyB(SMALL), SMALL, 'DCO ENV DEPTH', ORCHID);
  x += w + 6;
  w = 238;
  if (n === 1) {
    stsSection(x, w, 'LINES', MAGENTA);
    segmented('sw:lsel', 'lsel', x + 14, 40, w - 28, 20, ['1', '2', '1+2', "1+1'"], MAGENTA); cap('LINE SELECT', x + w / 2, 74);
    segmented('sw:modm', 'modm', x + 14, 84, w - 28, 18, ['OFF', 'RING', 'NOISE'], ORCHID); cap('LINE 2 MODULATION', x + w / 2, 116);
    knob('oct', x + w / 2, cyB(SMALL), SMALL, 'OCTAVE', SILVER);
  } else {
    stsSection(x, w, 'DETUNE · LINE 2', MAGENTA);
    knob('d_oct', x + 44, cyA(18), 18, 'OCTAVE', MAGENTA); knob('d_note', x + 119, cyA(18), 18, 'NOTE', MAGENTA); knob('d_fine', x + 194, cyA(18), 18, 'FINE', ORCHID);
    rowRule(x, w);
    var ls = Math.round(vals.lsel); text(ls === 1 ? 'LINE 2 ALONE: NO DETUNE' : ls === 0 ? 'LINE 2 IS OFF (LINE SELECT 1)' : copy ? "1+1': LINE 2 = LINE 1, DETUNED" : '1+2: BOTH LINES', x + w / 2, 132, F_BOLD, 7.5, ls > 1.5 ? MAGENTA : FAINT, 1, 0.5, 0.6);
  }
  if (copy) { rr(PX, 30, 1092, 130, 6); rgba([0.04, 0.012, 0.035], 0.6); g.fill(); text("1+1': LINE 2 PLAYS LINE 1'S WAVES AND ENVELOPES — EDIT LINE 1", PX + 546, 96, F_BOLD, 9, ORCHID, 0.95, 0.5, 1.2); }
}
/** the line's waveform at DCW 0 → 1, small, so the choice reads before it is heard */
function waveStrip(x, y, w, h, n) {
  var L = 'l' + n + '_', sh = Math.round(vals[L + 'wa']), cols = 5, cw = w / cols;
  for (var c = 0; c < cols; c++) {
    var d = c / (cols - 1), cx = x + c * cw + 4, ww = cw - 8, lit = Math.abs(dShown[n - 1] - d) < 0.125;
    g.new_path(); for (var i = 0; i <= 48; i++) { var p = i / 48, yy = y + h / 2 - (h / 2 - 3) * Math.max(-1, Math.min(1, waveAt(p, sh, d))); if (i) g.line_to(cx + ww * p, yy); else g.move_to(cx, yy); }
    if (lit) glowStroke(MAGENTA, 0.95, 1.3); else { rgba(MAGENTA, 0.32); g.set_line_width(1); g.stroke(); }
    text('DCW ' + Math.round(d * 99), cx + ww / 2, y + h + 9, F_BOLD, 7.5, lit ? MAGENTA : FAINT, 1, 0.5, 0.6);
  }
}
// ---- ENV: the six eight-step envelopes, one at a time ----------------------------------------------------------
var ENV_T = [['p', 'DCO'], ['w', 'DCW'], ['a', 'DCA']];
function envPage() {
  var x = PX, w = 236, L = 'l' + envSel.n + '_' + envSel.t;
  stsSection(x, w, 'ENVELOPE', MAGENTA);
  [1, 2].forEach(function (n, r) { text('LINE ' + n, x + 16, 52 + r * 30, F_BOLD, 7.5, DIM, 1, 0, 1.2);
    ENV_T.forEach(function (e, c) { pill('es:' + n + ':' + e[0], x + 66 + c * 54, 41 + r * 30, 50, 18, e[1], envSel.n === n && envSel.t === e[0], MAGENTA, 'button'); }); });
  rowRule(x, w);
  text({ p: 'PITCH, UP FROM THE NOTE', w: 'HOW FAR THE PHASE IS BENT', a: 'THE LEVEL' }[envSel.t], x + w / 2, 128, F_BOLD, 7.5, ORCHID, 1, 0.5, 0.8);
  text('A RATE IS A SPEED · 99 = AT ONCE', x + w / 2, 144, F_BOLD, 7.5, FAINT, 1, 0.5, 0.6);
  x += w + 6;
  var gw = 560; stsSection(x, gw, 'LINE ' + envSel.n + ' · ' + { p: 'DCO', w: 'DCW', a: 'DCA' }[envSel.t]);
  envGraph(x + 16, 34, gw - 32, 118, L);
  x += gw + 6;
  var sw2 = 532 - 4; stsSection(x, sw2, 'STEPS');
  var sus = Math.round(vals[L + 's']), end = Math.round(vals[L + 'e']), cw = 44, cx0 = x + 54;
  text('RATE', x + 14, 54, F_BOLD, 7.5, DIM, 1, 0, 1.2); text('LEVEL', x + 14, 80, F_BOLD, 7.5, DIM, 1, 0, 1.2);
  for (var i = 1; i <= 8; i++) {
    var cx = cx0 + (i - 1) * (cw + 4), act = i <= end;
    text('' + i + (i === sus ? ' S' : '') + (i === end ? ' E' : ''), cx + cw / 2, 36, F_BOLD, 7.5, i === sus ? ORCHID : i === end ? MAGENTA : (act ? DIM : FAINT), 1, 0.5, 0.6);
    cell(L + 'r' + i, cx, 42, cw, 18, MAGENTA, act); cell(L + 'l' + i, cx, 68, cw, 18, ORCHID, act);
  }
  rowRule(x, sw2);
  text('SUSTAIN', x + 14, 128, F_BOLD, 7.5, DIM, 1, 0, 1.2); cell(L + 's', x + 76, 116, 52, 20, ORCHID, sus > 0);
  text('END', x + 150, 128, F_BOLD, 7.5, DIM, 1, 0, 1.2); cell(L + 'e', x + 180, 116, 52, 20, MAGENTA, true);
  text('KEY UP → THE STEP AFTER SUSTAIN', x + 250, 129, F_BOLD, 7.5, FAINT, 1, 0, 0.6);
}
/** the envelope as it will move: each step at its fixed speed, time on a square-root scale; the lead voice's step lit */
function envGraph(x, y, w, h, L) {
  var end = Math.round(vals[L + 'e']), sus = Math.round(vals[L + 's']), lv = 0, pts = [[0, 0]], t = 0;
  for (var i = 1; i <= end; i++) { var l = vals[L + 'l' + i] / 99; t += rateT(vals[L + 'r' + i]) * Math.max(Math.abs(l - lv), 0.002) + (i === sus ? 0.6 : 0); pts.push([t, l, i]); lv = l; }
  var sx = function (q) { return Math.sqrt(q); }, tot = Math.max(sx(t), 0.05);
  rr(x, y, w, h, 5); rgba([0, 0, 0], 0.25); g.fill();
  for (var gl = 1; gl < 4; gl++) { g.new_path(); g.move_to(x + 6, y + h - h * gl / 4 + 0.5); g.line_to(x + w - 6, y + h - h * gl / 4 + 0.5); rgba([1, 1, 1], 0.04); g.set_line_width(1); g.stroke(); }
  var X = function (q) { return x + 10 + (w - 20) * sx(q) / tot; }, Y = function (l) { return y + h - 10 - (h - 20) * l; };
  var lead = leadVoice(), cur = -1;
  if (lead >= 0) { var stp = eng.v[lead].st[envSel.n - 1], k = envSel.t === 'a' ? stp % 8 : envSel.t === 'w' ? Math.floor(stp / 8) % 8 : Math.floor(stp / 64) % 8; cur = k + 1; }
  g.new_path(); pts.forEach(function (p, j) { if (j) g.line_to(X(p[0]), Y(p[1])); else g.move_to(X(p[0]), Y(p[1])); }); glowStroke(MAGENTA, 0.95, 1.6);
  pts.forEach(function (p, j) { if (!j) return; var on = p[2] === cur; g.new_path(); g.arc(X(p[0]), Y(p[1]), on ? 4 : 2.6, 0, 2 * Math.PI); rgba(p[2] === sus ? ORCHID : MAGENTA, on ? 1 : 0.75); g.fill();
    text('' + p[2], X(p[0]), Y(p[1]) - 7, F_BOLD, 7.5, p[2] === sus ? ORCHID : DIM, 1, 0.5, 0); });
  if (sus > 0 && sus <= end) { var sp = pts[sus]; g.new_path(); g.move_to(X(sp[0] - 0.6 * 0) + 0.5, y + 6); g.line_to(X(sp[0]) + 0.5, y + h - 6); rgba(ORCHID, 0.25); g.set_line_width(1); g.stroke(); text('SUSTAIN', X(sp[0]) + 4, y + 14, F_BOLD, 7.5, ORCHID, 0.8, 0, 1); }
  text(secs(t), x + w - 8, y + h - 4, F_BOLD, 7.5, FAINT, 1, 1, 0.6);
}
// ---- PLAY: vibrato, voices, glide · bend · wheel, character and output ------------------------------------------
function playPage() {
  var x = PX, w;
  w = 330; stsSection(x, w, 'VIBRATO', MAGENTA);
  segmented('sw:vib_wave', 'vib_wave', x + 14, 40, w - 28, 18, ['TRI', 'SAW UP', 'SAW DN', 'SQR'], MAGENTA);
  knob('vib_delay', x + 60, cyB(18), 18, 'DELAY', SILVER); knob('vib_rate', x + 165, cyB(18), 18, 'RATE', ORCHID); knob('vib_depth', x + 270, cyB(18), 18, 'DEPTH', MAGENTA);
  x += w + 6;
  w = 380; stsSection(x, w, 'VOICES');
  segmented('sw:vmode', 'vmode', x + 14, 52, 160, 18, ['MONO', 'POLY'], MAGENTA); cap('MODE', x + 94, 86);
  knob('pvoices', x + 230, cyA(18), 18, 'POLY VOICES', vals.vmode > 0.5 ? MAGENTA : SILVER); sw('legato', x + 284, 44, 86, 'LEGATO', ORCHID);
  rowRule(x, w); sw('hold', x + 14, 124, 70, 'HOLD');
  for (var i = 0; i < Q.VOICES; i++) { var vx = x + 120 + i * 22; stsLed(vx, 128, vlevel(eng.v[i]) > 0.002, MAGENTA); text('' + (i + 1), vx, 146, F_BOLD, 7.5, FAINT, 1, 0.5, 0); }
  x += w + 6;
  w = 300; stsSection(x, w, 'GLIDE · BEND · WHEEL');
  knob('glide', x + 60, cyA(20), 20, 'GLIDE', MAGENTA); knob('bendv', x + 150, cyA(16), 16, 'BEND', SILVER);
  segmented('sw:wdest', 'wdest', x + 196, 52, 92, 18, ['VIB', 'DCW'], ORCHID); cap('WHEEL', x + 242, 86);
  rowRule(x, w); rr(x + w / 2 - 40, 132, 80, 4, 2); rgba([1, 1, 1], 0.06); g.fill(); if (wheelPos > 0.003) { rr(x + w / 2 - 40, 132, 80 * wheelPos, 4, 2); rgba(ORCHID, 0.8); g.fill(); }
  text(vals.vmode < 0.5 && vals.legato > 0.5 ? 'MONO LEGATO: KEYS OVER A HELD ONE SLIDE' : 'EVERY KEY STRIKES', x + w / 2, 150, F_BOLD, 7.5, FAINT, 1, 0.5, 0.6);
  x += w + 6;
  w = 330 - 6 - 18; stsSection(x, w, 'CHARACTER · OUT', MAGENTA);
  knob('chr', x + 52, cyA(22), 22, 'CHARACTER', ORCHID); knob('vol', x + 150, cyA(22), 22, 'VOLUME', MAGENTA); knob('tune', x + 246, cyA(16), 16, 'TUNE', SILVER);
  rowRule(x, w); segmented('sw:hq', 'hq', x + 14, 124, 90, 16, ['2×', '4×'], ORCHID); cap('OVERSAMPLING', x + 59, 156);
  pill('b:syx', x + 128, 122, w - 142, 20, 'LOAD .SYX', false, MAGENTA, 'button');
}

// ---- the display: the output as it plays, and the shown line's phase map with the waveform it makes -------------
var SX = 16, SY = 31, SW = 304, SH = 132;
function screen() {
  var x = SX, y = SY, w = SW, h = SH, C = MAGENTA;
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.075, 0.02, 0.06], 1], [1, SCR_BG, 1]]); g.fill();
  for (var gy = y + 24; gy < y + h - 4; gy += 6) for (var gx = x + 6; gx < x + w - 4; gx += 6) { g.rectangle(gx, gy, 1, 1); } rgba(C, 0.03); g.fill();
  presetBar(x, y - 2, w);
  // left: the output (about two cycles of the lead voice)
  var lx = x + 10, lw = 128, ly = y + 34, lh = 70, lv = leadVoice();
  g.new_path(); g.move_to(lx, ly + lh / 2 + 0.5); g.line_to(lx + lw, ly + lh / 2 + 0.5); rgba([1, 1, 1], 0.06); g.set_line_width(1); g.stroke();
  if (scope.length && lv >= 0) {
    var per = Math.max(8, Math.min(Q.SCOPE_LEN / 2, eng.fs / Math.max(eng.v[lv].hz[0], 1))), nn = Math.min(Q.SCOPE_LEN, Math.round(per * 2)), st = Q.SCOPE_LEN - nn, pk = 1e-6;
    for (var i = st; i < Q.SCOPE_LEN; i++) pk = Math.max(pk, Math.abs(scope[i]));
    g.new_path(); for (i = st; i < Q.SCOPE_LEN; i++) { var px = lx + lw * (i - st) / nn, py = ly + lh / 2 - (lh / 2 - 3) * scope[i] / pk; if (i === st) g.move_to(px, py); else g.line_to(px, py); } glowStroke(C, 0.95, 1.4);
  }
  text('OUT', lx, y + h - 22, F_BOLD, 7.5, C, 0.7, 0, 1);
  // right: the shown line's phase map (faint) and the waveform it makes (bright), at the DCW being played
  var n = shownLine(), L = 'l' + n + '_', sh = Math.round(vals[(n === 2 && Math.round(vals.lsel) === 3 ? 'l1_' : L) + 'wa']), d = dShown[n - 1];
  var rx = x + 152, rw = w - 210, ry = y + 34, rh = 70;
  g.new_path(); g.move_to(rx, ry + rh / 2 + 0.5); g.line_to(rx + rw, ry + rh / 2 + 0.5); rgba([1, 1, 1], 0.06); g.set_line_width(1); g.stroke();
  g.new_path(); for (var k = 0; k <= 96; k++) { var p = k / 96, q = phaseMap(p, sh, d); if (k) g.line_to(rx + rw * p, ry + rh - rh * q); else g.move_to(rx, ry + rh - rh * q); } rgba(ORCHID, 0.35); g.set_line_width(1); g.stroke();
  g.new_path(); for (k = 0; k <= 160; k++) { var p2 = k / 160, yv = waveAt(p2, sh, d); if (k) g.line_to(rx + rw * p2, ry + rh / 2 - (rh / 2 - 3) * Math.max(-1, Math.min(1, yv))); else g.move_to(rx, ry + rh / 2 - (rh / 2 - 3) * yv); } glowStroke(C, 0.95, 1.5);
  text('LINE ' + n + ' · ' + spec.l1_wa.e[sh].toUpperCase() + ' · DCW ' + Math.round(d * 99), rx, y + h - 22, F_BOLD, 7.5, C, 0.7, 0, 0.8);
  text(lv >= 0 ? noteName(69 + 12 * Math.log(Math.max(eng.v[lv].hz[0], 1) / 440) / Math.LN2) : '—', x + w - 12, y + 46, F_LIGHT, 18, C, lv >= 0 ? 0.95 : 0.35, 1, 0);
  // the lines, their modulation, and the voices
  var ls = Math.round(vals.lsel), mm = Math.round(vals.modm);
  text(['LINE 1', 'LINE 2', '1+2', "1+1'"][ls] + (ls > 1 && mm ? ' · ' + ['', 'RING', 'NOISE'][mm] : ''), x + 12, y + h - 7, F_BOLD, 7.5, C, 0.9, 0, 1);
  for (var vv = 0; vv < Q.VOICES; vv++) { var e = eng.v[vv], bx = x + 150 + vv * 13; rr(bx, y + h - 11, 10, 3, 1.5); rgba(C, 0.08); g.fill(); if (vlevel(e) > 0.003) { rr(bx, y + h - 11, 10 * clamp01(vlevel(e)), 3, 1.5); rgba(C, 0.95); g.fill(); } }
  text(spec.vmode.e[Math.round(vals.vmode)].toUpperCase() + (vals.hold > 0.5 ? ' · HOLD' : ''), x + w - 12, y + h - 7, F_BOLD, 7.5, C, 0.55, 1, 1);
  if (overlay.a > 0.01) {
    font(F_MED, 12); var tw = g.text_measure(overlay.text)[0]; font(F_BOLD, 7.5); var lw2 = g.text_measure(overlay.label)[0] + overlay.label.length * 1.2;
    var ow = Math.max(tw, lw2) + 26, ox = x + (w - ow) / 2, oy = y + h * 0.5 - 10;
    rr(ox, oy, ow, 34, 8); rgba([0.04, 0.01, 0.035], 0.92 * overlay.a); g.fill();
    text(overlay.label, x + w / 2, oy + 12, F_BOLD, 7.5, ORCHID, overlay.a * 0.8, 0.5, 1.2); text(overlay.text, x + w / 2, oy + 27, F_MED, 12, C, overlay.a, 0.5, 0.2);
  }
  if (browse) browser(x, y, w, h);
  if (about) aboutPanel(x, y, w, h);
}
function aboutPanel(x, y, w, h) {
  R.push({ id: 'a:bg', kind: 'about', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.075, 0.02, 0.06], 1], [1, SCR_BG, 1]]); g.fill();
  text('PHASE-DISTORTION SYNTH · v' + VERSION, x + 14, y + 20, F_BOLD, 7.5, ORCHID, 1, 0, 0.8);
  [['LINES', 'two bent sines · 1 · 2 · 1+2 · 1+1\''], ['WAVES', '8 shapes · A/B alternate · DCW bends'], ['ENVELOPES', '8 steps on pitch · waveform · level'],
    ['MOD', 'ring · noise · vibrato · .syx voices'], ['KNOBS', 'drag · Shift fine · double-click reset']].forEach(function (l, i) {
    var ly = y + 40 + i * 14; text(l[0], x + 14, ly, F_BOLD, 7.5, MAGENTA, 0.9, 0, 0.6); text(fit(l[1], w - 100, F_MED, 7.5, 0), x + 92, ly, F_MED, 7.5, INK, 0.85, 0, 0); });
  text(fit('© 2026 STEREOTAPE SYNDICATE · STS LABS', w - 20, F_BOLD, 7.5, 0.3), x + w / 2, y + h - 8, F_BOLD, 7.5, FAINT, 1, 0.5, 0.3);
}
function section(x, w, name) { stsSection(x, w, name); }
function paint() {
  R = []; W = mgraphics.size[0]; H = mgraphics.size[1];
  vgrad(0, H, [[0, [0.09, 0.075, 0.09], 1], [1, [0.05, 0.043, 0.052], 1]]); g.rectangle(0, 0, W, H); g.fill();
  logo(16, 7, 'CZ1'); screen(); pageTabs(328, 30);
  if (page === 0) linePage(1); else if (page === 1) linePage(2); else if (page === 2) envPage(); else if (page === 3) playPage();
  else { generatorBox(PX, 196); seqPanel(); patternBrowser(SQX + 6, 32, SQW - 12, 127); }
}

// ==== mouse =============================================================================================
function hit(x, y) { for (var i = R.length - 1; i >= 0; i--) { var r = R[i]; if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r; } return null; }
function regions() { return R; }
function showOverlay(label, value) { overlay.label = label; overlay.text = value; overlay.a = 1; }
function onclick(x, y, but, cmd, shiftKey) {
  var r = hit(x, y); drag = null;
  if (about && (!r || r.kind === 'about')) { about = false; dirty = true; return; }
  if (bankClick(r)) return;
  if (page === 4 && patternClick(r)) return;
  if (!r) return;
  if (r.kind === 'page') { page = r.n; dirty = true; return; }
  if (r.id && r.id.indexOf('es:') === 0) { var q = r.id.split(':'); envSel = { n: +q[1], t: q[2] }; dirty = true; return; }
  if (r.id === 'b:syx') { outlet(1, 'syx'); return; }
  if (seqClick(r, x, y)) return;
  if (r.id === 'logo') about = !about;
  else if (r.kind === 'knob') { drag = { id: r.id, k: r.k, y: y, v: vals[r.k] }; showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, vals[r.k])); }
  else if (r.kind === 'seg') { var sp = spec[r.k], iv = Math.min(r.n - 1, Math.floor(((x - r.x) / r.w) * r.n)); setVal(r.k, sp.type === 'enum' ? iv : sp.min + iv); }
  else if (r.kind === 'toggle') setVal(r.extra, vals[r.extra] > 0.5 ? 0 : 1);
  dirty = true;
}
function ondrag(x, y, but, cmd, shiftKey) {
  if (!drag) return;
  if (!but) { drag = null; dirty = true; return; }
  if (seqDrag(x, y, shiftKey)) return;
  var p = spec[drag.k], v = drag.v + ((drag.y - y) / (shiftKey ? 900 : 150)) * (p.max - p.min);
  setVal(drag.k, v); showOverlay(p.n.toUpperCase(), fmt(drag.k, Math.max(p.min, Math.min(p.max, v))));
}
function ondblclick(x, y) { var r = hit(x, y); if (r && r.kind === 'knob') { setVal(r.k, spec[r.k].init); showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, spec[r.k].init)); drag = null; } }
function onidle(x, y) { var r = hit(x, y), id = r ? r.id : null; if (id !== hover) { hover = id; dirty = true; setInfo(id); } }
function onidleout() { if (hover !== null) { hover = null; dirty = true; } }
function notifydeleted() { task.cancel(); listeners = []; }

//
// The plugins of the line have no sequencer (except STS-ACID, STS-909 and STS-808). Their face is built on the M4L
// device's v8ui code, which keeps its sequencer: the plugin build takes the device's sequencer files out and puts this one
// in their place. It answers the calls the rest of the device's code makes into them — nothing runs, nothing is drawn,
// and every key plays the sound.
var M = typeof M !== 'undefined' && M ? M : Q;   // the family's name for the engine's layout (the device's sequencer file set it)
// SQX / SQW / PX: the sequencer's place on the device's panel (0: nowhere); the SQ80's SQW is its wave ROM, set before: kept
var held = [], seqCur = -1, seqFlash = [], SQX = 0, SQW = typeof SQW !== 'undefined' ? SQW : 0, PX = 0, page = typeof page === 'number' ? page : 0;
function seqMidi() { return false; }      // the keys always play the sound
function seqParam() { }
function seqVoices() { }
function writePattern() { }
function writeArp() { }
function attachSteps() { }
function readSeq() { }
function seqTick() { return false; }      // nothing of the sequencer moves
function seqInfo() { return null; }
function seqClick() { return false; }
function seqDrag() { return false; }
function patternClick() { return false; }
function pageTabs() { }
function generatorBox() { }
function seqPanel() { }
function seqPage() { }
function patternBrowser() { }
function loadSavedPhrase() { }


//
// Presets and banks of the STS family's instruments (STS-MINI, STS-SQ80): the factory banks (built in), User (saved
// by itself next to the device as a .json file) and any bank loaded from a file. A preset is a sound only: the
// sequencer, its pattern and the arpeggiator are never touched. The preset bar sits on top of the display; its name
// opens the browser over it. Concatenated after the device's face. Injected by the build: PRODUCT (the device's
// name: files and messages), ON_ACCENT (text on the accent colour), FACTORY, SOUND_KEYS.

// a factory preset may hold only what differs from Init (the first preset): cleanPreset fills in the rest
var banks = FACTORY.map(function (b) { return { name: b.name, presets: b.presets.map(cleanPreset), factory: true }; });
var userBank = { name: 'User', presets: [], user: true }; banks.push(userBank);
var userLoaded = false, imports = [], curBank = 0, curPreset = 0, presetName = 'Init', snapshot = '', browse = null;
function capture(name) {
  var snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = Math.round(vals[k] * 100) / 100; });
  var o = { n: name, s: snd };
  if (typeof presetExtra === 'function') { var x = presetExtra(); if (x !== undefined && x !== null) o.x = x; }   // what a device keeps beside the knobs (STS-W8: its USER table)
  return o;
}
function stateKey() { var c = capture(''); return SOUND_KEYS.map(function (k) { return Math.round(c.s[k] * 10); }).join(','); }
function applyPreset(b, i) {
  var pr = banks[b].presets[i]; if (!pr) return;
  if (typeof applyPresetExtra === 'function') applyPresetExtra(pr.x);
  SOUND_KEYS.forEach(function (k) { if (pr.s[k] !== undefined) setVal(k, pr.s[k]); });
  curBank = b; curPreset = i; presetName = pr.n; snapshot = stateKey(); dirty = true;
}
function stepPreset(d) {
  var b = curBank, i = curPreset + d;
  while (i < 0 || i >= banks[b].presets.length) {   // walk on into the neighbouring banks
    if (i < 0) { b = (b - 1 + banks.length) % banks.length; i = banks[b].presets.length - 1; }
    else { b = (b + 1) % banks.length; i = 0; }
    if (banks[b].presets.length) break;
  }
  if (banks[b].presets.length) applyPreset(b, Math.max(0, Math.min(banks[b].presets.length - 1, i)));
}
function say(t) { showOverlay('PRESETS', t); }
// files: Max dictionaries read and write JSON
function readJson(path) { var d = new Dict(); d.import_json(path); return JSON.parse(d.stringify()); }
function writeJson(path, o) { var d = new Dict(); d.parse(JSON.stringify(o)); d.export_json(path); }
function bankDir() { var f = PATCHER && PATCHER.filepath ? '' + PATCHER.filepath : ''; var k = Math.max(f.lastIndexOf('/'), f.lastIndexOf('\\')); return k > 0 ? f.slice(0, k + 1) : ''; }
function userPath() { var d = bankDir(); return d ? d + PRODUCT + ' User Bank.json' : ''; }
var BANK_FORMAT = PRODUCT.toLowerCase() + '-bank';   // sts-mini-bank, sts-sq80-bank
function validBank(o) { return o && o.presets && o.presets.length !== undefined; }
function cleanPreset(p) {
  var init = FACTORY[0].presets[0].s, snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = p.s && p.s[k] !== undefined && isFinite(+p.s[k]) ? +p.s[k] : init[k]; });
  var o = { n: '' + (p.n || 'Preset'), s: snd }; if (typeof p.x === 'string') o.x = p.x; if (typeof p.c === 'string' && p.c.length < 24) o.c = p.c;
  return o;
}
function loadUserBank() {
  var path = userPath(); if (!path) return;
  try { var f = new File(path, 'read'); var exists = f.isopen; f.close(); if (!exists) return; } catch (e) { }   // nothing saved yet: no 'file not found' in the Max console
  try { var o = readJson(path); if (validBank(o)) { userBank.presets = o.presets.map(cleanPreset); (o.imports || []).forEach(function (q) { importBank(q, true); }); } } catch (e) { }
}
function saveUserBank() {
  var path = userPath(); if (!path) { say('no folder for the User bank — EXPORT it'); return false; }
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: 'User', presets: userBank.presets, imports: imports }); return true; } catch (e) { say('could not write the User bank'); return false; }
}
function importBank(path, quiet) {
  try {
    var o = readJson(path); if (!validBank(o) || !o.presets.length) { if (!quiet) say('not a ' + PRODUCT + ' bank'); return; }
    var name = '' + (o.name || path.replace(/^.*[\/\\]/, '').replace(/\.json$/i, ''));
    var b = { name: name, presets: o.presets.map(cleanPreset), path: path }, at = -1;
    banks.forEach(function (x, i) { if (x.path === path) at = i; });
    if (at >= 0) banks[at] = b; else banks.push(b);
    if (imports.indexOf(path) < 0) { imports.push(path); if (!quiet) saveUserBank(); }
    if (!quiet) { say('loaded ' + name); if (browse) browse.bank = at >= 0 ? at : banks.length - 1; }
  } catch (e) { if (!quiet) say('could not read that file'); }
}
// the dialogs' answers (from the patch)
function savename() {
  // [dialog] answers "symbol <text>": the word symbol is Max's type tag, not part of the name
  var parts = Array.prototype.slice.call(arguments); if (parts.length && ('' + parts[0]) === 'symbol') parts.shift();
  var name = parts.join(' ').replace(/^\s+|\s+$/g, ''); if (!name) return;
  if (typeof namingPattern !== 'undefined' && namingPattern) { namingPattern = false; savePatternNamed(name); return; }
  var pr = capture(name), at = -1; userBank.presets.forEach(function (p, i) { if (p.n === name) at = i; });
  if (at >= 0) userBank.presets[at] = pr; else { userBank.presets.push(pr); at = userBank.presets.length - 1; }
  var ub = banks.indexOf(userBank); curBank = ub; curPreset = at; presetName = name; snapshot = stateKey();
  if (saveUserBank()) say('saved to User: ' + name);
  if (browse) browse.bank = ub; dirty = true;
}
function loadbank(path) { importBank('' + path, false); dirty = true; }
function exportbank(path) {
  path = '' + path; if (!/\.json$/i.test(path)) path += '.json';
  var b = banks[browse ? browse.bank : curBank];
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: b.name, presets: b.presets }); say('exported ' + b.name); } catch (e) { say('could not write that file'); }
}
function deletePreset() {
  if (banks[curBank] !== userBank || !userBank.presets[curPreset]) { say('only User presets can be deleted'); return; }
  var n = userBank.presets[curPreset].n; userBank.presets.splice(curPreset, 1); curPreset = Math.max(0, curPreset - 1);
  if (saveUserBank()) say('deleted ' + n);
}
/** after the parameters are attached: the User bank, and whether the set holds Init or its own sound */
function startPresets() {
  if (!userLoaded) { userLoaded = true; loadUserBank(); if (typeof loadUserPatterns === 'function') loadUserPatterns(); }
  snapshot = stateKey(); var init = FACTORY[0].presets[0], same = SOUND_KEYS.every(function (k) { return Math.abs(vals[k] - init.s[k]) < 0.05; });
  presetName = same ? 'Init' : 'Live Set'; if (!same) snapshot = '';
}

// ==== drawing: the bar on the display, the browser over it ======================================================
function presetBar(x, y, w) {
  var by = y + 8, bh = 17, bk = banks[curBank], mod = snapshot && stateKey() !== snapshot, hb = hover === 'p:bank', hn = hover === 'p:name';
  R.push({ id: 'p:bank', kind: 'button', x: x + 8, y: by, w: 56, h: bh }, { id: 'p:prev', kind: 'button', x: x + 66, y: by, w: 16, h: bh },
    { id: 'p:name', kind: 'button', x: x + 82, y: by, w: w - 128, h: bh }, { id: 'p:next', kind: 'button', x: x + w - 46, y: by, w: 16, h: bh }, { id: 'p:save', kind: 'button', x: x + w - 28, y: by, w: 20, h: bh });
  rr(x + 8, by, w - 16, bh, 5); rgba([1, 1, 1], 0.04); g.fill();
  rr(x + 9, by + 1, 54, bh - 2, 4); rgba(browse ? ACCENT : [1, 1, 1], browse ? 0.92 : hb ? 0.12 : 0.07); g.fill();
  text(fit(bk.name.toUpperCase(), 48, F_BOLD, 7.5, 0.6), x + 36, by + 11.5, F_BOLD, 7.5, browse ? ON_ACCENT : DIM, 1, 0.5, 0.6);
  chevron(x + 74, by + 8.5, -1, hover === 'p:prev'); chevron(x + w - 38, by + 8.5, 1, hover === 'p:next');
  text(fit(presetName + (mod ? ' *' : ''), w - 136, F_MED, 9.5, 0), x + 82 + (w - 128) / 2, by + 12, F_MED, 9.5, hn ? ACCENT : INK, 1, 0.5, 0);
  var sx = x + w - 18, sy = by + 8.5, hs = hover === 'p:save'; rgba(hs ? ACCENT : DIM, 1); g.set_line_width(1.2);   // save: a disk
  rr(sx - 4.5, sy - 4.5, 9, 9, 1.5); g.stroke(); g.new_path(); g.rectangle(sx - 2.5, sy - 4.5, 5, 3); g.fill(); g.new_path(); g.rectangle(sx - 2.5, sy + 1, 5, 2.5); g.fill();
}
var PER_PAGE = 10;   // five rows: the page arrows sit under them
function browser(x, y, w, h) {
  var b = banks[browse.bank], ty = y + 30;
  rr(x + 1, y + 28, w - 2, h - 29, 6); rgba([0.025, 0.028, 0.032], 1); g.fill();
  // bank tabs, three at a time
  var first = Math.max(0, Math.min(browse.bank - 1, banks.length - 3));
  R.push({ id: 'br:tabprev', kind: 'button', x: x + 4, y: ty, w: 16, h: 16 }, { id: 'br:tabnext', kind: 'button', x: x + w - 20, y: ty, w: 16, h: 16 });
  if (banks.length > 3) { chevron(x + 12, ty + 8, -1, hover === 'br:tabprev'); chevron(x + w - 12, ty + 8, 1, hover === 'br:tabnext'); }
  for (var t = 0; t < Math.min(3, banks.length); t++) {
    var bi = first + t, tw = (w - 44) / 3, tx = x + 22 + t * tw, sel = bi === browse.bank, id = 'br:tab:' + bi, hot = hover === id;
    R.push({ id: id, kind: 'btab', bank: bi, x: tx, y: ty, w: tw - 3, h: 16 });
    rr(tx, ty, tw - 3, 16, 8); rgba(sel ? ACCENT : [1, 1, 1], sel ? 0.92 : hot ? 0.12 : 0.06); g.fill();
    text(fit(banks[bi].name.toUpperCase(), tw - 10, F_BOLD, 7.5, 0.5), tx + (tw - 3) / 2, ty + 11, F_BOLD, 7.5, sel ? ON_ACCENT : DIM, 1, 0.5, 0.5);
  }
  // the presets, two columns
  var pages = Math.max(1, Math.ceil(b.presets.length / PER_PAGE)); browse.page = Math.min(browse.page, pages - 1);
  var ly = ty + 21;
  if (!b.presets.length) text(b.user ? 'Save a sound with the disk' : 'Empty bank', x + w / 2, ly + 42, F_MED, 9, FAINT, 1, 0.5, 0);
  var onPage = Math.min(PER_PAGE, b.presets.length - browse.page * PER_PAGE), rows = Math.max(1, Math.ceil(onPage / 2));
  for (var k = 0; k < PER_PAGE; k++) {
    var pi = browse.page * PER_PAGE + k, pr = b.presets[pi]; if (!pr) break;
    var col = Math.floor(k / rows), row = k % rows, ix = x + 6 + col * ((w - 12) / 2), iy = ly + row * 13.5, iw = (w - 12) / 2 - 3;
    var cur0 = browse.bank === curBank && pi === curPreset, idp = 'br:p:' + pi, hp = hover === idp;
    R.push({ id: idp, kind: 'preset', bank: browse.bank, i: pi, x: ix, y: iy, w: iw, h: 13 });
    if (cur0 || hp) { rr(ix, iy, iw, 13, 4); rgba(cur0 ? ACCENT : [1, 1, 1], cur0 ? 0.18 : 0.07); g.fill(); }
    text(fit(pr.n, iw - 16, F_MED, 8.5, 0), ix + 6, iy + 9.5, F_MED, 8.5, cur0 ? ACCENT : INK, cur0 ? 1 : 0.88, 0, 0);
  }
  if (pages > 1) {
    var gy0 = y + h - 40;
    R.push({ id: 'br:pgprev', kind: 'button', x: x + w - 66, y: gy0, w: 16, h: 14 }, { id: 'br:pgnext', kind: 'button', x: x + w - 38, y: gy0, w: 16, h: 14 });
    chevron(x + w - 58, gy0 + 7, -1, hover === 'br:pgprev'); chevron(x + w - 30, gy0 + 7, 1, hover === 'br:pgnext');
    text((browse.page + 1) + '/' + pages, x + w - 44, gy0 + 10, F_BOLD, 7.5, DIM, 1, 0.5, 0);
  }
  // actions
  var fy = y + h - 21, ax = x + 6;
  [['br:load', 'LOAD', 40], ['br:export', 'EXPORT', 50], ['br:del', 'DELETE', 48, false, CORAL]].forEach(function (a) {
    if (a[0] === 'br:del' && !b.user) return;
    pill(a[0], ax, fy, a[2], 15, a[1], !!a[3], a[4] || ACCENT, 'button', null, 7); ax += a[2] + 3;
  });
  iconButton('br:close', x + w - 22, fy, 16, 15, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
}

// ==== clicks ======================================================================================================
/** a click while the browser is open, or on the bar; true when handled */
function bankClick(r) {
  if (browse && (!r || (r.id.indexOf('br:') !== 0 && r.id.indexOf('p:') !== 0))) { browse = null; dirty = true; return true; }   // a click outside closes it
  if (!r) return false;
  if (r.kind === 'preset') applyPreset(r.bank, r.i);
  else if (r.kind === 'btab') { browse.bank = r.bank; browse.page = 0; }
  else if (r.id === 'br:tabprev') { browse.bank = (browse.bank - 1 + banks.length) % banks.length; browse.page = 0; }
  else if (r.id === 'br:tabnext') { browse.bank = (browse.bank + 1) % banks.length; browse.page = 0; }
  else if (r.id === 'br:pgprev') browse.page = Math.max(0, browse.page - 1);
  else if (r.id === 'br:pgnext') browse.page++;
  else if (r.id === 'br:load') outlet(1, 'open');
  else if (r.id === 'br:export') outlet(1, 'export');
  else if (r.id === 'br:del') deletePreset();
  else if (r.id === 'br:close') browse = null;
  else if (r.id === 'p:bank' || r.id === 'p:name') { browse = browse ? null : { bank: curBank, page: Math.floor(curPreset / PER_PAGE) }; about = false; }
  else if (r.id === 'p:prev') stepPreset(-1);
  else if (r.id === 'p:next') stepPreset(1);
  else if (r.id === 'p:save') { if (typeof namingPattern !== 'undefined') namingPattern = false; outlet(1, 'name'); }
  else return false;
  dirty = true; return true;
}
/** for the tests: what the bar shows */
function presetState() { return { name: presetName, modified: !!(snapshot && stateKey() !== snapshot), bank: banks[curBank].name, preset: curPreset, browsing: !!browse }; }
var BANK_INFO = ['Presets', '‹ › step through the presets; the name opens the browser (banks, LOAD, EXPORT); the disk saves the sound to the User bank. * = changed since loaded. Presets are sounds only: the sequencer is left alone (save patterns with the disk in the SEQ header).'];
