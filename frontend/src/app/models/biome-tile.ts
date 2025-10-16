import { Tile } from "./tile";

export type BiomeType = {
  type: 'plain' | 'tree' | 'water';
  img: string
}

export const PlainType: BiomeType = { type: 'plain', img: '/plain.svg' }
export const TreeType: BiomeType = { type: 'tree', img: '/tree.svg' }
export const WaterType: BiomeType = { type: 'water', img: '/water.svg' }

export const BIOMES: BiomeType[] = [ PlainType, TreeType, WaterType ]

// export const BIOMES: BiomeType[] = [
//   { type: 'plain', img: '/plain.svg' },
//   { type: 'tree', img: '/tree.svg' },
//   { type: 'water', img: '/water.svg' }
// ];

export class BiomeTile extends Tile<BiomeType>{

  constructor(value: BiomeType, x: number, y: number) {
    super(value, x, y);
  }

}
