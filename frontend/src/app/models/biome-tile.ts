import { Tile } from "./tile";

/**
 * Modèles définissant les différents types de tuiles biomes existants
 */

export abstract class BiomeTile extends Tile{

  constructor(type: string, img: string, x: number, y: number) {
    super(type, img, x, y);
  }
}

export class PlainTile extends BiomeTile {

  constructor(x:number, y: number) {
    super('plain', '/plain.svg', x, y);
  }

  public override clone(): Tile {
    const t = new PlainTile(this.x, this.y);
    return t;
  }
}

export class TreeTile extends BiomeTile {

  constructor(x:number, y: number) {
    super('tree', '/tree.svg', x, y);
  }

  public override clone(): Tile {
    const t = new TreeTile(this.x, this.y);
    return t;
  }
}

export class WaterTile extends BiomeTile {

  constructor(x:number, y: number) {
    super('water', '/water.svg', x, y);
  }

  public override clone(): Tile {
    const t = new WaterTile(this.x, this.y);
    return t;
  }
}

export const BIOMES = [PlainTile, TreeTile, WaterTile];
