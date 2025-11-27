# NFT Minter - Procedural NFTs with WalletConnect

A Next.js application for minting unique procedurally generated NFTs using WalletConnect authentication.

## Features

✨ **100+ Unique Variants** - Generate procedural SVG art with 10 different patterns and 10 color palettes

🔐 **Per-User Authentication** - Secure wallet-based authentication with signature verification

📦 **Batch Minting** - Mint multiple NFTs at once with batch processing

🎨 **Procedural Art** - Every NFT is uniquely generated using mathematical algorithms

🌐 **Multi-Chain Support** - Connect to Ethereum, Polygon, Arbitrum, Base, and Optimism

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Authentication**: WalletConnect / Web3Modal
- **Blockchain**: Wagmi + Viem
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- A WalletConnect Project ID (get one at [https://cloud.walletconnect.com](https://cloud.walletconnect.com))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd nft-minter
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file:
```bash
cp env.example.txt .env.local
```

4. Add your WalletConnect Project ID to `.env.local`:
```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your-project-id-here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
nft-minter/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── WalletButton.tsx   # Wallet connection component
│   ├── NFTPreview.tsx     # NFT preview and mint
│   ├── BatchMinter.tsx    # Batch minting interface
│   └── Gallery.tsx        # User's NFT collection
├── hooks/                 # Custom React hooks
│   ├── useAuth.ts         # Authentication logic
│   └── useMint.ts         # Minting functionality
├── lib/                   # Utility libraries
│   └── svgGenerator.ts    # Procedural SVG generation
├── config/                # Configuration files
│   └── wagmi.ts          # Wagmi/WalletConnect config
├── context/               # React context providers
│   └── Web3Provider.tsx   # Web3 context wrapper
└── __tests__/            # Test files
    ├── svgGenerator.test.ts
    ├── batchMint.test.ts
    └── auth.test.ts
```

## How It Works

### 1. Connect Wallet
Users connect their Web3 wallet using WalletConnect, supporting multiple wallet providers including MetaMask, Coinbase Wallet, and more.

### 2. Authenticate
After connecting, users sign a message to create an authenticated session. Sessions are stored locally and valid for 24 hours.

### 3. Generate NFTs
The app generates unique procedural art using:
- **10 Pattern Types**: Circles, Polygons, Lines, Rectangles, Stars, Waves, Spirals, Gradients, Mosaics, Radials
- **10 Color Palettes**: Cosmic, Ocean, Forest, Sunset, Neon, Royal, Fire, Ice, Earth, Electric
- **Seeded Randomness**: Each NFT is reproducible from its seed value

### 4. Mint
Users can mint individual NFTs or batch mint multiple NFTs at once. Metadata is stored on-chain (currently simulated for demo purposes).

## Procedural Generation

The SVG generator uses deterministic algorithms to create unique art:

```typescript
// Generate a single NFT
const nft = generateProceduralNFT(seed, variant)

// Generate all 100 variants
const variants = generateAllVariants(baseSeed)
```

Each NFT includes:
- Unique SVG artwork
- Pattern type
- Color palette
- Complexity score
- Seed value

## Authentication Flow

1. User connects wallet via WalletConnect
2. App generates a unique nonce
3. User signs authentication message
4. Session is created and stored locally
5. Session validates for 24 hours

```typescript
const { authenticate, isAuthenticated, logout } = useAuth()

// Sign in
await authenticate()

// Sign out
logout()
```

## Batch Minting

Batch mint up to 100 NFTs at once:

1. Generate variants
2. Select desired NFTs
3. Click "Mint Selected"
4. NFTs are minted sequentially
5. Results are displayed with transaction hashes

## Testing

Run the test suite:

```bash
npm test
```

Test coverage includes:
- SVG generation
- Batch minting logic
- Authentication flows
- Session management

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Environment Variables

Required for production:
```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your-project-id
```

## Contributing

This project is designed to accumulate commits. To contribute:

1. Fork the repository
2. Create a feature branch
3. Make small, focused commits
4. Push to your fork
5. Create a pull request

## Roadmap

- [ ] Smart contract deployment
- [ ] IPFS integration for metadata
- [ ] NFT marketplace integration
- [ ] Rarity scoring system
- [ ] Advanced pattern customization
- [ ] Animation support
- [ ] 3D SVG rendering

## License

MIT License - feel free to use this project for learning and development.

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [WalletConnect Docs](https://docs.walletconnect.com/)
- [Wagmi Documentation](https://wagmi.sh/)
- [Viem Documentation](https://viem.sh/)

## Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Review the code examples

---

Built with ❤️ using Next.js and WalletConnect
