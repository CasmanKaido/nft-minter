/**
 * Procedural SVG Generator for NFTs
 * Generates unique SVG art based on seed values
 */

export interface SVGConfig {
    seed: number
    width?: number
    height?: number
    palette?: string[]
}

export interface GeneratedSVG {
    svg: string
    metadata: {
        pattern: string
        colors: string[]
        complexity: number
        seed: number
    }
}

// Color palettes for different themes
export const COLOR_PALETTES = {
    cosmic: ['#FF006E', '#FB5607', '#FFBE0B', '#8338EC', '#3A86FF'],
    ocean: ['#03045E', '#0077B6', '#00B4D8', '#90E0EF', '#CAF0F8'],
    forest: ['#2D6A4F', '#40916C', '#52B788', '#74C69D', '#95D5B2'],
    sunset: ['#FF0A54', '#FF477E', '#FF5C8A', '#FF85A1', '#FF99AC'],
    neon: ['#00F5FF', '#08F7FE', '#09FBD3', '#FE53BB', '#F5D300'],
    royal: ['#240046', '#3C096C', '#5A189A', '#7209B7', '#9D4EDD'],
    fire: ['#D00000', '#DC2F02', '#E85D04', '#F48C06', '#FAA307'],
    ice: ['#C9E4F7', '#A4D4F4', '#7FC3F1', '#5BB3EE', '#36A2EB'],
    earth: ['#582F0E', '#7F4F24', '#936639', '#A68A64', '#B6AD90'],
    electric: ['#FFFF00', '#FFED4E', '#FFDB58', '#FFC900', '#FFB700'],
}

// Pattern generators
export function generateCirclePattern(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette = COLOR_PALETTES.cosmic } = config
    const random = seededRandom(seed)

    const numCircles = 10 + Math.floor(random() * 30)
    let circles = ''

    for (let i = 0; i < numCircles; i++) {
        const cx = random() * width
        const cy = random() * height
        const r = 10 + random() * 100
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.3 + random() * 0.7

        circles += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}" />\n`
    }

    return circles
}

export function generatePolygonPattern(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette = COLOR_PALETTES.cosmic } = config
    const random = seededRandom(seed)

    const numPolygons = 5 + Math.floor(random() * 15)
    let polygons = ''

    for (let i = 0; i < numPolygons; i++) {
        const numPoints = 3 + Math.floor(random() * 5)
        let points = ''

        for (let j = 0; j < numPoints; j++) {
            const x = random() * width
            const y = random() * height
            points += `${x},${y} `
        }

        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.3 + random() * 0.7

        polygons += `<polygon points="${points}" fill="${color}" opacity="${opacity}" />\n`
    }

    return polygons
}

export function generateLinePattern(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette = COLOR_PALETTES.cosmic } = config
    const random = seededRandom(seed)

    const numLines = 20 + Math.floor(random() * 50)
    let lines = ''

    for (let i = 0; i < numLines; i++) {
        const x1 = random() * width
        const y1 = random() * height
        const x2 = random() * width
        const y2 = random() * height
        const color = palette[Math.floor(random() * palette.length)]
        const strokeWidth = 1 + random() * 10
        const opacity = 0.3 + random() * 0.7

        lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${strokeWidth}" opacity="${opacity}" />\n`
    }

    return lines
}

export function generateRectPattern(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette = COLOR_PALETTES.cosmic } = config
    const random = seededRandom(seed)

    const numRects = 10 + Math.floor(random() * 20)
    let rects = ''

    for (let i = 0; i < numRects; i++) {
        const x = random() * width
        const y = random() * height
        const w = 10 + random() * 150
        const h = 10 + random() * 150
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.3 + random() * 0.7
        const rotation = random() * 360

        rects += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" opacity="${opacity}" transform="rotate(${rotation} ${x + w / 2} ${y + h / 2})" />\n`
    }

    return rects
}

