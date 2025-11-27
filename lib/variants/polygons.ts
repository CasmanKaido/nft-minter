/**
 * Polygon pattern variant generator
 */

import { SVGConfig, seededRandom } from './base'

export function generatePolygonVariant1(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed)

    const numPolygons = 8 + Math.floor(random() * 12)
    let polygons = ''

    for (let i = 0; i < numPolygons; i++) {
        const numPoints = 3 + Math.floor(random() * 6)
        let points = ''

        for (let j = 0; j < numPoints; j++) {
            const x = random() * width
            const y = random() * height
            points += `${x},${y} `
        }

        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.4 + random() * 0.5

        polygons += `<polygon points="${points}" fill="${color}" opacity="${opacity}" />\n`
    }

    return polygons
}

export function generatePolygonVariant2(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 1)

    // Triangular grid
    let polygons = ''
    const gridSize = 50

    for (let x = 0; x < width; x += gridSize) {
        for (let y = 0; y < height; y += gridSize) {
            if (random() > 0.3) {
                const color = palette[Math.floor(random() * palette.length)]
                const opacity = 0.5 + random() * 0.4

                const points = `${x},${y} ${x + gridSize},${y} ${x + gridSize / 2},${y + gridSize}`
                polygons += `<polygon points="${points}" fill="${color}" opacity="${opacity}" />\n`
            }
        }
    }

    return polygons
}

export function generatePolygonVariant3(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 2)

    // Hexagonal pattern
    let polygons = ''
    const numHexagons = 10 + Math.floor(random() * 15)

    for (let i = 0; i < numHexagons; i++) {
        const cx = random() * width
        const cy = random() * height
        const size = 20 + random() * 60
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.4 + random() * 0.5

        let points = ''
        for (let j = 0; j < 6; j++) {
            const angle = (Math.PI / 3) * j
            const x = cx + size * Math.cos(angle)
            const y = cy + size * Math.sin(angle)
            points += `${x},${y} `
        }

        polygons += `<polygon points="${points}" fill="${color}" opacity="${opacity}" />\n`
    }

    return polygons
}
