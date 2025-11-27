/**
 * Star pattern variant generator
 */

import { SVGConfig, seededRandom } from './base'

function createStarPath(cx: number, cy: number, points: number, outerRadius: number, innerRadius: number): string {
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

export function generateStarVariant1(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed)

    const numStars = 12 + Math.floor(random() * 18)
    let stars = ''

    for (let i = 0; i < numStars; i++) {
        const cx = random() * width
        const cy = random() * height
        const outerRadius = 25 + random() * 50
        const innerRadius = outerRadius * (0.4 + random() * 0.2)
        const points = 5
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.4 + random() * 0.5

        const star = createStarPath(cx, cy, points, outerRadius, innerRadius)
        stars += `<path d="${star}" fill="${color}" opacity="${opacity}" />\n`
    }

    return stars
}

export function generateStarVariant2(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 1)

    // Constellation pattern
    let stars = ''
    const numStars = 20 + Math.floor(random() * 30)
    const positions: Array<{ x: number, y: number }> = []

    for (let i = 0; i < numStars; i++) {
        const cx = random() * width
        const cy = random() * height
        positions.push({ x: cx, y: cy })

        const size = 5 + random() * 15
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.6 + random() * 0.4

        const star = createStarPath(cx, cy, 5, size, size * 0.4)
        stars += `<path d="${star}" fill="${color}" opacity="${opacity}" />\n`
    }

    // Connect nearby stars
    for (let i = 0; i < positions.length; i++) {
        for (let j = i + 1; j < positions.length; j++) {
            const dx = positions[j].x - positions[i].x
            const dy = positions[j].y - positions[i].y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance < 100) {
                const color = palette[Math.floor(random() * palette.length)]
                stars += `<line x1="${positions[i].x}" y1="${positions[i].y}" x2="${positions[j].x}" y2="${positions[j].y}" stroke="${color}" stroke-width="1" opacity="0.3" />\n`
            }
        }
    }

    return stars
}

export function generateStarVariant3(config: SVGConfig): string {
    const { seed, width = 500, height = 500, palette } = config
    const random = seededRandom(seed + 2)

    // Multi-pointed stars
    let stars = ''
    const numStars = 8 + Math.floor(random() * 12)

    for (let i = 0; i < numStars; i++) {
        const cx = random() * width
        const cy = random() * height
        const points = 4 + Math.floor(random() * 8)
        const outerRadius = 30 + random() * 60
        const innerRadius = outerRadius * (0.3 + random() * 0.3)
        const color = palette[Math.floor(random() * palette.length)]
        const opacity = 0.4 + random() * 0.5

        const star = createStarPath(cx, cy, points, outerRadius, innerRadius)
        stars += `<path d="${star}" fill="${color}" opacity="${opacity}" />\n`
    }

    return stars
}
