---
sidebar_position: 1
---

# GarantID in One Page

**GarantID** is a Base mini-app for **onchain warranty & service passports**. Merchants issue NFT passports for every sale; customers hold the passport and can open claims. An **optional IDRX escrow** backs each passport so claims feel real, not just promises.

- **Pain points**: paper/WhatsApp receipts get lost, disputes are messy, and there is zero shared service history.
- **What we fix**: verifiable receipts, transparent service log, and IDRX-backed trust without turning payments into crypto rails.
- **Base Track fit**: solves **onboarding + social coordination** for retail/UMKM; built with **OnchainKit** for wallet UX.

## Core flows

1) **Issue passport** — Merchant mints NFT to customer, optionally locks IDRX escrow.
2) **Service log** — Merchant or customer adds service notes (repairs, checks) to the passport.
3) **Claim & resolve** — Customer opens claim, merchant approves/rejects. Escrow auto-releases.

## Why IDRX

- Escrow/loyalty instead of direct payment (lighter regulatory risk).
- Clear incentive for best-project IDRX bonus.
- Swappable mock/real IDRX via env without code changes.

## What ships in this repo

- **frontend**: React + Vite + Tailwind/shadcn styling + OnchainKit wallet.
- **smart-contract**: Foundry contract + tests + deploy script (Base Sepolia ready).
- **docs**: this Docusaurus site for pitch + runbook.

## Demo script (60s)

1. Connect wallet (OnchainKit) on Base Sepolia.
2. Issue passport with small IDRX escrow to a test address.
3. Open claim from holder.
4. Resolve claim as issuer → escrow auto-releases.
5. Show service log + onchain history.

## Quick start

```bash
# contracts
cd smart-contract
cp .env.example .env  # set PRIVATE_KEY, IDRX_ADDRESS, BASE_SEPOLIA_RPC_URL
forge test

# frontend
cd ../frontend
cp .env.example .env
npm install
npm run dev
```
