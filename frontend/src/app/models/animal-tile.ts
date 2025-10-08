import { Tile } from "./tile";

export type AnimalType = {
  type: 'bear' | 'fox' | 'fish';
  img: string;
}

export const ANIMALS: AnimalType[] = [
  { type: 'bear', img: '/bear.svg' },
  { type: 'fox', img: '/fox.svg' },
  { type: 'fish', img: '/fish.svg' }
];

export class AnimalTile extends Tile<AnimalType>{

  constructor(value: AnimalType) {
    super(value);
  }

}
