'use client'

import { useState } from 'react'
import WalletButton from '@/components/WalletButton'
import NFTPreview from '@/components/NFTPreview'
import BatchMinter from '@/components/BatchMinter'
import Gallery from '@/components/Gallery'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'mint' | 'batch' | 'gallery'>('mint')
  const [currentSeed, setCurrentSeed] = useState(Date.now())
  const [currentVariant, setCurrentVariant] = useState(0)

  const generateNew = () => {
    setCurrentSeed(Date.now())
    setCurrentVariant(Math.floor(Math.random() * 10))
  }

  const tabs = [
    { id: 'mint' as const, label: 'Mint Single', icon: '🎨' },
    { id: 'batch' as const, label: 'Batch Mint', icon: '📦' },
    { id: 'gallery' as const, label: 'My Collection', icon: '🖼️' },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-blue-600/10 to-cyan-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-2xl">
                  🎨
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">NFT Minter</h1>
                  <p className="text-sm text-gray-400">Procedural Art on Chain</p>
                </div>
              </div>
              <WalletButton />
            </div>
          </div>
        </header>

        {/* Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex gap-2 bg-gray-900/50 backdrop-blur-xl rounded-xl p-2 border border-gray-800">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'mint' && (
            <div className="space-y-8">
              <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-800">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-white mb-2">Create Your NFT</h2>
                    <p className="text-gray-400">
                      Generate a unique procedurally created NFT and mint it to your wallet
                    </p>
                  </div>
                  <button
                    onClick={generateNew}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    🎲 Generate New
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <NFTPreview seed={currentSeed} variant={currentVariant} />
                  </div>

                  <div className="space-y-6">
                    <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                      <h3 className="text-xl font-bold text-white mb-4">How it Works</h3>
                      <div className="space-y-4">
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            1
                          </div>
                          <div>
                            <p className="text-white font-medium">Connect Wallet</p>
                            <p className="text-sm text-gray-400">
                              Connect your Web3 wallet using WalletConnect
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            2
                          </div>
                          <div>
                            <p className="text-white font-medium">Sign In</p>
                            <p className="text-sm text-gray-400">
                              Sign a message to authenticate your session
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            3
                          </div>
                          <div>
                            <p className="text-white font-medium">Generate & Mint</p>
                            <p className="text-sm text-gray-400">
                              Create procedural art and mint it as an NFT
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-xl p-6 border border-purple-700/50">
                      <h3 className="text-lg font-bold text-white mb-2">✨ Features</h3>
                      <ul className="space-y-2 text-sm text-gray-300">
                        <li className="flex items-center gap-2">
                          <span className="text-purple-400">•</span>
                          100+ unique procedural patterns
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-purple-400">•</span>
                          10 color palettes
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-purple-400">•</span>
                          Batch minting support
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-purple-400">•</span>
                          Per-user authentication
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'batch' && (
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-800">
              <BatchMinter />
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="bg-gray-900/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-800">
              <Gallery />
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="border-t border-gray-800 bg-gray-900/50 backdrop-blur-xl mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-gray-400 text-sm">
              <p>NFT Minter - Procedural Art on Chain</p>
              <p className="mt-2">Built with Next.js, WalletConnect & Love 💜</p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
