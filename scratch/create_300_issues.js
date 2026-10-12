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
    title: "Balance(commanders): Ricalibrazione parametri competitivi per Malakor, Morbida e Valeria dopo audit su 300 partite",
    body: `### Sintesi dell'Audit su 300 Partite
La simulazione intensiva di 300 match testa a testa (\`scratch/simulate_300_matches.js\`) ha mostrato squilibri significativi tra i 10 Comandanti:
- **Malakor (Ceneri)** registrava un disastroso 28.0% di win rate (14 vittorie, 36 sconfitte), subendo in media 22.8 danni e con soli 12.2 PV residui medi. Il suo costo Rito (8 Sangue) e il suo ATT base (2) lo rendevano troppo fragile.
- **Morbida (Ceneri)** soffriva con 32 PV base (la salute più bassa del gioco).
- **Valeria (Ferro)** dominava incontrastata con 42 PV e -1 danno ad area, generando la percentuale più alta di stalli al Round 25 (21 pareggi).

### Interventi di Bilanciamento Applicati
1. **Malakor:**
   - Salute base: **35 ➔ 38 PV** (+3 PV).
   - Attacco base: **2 ➔ 3 ATT** (allineato agli altri campioni di controllo/guerra).
   - Costo Rito *Vincolo di Carne*: ridotto da **8🩸 ➔ 6🩸** (attivabile più frequentemente).
2. **Morbida:**
   - Salute base: **32 ➔ 34 PV** (+2 PV).
   - Costo Rito *Masticazione*: ridotto da **8🩸 ➔ 7🩸**.
3. **Valeria:**
   - Salute base: calibrata da **42 ➔ 39 PV** (-3 PV) per mantenere il primato di resilienza riducendo però i tempi morti di stallo.
4. **Sincronizzazione Stato PV:** integrato aggiornamento real-time di \`battleState[owner].hp\` negli attacchi di \`executeAttackAction\` e alla morte del Comandante.

**Riferimento Git:** Commit [\`cc78832\`](https://github.com/Feirbran/Crownfall/commit/cc78832).`,
    labels: ["enhancement", "Test"]
  },
  {
    title: "Design(balance): Analisi del vantaggio di Contro-Iniziativa (Player 2) e raccomandazioni di gameplay",
    body: `### Rilievi di Telemetria (300 Partite)
Nel torneo simulato, il secondo giocatore (Player 2) ha vinto nell'81.3% degli scontri decisi, mentre il primo giocatore (Player 1) ha vinto solo nel 2.7% (il restante 16% concluso in pareggio tattico).

### Analisi Tecnica della Meccanica
Sulla scacchiera 8x8 con distanza iniziale di 6 caselle:
- Quando Player 1 avanza nel primo turno, non ha bersagli nemici a portata di attacco immediato (nessuna unità tranne quelle con *Slancio* può attaccare subito).
- Player 2, nel suo turno di risposta, si trova la pedina di Player 1 già nel proprio raggio d'azione e sferra il **primo attacco**.
- In un sistema in cui chi attacca per primo elimina o indebolisce il difensore prima del contrattacco, il "second-mover" gode di un enorme vantaggio di reazione.

### Proposte per il Futuro (Backlog Design)
1. **Regola di Protezione del Turno 1:** Impedire attacchi diretti al Comandante nemico nel primissimo round, oppure donare a Player 1 uno Scudo Temporaneo di 1 turno sulla prima pedina schierata.
2. **Compensazione Risorse / Iniziativa:** Valutare se concedere a Player 1 un gettone di mobilità preventiva o riposizionamento.`,
    labels: ["enhancement", "Test"]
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
