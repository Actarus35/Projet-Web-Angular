import { Injectable, signal, effect, WritableSignal } from '@angular/core';
import { MapModel, MapNameDTO } from '../models/map';
import { mapDtoToModel, mapModelToCreateDto } from '../utils/mapper';
import { firstValueFrom, Observable } from 'rxjs';
import { RestService } from './rest-service';
import { ToolboxModel } from '../models/toolbox';
import { ScoreModel } from '../models/score';
import { FinJeuModel } from '../models/fin-jeu';

@Injectable({
  providedIn: 'root'
})

/**
 * Service permettant de gérer les interactions entre component et la map 
 */

export class GameService {

  // Signaux qui stockent la map, la toolbox et le score courants
  map : WritableSignal<MapModel> = signal(new MapModel());
  toolbox : WritableSignal<ToolboxModel> = signal(new ToolboxModel());
  score : WritableSignal<ScoreModel> = signal<ScoreModel> (new ScoreModel);

  // Signal permettant de gérer la fin d'une partie
  finJeu : WritableSignal<FinJeuModel> = signal<FinJeuModel> (new FinJeuModel);

  // Signal qui récupère la valeur associée à un clic
  toolboxClicked : WritableSignal<string | null> = signal<string | null>(null);

  // Signal qui récupère l'identifiant de la map courante
  currentId : WritableSignal<number | null> = signal<number | null>(null);

  // Signal qui récupère le nom du joueur
  player : WritableSignal<string> = signal<string>('');

  // Signal permettant de savoir si on est en jou ou pas
  gameStarted : WritableSignal<boolean> = signal(false);

  constructor(private api:RestService){
    // Gestion de la fin de partie
    effect(() => {

      // Si le jeu n'est pas commencé, on ne peut pas finir la partie
      if (!this.gameStarted()) return;

      // Si on n'a plus d'animaux disponibles, la partie est finie
      if (this.toolbox().getNbAnimals() == 0){
        this.finJeu().setIsFinished(true);
      }

      // Si on ne peut plus poser de tuile, la partie est finie
      if(!this.map()?.isPlayable(this.toolbox().getAnimals())){
        this.finJeu().setIsFinished(true);
      }
    });
  }

  // Récupération de toutes les maps avec l'API
  getAllMapNames(): Observable<MapNameDTO[]> {

    // Appel de l'API pour récupérer la liste des maps stockées sur le backend
    return this.api.getMapList();
  }

  /**
   * Création asynchrone d'une map et lancement du jeu dessus
   */
  async createAndSaveMap(name: string): Promise<void> {
    const map : MapModel = new MapModel();
    map.genGrid();
    map.setName(name);

    // Appel de l'API pour créer et stocker la map dans le backend
    const dto = await firstValueFrom(this.api.createMap(mapModelToCreateDto(map)))

    // Actualisation des signaux en conséquence
    this.map.set(mapDtoToModel(dto));
    this.currentId.set(dto.id);

    // Démarrage du jeu
    this.gameStarted.set(true);
  }

  /**
   * Lancement asynchorne du jeu sur une map existante après l'avoir récupérée sur le backend
   */
  async loadExistingMap(id: number): Promise<void> {

    this.currentId.set(id);

    // Appel de l'API pour récupérer la map stockée sur le backend
    const dto = await firstValueFrom(this.api.getMap(id));

    // Actualisation des signaux en conséquence
    this.map.set(mapDtoToModel(dto));

    // Démarrage du jeu
    this.gameStarted.set(true);
  }

  /**
   * Suppression asynchrone d'une map
   */
  async delExistingMap(id: number): Promise<void> {
    // Appel de l'API pour supprimer la map stockée sur le backend
    await firstValueFrom(this.api.deleteMap(id));
  }

}
