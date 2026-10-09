const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Strip all <script>...</script> tags and <style>...</style> tags
let stripped = html.replace(/<script\b[^>]*>([\s\S]*?)<\/script>/gi, '');
stripped = stripped.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, '');
// Strip pane-lore and pane-tutorial
stripped = stripped.replace(/<div\s+id=["']pane-lore["'][\s\S]*?<\/div>\s*<!--\s*TUTORIAL/gi, '<!-- TUTORIAL');
stripped = stripped.replace(/<div\s+id=["']pane-tutorial["'][\s\S]*?<\/div>\s*<!--\s*PANEL HOME/gi, '<!-- PANEL HOME');

const lines = stripped.split('\n');

const patterns = [
  /Mazzo/i, /Mazzi/i, /Carte/i, /Battaglia/i, /Condottiero/i, /Comandante/i,
  /Regno/i, /Giudizio/i, /Attacco/i, /Difesa/i, /Salute/i, /Costo/i,
  /Turno/i, /Schiera/i, /Sposta/i, /Annulla/i, /Conferma/i, /Salva/i,
  /Elimina/i, /Carica/i, /Filtra/i, /Tutte/i, /Rare/i, /Comuni/i, /Mitiche/i,
  /Abilità/i, /Effetto/i, /Rito/i, /Magia/i, /Unità/i, /Struttura/i,
  /Vittoria/i, /Sconfitta/i, /Pareggio/i, /Danno/i, /Cura/i, /Pesca/i,
  /Cimitero/i, /Bustina/i, /Bustine/i, /Scompatta/i,
  /Sbusta/i, /Accedi/i, /Registrati/i, /Ospite/i, /Profilo/i, /Statistiche/i,
  /Giocate/i, /Vinte/i, /Perse/i, /Stanza/i, /Codice/i, /Incolla/i, /Copia/i,
  /Seleziona/i, /Chiudi/i, /Espansione/i, /Sblocca/i, /Crea/i, /Torna/i, /Monete/i,
  /Filtri/i, /Cerca/i, /Ordina/i, /Visualizza/i, /Mostra/i, /Nascondi/i
];

console.log('--- Scanning Non-Lore Non-Tutorial DOM Body ---');
const hits = [];
lines.forEach((line, idx) => {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('<!--')) return;
  for (const p of patterns) {
    if (p.test(trimmed)) {
      hits.push({ line: idx + 1, text: trimmed });
      break;
    }
  }
});

console.log(`Total hits: ${hits.length}`);
hits.forEach(h => console.log(`${h.line}: ${h.text}`));
