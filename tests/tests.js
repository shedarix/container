const expect = require('chai').expect;
const Team = require('../src/Team');
const Character = require('../src/Character');

describe('Team Class', function () {
    let team;

    beforeEach(function () {
        team = new Team();
    });

    describe('#add', function () {
        it('should allow adding a unique character', function () {
            const char = new Character('Aragorn', 10);
            team.add(char);
            expect(team.toArray()).to.deep.equal([char]);
        });

        it('should prevent duplicate addition of a character', function () {
            const char = new Character('Legolas', 8);
            team.add(char);
            expect(() => team.add(char)).to.throw(Error, "Character already exists in the team");
        });
    });

    describe('#addAll', function () {
        it('should accept multiple characters at once without duplicates', function () {
            const chars = [
                new Character('Frodo', 5),
                new Character('Samwise', 6)
            ];
            team.addAll(...chars);
            expect(team.toArray().length).to.equal(2);
        });

        it('should ignore repeated characters', function () {
            const chars = [
                new Character('Gimli', 7),
                new Character('Boromir', 9),
                new Character('Gimli', 7)
            ];
            team.addAll(...chars);
            expect(team.toArray().length).to.equal(2);
        });
    });

    describe('#toArray', function () {
        it('should convert members set into array', function () {
            const char = new Character('Merriwether', 3);
            team.add(char);
            expect(team.toArray()[0]).to.equal(char);
        });
    });
});