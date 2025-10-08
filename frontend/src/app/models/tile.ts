export type TileType = {
  type: string;
  img: string;
}

export abstract class Tile<T extends TileType> {

  protected type: string;
  protected img: string;

  constructor(public value: T) {
    this.type = value.type;
    this.img = value.img;
  }

  public getType(): string {
    return this.type;
  }

  public getImage(): string {
  return this.img;
  }
}

// export enum Animal {
//   BEAR,
//   FOX,
//   FISH
// }
//
// export enum Biome {
//   PLAIN,
//   TREE,
//   WATER
// }
//
// export const animalLink = {
//   [Animal.BEAR]: '/bear.svg',
//   [Animal.FOX]: '/fox.svg',
//   [Animal.FISH]: '/fish.svg',
// }
//
//
// export const biomeLink = {
//   [Biome.PLAIN]: '/plain.svg',
//   [Biome.TREE]: '/tree.svg',
//   [Biome.WATER]: '/water.svg',
// }
//
// export class Tile {
//
//   private type: 'biome' | 'animal';
//   private value: Biome | Animal;
//   private image: string;
//
//   constructor(type: 'biome' | 'animal', value: Biome | Animal) {
//     this.type = type;
//     this.value = value;
//     if (type == 'biome') {
//       this.image = biomeLink[value];
//     } else {
//       this.image = animalLink[value];
//     }
//   }
//
//   public getType(): 'biome' | 'animal' {
//     return this.type;
//   }
//
//   public getValue(): Biome | Animal {
//     return this.value;
//   }
//
//   public getImage(): string {
//     return this.image;
//   }
//
// }
