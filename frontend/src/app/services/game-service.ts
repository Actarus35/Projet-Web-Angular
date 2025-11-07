import { Injectable, signal, effect } from '@angular/core';
import { MapModel } from '../models/map';
import { ToolboxModel } from '../models/toolbox';
import { Tile } from '../models/tile';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  // Signal qui stocke la map courante
  map = signal<MapModel | null> (null);
  toolbox = signal<ToolboxModel> (new ToolboxModel());
  toolboxClicked = signal<string | null>(null);
  mapClicked = signal<Tile | null>(null);

  constructor(){
    effect(() => {
      if (this.toolboxClicked() && this.mapClicked()) {
        this.onBothClicked(this.toolboxClicked()!, this.mapClicked()!);
      }
    });
  }

  initGame(): void {
    // Création de la map initiale
    const map = new MapModel();
    map.genGrid();
    this.map.set(map);

  }

  onBothClicked(typeTool: string , tileMap: Tile): void{
    // on met à jour la toolbox et la map quand elles ont été cliquées
    if(this.toolbox().animals[typeTool] != 0 && tileMap.isAddable(typeTool)){
      this.toolbox()?.updateStock(typeTool, -1);
      this.map()?.updateTile(typeTool, tileMap);
      this.mapClicked.set(null);
      this.toolboxClicked.set(null);
    }
  }
}
