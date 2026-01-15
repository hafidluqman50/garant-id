# GarantID

![GarantID Logo](docs/garantid-docs/static/img/logo.png)

Tagline: Garansi digital untuk UMKM dengan jaminan IDRX opsional di Base Sepolia.

GarantID adalah mini-app Base untuk membuat garansi digital yang mudah dipakai UMKM, mudah dicek pelanggan, dan punya rekam servis yang transparan. Garansi bisa diberi jaminan IDRX opsional agar klaim terasa nyata, tanpa menjadikan app ini sebagai alat pembayaran.

---

## Table of Contents
- Problem Statement (very detailed)
- Project Definition
- Solution Overview
- How GarantID Solves the Base Track Challenges
- IDRX Integration and Compliance Notes
- Step-by-Step User Flows
- Case Studies (Realistic Scenarios)
- Architecture and Components
- Smart Contract Design
- Data Model
- UX Decisions (Non-Technical, UMKM-friendly)
- Deployment and Local Setup (Step-by-Step)
- Demo Script (Pitch-ready)
- Roadmap
- FAQ

---

## Problem Statement (very detailed)

### Context
UMKM di Indonesia adalah tulang punggung ekonomi, tetapi banyak proses layanan purna jual masih manual: nota kertas mudah hilang, riwayat servis tersebar di chat, dan garansi sering tidak terdokumentasi dengan baik. Akibatnya, hubungan trust antara UMKM dan pelanggan rawan gesekan. Di sisi lain, platform Web3 sering terlalu teknis untuk pengguna non-kripto sehingga adopsi sulit.

### Core Pain Points
1) Bukti garansi tidak tahan lama
- Nota kertas mudah pudar atau hilang.
- Bukti digital sering hanya berupa foto nota di WhatsApp tanpa struktur data.
- Ketika klaim terjadi, UMKM tidak punya satu sumber kebenaran.

2) Riwayat servis tidak konsisten
- Catatan servis ditulis oleh teknisi berbeda di tempat berbeda.
- Tidak ada format standar, sehingga sulit ditelusuri.
- Pelanggan sering harus menjelaskan ulang riwayat servis setiap kali datang.

3) Dispute dan trust gap
- Pelanggan ragu apakah garansi benar-benar berlaku.
- UMKM sulit membuktikan bahwa servis sudah pernah dilakukan.
- Klaim tidak transparan dan sering menjadi sumber konflik.

4) Onboarding Web3 terlalu berat
- Banyak produk onchain mengharuskan istilah teknis (seed phrase, chain, token) yang membingungkan.
- UMKM lebih memilih proses yang simpel seperti form biasa dan share link.

5) Biaya koordinasi tinggi
- Konfirmasi garansi butuh komunikasi manual berulang.
- Koordinasi antara pemilik usaha, teknisi, dan pelanggan tidak memiliki satu sumber data.

6) Pasar second-hand tidak aman
- Produk bekas sering diperdagangkan tanpa bukti garansi atau servis.
- Pembeli tidak bisa mengecek apakah produk pernah diservis atau klaimnya sudah selesai.

### Why Existing Solutions Fail
- Sistem garansi manual tidak transparan dan tidak portable.
- Sistem digital konvensional biasanya tertutup dalam database internal UMKM, sehingga pelanggan tidak bisa verifikasi secara mandiri.
- Solusi Web3 biasa terlalu teknis dan terasa "kripto banget" untuk UMKM, menurunkan kepercayaan.

Catatan sumber: bagian ini bukan hasil studi akademik. Ini ringkasan pola yang umum terlihat di lapangan: (1) praktik garansi UMKM yang masih kertas/WhatsApp, (2) sistem garansi digital yang tertutup di platform atau brand tertentu, dan (3) pengalaman umum menggunakan dApps Web3 yang menuntut onboarding wallet dan istilah teknis. Tidak ada data proprietary; validasi lebih lanjut bisa dilakukan lewat interview UMKM sebelum launch.

### Why This Matters for Base Track
Base Track menuntut produk onchain yang menyelesaikan:
- Poor onboarding
- Lack of social coordination
- Limited accessibility for retail users

GarantID memecahkan itu dengan UX non-teknis, link verifiable yang mudah dibagikan, dan proses klaim yang sederhana. Ini bukan protokol kompleks, melainkan pengalaman garansi yang bisa dipakai sehari-hari.

