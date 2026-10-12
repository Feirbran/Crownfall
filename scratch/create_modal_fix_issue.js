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
  title: "fix(ui/ux): Ripristino interattività e visibilità per i Modal di Engagement nella Home",
  body: `### Descrizione del Problema
Le 3 card di engagement nella schermata principale (**Home**):
1. **Calendario di Veridia** (\`🎁 Login Quotidiano\`)
2. **Guardiano d'Argento** (\`🏆 Ranked Ladder\`)
3. **La Sfida del Giorno** (\`🧩 Enigma Tattico\`)

non rispondevano ai click dell'utente.

### Causa Radice Identificata
1. **Conflitto CSS Opacity/Class**: La classe \`.battle-modal-backdrop\` era impostata con \`opacity: 0\` e richiedeva la classe \`.active\` per impostare \`opacity: 1\`. Le funzioni di apertura JS (\`openDailyLoginModal\`, \`openRankedLeaderboardModal\`, \`openTacticalPuzzleModal\`, \`openStarterKitModal\`) assegnavano esclusivamente \`m.style.display = 'flex'\` senza aggiungere la classe \`.active\` né reimpostare l'opacità, rendendo i modal invisibili ma presenti nel DOM.
2. **Blocco Clic Backdrop Invisibile**: All'avvio dell'applicazione, il controllo dello starter kit (\`checkAndShowStarterKit\`) apriva in background il modal di benvenuto che, rimanendo a \`opacity: 0\` a tutto schermo (\`position: fixed; inset: 0; z-index: 90000\`), intercettava tutti i puntatori del mouse e impediva il click sui bottoni della Home.
3. **Mancanza di eventi dedicati sui badge superiori**: I badge superiore delle card non propagavano il click al relativo modal.

### Risoluzione Implementata
- **CSS Bulletproof**:
  - Aggiunto \`pointer-events: none\` di base a \`.battle-modal-backdrop\` per scongiurare qualsiasi blocco fantasma in background.
  - Aggiunta regola CSS che forza \`display: flex !important; opacity: 1 !important; pointer-events: auto !important;\` sia per \`.active\` sia per gli elementi con \`style*=\"display: flex\"\`.
  - Rafforzato \`position: relative; z-index: 10; pointer-events: auto;\` per \`.home-engagement-strip\` ed \`.eng-card\`.
- **Logica Modali JS**:
  - Inserita gestione corretta di \`.classList.add('active')\` e \`.classList.remove('active')\` in tutte le funzioni (\`openDailyLoginModal\`, \`openRankedLeaderboardModal\`, \`openTacticalPuzzleModal\`, \`openStarterKitModal\`, \`openDeckCodeModal\`).
  - Aggiunto feedback audio immediato (\`playSfx('turn')\`) all'apertura dei modali.
  - Aggiunti listener \`onclick\` con \`stopPropagation()\` sui badge in testa a ciascuna card per un'usabilità completa a 360°.
- **Verifica**: Testate e convalidate via browser tutte le 3 finestre modali con apertura, interazione e chiusura fluida.

**Commit di riferimento**: \`00662ce\`
**Parità Byte-for-Byte**: Convalidata tra \`index.html\` e \`crownfall.html\` (\`1,144,014 bytes\`).`,
  labels: ["bug", "UX/UI"]
};

const payload = JSON.stringify(issueData);

const req = https.request({
  hostname: 'api.github.com',
  path: '/repos/Feirbran/Crownfall/issues',
  method: 'POST',
  headers: {
    'User-Agent': 'Crownfall-Agent',
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/vnd.github+json',
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload)
  }
}, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    if (res.statusCode >= 200 && res.statusCode < 300) {
      const resp = JSON.parse(data);
      console.log(`Issue created successfully! #${resp.number}: ${resp.html_url}`);
    } else {
      console.error(`Failed with status ${res.statusCode}:`, data);
    }
  });
});

req.on('error', (e) => {
  console.error("Request error:", e);
});

req.write(payload);
req.end();
