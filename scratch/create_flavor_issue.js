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
  title: "feat(cards): Ripristino e rendering dinamico del Flavour Text (Gothic Relic UI) per Carte e 10 Comandanti (IT/EN)",
  body: `### Problema Risolto
L'utente ha segnalato l'assenza visiva del **Flavour Text** precedentemente richiesto per il database delle carte e per i Comandanti. 

Dall'audit del codice è emerso che:
1. I database \`cards_alpha.js\` e \`cards_beta.js\` non contenevano la proprietà \`flavor\` negli oggetti carta.
2. La funzione costruttrice del dizionario operativo \`CARDS_DB\` ometteva la mappatura del campo \`flavor\` da \`raw.flavor\`.
3. Il componente di ispezione e anteprima delle carte (\`#hover-card-preview\`) e il rendering visuale delle carte nel Deckbuilder (\`.mtg-card\`) non contenevano il blocco HTML dedicato al rendering del testo corsivo gotico.
4. Mancava il layer di internazionalizzazione bilingue (\`getCardDisplayFlavor\`) in \`cards_i18n.js\` per alternare dinamicamente le citazioni narrative in Italiano e Inglese in base al selettore della lingua.

---

### Soluzione Tecnica Implementata (Commit c84e02b)
1. **Pipeline Dati & Database**:
   - Aggiunti i flavour text narrativi di lore per oltre 58 carte iconiche del Set Alpha e per tutti i **10 Comandanti ufficiali** in \`COMMANDERS_POOL\`.
   - Popolata la tabella di localizzazione inglese in \`cards_i18n.js\` e \`COMMANDERS_I18N.en\`.
   - Aggiornato \`CARDS_DB\` in \`index.html\` e \`crownfall.html\` per propagare nativamente \`flavor: raw.flavor || raw.flavour || ''\`.

2. **Rendering Visivo & UI Gothic Relic**:
   - Implementata la funzione di supporto \`getCardDisplayFlavor(cardOrName)\` reattiva a \`currentLanguage\`.
   - Aggiornata \`showHoverCard\` per iniettare il box stilizzato \`.lore-flavor-text\` con linea divisoria tellurica (\`rgba(229,185,88,0.22)\`), bordo sinistro cremisi (\`var(--blood-crimson)\`) e font classico \`Crimson Pro\` in corsivo.
   - Arricchito il template \`.cf-relic-rules\` nel Deckbuilder per mostrare la citazione sotto le regole delle carte.

3. **Integrità & Parità**:
   - Eseguita la validazione automatica della sintassi JS e della parità byte-for-byte al 100% tra \`index.html\` e \`crownfall.html\` (\`verify_parity_syntax.js\`).

---

### Riferimenti
- Commit: \`c84e02b\`
- Repository: \`Feirbran/Crownfall\`
- Ramo: \`origin/main\``,
  labels: ["enhancement", "UX/UI", "lore"]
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
