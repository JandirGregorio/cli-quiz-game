const showMenu = (quiz, scoreManager, prompt) => {
    let isRunning = true;

    while (isRunning) {
        console.log('Menu:');
        console.log('1. Start Quiz')
        console.log('2. View High Scores');
        console.log('3. Exit');

        const menuChoice = prompt('Choose an Action (Enter 1-3): ').trim();

        if (menuChoice === '1') {
            quiz.start();
        } else if (menuChoice === '2') {
            console.clear();
            console.log('--- High Scores ---');
            scoreManager.displayTopFive();
        } else if (menuChoice === '3') {
            isRunning = false;
            console.log('Thanks for playing!');
        } else {
            console.log('Invalid option.');
        }

        if (isRunning) {
            prompt('\nPress Enter to continue...');
            console.clear();
        }
    }
}

module.exports = { showMenu };
