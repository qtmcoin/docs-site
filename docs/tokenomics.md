---
sidebar_position: 3
title: Tokenomics
---

# Tokenomics

## Overview

QTM is the native token of the qtmcoin blockchain. It has 12 decimal places (1 QTM = 10^12 picoQTM). The token was launched with zero premine — there was no ICO, no venture capital allocation, and no team pre-allocation. The only way to obtain QTM is by mining or receiving it from another participant.

## Block Rewards

New QTM enters circulation through block rewards. Every block, the protocol mints tokens and distributes them between the block author (miner) and a development fund.

| Parameter | Value |
|-----------|-------|
| Initial block reward | 5 QTM |
| Halving interval | 4,200,000 blocks (~4 years at 30s/block) |
| Tail emission floor | 0.3 QTM per block |
| Dev fund share | 5% of each block reward |
| Miner share | 95% of each block reward |

The reward halves every 4,200,000 blocks. Once the halved reward drops below 0.3 QTM, tail emission takes over and the reward stays at 0.3 QTM per block indefinitely. This guarantees ongoing miner incentives and network security.

## Supply Schedule

| Epoch | Blocks | Reward per Block | Epoch Supply | Cumulative | ~Years |
|------:|-------:|:----------------:|-----------:|----------:|-------:|
| 0 | 0 – 4,199,999 | 5.0000 QTM | 21,000,000 QTM | 21,000,000 QTM | 4 |
| 1 | 4,200,000 – 8,399,999 | 2.5000 QTM | 10,500,000 QTM | 31,500,000 QTM | 8 |
| 2 | 8,400,000 – 12,599,999 | 1.2500 QTM | 5,250,000 QTM | 36,750,000 QTM | 12 |
| 3 | 12,600,000 – 16,799,999 | 0.6250 QTM | 2,625,000 QTM | 39,375,000 QTM | 16 |
| 4 | 16,800,000 – 20,999,999 | 0.3125 QTM | 1,312,500 QTM | 40,687,500 QTM | 20 |
| 5+ | 21,000,000+ | 0.3000 QTM | 1,260,000 QTM/epoch | — | 24+ |

Tail emission begins at epoch 5 (block 21,000,000, approximately 20 years after launch). From that point forward, each epoch adds 1,260,000 QTM.

## Total Supply

The total supply is **not capped**. The halving phase produces approximately 40,687,500 QTM over the first 20 years. After that, tail emission adds approximately 1,260,000 QTM per epoch (~4 years) or roughly 315,576 QTM per year.

Projected supply at key milestones:

| Milestone | Approximate Supply |
|-----------|--------------------|
| 20 years (end of halving) | ~40.7 million QTM |
| 40 years | ~47.0 million QTM |
| 100 years | ~65.9 million QTM |
| 400 years | ~160.4 million QTM |

The tail emission rate of 0.3 QTM per block is a deliberate design choice. It ensures miners always have a direct economic incentive to secure the network, avoiding the scenario where a chain must rely entirely on transaction fees — a model that remains unproven at scale.

## Dev Fund

5% of each block reward is deposited into the development fund account (`modlqtm/devfund`). This allocation funds ongoing protocol development, security audits, and ecosystem infrastructure. The remaining 95% goes directly to the miner who authored the block.

At the initial reward of 5 QTM per block:
- Miner receives 4.75 QTM
- Dev fund receives 0.25 QTM

The dev fund percentage is set as a runtime constant (`DEV_FUND_PERCENT = 5`) and applies equally during both the halving and tail emission phases.

## Fair Launch

qtmcoin is a fair-launch chain:

- **0% premine** — no tokens exist before block 1
- **No ICO or token sale** — all QTM is mined
- **No VC allocation** — no investor pre-allocation
- **CPU mining only** — no ASIC or GPU advantage, keeping the network accessible to ordinary hardware
- **Genesis balances** exist only on the development chain (devnet) for testing purposes and do not appear on mainnet

The reward schedule is enforced by the runtime — it cannot be changed without a governance-approved runtime upgrade.
