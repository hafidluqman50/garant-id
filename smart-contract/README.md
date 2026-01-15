# GarantID Smart Contracts

Base Track warranty passport with optional IDRX escrow. Built with Foundry.

## Contract
- `ServicePassport.sol` (ERC721)
- `MockIDRX.sol` (ERC20, testnet helper)
- Status: `Active → ClaimRequested → ResolvedPaid | ResolvedReturned`
- Functions: `issuePassport`, `openClaim`, `resolveClaim`, `logService`, `serviceEvents`.

## Setup
```bash
cp .env.example .env
# set PRIVATE_KEY, IDRX_ADDRESS (mock/real), BASE_SEPOLIA_RPC_URL
# optional: MINT_TO, MINT_AMOUNT for mock IDRX
forge test
```

## Mock IDRX (Base Sepolia)
If you need test IDRX on Base Sepolia, deploy the mock token and (optionally) mint to your wallet.

```bash
# .env: PRIVATE_KEY, MINT_TO, MINT_AMOUNT (optional)
forge script script/DeployMockIDRX.s.sol \
  --rpc-url $BASE_SEPOLIA_RPC_URL \
  --broadcast
```
Then set `IDRX_ADDRESS` to the deployed mock address before deploying `ServicePassport`.

## Deploy (Base Sepolia)
```bash
forge script script/Deploy.s.sol \
  --rpc-url $BASE_SEPOLIA_RPC_URL \
  --broadcast
```
Outputs deployed address via `console.log`.

## Notes
- Solc `0.8.24`, optimizer enabled.
- Remappings: `openzeppelin-contracts`, `forge-std`.
