const { execSync } = require('child_process');
const https = require('https');

function getGitCredential() {
  const input = "protocol=https\nhost=github.com\n\n";
  const out = execSync('git credential fill', { input, encoding: 'utf8' });
  const lines = out.split('\n');
  let token = null;
  for (const line of lines) {
    if (line.startsWith('password=')) {
      token = line.slice('password='.length).trim();
      break;
    }
  }
  return token;
}

const token = getGitCredential();
if (!token) {
  console.error("No token found!");
  process.exit(1);
}

const issueData = {
  title: "feat(cards): Generazione artworks Comandanti e Mitici Beta, Flavour Text 100% Alpha & Beta, Fix Starter/Daily, Puzzle Board e Regola Working Tree",
  body: `### Problemi Risolti & Nuove Funzionalità Implementate

1. **Generazione e Registrazione Artworks Set Beta (5 Comandanti + Colossi Mitici)**:
   - Generati e registrati i 5 Comandanti del Set Beta precedentemente mancanti:
     - **Garek** (Ferro) -> \`assets/cards/garek.jpg\`
     - **Morbida** (Ceneri) -> \`assets/cards/morbida.jpg\`
     - **Kaelen** (Marea) -> \`assets/cards/kaelen.jpg\`
     - **Justiciar Kael** (Silenzio) -> \`assets/cards/justiciar_kael.jpg\`
     - **Ignis** (Forgia) -> \`assets/cards/ignis.jpg\`
   - Generati capolavori mitici di punta:
     - **Golia di Ossidiana** -> \`assets/cards/golia_di_ossidiana.jpg\`
     - **Verme Behemoth** -> \`assets/cards/verme_behemoth.jpg\`
   - Registrati in \`CARD_ART_MAP\` sia su \`index.html\` che su \`crownfall.html\` con supporto completo al fallback engine semantico per tutte le 290 carte del Set Beta.

2. **Risoluzione Popup Starter Kit Persistente (One-Time Prompt)**:
   - Risolto il bug che costringeva l'utente a scegliere nuovamente il comandante starter free ad ogni accesso/refresh.
   - Il flag \`starterPackClaimed\` ora persiste su Cloud Supabase (\`savePayload\`), in \`normalizeUserState\` e in \`localStorage.setItem('crownfall_starter_claimed', 'true')\`.

3. **Persistenza Ricompense Giornaliere (Daily Login & Streaks)**:
   - Integrata la sincronizzazione di \`dailyLogin\`, streak e timestamp dell'ultimo claim nel salvataggio cloud Supabase e nel caricamento dello stato utente.

4. **Fix Scacchiera Sfida del Giorno / Enigma Tattico**:
   - Risolto il mancato caricamento dei pezzi sulla plancia: \`startDailyTacticalPuzzle()\` invoca ora esplicitamente \`createBoard()\`, garantendo l'esistenza delle 64 caselle \`.square\`.
   - Impostato \`myRole: 'p1'\` in \`battleState\` e assegnate carte reali esistenti nel catalogo (\`Carica Sfondante\`, \`Picchiere della Guardia\`, \`Spaccatura Terrestre\`).

5. **Flavour Text 100% Alpha e Beta (Bilingue IT / EN)**:
   - 290/290 carte del Set Alpha e 290/290 carte del Set Beta possiedono ora testo di colore dark fantasy gotico in italiano (\`cards_alpha.js\`, \`cards_beta.js\`) e traduzione inglese (\`cards_i18n.js\`).
   - Sincronizzato \`src/data/cardsData.js\` tramite \`build_cards.cjs\`.
   - Rendering integrato nella UI Gothic Relic (\`showHoverCard\` e Deckbuilder).

6. **Rimozione Banner Versione da Screenshot Utente**:
   - Rimosso \`<div class="hh-tag">\` con dicitura \`VERSIONE 4.7 • LEGA STANDARD\` dall'Hero Banner di Home in \`index.html\` e \`crownfall.html\`.

7. **Svuotamento GitHub Desktop & Nuova Regola 5 in AGENTS.md**:
   - Introdotto \`.gitignore\` per prevenire file orfani/log.
   - Istituita la **Regola 5 (Working Tree & GitHub Desktop Svuotato)** in \`AGENTS.md\` che impone di terminare ogni sessione con \`nothing to commit, working tree clean\`.

---

### Riferimenti
- Commit: \`4ee8112\`
- Repository: \`Feirbran/Crownfall\`
- Ramo: \`origin/main\``,
  labels: ["enhancement", "bug", "graphics", "UX/UI", "lore"]
};

const postData = JSON.stringify(issueData);

const req = https.request({
  hostname: 'api.github.com',
  path: '/repos/Feirbran/Crownfall/issues',
  method: 'POST',
  headers: {
    'User-Agent': 'Antigravity-Agent',
    'Authorization': `token ${token}`,
    'Accept': 'application/vnd.github.v3+json',
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
}, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const resp = JSON.parse(data);
      if (resp.html_url) {
        console.log("ISSUE_URL:" + resp.html_url);
        console.log("ISSUE_NUMBER:" + resp.number);
      } else {
        console.error("Failed to create issue:", data);
      }
    } catch (e) {
      console.error("Error parsing response:", e);
    }
  });
});

req.on('error', (e) => console.error("HTTP Error:", e));
req.write(postData);
req.end();
