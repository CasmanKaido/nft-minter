/**
 * Wave pattern variant generator
 */

import { SVGConfig, seededRandom } from './base'

export function generateWaveVariant1(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed)

    const numWaves = 6 + Math.floor(random() * 10)
    let waves = ''

    for (let i = 0; i < numWaves; i++) {
        const amplitude = 30 + random() * 70
        const frequency = 0.01 + random() * 0.04
        const yOffset = random() * height
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.4 + random() * 0.5

        let path = `M 0 ${yOffset}`
        for (let x = 0; x <= width; x += 10) {
            const y = yOffset + Math.sin(x * frequency) * amplitude
            path += ` L ${x} ${y}`
        }

        waves += `<path d="${path}" stroke="${color}" stroke-width="3" fill="none" opacity="${opacity}" />\n`
    }

    return waves
}

export function generateWaveVariant2(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 1)

    // Filled waves
    let waves = ''
    const numWaves = 4 + Math.floor(random() * 6)

    for (let i = 0; i < numWaves; i++) {
        const amplitude = 40 + random() * 60
        const frequency = 0.015 + random() * 0.03
        const yOffset = (i / numWaves) * height
        const color = palette[i % palette.length]
        const opacity = 0.3 + random() * 0.4

        let path = `M 0 ${height}`
        path += ` L 0 ${yOffset}`

        for (let x = 0; x <= width; x += 10) {
            const y = yOffset + Math.sin(x * frequency) * amplitude
            path += ` L ${x} ${y}`
        }

        path += ` L ${width} ${height} Z`

        waves += `<path d="${path}" fill="${color}" opacity="${opacity}" />\n`
    }

    return waves
}

export function generateWaveVariant3(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 2)

    // Circular waves
    let waves = ''
    const cx = width / 2
    const cy = height / 2
    const numWaves = 8 + Math.floor(random() * 12)

    for (let i = 0; i < numWaves; i++) {
        const baseRadius = (i + 1) * 20
        const amplitude = 5 + random() * 15
        const frequency = 0.2 + random() * 0.3
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.4 + random() * 0.5

        let path = ''
        for (let angle = 0; angle <= Math.PI * 2; angle += 0.1) {
            const radius = baseRadius + Math.sin(angle * frequency) * amplitude
            const x = cx + Math.cos(angle) * radius
            const y = cy + Math.sin(angle) * radius

            if (angle === 0) {
                path = `M ${x} ${y}`
            } else {
                path += ` L ${x} ${y}`
            }
        }
        path += ' Z'

        waves += `<path d="${path}" stroke="${color}" stroke-width="2" fill="none" opacity="${opacity}" />\n`
    }

    return waves
}
