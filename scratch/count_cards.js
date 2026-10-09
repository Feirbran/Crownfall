const fs = require('fs');

const alpha = fs.readFileSync('cards_alpha.js', 'utf8');
const beta = fs.readFileSync('cards_beta.js', 'utf8');

console.log('cards_alpha.js size:', alpha.length);
console.log('cards_beta.js size:', beta.length);

const evalAlpha = new Function(alpha + '; return { CARDS_ALPHA, COMMANDERS };')();
const evalBeta = new Function(beta + '; return { CARDS_BETA, COMMANDERS_BETA };')();

console.log('Alpha cards count:', evalAlpha.CARDS_ALPHA.length);
console.log('Beta cards count:', evalBeta.CARDS_BETA.length);
console.log('Alpha commanders count:', evalAlpha.COMMANDERS.length);
console.log('Beta commanders count:', evalBeta.COMMANDERS_BETA.length);
console.log('Total cards to translate:', evalAlpha.CARDS_ALPHA.length + evalBeta.CARDS_BETA.length);
