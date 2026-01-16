import { Component, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../services/game-service';
import { Router } from '@angular/router';
import { FinJeuModel } from '../../models/fin-jeu';
import { ScoreModel } from '../../models/score';
import { ToolboxModel } from '../../models/toolbox';

@Component({
  selector: 'app-fin-jeu',
  imports: [CommonModule],
  templateUrl: './fin-jeu.html',
  styleUrl: './fin-jeu.css'
})

/**
 * Composant permettant la gestion de la fin de jeu
 */

export class FinJeu {

  isFinished : WritableSignal<FinJeuModel>;
  player : WritableSignal<string>;
  score :  WritableSignal<ScoreModel>;

  // Injection des dépendances : GameService et Router
  constructor(private gameService : GameService, private router: Router) { 
    this.isFinished = this.gameService.finJeu;
    this.player = this.gameService.player;
    this.score = this.gameService.score;
   }

  backToMenu() : void {
    this.router.navigate(['/menu']);
    this.gameService.finJeu().setIsFinished(false);

    // Réinitialisation du score et de la toolbox
    this.score.set(new ScoreModel);
    this.gameService.toolbox.set(new ToolboxModel);
  }
}
