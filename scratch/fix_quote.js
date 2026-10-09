const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const search = "if (shopP) shopP.textContent = isEn ? 'Spend Gold earned from battles to purchase Expansion 1 Blind Packs and unlock new Commanders and cards!' : 'Spendi l'Oro guadagnato vincendo le battaglie per acquistare i Blind Pack dell'Espansione 1 e sbloccare nuovi Comandanti e carte!';";
const replace = `if (shopP) shopP.textContent = isEn ? 'Spend Gold earned from battles to purchase Expansion 1 Blind Packs and unlock new Commanders and cards!' : "Spendi l'Oro guadagnato vincendo le battaglie per acquistare i Blind Pack dell'Espansione 1 e sbloccare nuovi Comandanti e carte!";`;

if (html.includes(search)) {
  html = html.replace(search, replace);
  fs.writeFileSync('index.html', html, 'utf8');
  fs.writeFileSync('crownfall.html', html, 'utf8');
  console.log('Successfully replaced syntax error in index.html and crownfall.html');
} else {
  console.log('Search target not found directly. Let us search by regex.');
  const regex = /if \(shopP\) shopP\.textContent = isEn \? 'Spend Gold earned from battles to purchase Expansion 1 Blind Packs and unlock new Commanders and cards!' : 'Spendi l'Oro[^;]+;/;
  if (regex.test(html)) {
    html = html.replace(regex, replace);
    fs.writeFileSync('index.html', html, 'utf8');
    fs.writeFileSync('crownfall.html', html, 'utf8');
    console.log('Successfully replaced via regex!');
  } else {
    console.error('Could not match target line.');
  }
}
