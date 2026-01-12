const path = require('path');
const prompt = require('prompt-sync')({ sigint: true });


const JSONManager = require('./utils/JSONManager');
const GameManager = require('./GameManager');
const Question = require('./Question');
const Quiz = require('./Quiz');
const { showMenu } = require('./menu');


const filepath = path.join(__dirname, './data/high-scores.json');


const quizQuestions = [
    new Question('What is 2+2', ['4', '22', '0', '40'], '0'),
    new Question('What is 5*6', ['3', '56', '30', '11'], '2'),
    new Question('What is the square root of 81', ['3', '9', '6'], '1'),
    new Question('How many sides does a square have', ['2', '1', '3', '4'], '3'),
    new Question('What is the capital of Guatemala', ['Jutiapa', 'El Progreso', 'Guatemala City', 'Honduras'], '2')
];


const jsonOrganizer = new JSONManager(filepath);
const scoreManager = new GameManager(jsonOrganizer);

const quizInstance = new Quiz(quizQuestions, scoreManager, prompt);

const main = () => {
    console.clear();
    console.log('Welcome to the Quiz Game!!!');

    showMenu(quizInstance, scoreManager, prompt);

    console.log('See you next time!');
};

main();