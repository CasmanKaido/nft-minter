'use client'

import { useAccount, useDisconnect } from 'wagmi'
import { useWeb3Modal } from '@web3modal/wagmi/react'
import { useAuth } from '@/hooks/useAuth'

export default function WalletButton() {
    const { address, isConnected } = useAccount()
    const { disconnect } = useDisconnect()
    const { open } = useWeb3Modal()
    const { isAuthenticated, authenticate, logout, isAuthenticating } = useAuth()

    const handleConnect = async () => {
        await open()
    }

    const handleAuth = async () => {
        try {
            await authenticate()
        } catch (error) {
            console.error('Authentication failed:', error)
        }
    }

    const handleDisconnect = () => {
        logout()
        disconnect()
    }

    if (!isConnected) {
        return (
            <button
                onClick={handleConnect}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
                Connect Wallet
            </button>
        )
    }

    if (!isAuthenticated) {
        return (
            <div className="flex items-center gap-4">
                <span className="text-sm text-gray-400">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
                <button
                    onClick={handleAuth}
                    disabled={isAuthenticating}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isAuthenticating ? 'Authenticating...' : 'Sign In'}
                </button>
                <button
                    onClick={handleDisconnect}
                    className="px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition-all duration-300"
                >
                    Disconnect
                </button>
            </div>
        )
    }

    return (
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg border border-gray-700">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-300">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                </span>
            </div>
            <button
                onClick={logout}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm font-semibold rounded-lg transition-all duration-300"
            >
                Sign Out
            </button>
            <button
                onClick={handleDisconnect}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg transition-all duration-300"
            >
                Disconnect
            </button>
        </div>
    )
}
