---
sidebar_position: 1
title: Build from Source
---

# Building qtmcoin

## Prerequisites

- [Rust](https://www.rust-lang.org/tools/install) (nightly toolchain)
- `wasm32-unknown-unknown` target

```bash
rustup install nightly
rustup target add wasm32-unknown-unknown --toolchain nightly
```

## Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install -y build-essential git clang curl libssl-dev protobuf-compiler

git clone https://github.com/qtmcoin/qtmcoin.git
cd qtmcoin
cargo build --release
```

## macOS

```bash
brew install protobuf openssl

git clone https://github.com/qtmcoin/qtmcoin.git
cd qtmcoin
cargo build --release
```

## Windows

Install [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/) with the "Desktop development with C++" workload, then:

```powershell
git clone https://github.com/qtmcoin/qtmcoin.git
cd qtmcoin
cargo build --release
```

## Verify

```bash
./target/release/qtmcoin-node --version
```
