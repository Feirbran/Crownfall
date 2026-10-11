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

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const COMMIT_HASH = "519a90f";

const ISSUES = [
  {
    title: "Feature(onboarding): Starter Kit di Benvenuto 'Il Dono del Primo Condottiero'",
    labels: ["enhancement", "UX/UI"],
    body: `### 🎯 Obiettivo
Fornire ai nuovi giocatori un incentivo d'ingresso immediato e azzerare le barriere d'accesso al gioco attraverso un ricco Starter Kit gratuito attivabile al primo accesso.

---

### 🛠️ Implementazione Tecnica
- **Modal dedicato:** \`#modal-starter-kit\` con design Dark Fantasy gotico, finiture dorate e animazione d'ingresso.
- **Rilevamento automatico:** In \`showPaneDirect('home')\`, verifica \`userState.starterPackClaimed\`. Se non ancora riscosso, apre il popup con breve delay per non sovrapporsi al caricamento.
- **Contenuto del Dono:**
  - 🪙 **+500 Monete d'Oro**: accreditate istantaneamente su \`userState.gold\` per il Mercato.
  - 📦 **3 Box di Carte (Set α)**: estrazione di 15 carte uniche tramite \`grantFreePackReward('alpha')\` aggiunte direttamente a \`userState.collection\`.
  - 🛡️ **10 Comandanti sbloccati**: accesso immediato all'intero catalogo dei condottieri.
- **Persistenza:** Flag salvato su \`localStorage\` e sincronizzato sul profilo Cloud di Supabase (\`saveCloudState()\`).

Riferimento commit: \`${COMMIT_HASH}\``
  },
  {
    title: "Feature(retention): Calendario Ricompense Giornaliere (7-Day Login Streak)",
    labels: ["enhancement", "UX/UI"],
    body: `### 🎯 Obiettivo
Creare un'abitudine di ritorno quotidiana premiando i giocatori per ogni giorno consecutivo di accesso a Veridia, con ricompense ad impatto crescente fino al settimo giorno.

---

### 🛠️ Implementazione Tecnica
- **Tracciamento Streak:** Struttura \`userState.dailyLogin = { streak: 1..7, lastClaimDate: 'YYYY-MM-DD' }\`.
  - Calcolo dinamico: se l'ultimo claim risale a ieri, la streak avanza (\`streak + 1\`); se risale a più di 1 giorno fa, riparte da 1; se è già stato effettuato oggi, il tasto viene disabilitato.
- **Tabella Ricompense 7 Giorni:**
  - Giorno 1: 🪙 100 Oro
  - Giorno 2: 📦 1 Box Set α
  - Giorno 3: 🪙 200 Oro
  - Giorno 4: 📦 1 Box Set β
  - Giorno 5: 🪙 300 Oro
  - Giorno 6: 📦 1 Box Set α
  - Giorno 7: 👑 1 Carta Mitica + 500 🪙 Oro
- **Interfaccia:**
  - Widget nella Home con conteggio *"Giorno X di 7"* e badge animato *"RISCATTA ORA"*.
  - Modal \`#modal-daily-login\` con griglia a 7 celle: stati *claimed* (verde), *current* (oro pulsante) e *locked*.
  - Apertura automatica al login se la ricompensa odierna non è ancora stata riscossa.

Riferimento commit: \`${COMMIT_HASH}\``
  },
  {
    title: "Feature(retention): Bonus 'Prima Vittoria del Giorno' (First Win of the Day)",
    labels: ["enhancement", "UX/UI"],
    body: `### 🎯 Obiettivo
Incentivare i giocatori a completare e vincere almeno un match al giorno, offrendo una gratificazione immediata raddoppiata e visibile.

---

### 🛠️ Implementazione Tecnica
- **Tracciamento:** Campo \`userState.lastFirstWinDate\`.
- **Integrazione in \`finalizeMatchRecord(isWinner)\`:**
  - Se \`isWinner === true\` e \`userState.lastFirstWinDate !== todayStr\`:
    - Accredita **+200 🪙 Monete d'Oro extra** (oltre alla ricompensa ordinaria di 100 o 200).
    - Aggiorna \`userState.lastFirstWinDate = todayStr\`.
    - Genera nel modal di fine battaglia (\`#battle-end-overlay\`) un badge speciale pulsante dorato:
      \`🌟 PRIMA VITTORIA DEL GIORNO (+200 🪙 BONUS)\`.
- **Persistenza:** Sincronizzazione automatica su \`localStorage\` e Supabase.

Riferimento commit: \`${COMMIT_HASH}\``
  },
  {
    title: "Feature(ranked): Sistema ELO Competitivo, 5 Leghe di Veridia & Leaderboard Top 50",
    labels: ["enhancement", "UX/UI"],
    body: `### 🎯 Obiettivo
Introdurre una progressione a lungo termine basata sul merito e sull'abilità tattica, permettendo ai giocatori di scalare gradi e confrontarsi nella classifica del reame.

---

### 🛠️ Implementazione Tecnica
- **Sistema ELO:**
  - Punteggio iniziale: \`userState.elo = 1000\`.
  - Variazione post-partita: +25 ELO per vittoria (+30 in P2P), -15 ELO per sconfitta (floor protetto a 800 ELO).
- **Le 5 Divisioni / Leghe:**
  - 🥉 *Recluta di Ferro* (< 1000 ELO)
  - 🥈 *Guardiano d'Argento* (1000 – 1249 ELO)
  - 🥇 *Campione d'Oro* (1250 – 1499 ELO)
  - 💎 *Signore di Platino* (1500 – 1799 ELO)
  - 👑 *Corona di Veridia* (1800+ ELO)
- **Componenti UI:**
  - Card Ranked nella Home con badge della Lega, titolo e punteggio ELO attuale.
  - Badge di variazione ELO nell'overlay di fine match (\`#battle-end-overlay\`).
  - Modal \`#modal-ranked-leaderboard\` con la tabella dei migliori campioni di Veridia della Stagione I, all'interno della quale **il profilo del giocatore viene inserito e illuminato in oro** al suo rango esatto.

Riferimento commit: \`${COMMIT_HASH}\``
  },
  {
    title: "Feature(progression): Maestria del Comandante (Commander Mastery Levels 1-5)",
    labels: ["enhancement", "UX/UI"],
    body: `### 🎯 Obiettivo
Premiare la fedeltà e l'apprendimento specifico di ciascuno dei 10 Comandanti, dando al giocatore un senso di legame e crescita con il proprio condottiero preferito.

---

### 🛠️ Implementazione Tecnica
- **Struttura Dati:** \`userState.commanderMastery[commId] = { xp: number, level: 1..5 }\`.
- **Accumulo XP in \`finalizeMatchRecord\`:**
  - +100 XP per ogni vittoria con il comandante utilizzato.
  - +50 XP per ogni match completato anche in caso di sconfitta.
- **Gradi di Maestria:**
  - Livello 1: *Iniziato* (0 XP)
  - Livello 2: *Veterano* (200 XP) ➔ Titolo sbloccato
  - Livello 3: *Campione del Rito* (500 XP) ➔ Titolo & Busta omaggio
  - Livello 4: *Signore della Guerra* (1000 XP) ➔ Bordo miniatura dorato
  - Livello 5: *Asceso di Veridia* (2000 XP) ➔ Corona olografica
- **Visualizzazione:** Mostrato a fine match nel riepilogo con badge \`⭐ Maestria [Comandante]: +XP (Liv. X)\`.

Riferimento commit: \`${COMMIT_HASH}\``
  },
  {
    title: "Feature(gameplay): Enigma Tattico Quotidiano a 1 Turno (Daily Tactical Puzzle)",
    labels: ["enhancement", "UX/UI"],
    body: `### 🎯 Obiettivo
Offrire un contenuto stimolante e rapido (stile puzzle scacchistico) risolvibile in 60 secondi, ideale per sessioni veloci e per insegnare meccaniche avanzate (Flanking, Riti, Spinte).

---

### 🛠️ Implementazione Tecnica
- **Motore Enigmi (\`TACTICAL_PUZZLES\`):**
  - Situazioni a 1 singolo turno pre-configurate su scacchiera reale:
    - *Puzzle 1 - L'Imboscata del Bastione:* Valeria (20 PV) vs Malakor (6 PV). Muovere l'alleato per attivare Flanking (+2 danni da accerchiamento) e infliggere il colpo di grazia.
    - *Puzzle 2 - Ritorno di Marea:* Vespera (18 PV) vs Garek (4 PV). Sfruttare la spinta del Rito per scagliare il comandante nemico contro il Golem alleato.
- **Gestione Battaglia Dedicata:**
  - Imposta \`battleState.isPuzzle = true\` riutilizzando il motore di combattimento reale (\`renderPieces\`, \`renderHand\`, \`updateHUD\`).
  - Vittoria rilevata da \`checkWin()\`: accredita **+100 🪙 Oro**, salva la data su \`userState.tacticalPuzzles.lastSolvedDate\` e attiva la schermata di vittoria.
  - Se il turno scade senza vittoria nemica, attiva il reset assistito per riprovare.
- **Card in Home:** Mostra il titolo dell'enigma e il pulsante per avviare la sfida o la spunta di completamento.

Riferimento commit: \`${COMMIT_HASH}\``
  },
  {
    title: "Feature(social): Condivisione & Importazione Mazzi tramite Codice (Deck Codes)",
    labels: ["enhancement", "UX/UI"],
    body: `### 🎯 Obiettivo
Consentire la condivisione rapida delle strategie e dei mazzi (Decklist) all'interno della community (es. Discord, chat, forum) tramite codici compatti copiabili in 1 click.

---

### 🛠️ Implementazione Tecnica
- **Formato Codice Mazzo:** Stringa compattata \`CF1:[CommanderId]:[CardName1],[CardName2]...\`.
- **Esportazione (\`exportCurrentDeckCode\`):**
  - Legge il mazzo attivo selezionato in \`pane-deck\`.
  - Scrive negli appunti di sistema tramite API \`navigator.clipboard.writeText\` (con fallback \`prompt\`).
  - Notifica con toast visivo di avvenuta copia.
- **Importazione (\`importDeckCodePrompt\` & \`confirmImportDeckCode\`):**
  - Modal \`#modal-deck-code\` con textarea per incollare il codice.
  - Validazione: parsing del prefisso \`CF1:\`, verifica esistenza comandante in \`COMMANDERS\` e filtro delle sole carte registrate in \`CARDS_DB\`.
  - Creazione e impostazione come mazzo attivo, salvataggio nel profilo e aggiornamento immediato della vista Deckbuilder.

Riferimento commit: \`${COMMIT_HASH}\``
  }
];

async function main() {
  console.log(`Inizio creazione di ${ISSUES.length} Issue separate per la Suite di Engagement...`);
  const results = [];

  for (let i = 0; i < ISSUES.length; i++) {
    const item = ISSUES[i];
    try {
      console.log(`[${i + 1}/${ISSUES.length}] Creazione: "${item.title}"...`);
      const res = await createIssue(item);
      console.log(`✓ Creata con successo: #${res.number} -> ${res.html_url}`);
      results.push({ id: res.number, title: item.title, url: res.html_url });
      await sleep(1200); // Evita rate limit API
    } catch (err) {
      console.error(`Errore creazione issue "${item.title}":`, err.message);
    }
  }

  console.log("\n========================================================");
  console.log("          RIASSUNTO ISSUE CREATE SU GITHUB             ");
  console.log("========================================================");
  results.forEach(r => {
    console.log(`#${r.id}: ${r.title}\n    Link: ${r.url}`);
  });
}

main();
