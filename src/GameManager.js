class GameManager {
    #file;
    #scores;

    constructor(file) {
        this.#file = file;
        this.#scores = this.#file.loadScores();
    }

    isTopFive(score) {
        if (score === 0) return false;
        if (this.#scores.length < 5) return true;
        const lastPlaceScore = this.#scores[this.#scores.length - 1];
        return score > lastPlaceScore.score;
    }

    displayTopFive() {
        if (this.#scores.length === 0) {
            console.log('No players to see yet!');
            return;
        }

        this.#scores.forEach((player, place) => {
            console.log(`${place + 1}. ${player.score} (${player.name}) - ${player.date}`)
        });
    }

    addToTopFive(name, score) {
        const newPlayer = {
            name,
            score,
            date: new Date().toLocaleString('en-US'),
        }
        this.#scores.push(newPlayer);

        this.#scores.sort((a, b) => b.score - a.score);
        this.#scores.splice(5);
        this.#file.saveScores(this.#scores);
    }

    get scores() {
        return [...this.#scores];
    }
}

module.exports = GameManager;
