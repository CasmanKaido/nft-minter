/**
 * Gradient pattern variant generator
 */

import { SVGConfig, seededRandom } from './base'

export function generateGradientVariant1(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed)

    const numGradients = 4 + Math.floor(random() * 6)
    let gradients = ''
    let defs = '<defs>\n'

    for (let i = 0; i < numGradients; i++) {
        const gradId = `grad${i}`
        const color1 = palette[Math.floor(random() * palette.length)]
        const color2 = palette[Math.floor(random() * palette.length)]

        defs += `<linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color1};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${color2};stop-opacity:1" />
    </linearGradient>\n`

        const cx = random() * width
        const cy = random() * height
        const r = 60 + random() * 120
        gradients += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${gradId})" opacity="0.7" />\n`
    }

    defs += '</defs>\n'
    return defs + gradients
}

export function generateGradientVariant2(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 1)

    // Radial gradients
    let gradients = ''
    let defs = '<defs>\n'
    const numGradients = 5 + Math.floor(random() * 8)

    for (let i = 0; i < numGradients; i++) {
        const gradId = `radgrad${i}`
        const color1 = palette[Math.floor(random() * palette.length)]
        const color2 = palette[Math.floor(random() * palette.length)]

        defs += `<radialGradient id="${gradId}">
      <stop offset="0%" style="stop-color:${color1};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${color2};stop-opacity:0.3" />
    </radialGradient>\n`

        const cx = random() * width
        const cy = random() * height
        const r = 80 + random() * 150
        gradients += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${gradId})" />\n`
    }

    defs += '</defs>\n'
    return defs + gradients
}

export function generateGradientVariant3(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 2)

    // Multi-stop gradients
    let gradients = ''
    let defs = '<defs>\n'
    const numGradients = 3 + Math.floor(random() * 5)

    for (let i = 0; i < numGradients; i++) {
        const gradId = `multigrad${i}`
        const angle = random() * 360

        defs += `<linearGradient id="${gradId}" gradientTransform="rotate(${angle})">\n`

        const numStops = 3 + Math.floor(random() * 3)
        for (let j = 0; j < numStops; j++) {
            const offset = (j / (numStops - 1)) * 100
            const color = palette[Math.floor(random() * palette.length)]
            defs += `  <stop offset="${offset}%" style="stop-color:${color};stop-opacity:0.8" />\n`
        }

        defs += `</linearGradient>\n`

        const x = random() * width
        const y = random() * height
        const w = 100 + random() * 200
        const h = 100 + random() * 200
        gradients += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${gradId})" opacity="0.8" />\n`
    }

    defs += '</defs>\n'
    return defs + gradients
}
