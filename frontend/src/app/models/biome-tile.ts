import { Tile } from "./tile";

export type BiomeType = {
  type: 'plain' | 'tree' | 'water';
  img: string
}

export const BIOMES: BiomeType[] = [
  { type: 'plain', img: '/plain.svg' },
  { type: 'tree', img: '/tree.svg' },
  { type: 'water', img: '/water.svg' }
];

export class BiomeTile extends Tile<BiomeType>{

  constructor(value: BiomeType) {
    super(value);
  }

}
