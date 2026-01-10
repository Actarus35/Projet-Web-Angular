import { Injectable, signal, effect } from '@angular/core';
import { MapModel, MapNameDTO } from '../models/map';
import { RestService } from './rest-service';
import { ToolboxModel } from '../models/toolbox';
import { ScoreModel } from '../models/score';
import { Tile } from '../models/tile';
import { firstValueFrom, Observable } from 'rxjs';
import { mapDtoToModel, mapModelToCreateDto } from '../utils/mapper';
import { FinJeuModel } from '../models/fin-jeu';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  // Signaux qui stockent la map, la toolbox et le score courants
  map = signal(
    new MapModel(),
    {
      equal: (m1, m2) => {
        const v1 = m1.grid.flat().map(t => t.getType());
        const v2 = m2.grid.flat().map(t => t.getType());
        return v1.toString() === v2.toString() && false;
      }
    }
  );
  toolbox = signal(new ToolboxModel());
  score = signal<ScoreModel> (new ScoreModel);
  finJeu = signal<FinJeuModel> (new FinJeuModel);

  // Signaux qui récupèrent les valeurs associées aux clicks
  toolboxClicked = signal<string | null>(null);
  mapClicked = signal<Tile | null>(null);

  // Signal qui récupère l'identifiant de la map courante
  currentId = signal<number | null>(null);

  // Signal qui récupère le nom du joueur
  player = signal<string>('');
  gameStarted = signal(false);

  constructor(private api:RestService){
    effect(() => {
      // Une fois que les deux clics nécessaires au placement d'un animal sont faits, on lance les méthodes d'update
      // if (this.toolboxClicked() && this.mapClicked()) {
      //   this.onBothClicked(this.toolboxClicked()!, this.mapClicked()!);
      // }

      // Si on n'a plus d'animaux disponibles, la partie est finie
      if (!this.gameStarted()) return;

      if (this.toolbox().getNbAnimals() == 0){
        this.finJeu().setIsFinished(true);
      }

      // Si on ne peux plus poser de tuile, la partie est finie
      if(this.map()?.isPlayable(this.toolbox().getAnimals())){
        this.finJeu().setIsFinished(true);
      }
    });
  }

  getAllMapNames(): Observable<MapNameDTO[]> {
    return this.api.getMapList();
  }

  async createAndSaveMap(name: string): Promise<void> {
    const map = new MapModel();
    map.genGrid();
    map.setName(name);

    const dto = await firstValueFrom(this.api.createMap(mapModelToCreateDto(map)))

    this.map.set(mapDtoToModel(dto));
    this.currentId.set(dto.id);
    this.gameStarted.set(true);
  }

  async loadExistingMap(id: number): Promise<void> {
    this.currentId.set(id);
    const dto = await firstValueFrom(this.api.getMap(id));
    this.map.set(mapDtoToModel(dto));
    this.gameStarted.set(true);
  }

  // On met à jour la toolbox et la map quand elles ont été cliquées
  // onBothClicked(typeTool: string , tileMap: Tile): void{
  //   // Maj faite seulement s'il y a l'animal demandé en stock et qu'on peut l'ajouter sur le biome demandé
  //   if(this.toolbox().animals[typeTool] != 0 && tileMap.isAddable(typeTool)){
  //     let neighbors = this.map()!.getNeighbors(typeTool, tileMap);
  //     let previousTurn = this.score().getTurn();
  //
  //     this.toolbox().updateStock(typeTool, -1);
  //     this.map()?.updateTile(typeTool, tileMap);
  //     this.score().updateScore(typeTool, neighbors, 1);
  //
  //     // On regarde de combien de tours on a monté
  //     let t = this.score().getTurn() - previousTurn;
  //     if(t > 0){
  //       // On gagne autant d'animaux que de tours montés
  //       this.toolbox().updateStock('bear', t);
  //       this.toolbox().updateStock('fox', t);
  //       this.toolbox().updateStock('fish', t);
  //       this.score().setNextTurnFalse()
  //     }
  //
  //     this.mapClicked.set(null);
  //     this.toolboxClicked.set(null);
  //   }
  // }

}
