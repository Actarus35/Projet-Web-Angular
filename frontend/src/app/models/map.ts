import { Tile } from './tile';
import { BIOMES } from './biome-tile';

export class MapModel {
  tiles: Tile[] = new Array<Tile>(64);
  grid: Tile[][] = [];

  constructor(public rowLengths: number[] = [1,2,3,4,5,6,7,8,7,6,5,4,3,2,1]) {}

  // Génération aléatoire de la map
  genGrid(): void {
    // Réinitialisation du tableau avant de générer une nouvelle map
    this.tiles = [];
    this.grid = [];

    // Construction des colonnes
    for (let y = 0; y < this.rowLengths.length; y++) {
      const length = this.rowLengths[y];
      const row: Tile[] = [];

      // construction des lignes
      for (let x = 0; x < length; x++) {
        const Biome = BIOMES[Math.floor(Math.random() * BIOMES.length)];  // Logique aléatoire pour chaque tuile
        const tile = new Biome(x, y);
        row.push(tile);  // Ajout de la tile à la ligne
        this.tiles.push(tile);  // Ajout de la tile créée dans le tableau "tiles"
      }

      this.grid.push(row);  // Ajout de la ligne à la grille avant de passer à la suivante
    }
  }
}
