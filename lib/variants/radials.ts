/**
 * Radial pattern variant generator
 */

import { SVGConfig, seededRandom } from './base'

export function generateRadialVariant1(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed)

    const cx = width / 2
    const cy = height / 2
    const numRings = 12 + Math.floor(random() * 18)
    let rings = ''

    for (let i = 0; i < numRings; i++) {
        const r = (i + 1) * (Math.min(width, height) / (numRings * 2.5))
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.4 + random() * 0.5
        const strokeWidth = 2 + random() * 6

        rings += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${strokeWidth}" opacity="${opacity}" />\n`
    }

    return rings
}

export function generateRadialVariant2(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 1)

    // Filled concentric circles
    const cx = width / 2
    const cy = height / 2
    const numRings = 8 + Math.floor(random() * 12)
    let rings = ''

    for (let i = numRings - 1; i >= 0; i--) {
        const r = (i + 1) * (Math.min(width, height) / (numRings * 2))
        const color = palette[i % palette.length]
        const opacity = 0.7 + random() * 0.3

        rings += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}" />\n`
    }

    return rings
}

export function generateRadialVariant3(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 2)

    // Radial segments
    let segments = ''
    let defs = '<defs>\n'
    const cx = width / 2
    const cy = height / 2
    const numSegments = 8 + Math.floor(random() * 8)
    const radius = Math.min(width, height) / 2

    for (let i = 0; i < numSegments; i++) {
        const startAngle = (i / numSegments) * 360
        const endAngle = ((i + 1) / numSegments) * 360
        const color = palette[i % palette.length]
        const opacity = 0.6 + random() * 0.4

        const pathId = `segment${i}`
        const x1 = cx + radius * Math.cos((startAngle * Math.PI) / 180)
        const y1 = cy + radius * Math.sin((startAngle * Math.PI) / 180)
        const x2 = cx + radius * Math.cos((endAngle * Math.PI) / 180)
        const y2 = cy + radius * Math.sin((endAngle * Math.PI) / 180)

        const largeArc = endAngle - startAngle > 180 ? 1 : 0

        segments += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z" fill="${color}" opacity="${opacity}" />\n`
    }

    return defs + '</defs>\n' + segments
}
