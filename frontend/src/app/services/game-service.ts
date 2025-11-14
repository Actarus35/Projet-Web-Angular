import { Injectable, signal, effect } from '@angular/core';
import { MapModel, MapNameDTO } from '../models/map';
import { RestService } from './rest-service';
import { ToolboxModel } from '../models/toolbox';
import { ScoreModel } from '../models/score';
import { Tile } from '../models/tile';
import { firstValueFrom, Observable } from 'rxjs';
import { mapDtoToModel, mapModelToCreateDto } from '../utils/mapper';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  // Signal qui stocke la map courante
  map = signal<MapModel | null> (null);
  toolbox = signal<ToolboxModel | null> (null);
  score = signal<ScoreModel | null> (null);
  toolboxClicked = signal<string | null>(null);
  mapClicked = signal<Tile | null>(null);
  currentId = signal<number | null>(null);
  player = signal<string>('');

  constructor(private api:RestService){
    // Une fois que les deux clics nécessaires au placement d'un animal sont faits, on lance la méthode d'update
    effect(() => {
      if (this.toolboxClicked() && this.mapClicked()) {
        this.onBothClicked(this.toolboxClicked()!, this.mapClicked()!);
      }
    });
  }

  getAllMapNames(): Observable<MapNameDTO[]> {
    return this.api.getMapList();
  }

  async createAndSaveMap(name: string): Promise<void> {
    this.initMapPage();
    const map = new MapModel();
    map.genGrid();
    map.setName(name);

    const dto = await firstValueFrom(this.api.createMap(mapModelToCreateDto(map)))

    this.map.set(mapDtoToModel(dto));
    this.currentId.set(dto.id);
  }

  async loadExistingMap(id: number): Promise<void> {
    this.initMapPage();
    this.currentId.set(id);
    const dto = await firstValueFrom(this.api.getMap(id));
    this.map.set(mapDtoToModel(dto));
  }

  initMapPage(): void {
    // Création de la toolbox
    const toolbox = new ToolboxModel();
    this.toolbox.set(toolbox);

    // Création du score
    const score = new ScoreModel();
    this.score.set(score);
  }

  // On met à jour la toolbox et la map quand elles ont été cliquées
  onBothClicked(typeTool: string , tileMap: Tile): void{
    // Maj faite seulement s'il y a l'animal demandé en stock et qu'on peut l'ajouter sur le biome demandé
    if(this.toolbox()?.animals[typeTool] != 0 && tileMap.isAddable(typeTool)){
      this.toolbox()?.updateStock(typeTool, -1);
      this.map()?.updateTile(typeTool, tileMap);
      this.score()?.updateScore(typeTool, 1);
      if(this.score()?.getNextTurn()){
        this.toolbox()?.updateStock('bear', 1);
        this.toolbox()?.updateStock('fox', 1);
        this.toolbox()?.updateStock('fish', 1);
        this.score()?.setNextTurnFalse()
      }
      this.mapClicked.set(null);
      this.toolboxClicked.set(null);
    }
  }

}
