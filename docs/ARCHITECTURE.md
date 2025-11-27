# Architecture Overview

## Project Structure

- \/app\: Next.js app router pages
- \/components\: React components
- \/hooks\: Custom React hooks
- \/lib\: Utility libraries
- \/config\: Configuration files
- \/context\: React context providers
- \/__tests__\: Test files

## Data Flow

1. User connects wallet via WalletConnect
2. User authenticates with signature
3. User generates/selects NFT
4. User mints NFT
5. NFT stored in user's collection

## State Management

- Wagmi for blockchain state
- React hooks for local state
- LocalStorage for persistence
