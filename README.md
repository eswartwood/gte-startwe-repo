# Global Token Exchange — Starter Minting Repo (Polygon)

This repo is a **zero‑friction starter kit** to get you minting tonight and wire up your `.eth` domains.

---

## 0) Attach your .ETH domains to the site (ENS)
You’ll do this **after** deploying the site (Step 2) so you have a URL.

1. Open **app.ens.domains** and connect the wallet that owns `freedomfirst.eth` / `globaltokenexchange.eth`.
2. Select your domain → **Records**.
3. Add/update:
   - **Text → `url`**: your site URL (e.g., `https://freedomfirst.vercel.app`).
   - **Text → `description`**: `Global Token Exchange – Mint. Own. Monetize.`
4. (Optional) For full decentralized hosting later: set **Content Hash** to an IPFS CID after you pin the site to IPFS. For now, Vercel + `url` text record is perfect.
5. Repeat for each `.eth` you own.

> Tip: Some browsers resolve `.eth` automatically (Brave/Opera). For others, link the `.eth` in bios and QR codes.

---

## 1) Quick Start — Frontend (Vercel)
This gives you a clean splash with **Connect Wallet**, **Mint Media**, and **Mint Asset** buttons.

### Deploy
1. Create a new Git repo with these files (or upload the zip to Vercel directly).
2. In Vercel, **New Project → Import** the repo/zip folder.
3. Use defaults. When it finishes, copy the URL, e.g., `https://freedomfirst.vercel.app`.
4. Go back to **Step 0** to add that URL into your ENS text record.

### Configure the contract on the page
The frontend looks for a contract at `src/config.js`.
- Put your deployed contract address in `CONTRACT_ADDRESS`.
- Keep `CHAIN_ID` as Polygon Amoy testnet for testing (137 is mainnet, 80002 is Amoy).

---

## 2) Smart Contract (Polygon Amoy testnet first)
You can deploy a basic ERC‑721 with token‑URI storage using **Hardhat**.

### Prereqs
- Node 18+
- A Polygon Amoy testnet RPC (Alchemy or Infura) and some test MATIC in your wallet.
- Your wallet **private key** (use a burner/test key for Amoy).

### Setup
```bash
npm install
cp .env.example .env
# edit .env with your PRIVATE_KEY and AMOY_RPC
npx hardhat compile
npx hardhat run deploy/01_deploy.js --network amoy
```
Copy the printed **contract address** into `src/config.js` → `CONTRACT_ADDRESS`.

### Test a mint from CLI (optional)
```bash
node scripts/mint.js "ipfs://QmYourMediaCID/metadata.json"
```

---

## 3) Minting from the Webpage
- Click **Connect Wallet**.
- Paste or keep the default IPFS URL and press **Mint Media** (or **Mint Asset** — same function, just labeled).
- Confirm in MetaMask on Polygon Amoy (chain 80002).

If you haven’t deployed the contract yet, the page will warn you that `CONTRACT_ADDRESS` is empty.

---

## 4) Token Media & Storage
For tonight, use **Pinata** or **Filebase** to pin a small media file and a simple `metadata.json`:
```json
{
  "name": "Demo Token",
  "description": "First mint on Global Token Exchange (demo).",
  "image": "ipfs://Qm.../image.png"
}
```
Use that metadata CID as the **Token URI** when minting.

---

## 5) Switch to Mainnet later
- Change RPC to Polygon Mainnet.
- Fund your deployer wallet with MATIC.
- Update `CHAIN_ID` in `src/config.js` to `137` and re‑deploy.

---

## 6) Safety
- Never commit real private keys. Keep `.env` local.
- Use a fresh burner wallet for testnet.
- Verify contracts before moving to mainnet.

---

**You’re ready.** Deploy the site → add the URL to ENS → deploy contract → paste address into `src/config.js` → mint.
