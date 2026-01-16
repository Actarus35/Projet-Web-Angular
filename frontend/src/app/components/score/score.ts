import { Component, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../services/game-service';

@Component({
  selector: 'app-score',
  imports: [CommonModule],
  templateUrl: './score.html',
  styleUrl: './score.css',
})

/**
 * Composant permettant la gestion du score du joueur
 */
export class Score {

  // Injection de dépendance : GameService
  constructor(protected gameService : GameService) {}

  // Calcul de l'avancement du tour 
  @HostBinding('style.--progress')
  protected get getProgress() : number{
    return this.gameService.score().getPoints() / this.gameService.score().getGoal();
  }

}

