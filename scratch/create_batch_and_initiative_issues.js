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
    title: "feat(admin, auth): Gestione chiavi Closed Alpha a batch nominativi con tracciamento riscatto e copia rapida chiavi libere",
    labels: ["enhancement", "UX/UI"],
    body: `### Descrizione della Funzionalità
In risposta all'esigenza di distribuire chiavi Closed Alpha a segmenti specifici di tester (community Discord, Reddit, tester VIP, eventi) e monitorarne la redemption in modo granulare, è stato implementato un sistema completo di gestione a **Batch Nominativi** nel pannello Amministratore (\`#admin-view-keys\`) e nel flusso di autenticazione:

1. **Creazione Batch con Nome e Prefisso Personalizzato:**
   - Possibilità di generare gruppi di chiavi univoche (5, 10, 25, 50, 100) specificando Nome Batch (es. *"Discord Wave 1"*, *"Reddit Playtesters"*), tag prefisso (es. \`DISC\`, \`REDDIT\`, \`VIP\`), numero massimo di utilizzi (monouso o multiplo) e bonus oro di benvenuto (500, 750, 1000, 1500 🪙).
   - Generazione di chiavi con formato riconoscibile e sicuro: \`CROWN-[PREFIX]-[SEG1]-[SEG2]\`.

2. **Metriche e Monitoraggio in Tempo Reale:**
   - 4 card riassuntive: *Batches Attivi*, *Chiavi Totali*, *Chiavi Riscattate*, *Tasso di Riscatto %*.
   - Ogni batch dispone di una barra di avanzamento visiva (verde/oro) che mostra quante chiavi sono state riscattate e quante sono ancora disponibili.

3. **Strumenti Operativi di Distribuzione:**
   - **Pulsante "📋 Copia Solo Libere":** copia negli appunti con un singolo click **solo ed esclusivamente le chiavi ancora non riscattate** del batch selezionato, separate da a capo, pronte per essere incollate su Discord o inviate via messaggio privato.
   - **Download TXT:** esportazione immediata delle sole chiavi libere in un file di testo formattato.
   - **Ispezione Singoli Codici:** tabella a scomparsa con stato in tempo reale (🟢 LIBERA vs 🔒 RISCATTATA) e username del tester che ha effettuato il claim.

4. **Blindatura Accesso Alpha:**
   - Rimozione del pulsante pubblico e del codice demo \`CROWN-ALPHA-FOUNDER\` dal modulo di registrazione per impedire registrazioni non autorizzate senza invito.
   - Tracciamento trasparente sul profilo utente (\`profiles.alpha_key\` su Supabase).

### Riferimento Tecnico & Commit
- Commit: \`3f24409\`
- File modificati: [index.html](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/index.html), [crownfall.html](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/crownfall.html)`
  },
  {
    title: "feat(combat, initiative): Sistema tiro dadi d20 per determinazione del primo turno con animazione Dark Fantasy e sincronizzazione P2P",
    labels: ["enhancement", "UX/UI", "graphics"],
    body: `### Problema Risolto
Precedentemente la partita assegnava in modo fisso e cablato il primo turno al Giocatore 1 (\`battleState.turn = 'p1'\`), conferendo un vantaggio d'iniziativa asimmetrico e ripetitivo.

### Descrizione della Soluzione
È stato introdotto il **Tiro d'Iniziativa dei Condottieri** all'inizio di ogni match, una volta schierati entrambi i Comandanti:

1. **Lancio Simmetrico del Dado d20:**
   - Sia il Condottiero P1 che il Condottiero P2 tirano un dado d20 (1–20).
   - In caso di pareggio, il sistema rilancia automaticamente fino a determinare un vincitore univoco.
   - Il vincitore del tiro ottiene il diritto della prima mossa (\`battleState.turn = winner\`, \`battleState.firstPlayer = winner\`).

2. **Esperienza Visiva Dark Fantasy (\`#initiative-overlay\`):**
   - Sovraimpressione teatrale a schermo intero con estetica gotica e bordi dorati (\`Cinzel\`).
   - Riquadri dedicati per entrambi i Comandanti con glifo, avatar, nome e box dadi 3D pulsanti.
   - Animazione di rotolamento rapido dei valori per ~1.3 secondi con audio sintetizzato realistico (\`SoundEngine.play('dice')\`).
   - Rivelazione del punteggio finale con fanfara di turno, evidenziazione dorata del vincitore e banner esplicativo.
   - Chiusura automatica fluida o bypass immediato con click / Barra Spaziatrice / Invio / Esc.

3. **Sincronizzazione P2P Multiplayer & Modalità IA:**
   - Nelle partite multiplayer P2P, l'Host (P1) funge da arbitro del lancio per prevenire desincronizzazioni e invia il messaggio di rete \`SYNC_INITIATIVE_ROLL\` contenente i due tiri e il vincitore.
   - Entrambi i client visualizzano la medesima animazione sincronizzata al millisecondo.
   - Nelle partite contro l'IA, se l'IA vince l'iniziativa, prende immediatamente il Turno 1 avviando l'albero decisionale aggressivo.

### Riferimento Tecnico & Commit
- Commit: \`3f24409\`
- File modificati: [index.html](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/index.html), [crownfall.html](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/crownfall.html)`
  }
];

async function run() {
  for (const issue of issuesToCreate) {
    try {
      console.log(`Creating issue: ${issue.title}...`);
      const created = await createIssue(issue);
      console.log(`SUCCESS! Created Issue #${created.number}: ${created.html_url}`);
    } catch (e) {
      console.error(`Error creating issue:`, e);
    }
  }
}

run();
