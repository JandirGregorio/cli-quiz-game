const fs = require('node:fs');

class JSONManager {
    constructor(filePath) {
        this.filePath = filePath;
    }

    loadScores() {
        try {
            const data = fs.readFileSync(this.filePath, 'utf8');

            if (!data) {
                console.log('File is empty');
                return [];
            }

            return JSON.parse(data);
        } catch (error) {
            console.error('Error parsing JSON file:', error);
            return [];
        }
    }

    saveScores(data) {
        try {
            fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2, 'utf8'));
        } catch (error) {
            console.error('Error writing to file:', error);
        }
    }
}

module.exports = JSONManager;
