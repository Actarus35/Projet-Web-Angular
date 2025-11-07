import { Injectable, signal, effect } from '@angular/core';
import { MapDTO, MapModel } from '../models/map';
import { RestService } from './rest-service';
import { ToolboxModel } from '../models/toolbox';
import { Tile } from '../models/tile';
import { firstValueFrom } from 'rxjs';
import { mapDtoToModel, mapModelToCreateDto } from '../utils/mapper';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  // Signal qui stocke la map courante
  map = signal<MapModel | null> (null);
  toolbox = signal<ToolboxModel | null> (null);
  toolboxClicked = signal<string | null>(null);
  mapClicked = signal<Tile | null>(null);
  currentId = signal<number | null>(null);

  constructor(private api:RestService){
    // Une fois que les deux clics nécessaires au placement d'un animal sont faits, on lance la méthode d'update
    effect(() => {
      if (this.toolboxClicked() && this.mapClicked()) {
        this.onBothClicked(this.toolboxClicked()!, this.mapClicked()!);
      }
    });
  }

  async initGame(): Promise<void> {
    const map = new MapModel();
    map.genGrid();

    const created: MapDTO = await firstValueFrom(
      this.api.createMap(mapModelToCreateDto(map, "Coucou"))
    );
    this.currentId.set(created.id);

    const dto = await firstValueFrom(this.api.getMap(created.id));

    this.map.set(mapDtoToModel(dto));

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
