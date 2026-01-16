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

/**
 * Composant permettant la gestion de la page de jeu sur une map déterminée
 */

export class MapPage {

  mapName : string = "";
  player : string = "";
  finJeu : WritableSignal<FinJeuModel>;

  // Injection de la dépendance : GameService (permet entre-autre la communication avec le backend)
  constructor(private gameService: GameService) {
    this.finJeu = this.gameService.finJeu;
  }

  // A l'initialisation de la page, on reprend les éléments définissant le joueur (pseudo) et la map (nom)
  ngOnInit() : void {
    const map = this.gameService.map();

    if (map) {
      this.mapName = map.getName();
    }

    this.player = this.gameService.player();
  }

  // Gestion de la fin de jeu
  endGame() : void {
    this.gameService.finJeu().setIsFinished(true);
  }

  // Fonction permettant au joueur de pouvoir changer son nom sur la page de jeu
  changePlayerName(name: string) : void {
    this.player = name;
    this.gameService.player.set(name);
  }
}
