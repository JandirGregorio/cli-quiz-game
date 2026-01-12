const Question = require('./Question');

class Quiz {
    #questions;

    constructor(quizQuestions, scoreManager, prompt) {
        this.#questions = quizQuestions;
        this.correctCount = 0;
        this.scoreManager = scoreManager;
        this.prompt = prompt;
    }

    start() {
        this.correctCount = 0;
        for (let i = 0; i < this.#questions.length; i++) {
            const currentQuestion = this.#questions[i];
            currentQuestion.displayQuestion(i + 1);

            const input = this.prompt(`Enter your answer (1 - ${currentQuestion.choices.length}): `).trim();
            const indexChoice = Number(input) - 1;

            if (this.#questions[i].isCorrect(indexChoice)) {
                console.log('Correct!');
                this.correctCount++;
            } else {
                console.log('Incorrect!');
            }
            const n = this.#questions.length;
            const currentGrade = Math.round((this.correctCount / n) * 100)

            console.log(`Current Score: ${this.correctCount}/${n} (${currentGrade}%)\n`);
        }
        this.finish();
    }

    finish() {
        console.clear();
        const finalScore = Math.round((this.correctCount / this.#questions.length) * 100);
        console.log(`Quiz Complete! Final Score: ${finalScore}%`);

        if (this.scoreManager.isTopFive(finalScore)) {
            console.log('New High Score!');
            const name = this.prompt('Enter your name: ');
            this.scoreManager.addToTopFive(name, finalScore);
        }
    }
}

module.exports = Quiz;
