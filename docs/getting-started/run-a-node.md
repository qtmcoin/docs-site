---
sidebar_position: 2
title: Run a Node
---

# Running a Node

## Development Mode

Start a single-node development chain. Chain data is stored in `./qtmcoin-data`:

```bash
./target/release/qtmcoin-node --dev --base-path ./qtmcoin-data
```

This runs a local development chain whose blocks, transfers and balances are kept across restarts.

> Always pass `--base-path`. `--dev` on its own implies `--tmp`, which deletes the whole chain every time the node
> stops. To start over deliberately, stop the node and delete the `qtmcoin-data` directory.

## Mainnet

Connect to the qtmcoin mainnet:

```bash
./target/release/qtmcoin-node --chain mainnet
```

## Common Options

| Flag | Description |
|---|---|
| `--dev` | Run in development mode |
| `--chain <name>` | Specify chain (mainnet, testnet) |
| `--port <port>` | P2P listening port (default: 30333) |
| `--rpc-port <port>` | JSON-RPC port (default: 9944) |
| `--name <name>` | Node display name on the network |
| `--validator` | Run as a validator node |
| `--pruning <mode>` | Blockchain pruning mode (archive, 256, etc.) |

## Data Directory

By default, chain data is stored at:

- Linux: `~/.local/share/qtmcoin-node/`
- macOS: `~/Library/Application Support/qtmcoin-node/`
- Windows: `%APPDATA%\qtmcoin-node\`

Use `--base-path <path>` to override.

## JSON-RPC

The node exposes a JSON-RPC endpoint at `127.0.0.1:9944`. Use `--rpc-external` to allow remote connections (not recommended without proper firewall rules).
