/**
 * Application constants
 */

export const APP_NAME = 'NFT Minter'
export const APP_DESCRIPTION = 'Procedural Art on Chain'

export const SESSION_DURATION = 24 * 60 * 60 * 1000 // 24 hours

export const SUPPORTED_CHAINS = [
  { id: 1, name: 'Ethereum' },
  { id: 137, name: 'Polygon' },
  { id: 42161, name: 'Arbitrum' },
  { id: 8453, name: 'Base' },
  { id: 10, name: 'Optimism' },
]

export const SVG_DIMENSIONS = {
  width: 500,
  height: 500,
}

export const PATTERN_TYPES = [
  'circle',
  'polygon',
  'line',
  'rect',
  'star',
  'wave',
  'spiral',
  'gradient',
  'mosaic',
  'radial',
] as const

export type PatternType = typeof PATTERN_TYPES[number]
