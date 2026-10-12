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
  title: "feat(collection): Implementazione Starter Pool Bilanciato e Set 0 (Il Monolito dell'Assoluto) con progressione reale Alpha e Beta",
  body: `### Contesto & Design del Problema
In precedenza, l'istruzione \`card.set === 0 || card.set === 'α'\` all'interno del Deckbuilder considerava tutte le **290 carte del Set Alpha** automaticamente sbloccate in 4 copie per ogni giocatore. Questo azzerava il ciclo di progressione del gioco:
1. I giocatori non avevano alcun incentivo ad acquistare bustine Alpha nello Shop o a completare missioni/Daily Login per ottenere pacchetti.
2. Le 3 buste omaggio offerte dallo Starter Kit non fornivano alcun valore collezionabile percepito.
3. I nuovi utenti si trovavano di fronte a 290 carte contemporaneamente nel Deckbuilder, subendo una forte paralisi da scelta.

---

### Soluzione Implementata (Commit 807afdd)
1. **Definizione Formale di "Set 0: Il Monolito dell'Assoluto"**:
   - Rappresenta l'era primordiale di Veridia prima della Caduta del Monolito e della Sottrazione.
   - Include le 20 carte archetipiche neutrali del gioco (\`STARTER_BASE_POOL\`: Altare, Recluta di Leva, Scudiero Rovinato, Segugio Randagio, Sentinella delle Mura, Mercenario Veterano, Giavellottiere Cieco, Esploratore delle Cripte, Frantumare la Pietra, Marcia Forzata, ecc.).
   - Queste 20 carte appartengono al \`Set 0\` e sono permanentemente disponibili in **4x copie gratuite per tutti i giocatori**, garantendo un mazzo standard da 40 carte immediatamente giocabile e personalizzabile.

2. **Progressione Reale della Collezione per i Set α e β**:
   - Tutte le restanti carte di fazione, rare e mitiche del **Set Alpha (270 carte)** e del **Set Beta (290 carte)** sono ora regolarmente vincolate al possesso in \`userState.collection\`.
   - L'apertura dei pacchetti nello Shop, il riscatto dello Starter Kit e i premi delle vittorie Ranked ora arricchiscono concretamente la collezione del giocatore con nuove carte e colossi sbloccati.

3. **Filtri Deckbuilder & Parità**:
   - Aggiunto il pulsante di filtro dedicato \`Set 0 (Monolito)\` affiancato a \`Set α\` e \`Set β\`.
   - Aggiornato \`getCardAvailableCopies\` per riflettere fedelmente le copie realmente possedute.
   - Parità byte-for-byte al 100% verificata tra \`index.html\` e \`crownfall.html\` (\`verify_parity_syntax.js\`).

---

### Riferimenti
- Commit: \`807afdd\`
- Repository: \`Feirbran/Crownfall\`
- Ramo: \`origin/main\``,
  labels: ["enhancement", "UX/UI", "balance"]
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
