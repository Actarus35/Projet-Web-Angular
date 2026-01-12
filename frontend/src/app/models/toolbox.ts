import { signal } from "@angular/core";

export class ToolboxModel {
  animals  = signal<Record<string, number>>({
    "bear" : 1,
    "fox" : 0,
    "fish" : 0
  });

  getAnimals() {
    return this.animals();
  }

  getNbAnimals(){
    return this.animals()["bear"] + this.animals()["fox"] + this.animals()["fish"];
  }

  updateStock(type: string, n: number) : void {
    this.animals.update(old => ({
      ...old,
      [type]: old[type] + n
      }));
  }
  //   switch(type) {
  //     case "bear" :
  //       this.animals()["bear"] += n;
  //       break;
  //
  //     case "fox" :
  //       this.animals()["fox"] += n;
  //       break;
  //
  //     case "fish" :
  //       this.animals()["fish"] += n;
  //       break;
  //
  //     default :
  //       break;
  //   }
  // }
}
