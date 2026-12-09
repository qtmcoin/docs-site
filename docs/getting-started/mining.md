---
sidebar_position: 3
title: Mining Guide
---

# Mining Guide

## Overview

qtmcoin uses CPU mining. No GPU, no ASIC, no special hardware required. Any modern computer can participate in securing the network.

## Solo Mining

Start mining on your local node:

```bash
./target/release/qtmcoin-node --dev --base-path ./qtmcoin-data --mine --mining-threads 4
```

Replace `4` with the number of CPU cores you want to dedicate to mining.

## Configuration

| Flag | Description |
|---|---|
| `--mine` | Enable mining |
| `--mining-threads <n>` | Number of mining threads |
| `--coinbase <address>` | Address to receive mining rewards |

## Hardware Recommendations

- **Minimum:** Any x86_64 or ARM64 CPU, 4GB RAM
- **Recommended:** 4+ cores, 8GB RAM, SSD storage
- **Optimal:** 8+ cores with large L3 cache

Mining performance scales approximately linearly with the number of CPU cores allocated.

## Tips

- Run your own full node before mining to reduce latency
- Use `--mining-threads` to leave some CPU capacity for the node itself
- Monitor your node's sync status before starting to mine
- Mining on a laptop is possible but watch thermals
