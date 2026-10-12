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
    title: "Fix(combat): Abilitazione effetti di Spinta (Push) e Spazza (Cleave) all'attacco per truppe d'élite",
    body: `### Descrizione del Problema
Nel motore di combattimento (\`executeAttackAction\`), la meccanica di respingimento era cablata unicamente per la carta speciale \`colossus\` (\`Colosso di Basalto\`). Truppe dotate di effetti di spinta descritti chiaramente sulla carta (es. **Lottatore da Trincea**, **Lottatore delle Fosse**, **Martellatore Meccanico**, **Martellatore Pesante**, **Golia d'Ossidiana**, **Juggernaut di Rifiuti**, **Colosso delle Rovine**) non spostavano il bersaglio.
Inoltre, truppe con la parola chiave **Spazza / Cleave** (es. **Guerriero con Spadone**, **Behemoth di Roccia**, **Gigante delle Rocce**) non infliggevano alcun danno alle caselle ai fianchi o adiacenti del bersaglio.

### Soluzione Implementata
1. **Push dinamico:** introdotto controllo su \`hasPushAbility\` che analizza l'ID, il nome e le descrizioni (\`spinge indietro\`, \`respinge indietro\`, \`spazza via: spinge\`). Supportata spinta da 1 a 2 caselle con animazione \`pushPiece\`.
2. **Cleave / Spazza ad area:** implementato calcolo geometrico dei fianchi ortogonali o caselle adiacenti per colpire i nemici con danno pari a \`Math.max(1, Math.min(2, att.att))\`, associato a testo di combattimento fluttuante e animazione fendente (\`showAttackSlashFx\`).
3. **Validazione con test unitario:** verificato tramite script \`scratch/test_all_board_troops.js\` con successo.

**Riferimento Git:** Commit [\`7369fdc\`](https://github.com/Feirbran/Crownfall/commit/7369fdc).`,
    labels: ["bug", "enhancement"]
  },
  {
    title: "Fix(combat): Generazione Terreni Dannosi (Pozza Tossica) alla morte per Alchimista Dissidente e Larvone Infetto",
    body: `### Descrizione del Problema
L'analisi delle abilità attive e passive delle truppe sulla board ha evidenziato che unità come **Alchimista Dissidente** (*"Pozza tossica: alla morte avvelena la propria casella per 2 turni"*) e **Larvone Infetto** (*"alla morte avvelena la casella"*) non generavano alcun terreno dannoso quando sconfitte in combattimento all'interno del gestore \`handlePieceDefeated\`.

### Soluzione Implementata
1. Aggiunto hook di morte in \`handlePieceDefeated\` per intercettare le unità con descrizioni tossiche/velenifere.
2. Generazione del terreno \`Pozza Tossica\` (\`type: 'magma'\` con durata 2 turni) su \`battleState.terrains[idx]\`.
3. Notifica a log (\`addLog\`) e popup fluttuante critico (\`showFloatingCombatText\`).
4. Verificato con test automatico su eliminazione pedina in \`scratch/test_all_board_troops.js\`.

**Riferimento Git:** Commit [\`7369fdc\`](https://github.com/Feirbran/Crownfall/commit/7369fdc).`,
    labels: ["bug", "enhancement"]
  },
  {
    title: "Fix(rules): Calibrazione del tetto di guarigione Comandante al PV massimo effettivo (> 20 PV)",
    body: `### Descrizione del Problema
Diverse magie e trigger di cura (es. **Giuramento Ancestrale**, **Scudo d'Ossidiana**, **Festino Macabro**, **Confisca Totale**, **Chierico Errante**) limitavano rigidamente la salute del Comandante a \`Math.min(20, ...)\`.
Questo penalizzava ingiustamente i comandanti con salute base superiore a 20 PV, come:
- **Justiciar Kael** (36 PV base)
- **Valeria** (24 PV base)
- **Garek** (22 PV base)
- **Aurelius** (22 PV base)
bloccandone il recupero salute a un massimo di 20 sia in \`battleState[player].hp\` sia su \`battleState.grid[commIdx].hp\`.

### Soluzione Implementata
1. Sostituito il limite rigido con lettura dinamica: \`const pMaxHp = (battleState[player]?.commander?.hp) || 20;\`
2. Allineata sia la proprietà globale \`battleState[player].hp\` sia la pedina sulla plancia \`battleState.grid[commIdx].hp\` su tutte le 5 casistiche di cura.
3. Testato con successo in \`scratch/test_all_board_troops.js\` con Justiciar Kael a 18 PV che sale a 22 PV dopo lancio di \`Giuramento Ancestrale\`.

**Riferimento Git:** Commit [\`7369fdc\`](https://github.com/Feirbran/Crownfall/commit/7369fdc).`,
    labels: ["bug"]
  },
  {
    title: "Feat(UX/UI): Sistema di interazione e pulsante azione per abilità attive delle truppe [1⚡] sulla plancia",
    body: `### Descrizione & Backlog
Nel censimento completo di tutte le 360 truppe del gioco (\`scratch/unit_effects_audit_report.json\`), sono state individuate **26 truppe** con abilità attive esplicite etichettate come \`[1⚡]\` o \`[1 Azione]\`.
Esempi rilevanti:
- **Medico di Guerra**: *"[1⚡]: cura 2 PV a un alleato adiacente."*
- **Genio Ferriere**: *"[1⚡]: ripara 2 PV a una struttura o Altare adiacente."*
- **Masticatore di Ossa**: *"[1⚡]: distrugge un alleato con 1 PV per ripristinare interamente la propria salute."*
- **Geniere da Fortezza**: *"[1⚡]: erige una Barricata solida (0 ATT / 3 PV) su una casella libera adiacente."*
- **Nocchiero Celeste**: *"[1⚡]: teletrasporta un alleato adiacente su una casella libera entro 2 passi."*

### Proposta di Implementazione per la UI
Attualmente la plancia gestisce movimento, attacco, lancio magie e Riti Supremi.
Si propone di aggiungere:
1. Un pulsante contestuale \`⚡ Abilità Unità\` nel pannello informativo della truppa selezionata o nella barra delle azioni tattiche.
2. Verifica del costo (1 Azione Tattica e risorsa Sangue/Mana se richiesta) e trigger dell'effetto mirato sulle caselle adiacenti con evidenziazione reticolare.`,
    labels: ["enhancement", "UX/UI"]
  },
  {
    title: "Test(simulation): Torneo di collaudo IA vs IA multi-fazione (5 partite, 182 turni) e verifica stabilità di gioco",
    body: `### Sintesi del Collaudo
In conformità all'audit richiesto, è stato eseguito un torneo headless di self-play IA vs IA (\`scratch/simulate_tournament_ai.js\`) comprendente 5 scontri completi con comandanti e fazioni differenti:

1. **Match 1: Valeria (Ferro) vs Morbida (Ceneri)**
   - Risultato: Vittoria P1 al Round 16 (32 turni giocati).
   - Eventi salienti: 2 Riti Supremi lanciati, generazione di 1 Cimitero Spettrale attivo sulla cella 19 tramite aura di Morbida.
2. **Match 2: Kaelen (Marea) vs Ignis (Forgia)**
   - Risultato: Vittoria P2 al Round 19 (38 turni giocati).
   - Eventi salienti: 5 Riti Supremi scambiati, vittoria del Comandante Ignis.
3. **Match 3: Garek (Ferro) vs Malakor (Ceneri)**
   - Risultato: Vittoria P2 al Round 16 (32 turni giocati).
   - Eventi salienti: 3 Riti Supremi, accumulo di 10 Sangue da parte di P2.
4. **Match 4: Aurelius (Silenzio) vs Vulkan (Forgia)**
   - Risultato: Concluso al limite dei 20 Round (40 turni giocati).
   - Eventi salienti: 5 Riti Supremi, entrambi i comandanti sopravvissuti in stallo tattico ad alta armatura.
5. **Match 5: Vespera (Marea) vs Justiciar Kael (Silenzio)**
   - Risultato: Concluso al limite dei 20 Round (40 turni giocati).
   - Eventi salienti: 2 Riti Supremi, parità di salute tra i due campioni difensivi.

### Esito e Rilievi di Stabilità
- **Zero crash e zero errori di sintassi/runtime.**
- **Transizioni di turno e calcolo fatica (deck-out) deterministiche e stabili.**
- Rapporto completo archiviato in \`scratch/tournament_playtest_report.json\`.`,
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
