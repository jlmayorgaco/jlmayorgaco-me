---
title: FPGA Kalman estimation
summary: VHDL simulation building blocks and GHDL testbenches for state-estimation experiments.
year: 2026
status: wip
tags: [FPGA, Estimation, Simulation]
stack: [VHDL, GHDL, Python]
featured: true
order: 7
tutorial: kalman-filter-101
links:
  repo: https://github.com/jlmayorgaco/fpga-kalman-filter
---
## Current implementation

The repository contains counters, signal generators, dynamic-system models and PID testbenches. These components help exercise inputs and expected responses before moving a state estimator into hardware.

## Next experiment

Use a software reference to define expected state and covariance updates. A complete EKF or UKF core and measurements from synthesis remain future work.

[Understand the prediction and update equations](/tutorials/kalman-filter-101/).
