const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

console.log('has getFactionColor:', html.includes('getFactionColor'));
console.log('has getFactionIcon:', html.includes('getFactionIcon'));

const fMatches = html.match(/function getFaction[a-zA-Z0-9_]*/g);
console.log('faction functions:', fMatches);
