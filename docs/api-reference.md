---
sidebar_position: 5
title: API Reference
---

# API Reference

qtmcoin nodes expose a JSON-RPC API over WebSocket. Connect to a local dev node at `ws://127.0.0.1:9944` or use a public endpoint like `wss://rpc.qtmcoin.com`.

All examples use `curl` with the `--include` flag omitted for brevity. Replace `localhost:9944` with your node's address.

---

## System

Standard Substrate system information RPCs.

### system_name

Returns the node implementation name.

**Parameters:** none

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "system_name",
  "params": []
}' http://127.0.0.1:9944
```

```json
{ "jsonrpc": "2.0", "result": "qtmcoin", "id": 1 }
```

### system_version

Returns the node software version.

**Parameters:** none

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "system_version",
  "params": []
}' http://127.0.0.1:9944
```

```json
{ "jsonrpc": "2.0", "result": "0.1.0", "id": 1 }
```

### system_chain

Returns the chain name (e.g. `"qtmcoin"` or `"qtmcoin Development"`).

**Parameters:** none

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "system_chain",
  "params": []
}' http://127.0.0.1:9944
```

```json
{ "jsonrpc": "2.0", "result": "qtmcoin Development", "id": 1 }
```

### system_health

Returns node health status including peer count and sync state.

**Parameters:** none

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "system_health",
  "params": []
}' http://127.0.0.1:9944
```

```json
{
  "jsonrpc": "2.0",
  "result": {
    "peers": 3,
    "isSyncing": false,
    "shouldHavePeers": true
  },
  "id": 1
}
```

### system_peers

Returns the list of currently connected peers.

**Parameters:** none

```json
{
  "jsonrpc": "2.0",
  "result": [
    {
      "peerId": "12D3KooW...",
      "roles": "FULL",
      "bestHash": "0xabc...",
      "bestNumber": 1234
    }
  ],
  "id": 1
}
```

---

## Chain

Block and header query RPCs.

### chain_getHeader

Returns the header of a block.

| Parameter   | Type       | Description                              |
|-------------|------------|------------------------------------------|
| `blockHash` | `string?`  | Hex-encoded block hash. Omit for latest. |

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "chain_getHeader",
  "params": []
}' http://127.0.0.1:9944
```

```json
{
  "jsonrpc": "2.0",
  "result": {
    "parentHash": "0x...",
    "number": "0x4d2",
    "stateRoot": "0x...",
    "extrinsicsRoot": "0x...",
    "digest": { "logs": ["..."] }
  },
  "id": 1
}
```

### chain_getBlock

Returns the signed block (header + extrinsics) at a given hash.

| Parameter   | Type       | Description                              |
|-------------|------------|------------------------------------------|
| `blockHash` | `string?`  | Hex-encoded block hash. Omit for latest. |

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "chain_getBlock",
  "params": []
}' http://127.0.0.1:9944
```

### chain_getBlockHash

Returns the block hash at a given block number.

| Parameter     | Type      | Description                            |
|---------------|-----------|----------------------------------------|
| `blockNumber` | `number?` | Block number. Omit for latest.         |

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "chain_getBlockHash",
  "params": [0]
}' http://127.0.0.1:9944
```

```json
{ "jsonrpc": "2.0", "result": "0x91b1...", "id": 1 }
```

### chain_getFinalizedHead

Returns the hash of the last finalized block.

**Parameters:** none

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "chain_getFinalizedHead",
  "params": []
}' http://127.0.0.1:9944
```

### chain_subscribeNewHeads

Subscribe to new block headers via WebSocket.

**Parameters:** none

Returns a subscription ID. New headers are pushed as notifications.

```json
{
  "jsonrpc": "2.0",
  "method": "chain_subscribeNewHeads",
  "params": [],
  "id": 1
}
```

---

## State

Storage and runtime state queries.

### state_getStorage

Reads a raw storage value by key.

| Parameter    | Type       | Description                                |
|--------------|------------|--------------------------------------------|
| `storageKey` | `string`   | Hex-encoded storage key.                   |
| `blockHash`  | `string?`  | Query at a specific block. Omit for latest.|

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "state_getStorage",
  "params": ["0x26aa394eea5630e07c48ae0c9558cef7b99d880ec681799c0cf30e8886371da9de1e86a9a8c739864cf3cc5ec2bea59fd43593c715fdd31c61141abd04a99fd6822c8558854ccde39a5684e7a56da27d"]
}' http://127.0.0.1:9944
```

**Tip:** Use `@polkadot/api` or `subxt` to construct storage keys from pallet + storage item + key arguments.

### state_getReadProof

Returns a Merkle proof for one or more storage keys at a given block.

| Parameter   | Type       | Description                                |
|-------------|------------|--------------------------------------------|
| `keys`      | `string[]` | Array of hex-encoded storage keys.         |
| `blockHash` | `string?`  | Block hash. Omit for latest.               |

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "state_getReadProof",
  "params": [["0x26aa..."], "0xblock_hash"]
}' http://127.0.0.1:9944
```

