import { Component, WritableSignal } from '@angular/core';
import { Map as MapComponent } from '../map/map';
import { Toolbox } from '../toolbox/toolbox';
import { GameService } from '../../services/game-service';
import { Score } from '../score/score';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FinJeuModel } from '../../models/fin-jeu';
import { FinJeu } from '../fin-jeu/fin-jeu';
import { InteractoModule } from 'interacto-angular';

@Component({
  selector: 'app-map-page',
  imports: [CommonModule, FormsModule, MapComponent, Toolbox, Score, FinJeu, InteractoModule],
  templateUrl: './map-page.html',
  styleUrl: './map-page.css'
})
export class MapPage {
  mapName: string = "";
  player: string = "";
  finJeu: WritableSignal<FinJeuModel>;

  constructor(private gameService: GameService) {
    this.finJeu = this.gameService.finJeu;
  }

  ngOnInit() {
    const map = this.gameService.map();

    if (map) {
      this.mapName = map.getName();
    }

    this.player = this.gameService.player();
  }

  endGame() {
    this.gameService.finJeu().setIsFinished(true);
  }

  changePlayerName(name: string) {
    this.player = name;
    this.gameService.player.set(name);
  }
}
