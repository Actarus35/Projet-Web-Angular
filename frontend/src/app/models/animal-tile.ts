import { Tile } from "./tile";

export type AnimalType = {
  type: 'bear' | 'fox' | 'fish';
  img: string;
}

export const BearType: AnimalType = { type: 'bear', img: '/bear.svg' }
export const FoxType: AnimalType = { type: 'fox', img: '/fox.svg' }
export const FishType: AnimalType = { type: 'fish', img: '/fish.svg' }

export const ANIMALS: AnimalType[] = [ BearType, FoxType, FishType ]

// export const ANIMALS: AnimalType[] = [
//   { type: 'bear', img: '/bear.svg' },
//   { type: 'fox', img: '/fox.svg' },
//   { type: 'fish', img: '/fish.svg' }
// ];

export class AnimalTile extends Tile<AnimalType>{

  constructor(value: AnimalType, x: number, y: number) {
    super(value, x, y);
  }

}
