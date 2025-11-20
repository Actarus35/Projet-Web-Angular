import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GameService } from '../../services/game-service';
import { Tile } from '../../models/tile';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map.html',
  styleUrls: ['./map.css']
})

export class Map {

  grid: Tile[][] = [];

  constructor(private gameService : GameService) {}

  ngOnInit() {
    const map = this.gameService.map();
    if (map) {
      this.grid = map.grid;
    }
  }

  onTileClick(tile: Tile) {
    console.log('Tile clicked at:', tile.getX(), tile.getY());  // Test des coordonnées
    console.log('Tile type : ', tile.getType());
    if(this.gameService.toolboxClicked()){
      this.gameService.mapClicked.set(tile);
    }
  }

}
