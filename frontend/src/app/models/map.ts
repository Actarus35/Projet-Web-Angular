import { Tile } from './tile';
import { BIOMES } from './biome-tile';

/**
 * Modèle définissant une map
 */

export class MapModel {
  readonly size : number = 8;
  name : string | null = null;
  grid : Tile[][] = [];

  constructor() {}

  // Génération aléatoire de la map
  genGrid(): void {
    // Réinitialisation du tableau avant de générer une nouvelle map
    this.grid = [];

    // Construction des colonnes
    for (let y = 0; y < this.size; y++) {
      const row: Tile[] = [];

      // Construction des lignes
      for (let x = 0; x < this.size; x++) {
        const Biome = BIOMES[Math.floor(Math.random() * BIOMES.length)];  // Logique aléatoire pour chaque tuile
        row.push(new Biome(x,y));  // Ajout de la tile à la ligne
      }
      this.grid.push(row);  // Ajout de la ligne à la grille avant de passer à la suivante
    }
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
        if(this.grid[y] && this.grid[y][x]) {
          types[this.grid[y][x].getType()]++;
        }
      }
    }

    return types;
  }

  // Récupère les voisins de la tuile et ajoute leur type dans un Record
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
    let radius : number = typeTool == 'bear' ? 2 : 1;   // Si la tuile est un ours, on regarde les voisins sur un rayon de 2 tuiles, sinon c'est un rayon de 1

    for(let i = -radius; i<=radius; i++){
        for(let j = -radius; j<=radius; j++){
          if(!(i == 0 && j == 0)){
            nX = x + i;
            nY = y + j;
            if(nX >= 0 && nX <= 7 && nY >= 0 && nY <= 7){   // On vérifie que la tuile est bien dans les limites du plateau
              neighbors[this.grid[nX][nY].getType()] += 1;
            }
          }
        }
      }
    return neighbors;
  }

  // Vérifie si on peut jouer sur le plateau en fonction des tuiles vides et des animaux restants
  isPlayable(animals : Record<string, number>) : boolean {
    let types : Record<string, number> = this.getTypeTiles();
    if(types["plain"] == 0 && types["tree"] == 0 && types["water"] == 0){
      return false;
    }else if(types["water"] == 0 && types["tree"] != 0 && types["plain"] != 0 && animals["bear"] == 0 && animals["fox"] == 0 && animals["fish"] != 0){
      return false;
    }else if(types["water"] != 0 && types["tree"] == 0 && types["plain"] == 0 && (animals["bear"] != 0 || animals["fox"] != 0) && animals["fish"] == 0){
      return false;
    }else{
      return true;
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
