---
sidebar_position: 3
---

# Contracts & Deployment

## Contract: `ServicePassport`

- Standard: ERC721
- Network target: **Base Sepolia** (chainId 84532)
- Token: IDRX (ERC20) passed at deploy via `IDRX_ADDRESS`

### Functions

- `issuePassport(address to, string metadataURI, uint256 escrowAmount) returns (uint256 tokenId)`
  - Mints passport to `to`.
  - Transfers `escrowAmount` IDRX from issuer → contract (requires prior approval).
- `openClaim(uint256 tokenId)` — holder moves status to `ClaimRequested`.
- `resolveClaim(uint256 tokenId, bool approveClaim)` — issuer releases escrow to holder (`true`) or back to issuer (`false`); updates status.
- `logService(uint256 tokenId, string note)` — issuer or holder adds a service note (event).
- `serviceEvents(uint256 tokenId)` — view service history.

### Status enum

- `Active`
- `ClaimRequested`
- `ResolvedPaid`
- `ResolvedReturned`

### Storage

- `passports[tokenId] = { issuer, escrowAmount, status, metadataURI }`
- `_events[tokenId] = ServiceEvent[]` (timestamp, actor, note)

## Local dev

```bash
cd smart-contract
cp .env.example .env  # create if missing
# set PRIVATE_KEY, IDRX_ADDRESS (mock), BASE_SEPOLIA_RPC_URL
# optional: MINT_TO, MINT_AMOUNT for mock IDRX
forge test
```


## Mock IDRX (Base Sepolia)
If you need IDRX on testnet, deploy the mock token and optionally mint to your wallet.

```bash
# .env: PRIVATE_KEY, MINT_TO, MINT_AMOUNT (optional)
forge script script/DeployMockIDRX.s.sol \
  --rpc-url $BASE_SEPOLIA_RPC_URL \
  --broadcast
```
Then set `IDRX_ADDRESS` to the deployed mock address before deploying `ServicePassport`.

## Deploy (Base Sepolia)

```bash
# .env must contain PRIVATE_KEY and IDRX_ADDRESS
forge script script/Deploy.s.sol \
  --rpc-url $BASE_SEPOLIA_RPC_URL \
  --broadcast \
  --verify --verifier blockscout # optional if configured
```

Outputs the deployed `ServicePassport` address in logs.

## ABI

Frontend uses `frontend/src/abi/servicePassport.ts` (manually synced). Rebuild ABI if contract changes:

```bash
forge build --silent
cat out/ServicePassport.sol/ServicePassport.json | jq '.abi' > tmp.json
# copy into frontend/src/abi/servicePassport.ts
```
