/**
 * Line pattern variant generator
 */

import { SVGConfig, seededRandom } from './base'

export function generateLineVariant1(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed)

    const numLines = 30 + Math.floor(random() * 40)
    let lines = ''

    for (let i = 0; i < numLines; i++) {
        const x1 = random() * width
        const y1 = random() * height
        const x2 = random() * width
        const y2 = random() * height
        const color = palette[Math.floor(random() * palette.length)]
        const strokeWidth = 1 + random() * 8
        const opacity = 0.4 + random() * 0.5

        lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${strokeWidth}" opacity="${opacity}" />\n`
    }

    return lines
}

export function generateLineVariant2(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 1)

    // Parallel lines
    let lines = ''
    const numLines = 20 + Math.floor(random() * 30)
    const angle = random() * Math.PI

    for (let i = 0; i < numLines; i++) {
        const offset = (i / numLines) * Math.max(width, height) * 1.5
        const x1 = offset * Math.cos(angle + Math.PI / 2)
        const y1 = offset * Math.sin(angle + Math.PI / 2)
        const length = Math.max(width, height) * 2
        const x2 = x1 + length * Math.cos(angle)
        const y2 = y1 + length * Math.sin(angle)

        const color = palette[i % palette.length]
        const opacity = 0.3 + random() * 0.6

        lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="3" opacity="${opacity}" />\n`
    }

    return lines
}

export function generateLineVariant3(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 2)

    // Radial lines from center
    let lines = ''
    const cx = width / 2
    const cy = height / 2
    const numLines = 15 + Math.floor(random() * 25)

    for (let i = 0; i < numLines; i++) {
        const angle = (i / numLines) * Math.PI * 2
        const length = 100 + random() * 200
        const x2 = cx + Math.cos(angle) * length
        const y2 = cy + Math.sin(angle) * length
        const color = palette[Math.floor(random() * palette.length)]
        const strokeWidth = 2 + random() * 6
        const opacity = 0.4 + random() * 0.5

        lines += `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${strokeWidth}" opacity="${opacity}" />\n`
    }

    return lines
}
