import { Component, HostBinding } from '@angular/core';
import { GameService } from '../../services/game-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-score',
  imports: [CommonModule],
  templateUrl: './score.html',
  styleUrl: './score.css',
})
export class Score {

  constructor(protected gameService : GameService) {}

  @HostBinding('style.--progress')
  protected get getProgress() : number{
    return this.gameService.score().getPoints() / this.gameService.score().getGoal();
  }

}

