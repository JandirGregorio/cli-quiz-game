class Question {
    // Private fields
    #answerIndex;
    /**
     * Represents a single question
     * @constructor
     * @param {string} question 
     * @param {Array} choices 
     * @param {String} answerIndex - Correct's answer index (e.g. '1')
     */
    constructor(question, choices, answerIndex) {
        this.question = question;
        this.choices = choices;
        this.#answerIndex = answerIndex;
    }

    /**
     * 
     * @param {*} guess 
     * @returns {boolean} - whether or not the user calculated correctly
     */
    isCorrect(guess) {
        return guess === this.#answerIndex;
    }
    /**
     * 
     * @param {*} question 
     */
    displayQuestion(question) {
        console.log(`Question ${question}: ${this.prompt}?`);
        this.choices.forEach((option, index) => console.log(`${index + 1} ${option}`));
    }
}

module.exports = Question;