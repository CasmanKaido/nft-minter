# API Documentation

## Hooks

### useAuth()

Manages user authentication with wallet signatures.

**Returns:**
- \session\: Current user session
- \isAuthenticated\: Boolean authentication status
- \uthenticate()\: Function to sign in
- \logout()\: Function to sign out

### useMint()

Handles NFT minting operations.

**Returns:**
- \mintNFT(config)\: Mint a single NFT
- \atchMint(configs)\: Mint multiple NFTs
- \getUserMints()\: Get user's minted NFTs
- \isMinting\: Boolean minting status

## SVG Generator

### generateProceduralNFT(seed, variant)

Generates a procedural NFT.

**Parameters:**
- \seed\: Number for deterministic generation
- \ariant\: Pattern variant index (0-9)

**Returns:**
- \svg\: SVG string
- \metadata\: NFT metadata object

### generateAllVariants(baseSeed)

Generates all 100 variants.

**Parameters:**
- \aseSeed\: Base seed for generation

**Returns:**
- Array of GeneratedSVG objects
