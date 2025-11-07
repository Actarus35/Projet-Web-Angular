import { Tile } from "./tile";

export abstract class AnimalTile extends Tile {

  constructor(type: string, img: string, x: number, y: number) {
    super(type, img, x, y);
  }
}

export class BearTile extends AnimalTile {

  constructor(x:number, y: number) {
    super('bear', '/bear.svg', x, y);
  }
}

export class FoxTile extends AnimalTile {

  constructor(x:number, y: number) {
    super('fox', '/fox.svg', x, y);
  }
}

export class FishTile extends AnimalTile {

  constructor(x:number, y: number) {
    super('fish', '/fish.svg', x, y);
  }
}

export const ANIMALS = [BearTile, FoxTile, FishTile];
