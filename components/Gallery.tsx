'use client'

import { useEffect, useState } from 'react'
import { useMint } from '@/hooks/useMint'
import { useAccount } from 'wagmi'

export default function Gallery() {
    const [mints, setMints] = useState<any[]>([])
    const { getUserMints } = useMint()
    const { address } = useAccount()

    useEffect(() => {
        if (address) {
            const userMints = getUserMints()
            setMints(userMints)
        }
    }, [address])

    const refreshGallery = () => {
        if (address) {
            const userMints = getUserMints()
            setMints(userMints)
        }
    }

    if (!address) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-400">Connect your wallet to view your NFTs</p>
            </div>
        )
    }

    if (mints.length === 0) {
        return (
            <div className="text-center py-12">
                <div className="inline-block p-8 bg-gray-900 rounded-2xl border border-gray-800">
                    <svg
                        className="w-16 h-16 mx-auto mb-4 text-gray-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                    </svg>
                    <p className="text-gray-400">No NFTs minted yet</p>
                    <p className="text-gray-500 text-sm mt-2">Start minting to build your collection!</p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Your Collection</h2>
                <button
                    onClick={refreshGallery}
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm font-semibold rounded-lg transition-all duration-300"
                >
                    Refresh
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {mints.map((mint, index) => {
                    // Parse the metadata URI
                    let imageData = ''
                    let nftMetadata: any = {}

                    try {
                        const base64Data = mint.metadataUri.split(',')[1]
                        const jsonStr = atob(base64Data)
                        nftMetadata = JSON.parse(jsonStr)
                        imageData = nftMetadata.image
                    } catch (error) {
                        console.error('Failed to parse metadata:', error)
                    }

                    return (
                        <div
                            key={index}
                            className="group bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-purple-500/20"
                        >
                            <div className="relative aspect-square bg-black">
                                {imageData && (
                                    <img
                                        src={imageData}
                                        alt={nftMetadata.name || 'NFT'}
                                        className="w-full h-full object-cover"
                                    />
                                )}
                            </div>

                            <div className="p-4">
                                <h3 className="text-lg font-bold text-white mb-2">
                                    {nftMetadata.name || 'Procedural NFT'}
                                </h3>

                                <p className="text-sm text-gray-400 mb-4">
                                    {nftMetadata.description || 'A unique procedurally generated NFT'}
                                </p>

                                {nftMetadata.attributes && (
                                    <div className="space-y-2">
                                        {nftMetadata.attributes.map((attr: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between text-xs">
                                                <span className="text-gray-500">{attr.trait_type}:</span>
                                                <span className="text-purple-400 font-medium">{attr.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div className="mt-4 pt-4 border-t border-gray-800">
                                    <div className="text-xs text-gray-500">
                                        Minted: {new Date(mint.timestamp).toLocaleDateString()}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
