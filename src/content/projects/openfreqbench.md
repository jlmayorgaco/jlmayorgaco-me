---
title: OpenFreqBench
summary: Compare frequency estimators on the same simulated grid disturbance and trace each result back to its configuration.
year: 2026
status: published
tags: [Estimation, Power Systems, Benchmarking]
stack: [Python, NumPy, YAML]
featured: true
order: 10
tutorial: reproduce-openfreqbench
links:
  repo: https://github.com/jlmayorgaco/paper-P03-sgsma-frequency-estimators-benchmark
---
## Repeat the frequency-step experiment

[Follow the reproduction tutorial](/tutorials/reproduce-openfreqbench/) to run two estimators on three seeded trials. The figure on the home page shows the first trial. The tutorial identifies the configuration, output files and numerical checks for the comparison.

## What I built

I developed a Python benchmark that runs frequency and rate-of-change-of-frequency estimators against controlled disturbances. The CLI records the configuration, seeds and estimator outputs alongside the metrics so another engineer can repeat the comparison.

## Published study

Our [SGSMA 2026 paper](/papers/sgsma-2026-benchmarking/) compared 16 estimators across 34 scenarios drawn from 10 disturbance families. The two-estimator example above exercises a small part of the software. Its three trials describe that configuration only.

[Earlier open benchmarking platform](https://github.com/jlmayorgaco/py-power-systems-frequency-estimator-open-bench)
