'use client'

import { useState, useEffect } from 'react'
import { generateProceduralNFT, GeneratedSVG } from '@/lib/svgGenerator'
import { useMint } from '@/hooks/useMint'
import { useAuth } from '@/hooks/useAuth'

interface NFTPreviewProps {
    seed: number
    variant: number
    onMint?: (svg: GeneratedSVG) => void
    showMintButton?: boolean
}

export default function NFTPreview({ seed, variant, onMint, showMintButton = true }: NFTPreviewProps) {
    const [nftData, setNftData] = useState<GeneratedSVG | null>(null)
    const { mintNFT, isMinting } = useMint()
    const { isAuthenticated } = useAuth()

    useEffect(() => {
        const data = generateProceduralNFT(seed, variant)
        setNftData(data)
    }, [seed, variant])

    const handleMint = async () => {
        if (!nftData) return

        if (onMint) {
            onMint(nftData)
            return
        }

        const result = await mintNFT({
            svgData: nftData.svg,
            metadata: nftData.metadata,
        })

        if (result.success) {
            alert('NFT minted successfully!')
        } else {
            alert(`Minting failed: ${result.error}`)
        }
    }

    if (!nftData) {
        return (
            <div className="flex items-center justify-center w-full h-64 bg-gray-800 rounded-lg animate-pulse">
                <div className="text-gray-400">Generating...</div>
            </div>
        )
    }

    return (
        <div className="group relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-purple-500/20">
            {/* NFT Image */}
            <div className="relative aspect-square bg-black">
                <div
                    className="w-full h-full"
                    dangerouslySetInnerHTML={{ __html: nftData.svg }}
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="w-full">
                        <div className="text-white font-semibold mb-2">NFT #{seed}</div>
                        <div className="flex flex-wrap gap-2 mb-3">
                            <span className="px-2 py-1 bg-purple-600/80 text-white text-xs rounded-full">
                                {nftData.metadata.pattern}
                            </span>
                            <span className="px-2 py-1 bg-pink-600/80 text-white text-xs rounded-full">
                                Complexity: {nftData.metadata.complexity}/10
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Metadata */}
            <div className="p-4 bg-gray-900">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-white">Procedural NFT</h3>
                    <span className="text-sm text-gray-400">#{seed}</span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs text-gray-500">Pattern:</span>
                    <span className="text-sm text-purple-400 font-medium capitalize">{nftData.metadata.pattern}</span>
                </div>

                <div className="flex gap-1 mb-4">
                    {nftData.metadata.colors.slice(0, 5).map((color, i) => (
                        <div
                            key={i}
                            className="w-8 h-8 rounded-md border-2 border-gray-700"
                            style={{ backgroundColor: color }}
                            title={color}
                        />
                    ))}
                </div>

                {showMintButton && (
                    <button
                        onClick={handleMint}
                        disabled={isMinting || !isAuthenticated}
                        className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                    >
                        {isMinting ? 'Minting...' : isAuthenticated ? 'Mint NFT' : 'Sign In to Mint'}
                    </button>
                )}
            </div>
        </div>
    )
}
