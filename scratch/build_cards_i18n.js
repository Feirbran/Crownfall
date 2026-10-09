const fs = require('fs');
const path = require('path');

const alphaCode = fs.readFileSync(path.join(__dirname, '../cards_alpha.js'), 'utf8');
const betaCode = fs.readFileSync(path.join(__dirname, '../cards_beta.js'), 'utf8');
const CARDS_ALPHA = new Function(alphaCode + '; return CARDS_ALPHA;')();
const CARDS_BETA = new Function(betaCode + '; return CARDS_BETA;')();
const allCards = { ...CARDS_ALPHA, ...CARDS_BETA };

// Let's create a robust Italian->English translation dictionary for names and keywords
console.log('Building cards translation dictionary...');
