/**
 * Circle pattern variant generator
 */

import { SVGConfig, seededRandom } from './base'

export function generateCircleVariant1(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed)

    const numCircles = 15 + Math.floor(random() * 20)
    let circles = ''

    for (let i = 0; i < numCircles; i++) {
        const cx = random() * width
        const cy = random() * height
        const r = 20 + random() * 80
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.4 + random() * 0.6

        circles += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}" />\n`
    }

    return circles
}

export function generateCircleVariant2(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 1)

    // Concentric circles
    let circles = ''
    const numRings = 5 + Math.floor(random() * 10)
    const cx = width / 2
    const cy = height / 2

    for (let i = 0; i < numRings; i++) {
        const r = (i + 1) * (Math.min(width, height) / (numRings * 3))
        const color = palette[i % palette.length]
        const opacity = 0.3 + random() * 0.5

        circles += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="5" opacity="${opacity}" />\n`
    }

    return circles
}

export function generateCircleVariant3(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 2)

    // Bubble cluster
    let circles = ''
    const numClusters = 3 + Math.floor(random() * 5)

    for (let cluster = 0; cluster < numClusters; cluster++) {
        const clusterX = random() * width
        const clusterY = random() * height
        const numBubbles = 5 + Math.floor(random() * 15)
        const color = palette[cluster % palette.length]

        for (let i = 0; i < numBubbles; i++) {
            const angle = random() * Math.PI * 2
            const distance = random() * 100
            const cx = clusterX + Math.cos(angle) * distance
            const cy = clusterY + Math.sin(angle) * distance
            const r = 5 + random() * 40
            const opacity = 0.3 + random() * 0.6

            circles += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}" />\n`
        }
    }

    return circles
}
