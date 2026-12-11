---
title: Reproduce the OpenFreqBench frequency step
description: Run a zero-crossing detector and an interpolated DFT on the same three trials, then check their frequency errors against the recorded results.
level: intermediate
duration: 10 min
category: Power Systems
date: 2026-12-11
tags: [OpenFreqBench, Python, Reproducibility]
featured: true
---
## Set up the experiment

Use Git and Python 3.10 or newer in an activated virtual environment. These commands work in PowerShell and a POSIX shell. The checkout pins the code and configuration used for the [project](/projects/openfreqbench/).

```sh
git clone --branch MVP2.0.0 https://github.com/jlmayorgaco/paper-P03-sgsma-frequency-estimators-benchmark.git
cd paper-P03-sgsma-frequency-estimators-benchmark
git checkout d5abb987b2c3f0710a7efc69a446fa526abdae47
python -m pip install -e .
python -m openfreqbench run --config configs/compare.yaml
```

## Check the output

The [comparison configuration](https://github.com/jlmayorgaco/paper-P03-sgsma-frequency-estimators-benchmark/blob/d5abb987b2c3f0710a7efc69a446fa526abdae47/configs/compare.yaml) selects the IEEE frequency step, three trials and a starting seed of 12345. Open `artifacts/openfreqbench/compare-zcd-ipdft/benchmark_report.json`. Expect six raw records and two aggregated estimator rows. The mean of the three per-trial root-mean-square frequency errors should round to:

| Estimator | Mean RMSE (Hz) |
| --- | ---: |
| Zero-crossing detector (ZCD) | 0.1083 |
| Interpolated DFT (IpDFT) | 0.1079 |

CPU time depends on your machine. Check the scenario, seeds and commit first if the numerical results differ.

## Read the trace

In trial 1 the reference steps from 60 to about 58.91 Hz at 0.527 s. In the trace sampled at 1 ms, ZCD first falls below 59.46 Hz at 537 ms and IpDFT at 544 ms. The errors in the table cover the full duration of all three trials. In each estimator’s `IEEE_Freq_Step` signals CSV, select `run_idx = 0` and plot `f_true_hz` and `f_hat_hz` against `t_s`. The [home-page graph](/#experiment-title) shows 480–670 ms, sampled every millisecond.

[Return to the project](/projects/openfreqbench/) · [Read the published study](/papers/sgsma-2026-benchmarking/)
