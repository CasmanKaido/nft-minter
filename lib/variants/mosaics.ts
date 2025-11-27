/**
 * Mosaic pattern variant generator
 */

import { SVGConfig, seededRandom } from './base'

export function generateMosaicVariant1(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed)

    const tileSize = 25 + Math.floor(random() * 30)
    let mosaic = ''

    for (let x = 0; x < width; x += tileSize) {
        for (let y = 0; y < height; y += tileSize) {
            if (random() > 0.2) {
                const color = palette[Math.floor(random() * palette.length)]
                const opacity = 0.6 + random() * 0.4
                mosaic += `<rect x="${x}" y="${y}" width="${tileSize}" height="${tileSize}" fill="${color}" opacity="${opacity}" stroke="#000" stroke-width="1" />\n`
            }
        }
    }

    return mosaic
}

export function generateMosaicVariant2(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 1)

    // Circular mosaic tiles
    let mosaic = ''
    const tileSize = 30 + Math.floor(random() * 25)

    for (let x = 0; x < width; x += tileSize) {
        for (let y = 0; y < height; y += tileSize) {
            if (random() > 0.3) {
                const color = palette[Math.floor(random() * palette.length)]
                const opacity = 0.5 + random() * 0.5
                const r = tileSize / 2
                mosaic += `<circle cx="${x + r}" cy="${y + r}" r="${r * 0.9}" fill="${color}" opacity="${opacity}" />\n`
            }
        }
    }

    return mosaic
}

export function generateMosaicVariant3(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 2)

    // Irregular mosaic
    let mosaic = ''
    const numTiles = 50 + Math.floor(random() * 100)

    for (let i = 0; i < numTiles; i++) {
        const x = random() * width
        const y = random() * height
        const size = 10 + random() * 40
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.5 + random() * 0.4
        const rotation = random() * 360

        mosaic += `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${color}" opacity="${opacity}" transform="rotate(${rotation} ${x + size / 2} ${y + size / 2})" stroke="#222" stroke-width="1" />\n`
    }

    return mosaic
}
