---
sidebar_position: 4
title: Wallet Setup
---

# Wallet Setup

The qtmcoin desktop wallet lets you create wallets, send and receive QTM, and mine directly from your computer. It runs on macOS, Windows, and Linux.

## Download and Install

Pre-built releases will be available on the [GitHub releases page](https://github.com/qtmcoin/qtmcoin-wallet/releases). Until then, build from source:

```bash
git clone https://github.com/qtmcoin/qtmcoin-wallet.git
cd qtmcoin-wallet
npm install
npx electron .
```

## Create a Wallet

1. Open the wallet and click **Create Wallet**.
2. Enter a name for the wallet (e.g. "My Wallet").
3. Set a strong password. This password encrypts your private key on disk.
4. The wallet generates a **12-word mnemonic phrase**. Write it down on paper and store it somewhere safe.

:::caution
Your mnemonic phrase is the only way to recover your wallet. Never share it with anyone. If you lose it, your funds are gone permanently.
:::

5. Confirm you have saved the mnemonic. The wallet is now ready to use.

## Receive QTM

1. Select your wallet from the sidebar.
2. Click the **Receive** tab.
3. Your wallet address is displayed as text and as a QR code.
4. Copy the address or let the sender scan the QR code.

Your address starts with `5` and is 47-48 characters long (SS58 format).

## Send QTM

1. Select your wallet from the sidebar.
2. Click the **Send** tab.
3. Paste the recipient's address.
4. Enter the amount of QTM to send.
5. Click **Send** and confirm the transaction.

The wallet shows the transaction as "pending" immediately. Once the transaction is included in a block, the status updates to "confirmed". If the network is congested, this may take up to 60 seconds.

## Network Switching

The wallet supports four network presets. Go to **Settings** to switch:

| Network    | URL                        | Use case              |
|------------|----------------------------|-----------------------|
| Mainnet    | `wss://rpc.qtmcoin.com`    | Real transactions     |
| Testnet    | `wss://testnet.qtmcoin.com`| Testing with test QTM |
| Local Dev  | `ws://127.0.0.1:9944`     | Local development     |
| Custom RPC | User-defined               | Custom nodes          |

Each network has a distinct color theme so you can tell at a glance which network you are connected to.

## Mining from the Wallet

The wallet includes a built-in CPU miner.

1. Select your wallet.
2. Click the **Mining** tab.
3. Choose how many CPU threads to use. Start with half your CPU cores.
4. Click **Start Mining**.

The wallet displays your current hashrate and total hashes computed. When your miner finds a valid block, the block reward (currently 4.75 QTM after the 5% dev fund share) is deposited to your wallet automatically.

Mining pauses automatically during transfers to free up CPU for transaction signing, then resumes when the transfer completes.

## Lock and Security

The wallet protects your private keys with multiple layers:

- **Encrypted storage**: Private keys are encrypted with your password using scrypt + AES-256-GCM.
- **Auto-lock**: After 5 minutes of inactivity (configurable in Settings), the wallet locks and clears keys from memory.
- **Manual lock**: Click the lock icon in the top-right corner to lock immediately.
- **Brute-force protection**: After 5 failed unlock attempts, exponential backoff kicks in (up to 1 hour).

When the wallet is locked, you must enter your password to access your wallets again.

## Backup and Recovery

To recover a wallet on a new device or after reinstalling:

1. Open the wallet and click **Import Wallet**.
2. Enter your 12-word mnemonic phrase.
3. Set a password for the new installation.
4. The wallet restores your account and its full transaction history syncs from the chain.

You can also export your mnemonic from an unlocked wallet by going to the wallet details and clicking **Show Mnemonic** (password required).
