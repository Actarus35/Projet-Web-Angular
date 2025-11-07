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
  toolbox = signal<ToolboxModel | null> (null);
  toolboxClicked = signal<string | null>(null);
  mapClicked = signal<Tile | null>(null);

  constructor(){
    // Une fois que les deux clics nécessaires au placement d'un animal sont faits, on lance la méthode d'update 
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

    // Création de la toolbox
    const toolbox = new ToolboxModel();
    this.toolbox.set(toolbox);
  }

  // On met à jour la toolbox et la map quand elles ont été cliquées
  onBothClicked(typeTool: string , tileMap: Tile): void{
    // Maj faite seulement si il y a l'animal demandé en stock et qu'on peut l'ajouter sur le biome demandé
    if(this.toolbox()?.animals[typeTool] != 0 && tileMap.isAddable(typeTool)){   
      this.toolbox()?.updateStock(typeTool, -1);
      this.map()?.updateTile(typeTool, tileMap);
      this.mapClicked.set(null);
      this.toolboxClicked.set(null);
    }   
  }
}
