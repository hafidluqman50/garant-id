---
sidebar_position: 2
---

# Architecture

## Components

- **Smart contract** (`ServicePassport.sol`)
  - ERC721 passport with metadata URI.
  - Optional **IDRX escrow** per passport (issuer approves transfer on mint).
  - Claim lifecycle: `Active → ClaimRequested → ResolvedPaid | ResolvedReturned`.
  - Service notes as onchain events (timestamp, actor, note).
  - Deploy script (`Deploy.s.sol`) reads `IDRX_ADDRESS` + `PRIVATE_KEY`.

- **Frontend** (`frontend`)
  - React + Vite + Tailwind/shadcn UI.
  - Wallet via **OnchainKit** + wagmi (Base Sepolia).
  - Actions: issue passport, open claim, resolve claim, log service, view service events.
  - Direct RPC to Base Sepolia; optional Supabase hook slot for analytics (env placeholder only).

- **Docs** (`docs/garantid-docs`)
  - Docusaurus site with pitch, architecture, runbooks.

## Data model

```text
Passport {
  tokenId: uint256
  issuer: address
  escrowAmount: uint256 (IDRX)
  status: Active | ClaimRequested | ResolvedPaid | ResolvedReturned
  metadataURI: string
}
ServiceEvent {
  timestamp
  actor
  note
}
```

## User journeys

1) **Merchant → Issue**
   - Approves IDRX to contract.
   - Calls `issuePassport(to, metadataURI, escrowAmount)` → mints NFT + locks escrow.

2) **Customer → Claim**
   - Calls `openClaim(tokenId)`; status becomes `ClaimRequested`.

3) **Merchant → Resolve**
   - Calls `resolveClaim(tokenId, approve)`.
   - If `approve`: escrow → holder, status `ResolvedPaid`.
   - Else: escrow → issuer, status `ResolvedReturned`.

4) **Either → Log service**
   - Calls `logService(tokenId, note)`; emits event for offchain indexing.

## Security/limits

- No upgradeability; simple state machine.
- Reentrancy protected on escrow transfers.
- Escrow is per-token (no pooled funds).
- Metadata/notes are URIs/strings; heavy data should live offchain (IPFS/DB) and be referenced.

## What’s not included (future)

- Role-based merchant registry.
- Offchain storage/analytics (Supabase) — left as a hook.
- Gasless UX / sponsorship.
- Automatic metadata pinning.
