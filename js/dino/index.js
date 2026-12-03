// write a program to mimic the dino game of chrome
// make it using classes 
// create a function of update score, start, exit
class DinoGame {
    constructor() {
        this.score = 0;
        this.isGameOver = false;
        this.dino = new Dino();
        this.obstacles = [];
        this.gameInterval = null;
        this.init();
    }
    init() {
        // Initialize the game
        this.dino.init();
        this.obstacles = [];

    }
    updateScore() {
        this.score++;
    }
    start() {
        if (!this.gameInterval) {
            this.gameInterval = setInterval(() => {
                this.updateScore();
            }, 1000);
        }
    }
    exit() {
        if (this.gameInterval) {
            clearInterval(this.gameInterval);
            this.gameInterval = null;
        }
    }
    
}