```json
{
  "jsonrpc": "2.0",
  "result": {
    "at": "0xblock_hash",
    "proof": ["0xnode1...", "0xnode2..."]
  },
  "id": 1
}
```

### state_getRuntimeVersion

Returns the runtime version of the chain.

**Parameters:** none

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "state_getRuntimeVersion",
  "params": []
}' http://127.0.0.1:9944
```

```json
{
  "jsonrpc": "2.0",
  "result": {
    "specName": "qtmcoin",
    "specVersion": 1,
    "implName": "qtmcoin",
    "implVersion": 1,
    "transactionVersion": 1,
    "apis": [...]
  },
  "id": 1
}
```

### state_getMetadata

Returns the SCALE-encoded runtime metadata. Used by client libraries to decode storage and extrinsics.

**Parameters:** none

---

## Author

Transaction submission RPCs.

### author_submitExtrinsic

Submit a hex-encoded signed extrinsic to the transaction pool.

| Parameter    | Type     | Description                          |
|--------------|----------|--------------------------------------|
| `extrinsic`  | `string` | Hex-encoded SCALE-encoded extrinsic. |

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "author_submitExtrinsic",
  "params": ["0x...signed_extrinsic..."]
}' http://127.0.0.1:9944
```

Returns the transaction hash on success.

### author_pendingExtrinsics

Returns the extrinsics currently in the transaction pool.

**Parameters:** none

---

## Payment

Transaction fee estimation RPCs.

### payment_queryFeeDetails

Query the fee breakdown for a given extrinsic at a specific block.

| Parameter    | Type       | Description                                |
|--------------|------------|--------------------------------------------|
| `extrinsic`  | `string`   | Hex-encoded extrinsic.                     |
| `blockHash`  | `string?`  | Block hash. Omit for latest.               |

---

## Mining

Custom qtmcoin RPCs for external mining. Available when the node is started with `--mine`.

### mining_getWork

Get the current mining work template. External miners poll this endpoint to retrieve the block pre-hash and difficulty target.

**Parameters:** none

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "mining_getWork",
  "params": []
}' http://127.0.0.1:9944
```

```json
{
  "jsonrpc": "2.0",
  "result": {
    "pre_hash": "0x7a1b...32-byte-hex...",
    "difficulty": "1000000"
  },
  "id": 1
}
```

| Field        | Type     | Description                                       |
|--------------|----------|---------------------------------------------------|
| `pre_hash`   | `string` | 32-byte hex hash of the unsealed block header.     |
| `difficulty`  | `string` | Current difficulty as a decimal string (u128).     |

**Error codes:**

| Code    | Message                           |
|---------|-----------------------------------|
| -32003  | No mining work available yet      |

### mining_submitWork

Submit a Proof-of-Work solution. The node validates the hash before accepting.

| Parameter | Type     | Description                                              |
|-----------|----------|----------------------------------------------------------|
| `nonce`   | `string` | u64 nonce as hex (`"0x..."`) or decimal string.          |
| `work`    | `string` | 32-byte hex hash: `keccak256(pre_hash \|\| nonce_le)`.   |

```bash
curl -H "Content-Type: application/json" -d '{
  "id": 1, "jsonrpc": "2.0",
  "method": "mining_submitWork",
  "params": ["0x000000000000002a", "0xresult_hash..."]
}' http://127.0.0.1:9944
```

```json
{ "jsonrpc": "2.0", "result": true, "id": 1 }
```

Returns `true` if the seal was accepted.

**Error codes:**

| Code    | Message                                              |
|---------|------------------------------------------------------|
| -32000  | Mining is not enabled on this node                   |
| -32003  | No mining work available yet                         |
| -32004  | Invalid work hash: does not match expected result    |
| -32005  | Hash does not meet current difficulty target          |
| -32602  | Invalid nonce format                                 |

---

## Mining Workflow

A typical external mining loop:

1. **Poll** `mining_getWork` to get the current `pre_hash` and `difficulty`.
2. **Compute** `target = (2^128 - 1) / difficulty`.
3. **Hash** `keccak256(pre_hash_bytes || nonce_le_bytes)` for incrementing nonce values.
4. **Check** if the first 16 bytes of the hash (as big-endian u128) is `<= target`.
5. **Submit** the winning nonce and hash via `mining_submitWork`.
6. **Repeat** from step 1 when new work is available.

The nonce is a u64 (8 bytes, little-endian). The work hash uses Keccak-256 (original, not NIST SHA3-256).
