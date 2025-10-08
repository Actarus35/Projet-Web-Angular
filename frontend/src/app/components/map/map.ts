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
  grid: { tile: string }[][] = [];

  constructor() {
    this.tiles = new Array<Tile<TileType>>(64);
    this.genTiles();
    this.genGrid();
  }

  // public resetMap() {
  //   this.tiles = [];
  //   this.grid = [];
  //
  //   this.genTiles();
  //   this.genGrid();
  // }

  private genTiles() {
    for(let i = 0; i < this.tiles.length; i++) {
      const randomBiome = BIOMES[Math.floor(Math.random() * BIOMES.length)];
      this.tiles[i] = new BiomeTile(randomBiome);
    }
  }

  private genGrid() {
    const rowLenghts = [1, 2, 3, 4, 5, 6, 7, 8, 7, 6, 5, 4, 3, 2, 1];
    let tileIndex = 0;

    for (const length of rowLenghts) {
      const row: { tile: string }[] = [];
      for (let i = 0; i < length; i++) {
        row.push({ tile: this.tiles[tileIndex].getImage() });
        tileIndex++;
      }
      this.grid.push(row);
    }
  }

}
