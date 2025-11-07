import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GameService } from '../../services/game-service';
import { Tile } from '../../models/tile';

@Component({
  selector: 'app-map',
  imports: [CommonModule],
  templateUrl: './map.html',
  styleUrl: './map.css'
})

export class Map {

  grid: Tile[][] = [];

  constructor(private gameService : GameService) {}

  ngOnInit(): void {
    // Le component utilise la map créée par le GameService pour l'afficher
    this.gameService.initGame();
    const map = this.gameService.map();
    if (map) {
      this.grid = map.grid;
    }
  }

  // Test des coordonnées
  onTileClick(tile: Tile) {
    console.log('Tile clicked at:', tile.getX(), tile.getY());
    if(this.gameService.toolboxClicked()){
      this.gameService.mapClicked.set(tile);
    }
  }

}
