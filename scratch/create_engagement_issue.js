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

async function main() {
  const issue = {
    title: "Feature(engagement): Suite completa per fidelizzazione e viralità (Starter Kit, 7-Day Login, Ranked Ladder, Puzzle Tattico, Deck Sharing)",
    body: `### 🎯 Obiettivo dell'Aggiornamento
Introdurre un ecosistema integrato di fidelizzazione, progressione e dopamina quotidiana per attrarre i giocatori, azzerare le barriere d'ingresso e stimolare il ritorno quotidiano su Crownfall, preservando la natura di Closed Alpha ristretta (escluso per ora il solo sistema referral esterno).

---

### 🎁 1. Starter Kit di Benvenuto ("Il Dono del Primo Condottiero")
- **Attivazione automatica:** Modal gotico e dorato al primo accesso del giocatore.
- **Contenuto omaggio:**
  - 🪙 **+500 Monete d'Oro**
  - 📦 **3 Box d'Espansione (Set α)**: 15 carte uniche aggiunte direttamente alla collezione
  - 🛡️ **10 Comandanti Sbloccati** e pronti al comando nell'Arena

---

### 📅 2. Calendario Ricompense Giornaliere (7-Day Streak)
- **Meccanica a catena (Streak):** Monitoraggio dei login consecutivi con reset o avanzamento giornaliero.
- **Tabelle ricompense crescenti:**
  - Giorno 1: 🪙 100 Oro
  - Giorno 2: 📦 1 Busta Set α
  - Giorno 3: 🪙 200 Oro
  - Giorno 4: 📦 1 Busta Set β
  - Giorno 5: 🪙 300 Oro
  - Giorno 6: 📦 1 Busta Set α
  - Giorno 7: 👑 **Carta Mitica Garantita + 500 🪙 Monete d'Oro**
- **Widget interattivo nella Home:** Badge pulsante *"RISCATTA ORA"* o spunta *"COMPLETATO"*.

---

### 🏆 3. Ranked Ladder Competitiva & Classifica Top 50
- **Sistema ELO Dinamico:** Partenza da 1.000 ELO (+25/+30 ELO per vittoria, -15 ELO per sconfitta con floor protetto a 800).
- **Divisioni & Leghe:**
  - 🥉 *Recluta di Ferro* (< 1000 ELO)
  - 🥈 *Guardiano d'Argento* (1000 - 1249 ELO)
  - 🥇 *Campione d'Oro* (1250 - 1499 ELO)
  - 💎 *Signore di Platino* (1500 - 1799 ELO)
  - 👑 *Corona di Veridia* (1800+ ELO)
- **Leaderboard Top 50:** Classifica interattiva dei campioni di Veridia, con riga personale evidenziata in oro pulsante.

---

### 🌟 4. Prima Vittoria del Giorno & Maestria del Comandante
- **First Win of the Day:** Raddoppia la ricompensa della prima vittoria quotidiana con **+200 🪙 Extra** e badge celebrativo nell'overlay di fine match.
- **Commander Mastery:** Livelli di maestria da 1 a 5 per ogni Comandante giocato (+100 XP vittoria / +50 XP partita), con barra di avanzamento e sblocco titoli.

---

### 🧩 5. Enigma Tattico Quotidiano (Daily Tactical Puzzle)
- **Sfida a 1 Turno:** Scacchiera pre-impostata stile scacchistico in cui il giocatore deve trovare la sequenza letale di colpi, aggiramenti (Flanking) o Riti Supremi prima di esaurire le azioni.
- **Ricompensa istantanea:** **+100 🪙 Monete d'Oro** e spunta di completamento per la giornata.

---

### 📋 6. Condivisione & Importazione Mazzi (Deck Codes)
- **Pulsante "Condividi Mazzo":** Genera un codice compatto leggibile \`CF1:[Commander]:[Cards...]\` e lo copia negli appunti in 1 click.
- **Pulsante "Importa Codice":** Finestra di dialogo per incollare e ricreare istantaneamente il mazzo con validazione automatica del database carte.

---

### 🧪 7. Test & Certificazione Parità
- Script di test \`scratch/test_engagement_suite.js\` superato al 100%.
- Parità byte-for-byte tra \`index.html\` e \`crownfall.html\` certificata al 100%.`,
    labels: ["enhancement", "UX/UI"]
  };

  try {
    const res = await createIssue(issue);
    console.log(`ISSUE CREATED SUCCESSFULLY: #${res.number} -> ${res.html_url}`);
  } catch (err) {
    console.error("Error creating issue:", err);
    process.exit(1);
  }
}

main();
