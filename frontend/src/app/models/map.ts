import { Tile } from './tile';
import { BIOMES } from './biome-tile';

export class MapModel {
  readonly size = 8;
  name: string | null = null;
  grid: Tile[][] = [];

  constructor() {}

  // Génération aléatoire de la map
  genGrid(): void {
    // Réinitialisation du tableau avant de générer une nouvelle map
    this.grid = [];

    // Construction des colonnes
    for (let y = 0; y < this.size; y++) {
      const row: Tile[] = [];

      // construction des lignes
      for (let x = 0; x < this.size; x++) {
        const Biome = BIOMES[Math.floor(Math.random() * BIOMES.length)];  // Logique aléatoire pour chaque tuile
        row.push(new Biome(x,y));  // Ajout de la tile à la ligne
      }
      this.grid.push(row);  // Ajout de la ligne à la grille avant de passer à la suivante
    }
  }

  updateTile(newType: string, tile: Tile) : void{
    tile.setType(newType);
  }

  setName(name: string): void {
    this.name = name;
  }

  getName(): string {
    if (this.name){
      return this.name;
    }
    return "";
  }

  getTypeTiles() : Record<string, number>{
    let types : Record<string, number> = {
      'plain' : 0,
      'tree' : 0,
      'water' : 0,
      'bear' : 0,
      'fox' : 0,
      'fish' : 0
    }

    for(let y = 0; y < this.size; y++){
      for(let x = 0; x < this.size; x++){
        types[this.grid[y][x].getType()] ++;
      }
    }

    return types;
  }

  // Récupère les voisins de la tile et ajoute leur type dans un Record
  getNeighbors(typeTool : string, tile: Tile) : Record<string, number> {
      let neighbors : Record<string, number> = {
      'plain' : 0,
      'tree' : 0,
      'water' : 0,
      'bear' : 0,
      'fox' : 0,
      'fish' : 0
      }
      let x : number = tile.getX();
      let y : number = tile.getY();
      let nX : number;
      let nY : number;
      // Si le nouveau type de la tile est bear, on récupère les voisins dans un rayon de 2 tiles
      if(typeTool == 'bear'){
        for(let i = -2; i<=2; i++){
          for(let j = -2; j<=2; j++){
            if(!(i == 0 && j == 0)){
              nX = x + i;
              nY = y + j;
              if(nX >= 0 && nX <= 7 && nY >= 0 && nY <= 7){
                neighbors[this.grid[nY][nX].getType()] += 1;
                console.log(nX,nY,this.grid[nX][nY].getType());
              }
            }
          }
        }
      // Sinon, on les récupère dans un rayon d'une tile
      }else{
        for(let i = -1; i<=1; i++){
          for(let j = -1; j<=1; j++){
            if(!(i == 0 && j == 0)){
              nX = x + i;
              nY = y + j;
              if(nX >= 0 && nX <= 7 && nY >= 0 && nY <= 7){
                neighbors[this.grid[nY][nX].getType()] += 1;
                console.log(nX,nY,this.grid[nX][nY].getType());
              }
            }
          }
        }
      }
      console.log(neighbors);
      return neighbors;
  }

  isPlayable(animals : Record<string, number>) : boolean {
    let types : Record<string, number> = this.getTypeTiles();
    if(types["plain"] == 0 && types["tree"] == 0 && types["water"] == 0){
      return true;
    }else if(types["water"] == 0 && types["tree"] != 0 && types["plain"] != 0 && animals["bear"] == 0 && animals["fox"] == 0 && animals["fish"] != 0){
      return true;
    }else if(types["water"] != 0 && types["tree"] == 0 && types["plain"] == 0 && (animals["bear"] != 0 || animals["fox"] != 0) && animals["fish"] == 0){
      return true;
    }else{
      return false;
    }
  }

}

export interface TileDTO {
  x: number;
  y: number;
  type: string;
  img: string;
}

export interface MapCreateDTO {
  name: string;
  tiles: TileDTO[];
}

export interface MapDTO {
  id: number;
  name: string;
  tiles: TileDTO[];
}

export interface MapNameDTO {
  id: number;
  name: string;
}
