import { Component } from '@angular/core';
import { GameService } from '../../services/game-service';

@Component({
  selector: 'app-score',
  imports: [],
  templateUrl: './score.html',
  styleUrl: './score.css'
})
export class Score {

  constructor(protected gameService : GameService) {}

}

