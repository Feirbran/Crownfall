const fs = require('fs');
const alpha = fs.readFileSync('cards_alpha.js', 'utf8');
const names = ['Altare', 'Recluta di Leva', 'Scudiero Rovinato', 'Segugio Randagio', 'Sentinella delle Mura', 'Mercenario Veterano', 'Giavellottiere Cieco', 'Esploratore delle Cripte', 'Frantumare la Pietra', 'Marcia Forzata'];
names.forEach(n => console.log(n, 'in Alpha:', alpha.includes('"' + n + '"')));
