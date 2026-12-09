---
sidebar_position: 1
title: Introduction
slug: /intro
---

# qtmcoin

The first Layer-1 blockchain built entirely on hash-based cryptography.

## Overview

qtmcoin is a peer-to-peer cryptocurrency secured entirely by hash-based cryptography. It uses NIST-standardized post-quantum algorithms with zero lattice dependency — no Dilithium, no Kyber, no algebraic attack surface.

**Key properties:**

- **Post-quantum from genesis** — not retrofitted, designed from the ground up
- **CPU-mined** — no GPU, no ASIC, no special hardware required
- **Fair launch** — 0% premine, no ICO, no VC allocation
- **Open source** — GPL-3.0, contributions welcome

## Quick Start

```bash
git clone https://github.com/qtmcoin/qtmcoin.git
cd qtmcoin
cargo build --release
./target/release/qtmcoin-node --dev --base-path ./qtmcoin-data
```

## Next Steps

- [Build from source](/docs/getting-started/build) — platform-specific instructions
- [Run a node](/docs/getting-started/run-a-node) — configuration and operation
- [Start mining](/docs/getting-started/mining) — CPU mining setup
- [Contributing](/docs/contributing) — how to participate
