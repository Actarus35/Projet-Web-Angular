export abstract class Tile {

  protected type: string;
  protected img: string;
  protected x: number;
  protected y: number;

  constructor(type: string, img: string, x: number, y: number) {
    this.type = type;
    this.img = img;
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
