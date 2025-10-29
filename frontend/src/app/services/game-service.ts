import { Injectable, signal } from '@angular/core';
import { MapModel } from '../models/map';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  // Signal qui stocke la map courante
  map = signal<MapModel | null> (null);

  initGame(): void {
    // Création de la map initiale
    const map = new MapModel();
    map.genGrid();
    this.map.set(map);
  }
}
