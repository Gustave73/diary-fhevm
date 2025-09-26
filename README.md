## Onchain Diary (FHEVM)

An end-to-end example DApp demonstrating a privacy‑preserving on‑chain diary using Zama FHEVM concepts. Diary content stays private to the writer: only content hashes are stored on-chain; plaintext remains local and is revealed only after an explicit decrypt action in the UI. Refreshing the page or switching accounts returns entries to the encrypted state by default.

### Features
- Entries are stored on-chain as content hashes
- Content is shown encrypted by default; click Decrypt to reveal
- Switching accounts or refreshing re-encrypts the view (no plaintext persisted)
- Local development with Hardhat; optional deploy to Sepolia

### Repository Layout
- `backend/`: Hardhat workspace with contracts, deployment, and ABI export scripts
- `frontend/`: Vite + React app that connects with MetaMask and FHEVM

### Prerequisites
- Node.js 18+ and npm
- MetaMask browser extension
- Git (optional)

### Quickstart (Local Development)
The following spins up a local Hardhat node, deploys the contract, exports ABI/addresses to the frontend, and starts the React app.

1) Start a local node
```bash
cd backend
npm install
npm run node
```
Keep this terminal running. The node prints funded accounts/private keys for testing.

2) In a new terminal, deploy the contract and export ABI
```bash
cd backend
npm run deploy:local
npm run export-abi
```
This writes `OnchainDiaryABI.ts` and `OnchainDiaryAddresses.ts` to `frontend/abi/`.

3) Start the frontend
```bash
cd frontend
npm install
npm run dev
```
Open the printed local URL (typically `http://localhost:5173`).

4) Configure MetaMask for local network (chainId 31337)
- Add a network with RPC URL `http://localhost:8545` and Chain ID `31337`
- Import one of the private keys shown by `npm run node` (Hardhat local accounts)

5) Use the app
- Connect your wallet in the UI
- Write a diary entry
- Your entry appears in History as encrypted by default; click Decrypt to reveal
- Switching accounts or refreshing returns the entries to encrypted state

### Optional: Deploy to Sepolia
You can deploy the contract to Sepolia and point the frontend to it.

1) Set environment variables for the backend
- `MNEMONIC`: wallet mnemonic (funded on Sepolia)
- `INFURA_API_KEY`: Infura project key (or use another Sepolia RPC)

PowerShell (Windows):
```powershell
$env:MNEMONIC="your twelve words here ..."
$env:INFURA_API_KEY="your_key"
```
macOS/Linux (bash):
```bash
export MNEMONIC="your twelve words here ..."
export INFURA_API_KEY="your_key"
```

2) Build and deploy
```bash
cd backend
npm install
npm run build
npm run deploy:sepolia
npm run export-abi
```
This updates `frontend/abi/OnchainDiaryAddresses.ts` with the deployed address.

3) Frontend
```bash
cd frontend
npm install
npm run dev
```
- Switch MetaMask to the Sepolia network
- Open the app and connect wallet

### Commands Reference
Backend (in `backend/`):
- `npm run node`: start Hardhat local node (chainId 31337)
- `npm run deploy:local`: deploy to local Hardhat
- `npm run deploy:anvil`: deploy to a local Anvil at `http://localhost:8545`
- `npm run deploy:sepolia`: deploy to Sepolia
- `npm run build`: compile contracts
- `npm run test`: run tests
- `npm run export-abi`: export ABI and addresses to `frontend/abi/`

Frontend (in `frontend/`):
- `npm run dev`: start Vite dev server
- `npm run build`: type-check and build
- `npm run preview`: preview build

### How It Works (High Level)
- The contract stores `contentHash` and timestamp for each entry
- The frontend keeps plaintext only in-memory for the active session
- History lists entries encrypted by default; clicking Decrypt tries to resolve plaintext from the current session
- Refreshing or changing accounts clears plaintext so entries reappear encrypted

Note: If you see “Content not available (written in another session)”, it means the plaintext was not created in the current session and therefore cannot be shown.

### Troubleshooting
- Contract address mismatch or ABI errors: re-run `npm run export-abi` after deploying
- Wrong network/chainId: ensure MetaMask is on the same network (31337 locally)
- No accounts in MetaMask: import a local Hardhat private key printed by `npm run node`
- Frontend cannot connect: ensure the backend node is running at `http://localhost:8545`

### Demo
A short demo video is available at `demo.mp4` in the repository root.

### Deploy to GitHub Pages
The repository includes a GitHub Actions workflow that builds the frontend and deploys it to GitHub Pages.

Base path is auto-derived at build time:
- If the repository name equals `<owner>.github.io`, then `basePath` is empty (root).
- Otherwise, `basePath` is set to `/<repo>`.

Steps:
1. Ensure your default branch is `main` (or edit `.github/workflows/deploy-pages.yml` to match your branch).
2. Push to `main` or trigger the workflow manually in Actions.
3. After the first deploy, check Settings → Pages to confirm the site is served.

Local preview with the same base path:
```bash
# For project pages (non <owner>.github.io), replace <repo> accordingly
cd frontend
VITE_BASE_PATH="/<repo>" npm run build
npm run preview
```

Notes:
- The workflow sets `VITE_BASE_PATH` automatically; no manual config is needed for CI builds.
- A `.nojekyll` file is added to the artifact to avoid Jekyll processing.

### License
MIT


