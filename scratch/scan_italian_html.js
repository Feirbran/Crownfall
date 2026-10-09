const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Common Italian words/patterns in gaming & UI
const patterns = [
  /Mazzo/i, /Mazzi/i, /Carte/i, /Battaglia/i, /Condottiero/i, /Comandante/i,
  /Regno/i, /Giudizio/i, /Attacco/i, /Difesa/i, /Salute/i, /Costo/i,
  /Turno/i, /Schiera/i, /Sposta/i, /Annulla/i, /Conferma/i, /Salva/i,
  /Elimina/i, /Carica/i, /Filtra/i, /Tutte/i, /Rare/i, /Comuni/i, /Mitiche/i,
  /Abilità/i, /Effetto/i, /Rito/i, /Magia/i, /Unità/i, /Struttura/i,
  /Vittoria/i, /Sconfitta/i, /Pareggio/i, /Danno/i, /Cura/i, /Pesca/i,
  /Cimitero/i, /Mana/i, /Monete/i, /Bustina/i, /Bustine/i, /Scompatta/i,
  /Sbusta/i, /Accedi/i, /Registrati/i, /Ospite/i, /Profilo/i, /Statistiche/i,
  /Giocate/i, /Vinte/i, /Perse/i, /Stanza/i, /Codice/i, /Incolla/i, /Copia/i
];

console.log('Searching for Italian text occurrences in HTML template vs JS scripts...');
// Split into HTML part (before <script>) and script parts
const scriptParts = html.split('<script');
const htmlBody = scriptParts[0];

console.log('--- Scanning HTML Body before scripts ---');
const htmlLines = htmlBody.split('\n');
htmlLines.forEach((line, idx) => {
  for (const p of patterns) {
    if (p.test(line)) {
      console.log(`Line ${idx+1}: ${line.trim()}`);
      break;
    }
  }
});
