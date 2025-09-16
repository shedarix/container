module.exports = class Team {
    constructor() {
        this.members = new Set();
    }


    add(character) {
        if (this.members.has(character)) {
            throw new Error("Character already exists in the team");
        }
        this.members.add(character);
    }

   addAll(...characters) {
    const uniqueCharsByKey = new Map(); 

    characters.forEach((character) => {
        const key = `${character.name}-${character.level}`;
        uniqueCharsByKey.set(key, character);
    });

    uniqueCharsByKey.values().forEach((uniqueChar) => {
        this.members.add(uniqueChar);
    });
}

    toArray() {
        return [...this.members];
    }
}