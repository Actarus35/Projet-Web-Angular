import { Component, effect, signal, WritableSignal } from '@angular/core';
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

/**
 * Composant permettant la gestion de la map
 */

export class Map {

  // Création d'une grille de Tile pour représenter la map
  grid : WritableSignal<Tile[][]> = signal<Tile[][]>([]);

  // Injection de dépendance : GameService
  constructor(private gameService : GameService) {
    effect(() => {
      const map = this.gameService.map();
      if (map) {
        this.grid.set(map.grid);
      }
    });
  }

  // Gestion du placement d'animaux sur la map grâce à un binder vérifiant qu'un animal
  // est cliqué et que la Tile sur laquelle le joueur veut le poser est compatible avec cet animal
  protected onTileBinder(binder: PartialPointOrTouchTypedBinder, tile: Tile) : void {
    binder
      .toProduce(() => new PlaceAnimal(
        this.gameService,
        this.gameService.toolboxClicked()!,
        tile
      ))
      .when(() => {
        const type = this.gameService.toolboxClicked();
        return type !== null && tile.isAddable(type);
      })
      .bind();
  }
}
