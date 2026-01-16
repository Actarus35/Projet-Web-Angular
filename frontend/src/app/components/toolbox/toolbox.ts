import { Component, effect, signal, WritableSignal } from '@angular/core';
import { KeyValuePipe, CommonModule } from '@angular/common';
import { GameService } from '../../services/game-service';

@Component({
  selector: 'app-toolbox',
  imports: [KeyValuePipe, CommonModule],
  templateUrl: './toolbox.html',
  styleUrl: './toolbox.css'
})

/**
 * Composant permettant la gestion de la toolbox contenant les animaux à poser
 */

export class Toolbox {

  animals : WritableSignal<Record<string, number>> = signal<Record<string, number>>({});

  // Injection de dépendance : GameService
  constructor(private gameService : GameService) {
    effect(() => {
      const t = this.gameService.toolbox();
      if (t) {
        this.animals.set({...t.getAnimals()});
      }
    });
  }

  // Récupération de l'animal cliqué
  onClick(animal: string) : void {
    this.gameService.toolboxClicked.set(animal);
  }
}