export function generateStarPattern(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette = COLOR_PALETTES.cosmic } = config
    const random = seededRandom(seed)

    const numStars = 10 + Math.floor(random() * 20)
    let stars = ''

    for (let i = 0; i < numStars; i++) {
        const cx = random() * width
        const cy = random() * height
        const outerRadius = 20 + random() * 60
        const innerRadius = outerRadius * (0.3 + random() * 0.3)
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.3 + random() * 0.7

        const star = createStar(cx, cy, 5, outerRadius, innerRadius)
        stars += `<path d="${star}" fill="${color}" opacity="${opacity}" />\n`
    }

    return stars
}

export function generateWavePattern(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette = COLOR_PALETTES.cosmic } = config
    const random = seededRandom(seed)

    const numWaves = 5 + Math.floor(random() * 10)
    let waves = ''

    for (let i = 0; i < numWaves; i++) {
        const amplitude = 20 + random() * 80
        const frequency = 0.01 + random() * 0.05
        const yOffset = random() * height
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.3 + random() * 0.7

        let path = `M 0 ${yOffset}`
        for (let x = 0; x <= width; x += 10) {
            const y = yOffset + Math.sin(x * frequency) * amplitude
            path += ` L ${x} ${y}`
        }

        waves += `<path d="${path}" stroke="${color}" stroke-width="3" fill="none" opacity="${opacity}" />\n`
    }

    return waves
}

export function generateSpiralPattern(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette = COLOR_PALETTES.cosmic } = config
    const random = seededRandom(seed)

    const numSpirals = 3 + Math.floor(random() * 7)
    let spirals = ''

    for (let i = 0; i < numSpirals; i++) {
        const cx = width / 2 + (random() - 0.5) * width * 0.5
        const cy = height / 2 + (random() - 0.5) * height * 0.5
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.3 + random() * 0.7

        let path = `M ${cx} ${cy}`
        let angle = 0
        let radius = 0

        for (let j = 0; j < 100; j++) {
            angle += 0.1
            radius += 0.5 + random() * 2
            const x = cx + Math.cos(angle) * radius
            const y = cy + Math.sin(angle) * radius
            path += ` L ${x} ${y}`
        }

        spirals += `<path d="${path}" stroke="${color}" stroke-width="2" fill="none" opacity="${opacity}" />\n`
    }

    return spirals
}

export function generateGradientPattern(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette = COLOR_PALETTES.cosmic } = config
    const random = seededRandom(seed)

    const numGradients = 3 + Math.floor(random() * 7)
    let gradients = ''
    let defs = '<defs>\n'

    for (let i = 0; i < numGradients; i++) {
        const gradId = `grad${i}`
        const color1 = palette[Math.floor(random() * palette.length)]
        const color2 = palette[Math.floor(random() * palette.length)]
        const x1 = random() * 100
        const y1 = random() * 100
        const x2 = random() * 100
        const y2 = random() * 100

        defs += `<linearGradient id="${gradId}" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">
      <stop offset="0%" style="stop-color:${color1};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${color2};stop-opacity:1" />
    </linearGradient>\n`

        const shape = Math.floor(random() * 2)
        if (shape === 0) {
            // Circle
            const cx = random() * width
            const cy = random() * height
            const r = 50 + random() * 150
            gradients += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${gradId})" opacity="0.7" />\n`
        } else {
            // Rectangle
            const x = random() * width
            const y = random() * height
            const w = 50 + random() * 200
            const h = 50 + random() * 200
            gradients += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${gradId})" opacity="0.7" />\n`
        }
    }

    defs += '</defs>\n'
    return defs + gradients
}

export function generateMosaicPattern(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette = COLOR_PALETTES.cosmic } = config
    const random = seededRandom(seed)

    const tileSize = 20 + Math.floor(random() * 40)
    let mosaic = ''

    for (let x = 0; x < width; x += tileSize) {
        for (let y = 0; y < height; y += tileSize) {
            if (random() > 0.3) {
                const color = palette[Math.floor(random() * palette.length)]
                const opacity = 0.5 + random() * 0.5
                mosaic += `<rect x="${x}" y="${y}" width="${tileSize}" height="${tileSize}" fill="${color}" opacity="${opacity}" />\n`
            }
        }
    }

    return mosaic
}

