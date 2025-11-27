'use client'

import { useState } from 'react'
import { generateAllVariants, GeneratedSVG } from '@/lib/svgGenerator'
import { useMint } from '@/hooks/useMint'
import { useAuth } from '@/hooks/useAuth'

export default function BatchMinter() {
    const [selectedNFTs, setSelectedNFTs] = useState<GeneratedSVG[]>([])
    const [allVariants, setAllVariants] = useState<GeneratedSVG[]>([])
    const [isBatchMinting, setIsBatchMinting] = useState(false)
    const [mintResults, setMintResults] = useState<any[]>([])
    const { batchMint } = useMint()
    const { isAuthenticated } = useAuth()

    const generateVariants = () => {
        const variants = generateAllVariants(Date.now())
        setAllVariants(variants)
        setSelectedNFTs([])
    }

    const toggleSelection = (variant: GeneratedSVG) => {
        setSelectedNFTs((prev) => {
            const exists = prev.find((v) => v.metadata.seed === variant.metadata.seed)
            if (exists) {
                return prev.filter((v) => v.metadata.seed !== variant.metadata.seed)
            }
            return [...prev, variant]
        })
    }

    const selectAll = () => {
        if (selectedNFTs.length === allVariants.length) {
            setSelectedNFTs([])
        } else {
            setSelectedNFTs(allVariants)
        }
    }

    const handleBatchMint = async () => {
        if (selectedNFTs.length === 0) return

        setIsBatchMinting(true)
        setMintResults([])

        const configs = selectedNFTs.map((nft) => ({
            svgData: nft.svg,
            metadata: nft.metadata,
        }))

        const results = await batchMint(configs)
        setMintResults(results)
        setIsBatchMinting(false)

        const successCount = results.filter((r) => r.success).length
        alert(`Batch mint complete! ${successCount}/${results.length} NFTs minted successfully.`)
    }

    return (
        <div className="space-y-6">
            {/* Controls */}
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-4">Batch Minting</h2>

                <div className="flex flex-wrap gap-4">
                    <button
                        onClick={generateVariants}
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                        Generate 100 Variants
                    </button>

                    {allVariants.length > 0 && (
                        <>
                            <button
                                onClick={selectAll}
                                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition-all duration-300"
                            >
                                {selectedNFTs.length === allVariants.length ? 'Deselect All' : 'Select All'}
                            </button>

                            <button
                                onClick={handleBatchMint}
                                disabled={selectedNFTs.length === 0 || !isAuthenticated || isBatchMinting}
                                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                            >
                                {isBatchMinting
                                    ? `Minting ${selectedNFTs.length} NFTs...`
                                    : `Mint Selected (${selectedNFTs.length})`}
                            </button>
                        </>
                    )}
                </div>

                {allVariants.length > 0 && (
                    <div className="mt-4 text-sm text-gray-400">
                        <p>Generated: {allVariants.length} variants</p>
                        <p>Selected: {selectedNFTs.length} NFTs</p>
                    </div>
                )}
            </div>

            {/* Grid */}
            {allVariants.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {allVariants.map((variant, index) => {
                        const isSelected = selectedNFTs.some(
                            (v) => v.metadata.seed === variant.metadata.seed
                        )

                        return (
                            <div
                                key={index}
                                onClick={() => toggleSelection(variant)}
                                className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-300 ${isSelected
                                        ? 'border-purple-500 ring-4 ring-purple-500/30 scale-95'
                                        : 'border-gray-800 hover:border-gray-600'
                                    }`}
                            >
                                <div className="relative aspect-square bg-black">
                                    <div
                                        className="w-full h-full"
                                        dangerouslySetInnerHTML={{ __html: variant.svg }}
                                    />

                                    {isSelected && (
                                        <div className="absolute top-2 right-2 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                                            <svg
                                                className="w-4 h-4 text-white"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                        </div>
                                    )}
                                </div>

                                <div className="p-2 bg-gray-900">
                                    <div className="text-xs text-gray-400 truncate capitalize">
                                        {variant.metadata.pattern}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}

            {/* Results */}
            {mintResults.length > 0 && (
                <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                    <h3 className="text-xl font-bold text-white mb-4">Mint Results</h3>
                    <div className="space-y-2">
                        {mintResults.map((result, index) => (
                            <div
                                key={index}
                                className={`p-3 rounded-lg ${result.success ? 'bg-green-900/20 border border-green-700' : 'bg-red-900/20 border border-red-700'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-300">NFT #{index + 1}</span>
                                    <span
                                        className={`text-sm font-medium ${result.success ? 'text-green-400' : 'text-red-400'
                                            }`}
                                    >
                                        {result.success ? 'Success' : 'Failed'}
                                    </span>
                                </div>
                                {result.hash && (
                                    <div className="text-xs text-gray-500 mt-1 truncate">
                                        {result.hash}
                                    </div>
                                )}
                                {result.error && (
                                    <div className="text-xs text-red-400 mt-1">{result.error}</div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
