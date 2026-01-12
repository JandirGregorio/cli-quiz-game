class Question {
    #answerIndex;

    constructor(question, choices, answerIndex) {
        this.question = question;
        this.choices = choices;
        this.#answerIndex = answerIndex;
    }

    isCorrect(guess) {
        return guess === this.#answerIndex;
    }

    displayQuestion(question) {
        console.log(`Question ${question}: ${this.question}?`);
        this.choices.forEach((option, index) => console.log(`${index + 1}. ${option}`));
    }
}

module.exports = Question;
