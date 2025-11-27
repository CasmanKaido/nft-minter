/**
 * Color palettes for NFT generation
 */

export const COLOR_PALETTES = {
  cosmic: ['#FF006E', '#FB5607', '#FFBE0B', '#8338EC', '#3A86FF'],
  ocean: ['#03045E', '#0077B6', '#00B4D8', '#90E0EF', '#CAF0F8'],
  forest: ['#2D6A4F', '#40916C', '#52B788', '#74C69D', '#95D5B2'],
  sunset: ['#FF0A54', '#FF477E', '#FF5C8A', '#FF85A1', '#FF99AC'],
  neon: ['#00F5FF', '#08F7FE', '#09FBD3', '#FE53BB', '#F5D300'],
  royal: ['#240046', '#3C096C', '#5A189A', '#7209B7', '#9D4EDD'],
  fire: ['#D00000', '#DC2F02', '#E85D04', '#F48C06', '#FAA307'],
  ice: ['#C9E4F7', '#A4D4F4', '#7FC3F1', '#5BB3EE', '#36A2EB'],
  earth: ['#582F0E', '#7F4F24', '#936639', '#A68A64', '#B6AD90'],
  electric: ['#FFFF00', '#FFED4E', '#FFDB58', '#FFC900', '#FFB700'],
  pastel: ['#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF'],
  vibrant: ['#FF1744', '#F50057', '#D500F9', '#651FFF', '#00B0FF'],
  monochrome: ['#000000', '#404040', '#808080', '#C0C0C0', '#FFFFFF'],
  autumn: ['#8B0000', '#FF4500', '#FFA500', '#FFD700', '#8B4513'],
  spring: ['#98FB98', '#00FA9A', '#7FFF00', '#ADFF2F', '#32CD32'],
}

export type PaletteName = keyof typeof COLOR_PALETTES
