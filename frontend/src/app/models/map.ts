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
