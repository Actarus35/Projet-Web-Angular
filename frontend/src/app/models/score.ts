/**
 * Modèle définissant un score
 */

export class ScoreModel {
    turn = 1;
    points = 0;
    goal = 10;
    nextTurn = false;

    getTurn() : number {
        return this.turn;
    }

    getPoints() : number {
        return this.points;
    }

    getGoal() : number {
        return this.goal;
    }

    getNextTurn(): boolean {
        return this.nextTurn;
    }

    setNextTurnFalse() : void {
        this.nextTurn = false;
    }

    updateScore(type: string, neighbors: Record<string, number>) : void {
        switch(type) {
            case "bear" : 
                this.points += 6 + neighbors["tree"] * 4 + neighbors["fish"] * 7 - neighbors["fox"] * 2 - neighbors["bear"] * 5;
                break;
            
            case "fox" : 
                this.points += 5 + neighbors["plain"] * 7 - neighbors["fox"] * 2;
                break;
            
            case "fish" : 
                this.points += 8 + neighbors["water"] * 5 - neighbors["fish"] * 2;
                break;
            
            default : 
                break;
        }

        // Il peut arriver qu'on passe plusieurs tours en posant un seul animal
        while(this.points >= this.goal){
            this.updateTurn(1);
            this.updateGoal(1);
        }
    }

    updateTurn(n: number) : void {
        this.turn += n;
        this.nextTurn = true;
    }

    updateGoal(n: number) : void{
        this.goal += n * 8 * this.turn;
    }
}
