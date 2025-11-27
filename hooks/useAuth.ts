'use client'

import { useAccount, useSignMessage } from 'wagmi'
import { useState, useEffect } from 'react'

export interface UserSession {
    address: string
    signature?: string
    timestamp: number
    nonce: string
}

export function useAuth() {
    const { address, isConnected } = useAccount()
    const { signMessageAsync } = useSignMessage()
    const [session, setSession] = useState<UserSession | null>(null)
    const [isAuthenticating, setIsAuthenticating] = useState(false)

    // Load session from localStorage
    useEffect(() => {
        if (address && isConnected) {
            const storedSession = localStorage.getItem(`session_${address}`)
            if (storedSession) {
                const parsed = JSON.parse(storedSession)
                // Check if session is still valid (24 hours)
                const now = Date.now()
                if (now - parsed.timestamp < 24 * 60 * 60 * 1000) {
                    setSession(parsed)
                    return
                }
            }
        }
    }, [address, isConnected])

    const authenticate = async () => {
        if (!address || !isConnected) {
            throw new Error('Wallet not connected')
        }

        setIsAuthenticating(true)
        try {
            // Generate a nonce
            const nonce = Math.random().toString(36).substring(2, 15)
            const timestamp = Date.now()

            // Create authentication message
            const message = `Sign this message to authenticate with NFT Minter\n\nAddress: ${address}\nNonce: ${nonce}\nTimestamp: ${timestamp}`

            // Sign the message
            const signature = await signMessageAsync({ message })

            const newSession: UserSession = {
                address,
                signature,
                timestamp,
                nonce,
            }

            // Store session
            setSession(newSession)
            localStorage.setItem(`session_${address}`, JSON.stringify(newSession))

            return newSession
        } catch (error) {
            console.error('Authentication failed:', error)
            throw error
        } finally {
            setIsAuthenticating(false)
        }
    }

    const logout = () => {
        if (address) {
            localStorage.removeItem(`session_${address}`)
        }
        setSession(null)
    }

    const isAuthenticated = !!session && !!address && session.address === address

    return {
        session,
        isAuthenticated,
        isAuthenticating,
        authenticate,
        logout,
    }
}
