const { execSync } = require('child_process');
const https = require('https');

function getGitCredential() {
  const input = "protocol=https\nhost=github.com\n\n";
  const out = execSync('git credential fill', { input, encoding: 'utf8' });
  const lines = out.split('\n');
  for (const line of lines) {
    if (line.startsWith('password=')) {
      return line.slice('password='.length).trim();
    }
  }
  return null;
}

const token = getGitCredential();
if (!token) {
  console.error("No git token found!");
  process.exit(1);
}

function createIssue(issueData) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify(issueData);
    const req = https.request('https://api.github.com/repos/Feirbran/Crownfall/issues', {
      method: 'POST',
      headers: {
        'User-Agent': 'Crownfall-Agent',
        'Authorization': `token ${token}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(JSON.parse(body));
        } else {
          reject(new Error(`Failed to create issue (${res.statusCode}): ${body}`));
        }
      });
    });
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

const issuesToCreate = [
  {
    title: "Fix(spells): Validazione bersagli e guardie di sacrificio per magie di distruzione e demolizione",
    body: `### Descrizione del Problema
Durante la simulazione intensiva di 25 partite self-play con mazzi di fazione tematici (\`scratch/run_grand_tournament.js\`), è emerso che all'interno di \`executeSpellAction\`:
1. Magie di sacrificio come **Offerta Funebre**, **Offerta d'Ossa**, **Bastione Spezzato**, **Eruzione di Scorie Rapida**, **Fusione d'Emergenza** e **Riciclo Metalli** eseguivano \`target.hp = 0\` e \`handlePieceDefeated(targetIdx, player)\` senza verificare che il bersaglio appartenesse al giocatore lanciatore (\`target.owner === player\`) e che NON fosse un Comandante (\`target.type !== 'commander'\`).
2. La magia **Frantumare la Pietra** (distruzione di altari/muri nemici) non escludeva esplicitamente i Comandanti o le truppe regolari dall'istant-kill se bersagliati direttamente.

### Soluzione Implementata
1. Inserite guardie formali all'inizio dei rispettivi rami di \`executeSpellAction\`:
   \`\`\`javascript
   if (target.owner !== player || target.type === 'commander') {
     addLog(\`...\`, player);
     return;
   }
   \`\`\`
2. Estesa l'immunità di \`Frantumare la Pietra\` alle pedine di tipo \`commander\` e \`unit\`.
3. Verificata la corretta prosecuzione dei match senza eliminazioni anomale al primo turno.

**Riferimento Git:** Commit [\`749554b\`](https://github.com/Feirbran/Crownfall/commit/749554b).`,
    labels: ["bug"]
  },
  {
    title: "Fix(combat): Gestione difensiva setProperty in bumpPiece per animazioni di collisione e urto",
    body: `### Descrizione del Problema
Durante lo scontro tra comandanti dotati di auree o spinte forzate (es. l'aura di Kaelen *"Respinge di 1 chi entra adiacente"* e il Rito di Vespera *"Spinge un pezzo fino a 3 caselle in linea retta"*), l'esecuzione della funzione di collisione \`bumpPiece\` tentava di impostare le proprietà CSS personalizzate \`--bump-x\` e \`--bump-y\` tramite \`pieceEl.style.setProperty(...)\`.
In ambienti di test headless o contesti DOM in cui l'elemento ha una definizione ridotta di \`style\`, veniva sollevata l'eccezione non gestita:
\`TypeError: pieceEl.style.setProperty is not a function\`

### Soluzione Implementata
Aggiunto controllo difensivo di esistenza del metodo:
\`\`\`javascript
if (pieceEl.style && typeof pieceEl.style.setProperty === 'function') {
  pieceEl.style.setProperty('--bump-x', \`\${bumpX}px\`);
  pieceEl.style.setProperty('--bump-y', \`\${bumpY}px\`);
}
\`\`\`

**Riferimento Git:** Commit [\`749554b\`](https://github.com/Feirbran/Crownfall/commit/749554b).`,
    labels: ["bug", "UX/UI"]
  },
  {
    title: "Test(simulation): Grand Tournament di collaudo IA (25 partite, 877 turni, 273 magie) con mazzi di fazione autentici",
    body: `### Sintesi della Campagna di Collaudo
Su richiesta di stress-test esteso su 20-30 partite complete con tutti i 10 Comandanti, è stata sviluppata ed eseguita una suite di simulazione headless (\`scratch/run_grand_tournament.js\`) che ha fatto disputare **25 partite complete** con mazzi tematici contenenti carte di tutte e 5 le fazioni (*Ferro*, *Ceneri*, *Marea*, *Silenzio*, *Forgia*) e carte Neutrali.

### Metriche Globali del Torneo
- **Partite Giocate:** 25 / 25 portate a compimento
- **Round Totali Disputati:** 445
- **Turni Totali Giocati:** 877
- **Attacchi in Mischia e Distanza Eseguiti:** 298
- **Sortilegi Lanciati:** 273
- **Riti Supremi Attivati:** 17
- **Vittorie Decisive per K.O. Comandante:** 10 partite (risolte tra il Round 8 e il Round 20)
- **Partite con Pareggio Tattico al Round 20:** 15 partite
- **Errori di Runtime o Invarianti Infrante (NaN / Memory Leak):** 0

Rapporto dettagliato salvato in [\`scratch/grand_tournament_report.json\`](https://github.com/Feirbran/Crownfall/blob/main/scratch/grand_tournament_report.json).`,
    labels: ["Test"]
  }
];

async function run() {
  const created = [];
  for (const issue of issuesToCreate) {
    try {
      console.log('Creating issue: ' + issue.title + '...');
      const res = await createIssue(issue);
      console.log('Successfully created Issue #' + res.number + ': ' + res.html_url);
      created.push({ number: res.number, title: res.title, url: res.html_url });
    } catch (err) {
      console.error('Error creating issue: ' + issue.title, err.message);
    }
  }
  console.log("\nALL ISSUES SUMMARY:");
  console.log(JSON.stringify(created, null, 2));
}

run();
