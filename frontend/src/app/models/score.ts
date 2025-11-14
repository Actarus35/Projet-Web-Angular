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

    updateScore(type: string, n: number) : void {
        switch(type) {
            case "bear" : 
                this.points += n * 6;
                break;
            
            case "fox" : 
                this.points += n * 5;
                break;
            
            case "fish" : 
                this.points += n * 8;
                break;
            
            default : 
                break;
        }

        if(this.points >= this.goal){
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
