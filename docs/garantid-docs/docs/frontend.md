---
sidebar_position: 4
---

# Frontend & UX

## Stack
- React + Vite (TypeScript)
- Tailwind + shadcn-inspired components (flat, rounded, no gradients)
- OnchainKit + wagmi + viem (Base Sepolia)
- Fonts: Space Grotesk (display), Sora (body)

## Env

`frontend/.env.example` provides defaults:
```
VITE_BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
VITE_SERVICE_PASSPORT_ADDRESS=0xYourServicePassport
VITE_IDRX_ADDRESS=0xYourMockOrRealIDRX
```

## Scripts
```
npm install
npm run dev      # start Vite
npm run build    # requires Node >= 20.19 (Vite requirement)
```

## Pages
- **Hero**: value prop, IDRX badge, Base Sepolia context.
- **Actions**: issue passport, open claim, resolve claim, log service.
- **Service history**: fetch `serviceEvents` for a token.
- **Info teknis (opsional)**: displays contract + IDRX addresses + RPC for demo.

## OnchainKit usage
- Wallet connect in navbar (`ConnectWallet` from `@coinbase/onchainkit/wallet`, MetaMask connector only).
- Provider setup in `src/main.tsx` with `OnchainKitProvider` + `WagmiProvider` (Base Sepolia).

## Contract calls (wagmi)
- `issuePassport(to, uri, escrow)` → uses `parseUnits(escrow, 18)`.
- `openClaim(tokenId)`
- `resolveClaim(tokenId, approveClaim)`
- `logService(tokenId, note)`
- `serviceEvents(tokenId)` → renders list.

## Design tokens
- Background `#D8E1F0`, Surface `#EFF3F9`, Ink `#0B1220`, Accent `#1D4ED8`, Success `#2FBF71`.
- Rounded corners, soft shadow (`shadow-soft`).

## Supabase hook (optional)
The app is client-only. If you want analytics/logging, add Supabase client inside a `useEffect` in `App.tsx` and gate by env keys; none are loaded by default to keep build zero-backend.
