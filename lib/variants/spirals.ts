/**
 * Spiral pattern variant generator
 */

import { SVGConfig, seededRandom } from './base'

export function generateSpiralVariant1(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed)

    const numSpirals = 4 + Math.floor(random() * 6)
    let spirals = ''

    for (let i = 0; i < numSpirals; i++) {
        const cx = width / 2 + (random() - 0.5) * width * 0.4
        const cy = height / 2 + (random() - 0.5) * height * 0.4
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.4 + random() * 0.5

        let path = `M ${cx} ${cy}`
        let angle = 0
        let radius = 0

        for (let j = 0; j < 120; j++) {
            angle += 0.15
            radius += 1 + random() * 1.5
            const x = cx + Math.cos(angle) * radius
            const y = cy + Math.sin(angle) * radius
            path += ` L ${x} ${y}`
        }

        spirals += `<path d="${path}" stroke="${color}" stroke-width="2" fill="none" opacity="${opacity}" />\n`
    }

    return spirals
}

export function generateSpiralVariant2(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 1)

    // Golden spiral
    let spirals = ''
    const cx = width / 2
    const cy = height / 2
    const phi = 1.618033988749895

    for (let i = 0; i < 5; i++) {
        const color = palette[i % palette.length]
        const opacity = 0.5 + random() * 0.4

        let path = `M ${cx} ${cy}`
        let angle = i * Math.PI / 2
        let radius = 10

        for (let j = 0; j < 100; j++) {
            angle += 0.1
            radius *= 1.05
            const x = cx + Math.cos(angle) * radius
            const y = cy + Math.sin(angle) * radius
            path += ` L ${x} ${y}`
        }

        spirals += `<path d="${path}" stroke="${color}" stroke-width="3" fill="none" opacity="${opacity}" />\n`
    }

    return spirals
}

export function generateSpiralVariant3(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 2)

    // Multi-arm spiral
    let spirals = ''
    const cx = width / 2
    const cy = height / 2
    const numArms = 3 + Math.floor(random() * 4)

    for (let arm = 0; arm < numArms; arm++) {
        const color = palette[arm % palette.length]
        const opacity = 0.4 + random() * 0.5
        const startAngle = (arm / numArms) * Math.PI * 2

        let path = `M ${cx} ${cy}`
        let angle = startAngle
        let radius = 0

        for (let j = 0; j < 80; j++) {
            angle += 0.2
            radius += 2 + random()
            const x = cx + Math.cos(angle) * radius
            const y = cy + Math.sin(angle) * radius
            path += ` L ${x} ${y}`
        }

        spirals += `<path d="${path}" stroke="${color}" stroke-width="3" fill="none" opacity="${opacity}" />\n`
    }

    return spirals
}
