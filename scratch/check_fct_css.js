const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

console.log('has .floating-combat-text in CSS?', html.includes('.floating-combat-text {') || html.includes('.floating-combat-text'));
console.log('has .shake-light in CSS?', html.includes('.shake-light'));
console.log('has .shake-heavy in CSS?', html.includes('.shake-heavy'));

const idx = html.indexOf('shake-light');
if (idx !== -1) {
  console.log(html.slice(idx - 100, idx + 400));
}
