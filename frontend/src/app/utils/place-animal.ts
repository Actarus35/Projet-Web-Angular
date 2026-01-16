import { GameService } from "../services/game-service";
import { Tile } from "../models/tile";
import { UndoableCommand } from "interacto";
import { MapModel } from "../models/map";
import { ToolboxModel } from "../models/toolbox";
import { ScoreModel } from "../models/score";
import { TileFactory } from "./tile-factory";

/**
 * Classe permettant de placer des animaux sur la map à travers des commandes annulable afin de pouvoir impllémenter les undo/redo
 */
export class PlaceAnimal extends UndoableCommand {

  private memento: {
    toolbox: Record<string, number>,
    grid: string[][];
    score: { turn: number, points: number, goal: number, nextTurn: boolean }
  } | null = null

  private typeTile: string;
  private tile: Tile


  constructor(private gameService: GameService, typeTile: string, tile: Tile){
    super()
    this.typeTile = typeTile;
    this.tile = tile;
  }

  /**
   * Création du memento se rappelant des différentes configurations de la map pour pouvoir les recréer
   */
  protected override createMemento() {
    const toolbox = structuredClone(this.gameService.toolbox().animals());

    const grid = this.gameService.map()!.grid.map(row => row.map(t => t.getType()));

    const score = structuredClone(this.gameService.score());

    this.memento = { toolbox, grid, score }
  }

  /**
   * Exécution de la commande Place Animal
   */
  protected execution() {
    const oldToolBox = this.gameService.toolbox();
    const oldMap = this.gameService.map()!;
    const oldScore = this.gameService.score();

    if (!oldMap || !oldToolBox) return;

    const available = oldToolBox.animals()[this.typeTile];
    const addable = this.tile.isAddable(this.typeTile);

    if (!available || !addable) return;

    const newMap = new MapModel();
    newMap.grid = oldMap.grid.map(row =>
      row.map(tile => tile.clone())
    );

    const x = this.tile.getX();
    const y = this.tile.getY();

    newMap.grid[y][x] = TileFactory.fromType(
      this.typeTile,
      x,
      y
    );

    const newToolBox = new ToolboxModel();
    newToolBox.animals.set(structuredClone(oldToolBox.animals()));
    newToolBox.updateStock(this.typeTile, -1);

    const newScore = new ScoreModel();
    Object.assign(newScore, structuredClone(oldScore));

    const neighbors = newMap.getNeighbors(this.typeTile, newMap.grid[x][y]);
    const previousTurn = newScore.getTurn();

    newScore.updateScore(this.typeTile, neighbors);

    const t = newScore.getTurn() - previousTurn;

    if (t > 0) {
      ["bear", "fox", "fish"].forEach(a => newToolBox.updateStock(a, t));
      newScore.setNextTurnFalse();
    }

    this.gameService.toolbox.set(newToolBox);
    this.gameService.map.set(newMap);
    this.gameService.score.set(newScore);

    // Sert si on veut obliger le joueur de repasser par la toolbox entre chaque animal placé
    //this.gameService.toolboxClicked.set(null);

  }

  /**
   * Fonction gérant le retour en arrière suite à la commande lançant execute
   */
  undo() {
    if (!this.memento) return;

    // Restoration de la grille
    const newMap = new MapModel();
    newMap.grid = this.memento.grid.map((row, y) =>
      row.map((type, x) => {
        const t = TileFactory.fromType(type, x, y);
        return t;
      })
    );

    // Restoration de la toolbox
    const newToolBox = this.gameService.toolbox();
    newToolBox.animals.set(structuredClone(this.memento.toolbox));

    // Restoration du score
    const newScore = this.gameService.score();
    Object.assign(newScore, structuredClone(this.memento.score));

    this.gameService.map.set(newMap);
    this.gameService.toolbox.set(newToolBox);
    this.gameService.score.set(newScore);
  }

  /**
   * Fonction permettant de refaire une commande qui a été annulée par undo
   */
  redo() {
    this.execution();
  }
}