---

## Project Definition

GarantID adalah platform garansi digital onchain untuk UMKM, dengan fitur inti:
- Garansi digital (passport) yang dapat dicek publik.
- Riwayat servis sebagai catatan yang rapi dan tidak bisa diubah.
- Klaim sederhana dengan status yang jelas.
- IDRX escrow opsional agar klaim lebih tepercaya.

Target pengguna:
- Pemilik UMKM (merchant): membuat garansi, mengelola klaim.
- Pelanggan: menyimpan link garansi, mengajukan klaim, melihat riwayat.
- Teknisi / staff: menambahkan catatan servis.

Non-goals:
- Tidak menjadi payment gateway.
- Tidak mendorong transaksi jual beli kripto.
- Tidak menggantikan sistem POS; fokus pada garansi dan servis.

---

## Solution Overview

GarantID menggunakan NFT sebagai "passport" garansi. Passport ini menyimpan metadata garansi dan dapat diberi jaminan IDRX opsional. Semua catatan servis dicatat sebagai event onchain sehingga bisa diverifikasi.

Alur singkat:
1) Merchant membuat garansi digital untuk pelanggan.
2) Passport dibagikan via link (WhatsApp/QR).
3) Pelanggan bisa cek status kapan saja.
4) Jika klaim terjadi, pelanggan membuka klaim.
5) Merchant menyetujui atau menolak klaim.
6) Jika disetujui dan escrow ada, IDRX otomatis dibayar ke pelanggan.

---

## How GarantID Solves the Base Track Challenges

1) Poor onboarding
- UI sederhana, bahasa non-teknis.
- Tidak ada istilah seperti IPFS/seed phrase.
- Hanya perlu klik "Masuk" dengan MetaMask.

2) Lack of social coordination
- Semua pihak melihat data yang sama via link garansi.
- Riwayat servis dan status klaim transparan.
- Tidak perlu negosiasi panjang di chat.

3) Limited accessibility for retail users
- Proses klaim hanya butuh nomor garansi.
- Data bisa dibuka di HP, ringan, dan cepat.
- Bisa dipakai sebagai "bukti garansi" saat jual beli produk second-hand.

4) Complex DeFi processes (disederhanakan)
- Escrow IDRX optional, sederhana, dan tidak memerlukan strategi DeFi.
- Tujuannya hanya jaminan klaim, bukan investasi.

---

## IDRX Integration and Compliance Notes

Kenapa IDRX dipakai:
- IDRX digunakan sebagai jaminan klaim, bukan pembayaran produk.
- Memberi sinyal komitmen merchant terhadap klaim garansi.
- Sesuai kebutuhan bonus track IDRX.

Catatan penting:
- IDRX di sini hanya escrow opsional.
- Tidak ada transaksi jual beli barang dengan kripto.
- Flow ini lebih mirip "deposit jaminan" untuk klaim.
- Implementasi mainnet harus mempertimbangkan regulasi yang berlaku.

Untuk hackathon:
- Gunakan Mock IDRX di Base Sepolia.
- Garansi tetap berfungsi walau escrow 0.

---

## Step-by-Step User Flows

### A) Merchant (Pemilik Usaha)
1) Buka app GarantID dan klik "Masuk".
2) Masukkan alamat pelanggan, link bukti pembelian, dan nominal IDRX (opsional).
3) Klik "Buat garansi".
4) Bagikan link garansi ke pelanggan.
5) Jika pelanggan klaim, buka dashboard dan "Putuskan klaim".
6) Tambahkan catatan servis setiap kali ada perbaikan.

### B) Customer (Pelanggan)
1) Terima link garansi digital dari merchant.
2) Simpan link di WhatsApp atau email.
3) Jika klaim, masukkan nomor garansi dan klik "Ajukan klaim".
4) Cek riwayat servis kapan saja.

### C) Staff / Teknisi
1) Buka dashboard merchant.
2) Masukkan nomor garansi.
3) Tulis catatan servis.
4) Simpan catatan agar riwayat tetap rapi.

---

## Case Studies (Realistic Scenarios)

