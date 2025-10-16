import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Tile, TileType } from '../../models/tile';
import { BIOMES, BiomeTile } from '../../models/biome-tile';
// import { ANIMALS, AnimalType } from '../../models/animal-tile';

@Component({
  selector: 'app-map',
  imports: [CommonModule],
  templateUrl: './map.html',
  styleUrl: './map.css'
})
export class Map {

  tiles: Array<Tile<TileType>>;
  grid: Tile<TileType>[][] = [];

  constructor() {
    this.tiles = new Array<Tile<TileType>>(64); //initialisation du tableau tiles
    this.genGrid(); //Génération de la map
  }

  //Génération de la map aléatoire
  private genGrid() {
    const rowLenghts = [1, 2, 3, 4, 5, 6, 7, 8, 7, 6, 5, 4, 3, 2, 1]; //Tableau réprésentant le nombre de tile par ligne
    let tileIndex = 0;

    //Construction des colonnes
    for(let y = 0; y < rowLenghts.length; y++) {
      const length = rowLenghts[y];
      const row: Tile<TileType>[] = [];

      //Construction des lignes
      for(let x = 0; x < length; x++) {
        const randomBiome = BIOMES[Math.floor(Math.random() * BIOMES.length)]; //Logique aléatoire pour chaque tuile
        const tile = new BiomeTile(randomBiome, x, y);
        row.push(tile); //Ajout de la tile à la ligne
        this.tiles.push(tile); //Ajout de la tile créée dans le tableau "tiles"
        tileIndex++;
      }

      this.grid.push(row); //Ajout de la ligne à la grille avant de passer à la suivante
    }
  }

  //Test des coordonnées
  onTileClick(cell: Tile<TileType>) {
    console.log('Tile clicked at:', cell.getX(), cell.getY());
  }

}
