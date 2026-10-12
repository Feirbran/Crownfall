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
  title: "feat(cards): 580 Flavour Text 100% Unici, Header con Corona Vuota & Duel Badge, Accademia 7 Enigmi Tutorial e Mapping Completo Artworks Beta",
  body: `### Problemi Risolti & Nuove Funzionalità Implementate

1. **Header Home Regale con Corona Vuota & Duel Badge**:
   - Rimosso l'orrendo riquadro vuoto evidenziato nello screenshot con "IL DUELLO DELLA CORONA".
   - Integrato nello stemma dell'header principale \`.home-header\`:
     - Stemma a **corona gotica vuota filigranata** (\`.crown-symbol-empty\`, SVG aureo con effetto watermark tellurico retrostante).
     - Badge regale rifinito \`.home-duel-badge\` con dicitura **IL DUELLO DELLA CORONA** (in EN: *THE DUEL FOR THE CROWN*) affiancato al logo **CROWNFALL**.
     - Ripristinato il titolo del banner hero a *"Entra sul Campo di Battaglia di Veridia"* con internazionalizzazione sincronizzata.

2. **Accademia Tattica: Suite Didattica di 7 Enigmi Tutorial (Zero Spoiler, Rotazione Giornaliera)**:
   - Rimosso qualsiasi spoiler dalla descrizione (nessun \`solutionTip\` mostrato nel testo).
   - Introdotta la suite di **7 Lezioni Didattiche Tutorial** che insegnano formalmente le meccaniche chiave:
     - Lezione 1: *L'Accerchiamento (Flanking)* (+2 Danni Tattici con 2 unità adiacenti).
     - Lezione 2: *Impatto Tellurico & Urto* (proiezione contro ostacoli per danni da collisione).
     - Lezione 3: *Il Balzo della Cavalleria* (traiettoria a 'L' che scavalca barricate e pedine).
     - Lezione 4: *Allungo & Difesa Sicura* (attacco lineare a 2 caselle senza subire contrattacco).
     - Lezione 5: *Il Tributo del Sangue* (sacrificio calcolato per sbloccare il Rito Supremo).
     - Lezione 6: *Sfondamento degli Altari* (collasso tellurico e privazione del Mana avversario).
     - Lezione 7: *La Distorsione Spaziale* (manipolazione delle coordinate per esporre il Comandante nemico).
   - Inserito il box didattico \`📖 Dottrina dell'Accademia\` con la regola teorica di gioco.
   - Rotazione automatica per giorno della settimana e fail immediato se il Comandante nemico sopravvive al termine del turno.

3. **Flavour Text 100% Unici per Tutto il Database (580 Carte)**:
   - Risolto il difetto dei testi duplicati negli altari: scritti testi dedicati e dark fantasy specifici per ciascuno dei 67 Altari di Alpha e Beta.
   - Garantita l'unicità assoluta: **580 testi di lore unici al 100% su 580 carte** in \`cards_alpha.js\`, \`cards_beta.js\` e \`cards_i18n.js\`.
   - Rigenerato \`src/data/cardsData.js\` tramite \`build_cards.cjs\`.

4. **Assegnazione Artworks Diversificati per il Set Beta (290/290 Carte)**:
   - Risolto il problema delle carte tutte uguali in Set Beta.
   - Generati e integrati nuovi colossi con \`generate_image\`:
     - 🐘 *Mastodonte d'Acciaio* (\`assets/cards/mastodonte_d_acciaio.jpg\`)
     - 🧟 *Abominio Putrescente* (\`assets/cards/abominio_putrescente.jpg\`)
     - 🌀 *Singolarità Stabile* (\`assets/cards/singolarita_stabile.jpg\`)
     - ⚖️ *Inquisitore della Decima* (\`assets/cards/inquisitore_della_decima.jpg\`)
     - 🌋 *Golia della Fornace* (\`assets/cards/golia_della_fornace.jpg\`)
   - Mappate tutte le 290 carte del Set Beta in \`CARD_ART_MAP\` con illustrazioni dedicate per archetipo e fazione dal catalogo di oltre 325 artwork, eliminando definitivamente il fallback generico.

---

### Riferimenti
- Commit: \`a409051\`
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
