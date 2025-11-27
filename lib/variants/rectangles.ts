/**
 * Rectangle pattern variant generator
 */

import { SVGConfig, seededRandom } from './base'

export function generateRectVariant1(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed)

    const numRects = 12 + Math.floor(random() * 18)
    let rects = ''

    for (let i = 0; i < numRects; i++) {
        const x = random() * width
        const y = random() * height
        const w = 20 + random() * 120
        const h = 20 + random() * 120
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.4 + random() * 0.5
        const rotation = random() * 360

        rects += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" opacity="${opacity}" transform="rotate(${rotation} ${x + w / 2} ${y + h / 2})" />\n`
    }

    return rects
}

export function generateRectVariant2(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 1)

    // Grid pattern
    let rects = ''
    const gridSize = 40 + Math.floor(random() * 30)

    for (let x = 0; x < width; x += gridSize) {
        for (let y = 0; y < height; y += gridSize) {
            if (random() > 0.4) {
                const color = palette[Math.floor(random() * palette.length)]
                const opacity = 0.5 + random() * 0.4
                const size = gridSize * (0.7 + random() * 0.3)

                rects += `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${color}" opacity="${opacity}" />\n`
            }
        }
    }

    return rects
}

export function generateRectVariant3(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 2)

    // Mondrian-style
    let rects = ''
    const divisions = 5 + Math.floor(random() * 5)

    function subdivide(x: number, y: number, w: number, h: number, depth: number) {
        if (depth === 0 || (w < 50 && h < 50)) {
            const color = palette[Math.floor(random() * palette.length)]
            const opacity = 0.6 + random() * 0.4
            rects += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" opacity="${opacity}" stroke="#000" stroke-width="2" />\n`
            return
        }

        if (random() > 0.5 && w > 100) {
            const splitX = x + w * (0.3 + random() * 0.4)
            subdivide(x, y, splitX - x, h, depth - 1)
            subdivide(splitX, y, x + w - splitX, h, depth - 1)
        } else if (h > 100) {
            const splitY = y + h * (0.3 + random() * 0.4)
            subdivide(x, y, w, splitY - y, depth - 1)
            subdivide(x, splitY, w, y + h - splitY, depth - 1)
        } else {
            const color = palette[Math.floor(random() * palette.length)]
            const opacity = 0.6 + random() * 0.4
            rects += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" opacity="${opacity}" stroke="#000" stroke-width="2" />\n`
        }
    }

    subdivide(0, 0, width, height, divisions)

    return rects
}
