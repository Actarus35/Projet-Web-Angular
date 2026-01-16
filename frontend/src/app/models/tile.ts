/**
 * Modèle définissant une tuile
 */

export class Tile {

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

  public clone(): Tile {
    throw new Error("clone is not implemented");
  }

  public setType(type: string) : void {
    this.type = type;
    switch(type) {
      case "bear":
        this.img = "/bear.svg";
        break;

      case "fox":
        this.img = "/fox.svg";
        break;

      case "fish":
        this.img = "/fish.svg"
        break;

      case "plain":
        this.img = "/plain.svg";
        break;

      case "tree":
        this.img = "/tree.svg";
        break;

      case "water":
        this.img = "/water.svg";
        break;

      default :
        break;
    }
  }

  // Vérifie si on peux ajouter un animal sur une tile en fonction de leur type
  public isAddable(type: string) : boolean {
    let res = false;
    switch(this.type){
      case "plain":
        res = type != "fish";
        break;

      case "tree":
        res = type != "fish";
        break;

      case "water":
        res = type == "fish";
        break;

      default :
        break;
    }
    return res;
  }

}
