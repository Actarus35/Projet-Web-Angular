import { Tile } from "./tile";

export abstract class BiomeTile extends Tile{

  constructor(type: string, img: string, x: number, y: number) {
    super(type, img, x, y);
  }
}

export class PlainTile extends BiomeTile {

  constructor(x:number, y: number) {
    super('plain', '/plain.svg', x, y);
  }
}

export class TreeTile extends BiomeTile {

  constructor(x:number, y: number) {
    super('tree', '/tree.svg', x, y);
  }
}

export class WaterTile extends BiomeTile {

  constructor(x:number, y: number) {
    super('water', '/water.svg', x, y);
  }
}

export const BIOMES = [PlainTile, TreeTile, WaterTile];
