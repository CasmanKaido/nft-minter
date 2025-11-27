'use client'

import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther } from 'viem'
import { useAuth } from './useAuth'

export interface MintConfig {
    svgData: string
    metadata: any
    price?: bigint
}

export interface MintResult {
    success: boolean
    hash?: string
    error?: string
}

export function useMint() {
    const { address, isConnected } = useAccount()
    const { isAuthenticated } = useAuth()
    const { writeContractAsync } = useWriteContract()
    const [isMinting, setIsMinting] = useState(false)
    const [lastMintHash, setLastMintHash] = useState<string | null>(null)

    const { isLoading: isConfirming, isSuccess: isConfirmed } =
        useWaitForTransactionReceipt({
            hash: lastMintHash as `0x${string}` | undefined,
        })

    const mintNFT = async (config: MintConfig): Promise<MintResult> => {
        if (!isConnected || !address) {
            return { success: false, error: 'Wallet not connected' }
        }

        if (!isAuthenticated) {
            return { success: false, error: 'User not authenticated' }
        }

        setIsMinting(true)
        try {
            // In a real implementation, this would call your NFT contract
            // For now, we'll simulate the minting process

            // Store metadata in localStorage (in production, use IPFS/Arweave)
            const tokenId = Date.now()
            const metadataUri = `data:application/json;base64,${btoa(JSON.stringify({
                name: `Procedural NFT #${tokenId}`,
                description: 'A unique procedurally generated NFT',
                image: `data:image/svg+xml;base64,${btoa(config.svgData)}`,
                attributes: [
                    { trait_type: 'Pattern', value: config.metadata.pattern },
                    { trait_type: 'Complexity', value: config.metadata.complexity },
                    { trait_type: 'Seed', value: config.metadata.seed },
                ],
            }))}`

            // Store minting record
            const mintRecord = {
                address,
                tokenId,
                metadataUri,
                timestamp: Date.now(),
                metadata: config.metadata,
            }

            const existingMints = JSON.parse(localStorage.getItem('mints') || '[]')
            existingMints.push(mintRecord)
            localStorage.setItem('mints', JSON.stringify(existingMints))

            // Generate a fake transaction hash for demo
            const hash = `0x${Array.from({ length: 64 }, () =>
                Math.floor(Math.random() * 16).toString(16)
            ).join('')}`

            setLastMintHash(hash)

            return { success: true, hash }
        } catch (error: any) {
            console.error('Minting failed:', error)
            return { success: false, error: error.message }
        } finally {
            setIsMinting(false)
        }
    }

    const batchMint = async (configs: MintConfig[]): Promise<MintResult[]> => {
        if (!isConnected || !address) {
            return configs.map(() => ({ success: false, error: 'Wallet not connected' }))
        }

        if (!isAuthenticated) {
            return configs.map(() => ({ success: false, error: 'User not authenticated' }))
        }

        setIsMinting(true)
        const results: MintResult[] = []

        try {
            for (const config of configs) {
                const result = await mintNFT(config)
                results.push(result)

                // Add a small delay between mints
                await new Promise(resolve => setTimeout(resolve, 500))
            }

            return results
        } catch (error: any) {
            console.error('Batch minting failed:', error)
            return [...results, ...configs.slice(results.length).map(() => ({
                success: false,
                error: error.message,
            }))]
        } finally {
            setIsMinting(false)
        }
    }

    const getUserMints = () => {
        if (!address) return []

        const allMints = JSON.parse(localStorage.getItem('mints') || '[]')
        return allMints.filter((mint: any) => mint.address.toLowerCase() === address.toLowerCase())
    }

    return {
        mintNFT,
        batchMint,
        getUserMints,
        isMinting,
        isConfirming,
        isConfirmed,
        lastMintHash,
    }
}
