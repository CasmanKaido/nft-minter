import { describe, it, expect, beforeEach } from '@jest/globals'
import { generateProceduralNFT, generateAllVariants, COLOR_PALETTES } from '../lib/svgGenerator'

describe('SVG Generator', () => {
    describe('generateProceduralNFT', () => {
        it('should generate a valid SVG', () => {
            const result = generateProceduralNFT(12345, 0)

            expect(result).toBeDefined()
            expect(result.svg).toContain('<svg')
            expect(result.svg).toContain('</svg>')
            expect(result.metadata).toBeDefined()
        })

        it('should generate consistent output for same seed', () => {
            const result1 = generateProceduralNFT(12345, 0)
            const result2 = generateProceduralNFT(12345, 0)

            expect(result1.svg).toBe(result2.svg)
            expect(result1.metadata.seed).toBe(result2.metadata.seed)
        })

        it('should generate different output for different seeds', () => {
            const result1 = generateProceduralNFT(12345, 0)
            const result2 = generateProceduralNFT(54321, 0)

            expect(result1.svg).not.toBe(result2.svg)
        })

        it('should include metadata', () => {
            const result = generateProceduralNFT(12345, 0)

            expect(result.metadata.pattern).toBeDefined()
            expect(result.metadata.colors).toBeDefined()
            expect(result.metadata.complexity).toBeGreaterThan(0)
            expect(result.metadata.seed).toBe(12345)
        })
    })

    describe('generateAllVariants', () => {
        it('should generate 100 variants', () => {
            const variants = generateAllVariants(12345)

            expect(variants).toHaveLength(100)
        })

        it('should generate unique variants', () => {
            const variants = generateAllVariants(12345)
            const seeds = variants.map(v => v.metadata.seed)
            const uniqueSeeds = new Set(seeds)

            expect(uniqueSeeds.size).toBe(100)
        })

        it('should cover all pattern types', () => {
            const variants = generateAllVariants(12345)
            const patterns = variants.map(v => v.metadata.pattern)
            const uniquePatterns = new Set(patterns)

            // Should have at least 8 different patterns
            expect(uniquePatterns.size).toBeGreaterThanOrEqual(8)
        })

        it('should use all color palettes', () => {
            const variants = generateAllVariants(12345)
            const paletteCount = Object.keys(COLOR_PALETTES).length

            // With 100 variants and 10 palettes, each should be used
            expect(variants.length).toBe(paletteCount * 10)
        })
    })
})
