/**
 * Base types and utilities for SVG generation
 */

export interface SVGConfig {
    seed: number
    width?: number
    height?: number
    palette: string[]
}

export function seededRandom(seed: number) {
    let state = seed
    return function () {
        state = (state * 9301 + 49297) % 233280
        return state / 233280
    }
}