export function generateRadialPattern(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette = COLOR_PALETTES.cosmic } = config
    const random = seededRandom(seed)

    const cx = width / 2
    const cy = height / 2
    const numRings = 10 + Math.floor(random() * 20)
    let rings = ''

    for (let i = 0; i < numRings; i++) {
        const r = (i + 1) * (Math.min(width, height) / (numRings * 2))
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.3 + random() * 0.7

        rings += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${2 + random() * 5}" opacity="${opacity}" />\n`
    }

    return rings
}

// Helper function to create a star path
function createStar(cx: number, cy: number, points: number, outerRadius: number, innerRadius: number): string {
    let path = ''
    const angleStep = (Math.PI * 2) / points

    for (let i = 0; i < points * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius
        const angle = i * angleStep / 2 - Math.PI / 2
        const x = cx + Math.cos(angle) * radius
        const y = cy + Math.sin(angle) * radius

        if (i === 0) {
            path = `M ${x} ${y}`
        } else {
            path += ` L ${x} ${y}`
        }
    }

    path += ' Z'
    return path
}

// Seeded random number generator
function seededRandom(seed: number) {
    let state = seed
    return function () {
        state = (state * 9301 + 49297) % 233280
        return state / 233280
    }
}

// Main generator function
export function generateProceduralNFT(seed: number, variantIndex: number = 0): GeneratedSVG {
    const width = 500
    const height = 500

    // Select pattern based on variant
    const patterns = [
        'circle', 'polygon', 'line', 'rect', 'star',
        'wave', 'spiral', 'gradient', 'mosaic', 'radial'
    ]

    const paletteNames = Object.keys(COLOR_PALETTES)
    const patternType = patterns[variantIndex % patterns.length]
    const paletteName = paletteNames[Math.floor(seed / 1000) % paletteNames.length]
    const palette = COLOR_PALETTES[paletteName as keyof typeof COLOR_PALETTES]

    const config: SVGConfig = { seed, width, height, palette }

    let pattern = ''
    let complexity = 0

    switch (patternType) {
        case 'circle':
            pattern = generateCirclePattern(config)
            complexity = 5
            break
        case 'polygon':
            pattern = generatePolygonPattern(config)
            complexity = 6
            break
        case 'line':
            pattern = generateLinePattern(config)
            complexity = 7
            break
        case 'rect':
            pattern = generateRectPattern(config)
            complexity = 5
            break
        case 'star':
            pattern = generateStarPattern(config)
            complexity = 8
            break
        case 'wave':
            pattern = generateWavePattern(config)
            complexity = 6
            break
        case 'spiral':
            pattern = generateSpiralPattern(config)
            complexity = 9
            break
        case 'gradient':
            pattern = generateGradientPattern(config)
            complexity = 7
            break
        case 'mosaic':
            pattern = generateMosaicPattern(config)
            complexity = 8
            break
        case 'radial':
            pattern = generateRadialPattern(config)
            complexity = 6
            break
    }

    const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#000000" />
  ${pattern}
</svg>`

    return {
        svg,
        metadata: {
            pattern: patternType,
            colors: palette,
            complexity,
            seed,
        },
    }
}

// Generate all 50+ variants
export function generateAllVariants(baseSeed: number = 12345): GeneratedSVG[] {
    const variants: GeneratedSVG[] = []

    // Generate 10 patterns × 10 palettes = 100 variants
    const patterns = [
        'circle', 'polygon', 'line', 'rect', 'star',
        'wave', 'spiral', 'gradient', 'mosaic', 'radial'
    ]

    const paletteNames = Object.keys(COLOR_PALETTES)

    let index = 0
    for (let i = 0; i < patterns.length; i++) {
        for (let j = 0; j < paletteNames.length; j++) {
            const seed = baseSeed + index * 1000 + j * 100
            const variant = generateProceduralNFT(seed, i)
            variants.push(variant)
            index++
        }
    }

    return variants
}
