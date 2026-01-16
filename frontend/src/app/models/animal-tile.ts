import { Tile } from "./tile";

/**
 * Modèles définissant les différents types de tuiles animales existants
 */

export abstract class AnimalTile extends Tile {

  constructor(type: string, img: string, x: number, y: number) {
    super(type, img, x, y);
  }
}

export class BearTile extends AnimalTile {

  constructor(x:number, y: number) {
    super('bear', '/bear.svg', x, y);
  }

  public override clone(): Tile {
    const t = new BearTile(this.x, this.y);
    return t;
  }
}

export class FoxTile extends AnimalTile {

  constructor(x:number, y: number) {
    super('fox', '/fox.svg', x, y);
  }

  public override clone(): Tile {
    const t = new FoxTile(this.x, this.y);
    return t;
  }
}

export class FishTile extends AnimalTile {

  constructor(x:number, y: number) {
    super('fish', '/fish.svg', x, y);
  }

  public override clone(): Tile {
    const t = new FishTile(this.x, this.y);
    return t;
  }
}

export const ANIMALS = [BearTile, FoxTile, FishTile];
