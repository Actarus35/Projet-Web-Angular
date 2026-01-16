
/**
 * Modèle définissant la fin de jeu
 */

export class FinJeuModel {
    isFinished : boolean = false;

    getIsFinished() : boolean {
        return this.isFinished;
    }

    setIsFinished(v : boolean) : void{
        this.isFinished = v;
    }
}
