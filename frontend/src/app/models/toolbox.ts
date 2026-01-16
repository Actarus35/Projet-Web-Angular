import { signal } from "@angular/core";

/**
 * Modèle définissant une toolbox
 */

export class ToolboxModel {
  animals  = signal<Record<string, number>>({
    "bear" : 1,
    "fox" : 0,
    "fish" : 0
  });

  getAnimals() : Record<string, number> {
    return this.animals();
  }

  getNbAnimals() : number {
    return this.animals()["bear"] + this.animals()["fox"] + this.animals()["fish"];
  }

  // Met à jour la toolbox grâce au type de l'animal et à n (le nombre d'animaux à ajouter/enlever)
  updateStock(type: string, n: number) : void {
    this.animals.update(old => ({
      ...old,
      [type]: old[type] + n
      }));
  }
}
