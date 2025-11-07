export class ToolboxModel {
    animals : Record<string, number>= {
    "bear" : 5,
    "fox" : 5,
    "fish" : 5
  };

  getAnimals() {
    return this.animals;
  }

  updateStock(type: string, n: number) : void {
    switch(type) {
      case "bear" : 
        this.animals["bear"] += n;
        break;
      
      case "fox" : 
        this.animals["fox"] += n;
        break;
      
      case "fish" : 
        this.animals["fish"] += n;
        break;
      
      default : 
        break;
    }
  }
}
