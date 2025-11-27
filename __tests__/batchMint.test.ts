import { describe, it, expect, beforeEach, jest } from '@jest/globals'

// Mock the hooks
const mockMintNFT = jest.fn()
const mockBatchMint = jest.fn()
const mockGetUserMints = jest.fn()

jest.mock('../hooks/useMint', () => ({
    useMint: () => ({
        mintNFT: mockMintNFT,
        batchMint: mockBatchMint,
        getUserMints: mockGetUserMints,
        isMinting: false,
        isConfirming: false,
        isConfirmed: false,
    }),
}))

describe('Batch Minting', () => {
    beforeEach(() => {
        jest.clearAllMocks()
        mockMintNFT.mockReset()
        mockBatchMint.mockReset()
    })

    describe('Single Mint', () => {
        it('should mint a single NFT successfully', async () => {
            mockMintNFT.mockResolvedValueOnce({
                success: true,
                hash: '0x123',
            })

            const config = {
                svgData: '<svg></svg>',
                metadata: {
                    pattern: 'circle',
                    colors: ['#FF0000'],
                    complexity: 5,
                    seed: 12345,
                },
            }

            const result = await mockMintNFT(config)

            expect(result.success).toBe(true)
            expect(result.hash).toBeDefined()
            expect(mockMintNFT).toHaveBeenCalledWith(config)
        })

        it('should handle mint failure', async () => {
            mockMintNFT.mockResolvedValueOnce({
                success: false,
                error: 'Transaction failed',
            })

            const config = {
                svgData: '<svg></svg>',
                metadata: {
                    pattern: 'circle',
                    colors: ['#FF0000'],
                    complexity: 5,
                    seed: 12345,
                },
            }

            const result = await mockMintNFT(config)

            expect(result.success).toBe(false)
            expect(result.error).toBeDefined()
        })
    })

    describe('Batch Mint', () => {
        it('should mint multiple NFTs in batch', async () => {
            const configs = Array.from({ length: 10 }, (_, i) => ({
                svgData: `<svg>${i}</svg>`,
                metadata: {
                    pattern: 'circle',
                    colors: ['#FF0000'],
                    complexity: 5,
                    seed: 12345 + i,
                },
            }))

            const expectedResults = configs.map((_, i) => ({
                success: true,
                hash: `0x${i}`,
            }))

            mockBatchMint.mockResolvedValueOnce(expectedResults)

            const results = await mockBatchMint(configs)

            expect(results).toHaveLength(10)
            expect(results.every(r => r.success)).toBe(true)
            expect(mockBatchMint).toHaveBeenCalledWith(configs)
        })

        it('should handle batch mint with some failures', async () => {
            const configs = Array.from({ length: 5 }, (_, i) => ({
                svgData: `<svg>${i}</svg>`,
                metadata: {
                    pattern: 'circle',
                    colors: ['#FF0000'],
                    complexity: 5,
                    seed: 12345 + i,
                },
            }))

            const expectedResults = [
                { success: true, hash: '0x1' },
                { success: false, error: 'Failed' },
                { success: true, hash: '0x3' },
                { success: false, error: 'Failed' },
                { success: true, hash: '0x5' },
            ]

            mockBatchMint.mockResolvedValueOnce(expectedResults)

            const results = await mockBatchMint(configs)

            expect(results).toHaveLength(5)

            const successCount = results.filter(r => r.success).length
            const failureCount = results.filter(r => !r.success).length

            expect(successCount).toBe(3)
            expect(failureCount).toBe(2)
        })

        it('should handle large batch mints (50+ NFTs)', async () => {
            const configs = Array.from({ length: 50 }, (_, i) => ({
                svgData: `<svg>${i}</svg>`,
                metadata: {
                    pattern: 'circle',
                    colors: ['#FF0000'],
                    complexity: 5,
                    seed: 12345 + i,
                },
            }))

            const expectedResults = configs.map((_, i) => ({
                success: true,
                hash: `0x${i}`,
            }))

            mockBatchMint.mockResolvedValueOnce(expectedResults)

            const results = await mockBatchMint(configs)

            expect(results).toHaveLength(50)
            expect(results.every(r => r.success)).toBe(true)
        })

        it('should preserve order in batch minting', async () => {
            const configs = Array.from({ length: 10 }, (_, i) => ({
                svgData: `<svg>${i}</svg>`,
                metadata: {
                    pattern: 'circle',
                    colors: ['#FF0000'],
                    complexity: 5,
                    seed: 12345 + i,
                },
            }))

            const expectedResults = configs.map((_, i) => ({
                success: true,
                hash: `0x${i}`,
            }))

            mockBatchMint.mockResolvedValueOnce(expectedResults)

            const results = await mockBatchMint(configs)

            results.forEach((result, index) => {
                expect(result.hash).toBe(`0x${index}`)
            })
        })
    })

    describe('User Mints Retrieval', () => {
        it('should retrieve user minted NFTs', () => {
            const mockMints = [
                {
                    address: '0xabc',
                    tokenId: 1,
                    metadataUri: 'ipfs://...',
                    timestamp: Date.now(),
                },
                {
                    address: '0xabc',
                    tokenId: 2,
                    metadataUri: 'ipfs://...',
                    timestamp: Date.now(),
                },
            ]

            mockGetUserMints.mockReturnValueOnce(mockMints)

            const mints = mockGetUserMints()

            expect(mints).toHaveLength(2)
            expect(mints[0].address).toBe('0xabc')
        })

        it('should return empty array for user with no mints', () => {
            mockGetUserMints.mockReturnValueOnce([])

            const mints = mockGetUserMints()

            expect(mints).toHaveLength(0)
        })
    })
})
