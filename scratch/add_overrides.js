const fs = require('fs');
const path = require('path');

let code = fs.readFileSync(path.join(__dirname, 'test_desc_translation_module.js'), 'utf8');

const fourOverrides = `
    [/Rimuove dal gioco un'unità per 1 intero round;\s*riappare al round dopo nella stessa casella\.?/gi, 'Removes a unit from the game for 1 full round; it reappears the following round on the same tile.'],
    [/Trappola invisibile:\s*il primo nemico che vi entra subisce 2 danni e si ferma\.?/gi, 'Invisible trap: the first enemy entering it takes 2 damage and stops.'],
    [/Tutti gli attacchi a distanza sono impediti per 1 intero round di gioco\.?/gi, 'All ranged attacks are prevented for 1 full round.'],
    [/Spinge una miniatura nemica di 2 passi:\s*se finisce in una Voragine,\s*viene rimossa dal gioco\.?/gi, 'Pushes an enemy miniature 2 steps: if it falls into a Chasm, it is removed from the game.'],
    [/Trappola invisibile:\s*/gi, 'Invisible trap: '],
    [/dal gioco/gi, 'from the game'],
    [/di gioco/gi, 'of the game'],
`;

code = code.replace("const phrasePairs = [", "const phrasePairs = [" + fourOverrides);

fs.writeFileSync(path.join(__dirname, 'test_desc_translation_module.js'), code, 'utf8');
console.log('Added 4 overrides to test_desc_translation_module.js');
