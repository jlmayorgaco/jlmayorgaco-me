---
title: Preparing a VHDL testbench for state estimation
description: The inputs and reference calculations needed before measuring a Kalman filter on an FPGA.
date: 2026-03-25
author: Jorge Mayorga
category: FPGA
tags: [VHDL, GHDL, Kalman filter]
---
The [FPGA project](/projects/fpga-kalman-estimation/) starts with signal generators and dynamical-system testbenches. These give the simulator known inputs and make the expected sequence of states explicit.

A useful next test is to feed a simulated measurement to a software reference, record each prediction and correction, and compare those values cycle by cycle in GHDL. Resource use and timing can be reported once a target, synthesis report and revision are available.

[Read the filter tutorial](/tutorials/kalman-filter-101/) · [Inspect the VHDL repository](https://github.com/jlmayorgaco/fpga-kalman-filter)
