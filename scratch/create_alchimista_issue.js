const { execSync } = require('child_process');
const https = require('https');

function getGitCredential() {
  const input = 'protocol=https\nhost=github.com\n\n';
  const out = execSync('git credential fill', { input, encoding: 'utf8' });
  for (const line of out.split('\n')) {
    if (line.startsWith('password=')) return line.slice('password='.length).trim();
  }
  return null;
}

const token = getGitCredential();

const issueData = {
  title: "Fix(combat): Creazione Terreno Dannoso (Fuoco Liquido) all'Attacco per Alchimista da Trincea",
  labels: ["bug", "enhancement", "graphics"],
  body: `### Descrizione del Bug
L'unità **Alchimista da Trincea** specifica nel proprio testo di gioco:
> *"Gittata 2: scaglia fuoco liquido creando terreno dannoso sulla casella colpita."*
Tuttavia, all'attacco (sia a gittata 2 che adiacente a gittata 1), il motore di combattimento in \`executeAttackAction\` applicava il danno base ma non creava il terreno dinamico sulla scacchiera (\`battleState.terrains\`).

### Risoluzione Implementata
- **Innesco On-Attack in \`executeAttackAction\`:** Quando Alchimista da Trincea (o analoghi come Colatore di Magma/Ghisa) sferra un attacco, la casella colpita viene convertita in terreno \`magma\` (**Fuoco Liquido**, durata 3 turni).
- **Effetto Visivo & Feedback ("Effetto WOW"):**
  - Floating Combat Text cinematico \`🔥 FUOCO LIQUIDO\`.
  - Animazione con venature vulcaniche pulsanti \`.terrain-overlay.terrain-magma\`.
  - Aura ardente \`.piece.on-magma\` sulla truppa colpita con icona posizionata in alto a destra per non coprire i valori della miniatura.
  - Icona \`🔥\` a grandezza naturale quando la casella è libera da truppe.
- **Danno da Stazionamento & Transito:**
  - In \`startTurnFor\`, le truppe nemiche che iniziano il turno sul Fuoco Liquido subiscono 1 danno da bruciatura (\`🔥 -1 PV\`).
  - In \`glidePiece\`, le unità nemiche che attraversano o vengono spinte nel terreno subiscono 1 danno da transito.
- **Suite di Test:** Validato con successo nel test dedicato \`scratch/test_alchimista_mechanic.js\`.

**Commit:** \`6101479\` (Pushed on \`origin/main\`)`
};

const postData = JSON.stringify(issueData);
const req = https.request('https://api.github.com/repos/Feirbran/Crownfall/issues', {
  method: 'POST',
  headers: {
    'User-Agent': 'Crownfall-App',
    'Authorization': 'token ' + token,
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
}, (res) => {
  let b = '';
  res.on('data', c => b += c);
  res.on('end', () => {
    const data = JSON.parse(b);
    console.log('STATUS:', res.statusCode);
    if (res.statusCode >= 200 && res.statusCode < 300) {
      console.log('✅ CREATED ISSUE #' + data.number + ': ' + data.html_url);
    } else {
      console.error('Error:', b);
    }
  });
});
req.write(postData);
req.end();
