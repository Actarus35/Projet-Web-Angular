import { Component, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GameService } from '../../services/game-service';
import { Tile } from '../../models/tile';
import { InteractoModule } from 'interacto-angular';
import { PlaceAnimal } from '../../utils/place-animal';
import { PartialPointOrTouchTypedBinder } from 'interacto';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule, InteractoModule],
  templateUrl: './map.html',
  styleUrls: ['./map.css']
})

export class Map {

  grid = signal<Tile[][]>([]);

  constructor(private gameService : GameService) {
    effect(() => {
      const map = this.gameService.map();
      if (map) {
        this.grid.set(map.grid);
      }
    });
  }

  // onTileClick(tile: Tile) {
  //   console.log('Tile clicked at:', tile.getX(), tile.getY());  // Test des coordonnées
  //   console.log('Tile type : ', tile.getType());
  //   if(this.gameService.toolboxClicked()){
  //     this.gameService.mapClicked.set(tile);
  //   }
  // }

  protected onTileBinder(binder: PartialPointOrTouchTypedBinder, tile: Tile): void {
    console.log('Tile clicked at:', tile.getX(), tile.getY());  // Test des coordonnées
    console.log('Tile type : ', tile.getType());
    binder
      .toProduce(() => new PlaceAnimal(
        this.gameService,
        this.gameService.toolboxClicked()!,  // utilisé directement
        tile
      ))
      .when(() => {
        const type = this.gameService.toolboxClicked();
        return type !== null && tile.isAddable(type);
      })
      .bind();
  }
}
