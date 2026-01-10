import { Component, effect, signal } from '@angular/core';
import { KeyValuePipe, CommonModule } from '@angular/common';

import { GameService } from '../../services/game-service';
@Component({
  selector: 'app-toolbox',
  imports: [KeyValuePipe, CommonModule],
  templateUrl: './toolbox.html',
  styleUrl: './toolbox.css'
})
export class Toolbox {

  animals = signal<Record<string, number>>({});

  constructor(private gameService : GameService) {
    effect(() => {
      const t = this.gameService.toolbox();
      if (t) {
        this.animals.set({...t.getAnimals()});
      }
    });
  }

  onClick(animal: string) : void {
    this.gameService.toolboxClicked.set(animal);
    // console.log(animal);
  }
}
