import { AnimalType } from "./animal-tile";
import { BiomeType } from "./biome-tile";

export type TileType = AnimalType | BiomeType;

export abstract class Tile<T extends TileType> {

  protected type: string;
  protected img: string;
  protected x: number;
  protected y: number;

  constructor(public value: T, x: number, y: number) {
    this.type = value.type;
    this.img = value.img;
    this.x = x;
    this.y = y;
  }

  public getType(): string {
    return this.type;
  }

  public getImage(): string {
    return this.img;
  }

  public getX(): number {
    return this.x;
  }

  public getY(): number {
    return this.y;
  }

}