### Case Study 1: Garansi Laptop UMKM
- Toko laptop kecil memberi garansi servis 6 bulan.
- Pelanggan sering kehilangan nota.
- Dengan GarantID, toko membuat passport garansi dan membagikan link.
- Saat klaim, pelanggan tinggal buka link, toko bisa lihat riwayat servis sebelumnya.
- Jika merchant mengunci IDRX escrow, klaim yang disetujui otomatis dibayar.

### Case Study 2: Produk Elektronik Second-hand
- Produk bekas sering diragukan riwayat servisnya.
- Garansi digital bisa dipindahkan bersama ownership NFT.
- Pembeli baru dapat melihat riwayat servis sebelum membeli.

---

## Architecture and Components

Diagram alur sederhana:

```mermaid
flowchart TD
  A[Merchant creates passport] --> B[ServicePassport NFT]
  B --> C[Customer holds passport]
  C --> D[Customer opens claim]
  D --> E[Merchant approves or rejects]
  E -->|Approve| F[Escrow IDRX to customer]
  E -->|Reject| G[Escrow IDRX returned to merchant]
  B --> H[Service events logged]
```

Components:
- Frontend (React Vite + Tailwind + shadcn style)
- Smart Contracts (Foundry)
- Docs (Docusaurus)

---

## Smart Contract Design

Contract utama: `ServicePassport.sol`
- ERC721 passport
- Status lifecycle: Active -> ClaimRequested -> ResolvedPaid / ResolvedReturned
- Escrow IDRX opsional per passport
- Events untuk audit trail

Contract tambahan: `MockIDRX.sol`
- ERC20 mock untuk Base Sepolia
- Mintable oleh owner

---

## Data Model

Passport metadata:
- issuer
- escrowAmount
- status
- metadataURI (link bukti pembelian)

Service event:
- timestamp
- actor
- note

---

## UX Decisions (Non-Technical, UMKM-friendly)

- Bahasa Indonesia sederhana.
- Tidak ada istilah IPFS, tokenId, chainId di UI.
- "Nomor garansi" digunakan sebagai istilah.
- Form ringkas, cocok untuk pemilik usaha.

---

## Deployment and Local Setup (Step-by-Step)

### Prerequisites
- Node.js >= 20.19
- Foundry
- MetaMask (Base Sepolia)

### 1) Smart Contract
```bash
cd smart-contract
cp .env.example .env
# set PRIVATE_KEY, BASE_SEPOLIA_RPC_URL
# optional: MINT_TO, MINT_AMOUNT for mock IDRX
forge test
```

Deploy Mock IDRX (optional):
```bash
forge script script/DeployMockIDRX.s.sol \
  --rpc-url $BASE_SEPOLIA_RPC_URL \
  --broadcast
```

Deploy ServicePassport:
```bash
forge script script/Deploy.s.sol \
  --rpc-url $BASE_SEPOLIA_RPC_URL \
  --broadcast
```

### 2) Frontend
```bash
cd ../frontend
cp .env.example .env
# set RPC + contract + IDRX addresses
npm install
npm run dev
```

### 3) Docs
```bash
cd ../docs/garantid-docs
npm install
npm start
```

---

## Demo Script (Pitch-ready)

1) Buka app GarantID.
2) Tunjukkan bahwa UI sangat sederhana dan mudah dipakai UMKM.
3) Buat garansi baru untuk pelanggan.
4) Perlihatkan link garansi yang bisa dibagikan.
5) Ajukan klaim sebagai pelanggan.
6) Setujui klaim sebagai merchant.
7) Tunjukkan escrow IDRX dilepas otomatis.
8) Jelaskan bahwa ini bukan payment, hanya escrow jaminan.

---

## Roadmap

- Add QR code generation for each passport.
- Add public landing page for brand trust.
- Add batch issuance for UMKM volume tinggi.
- Optional analytics layer (Supabase) untuk insight.

---

## FAQ

Q: Apakah ini pembayaran kripto?
A: Tidak. IDRX hanya escrow opsional untuk klaim garansi.

Q: Apakah bisa tanpa IDRX?
A: Bisa. Escrow 0 artinya hanya garansi digital.

Q: Apakah bisa dipakai di mainnet?
A: Bisa secara teknis, tetapi perlu pertimbangan regulasi sebelum produksi.

Q: Apakah cocok untuk UMKM non-kripto?
A: Ya, UI dibuat agar terasa seperti aplikasi biasa.

---

## License
MIT
