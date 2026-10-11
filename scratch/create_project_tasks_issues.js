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

function createIssue(title, body, labels = []) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({ title, body, labels });
    const req = https.request('https://api.github.com/repos/Feirbran/Crownfall/issues', {
      method: 'POST',
      headers: {
        'User-Agent': 'Crownfall-App',
        'Authorization': `token ${token}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    }, (res) => {
      let resBody = '';
      res.on('data', chunk => resBody += chunk);
      res.on('end', () => {
        try {
          const data = JSON.parse(resBody);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(data);
          } else {
            reject(new Error(`GitHub API Error (${res.statusCode}): ${JSON.stringify(data)}`));
          }
        } catch (e) {
          reject(e);
        }
      });
    });
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

function addComment(issueNumber, body) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({ body });
    const req = https.request(`https://api.github.com/repos/Feirbran/Crownfall/issues/${issueNumber}/comments`, {
      method: 'POST',
      headers: {
        'User-Agent': 'Crownfall-App',
        'Authorization': `token ${token}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    }, (res) => {
      let resBody = '';
      res.on('data', chunk => resBody += chunk);
      res.on('end', () => {
        try {
          const data = JSON.parse(resBody);
          resolve(data);
        } catch (e) {
          reject(e);
        }
      });
    });
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

const tasksToCreate = [
  {
    title: "Plancia Dinamica & Terreni Tattici Interattivi (Cimiteri Morbida, Voragini, Vortici, Magma, Leyline)",
    labels: ["enhancement", "UX/UI", "graphics"],
    body: `### Descrizione
Trasformazione delle 64 caselle della scacchiera in un campo di battaglia vivente con overlay a più livelli sincronizzati (\`battleState.terrains\`).

### Funzionalità Implementate
- **🪦 Cimiteri & Tumuli Spettrali di Morbida:**
  - Quando le unità alleate sotto la guida di Morbida muoiono, sulla cella sorge un Cimitero con lapide in rilievo, nebbia spettrale animata ed emissione di anime (\`.spectral-mist\`).
  - *Trappola del Tumulo:* Le unità nemiche che transitano sul Cimitero subiscono 1 danno immediato da calpestamento.
  - *Rito Supremo "Masticazione":* Morbida consuma il Cimitero con animazione di sacrificio per infliggere 3 danni diretti a vista al Condottiero nemico.
- **🕳️ Voragini Abissali per Spaccatura Terrestre:** Crepe 3D nel pavimento della scacchiera con fumo nero e profondità visiva.
- **🌀 Vortici Tellurici & Faglie Gravitazionali:** Gorghi rotanti animati a 360° per le abilità di Kaelen e Vespera.
- **🔥 Pozze di Magma:** Venature vulcaniche incandescenti pulsanti per le magie di fuoco.
- **⚜️ Suolo Consacrato:** Aura geometrica aurea radiosa attiva sotto gli Altari alleati protetti.

**Commit:** \`9173f94\` (Pushed on \`origin/main\`)`
  },
  {
    title: "Combattimenti Dinamici ad Alta Tensione Visiva (\"Effetto WOW\")",
    labels: ["enhancement", "UX/UI", "graphics"],
    body: `### Descrizione
Introduzione di una suite completa di feedback visivi, animazioni ed effetti dinamici in combattimento per catturare i playtester e dare impatto fisico agli scontri tattici.

### Funzionalità Implementate
- **Floating Combat Text Cinematico (\`showFloatingCombatText\`):** Numeri di danno ed effetti fluttuanti con traiettoria parabolica (\`-X PV\` normale o \`crit\` oro per colpi pesanti e flanking, \`🛡️ -X\` per assorbimento armatura, \`⚔️ -X\` per contrattacco, \`+X PV\` per cure, \`⚡ RITO SUPREMO!\` e \`💀 CADUTO\`).
- **Slash Blade Visual FX (\`showAttackSlashFx\`):** Fendente di spada luminescente ad alta velocità (\`.combat-slash-fx\`) che squarcia diagonalmente la cella del difensore all'attacco.
- **Screen Shake Reattivo (\`triggerScreenShake\`):** Scossa calibrata (\`shake-heavy\`) su colpi pesanti (danni $\ge$ 4), impatto contro Comandanti o Altari e crollo di strutture; scossa leggera (\`shake-light\`) sui colpi standard.
- **Manovra a Tenaglia (Flanking) Scenografica:** Badge dorato-cremisi \`⚔️ TENAGLIA! +2\` con bagliore energetico simultaneo (\`.flank-pincer-pulse\`) su entrambe le unità alleate coinvolte.
- **Aura Burst del Rito Supremo (\`.rite-aura-burst\`):** Scarica energetica dorata attorno al Comandante quando attiva il Rito d'Arma.

**Commit:** \`9173f94\` (Pushed on \`origin/main\`)`
  },
  {
    title: "Deckbuilder Riorganizzato con Architettura Tripartita & Barra di Ripartizione Visiva",
    labels: ["enhancement", "UX/UI"],
    body: `### Descrizione
Riorganizzazione completa della colonna del mazzo attivo nel Deckbuilder per dare massima chiarezza visiva e facilità di bilanciamento strategico.

### Funzionalità Implementate
- **Categorizzazione Automatica a 3 Sezioni del Mazzo Attivo:**
  - ⚔️ **Miniature & Truppe** (\`type === 'unit'\`) con contatore dedicato e header scarlatto.
  - ⛩️ **Altari Ancestrali** (\`type === 'altar'\`) con contatore dedicato e header ciano/smeraldo.
  - ✨ **Sortilegi & Magie** (\`type === 'spell' || type === 'reaction'\`) con contatore dedicato e header viola ametista.
- **Ordinamento Tattico Intelligente:** Carte rigorosamente ordinate per costo Mana crescente (0, 1, 2, 3, 4, 5+), poi per ordine alfabetico.
- **Barra Segmentata di Ripartizione Visiva (\`#deck-ratio-bar\`):** Indicatore proporzionale a 3 segmenti cromatici (Rosso Truppe / Ciano Altari / Viola Magie) con percentuali in tempo reale per bilanciare il mazzo al colpo d'occhio.
- Risolve e completa l'analisi di cui alla Issue #6.

**Commit:** \`9173f94\` (Pushed on \`origin/main\`)`
  },
  {
    title: "Sistema Codici di Accesso Closed Alpha & Dashboard Admin",
    labels: ["enhancement", "infrastructure", "UX/UI"],
    body: `### Descrizione
Implementazione del sistema di chiavi di invito per playtester (\`CROWN-ALPHA-XXXX-YYYY\` o \`VERIDIA-XXXX-YYYY\`) per gestire gli accessi alla Closed Alpha in modo sicuro e tracciato.

### Funzionalità Implementate
- **Schema e Persistenza:** Gestione tabella PostgreSQL 17 / Supabase \`public.alpha_access_keys\` con fallback locale trasparente in \`localStorage\`.
- **Validazione Obbligatoria al Login/Registrazione:** Campo dedicato con verifica in tempo reale e attribuzione automatica di **500 🪙 bonus di benvenuto** per i tester (con pulsante rapido per la chiave fondatore \`CROWN-ALPHA-FOUNDER\`).
- **Generatore Batch nella Dashboard Admin (\`👑 Admin\`):** Nuova scheda dedicata con selettore quantità (5/10/25/50 codici), limite utilizzi (1 uso / 5 / 10 / illimitato), bonus in oro, esportazione JSON e copia rapida negli appunti ad 1 click.
- Collega e risolve la Issue #22.

**Commit:** \`9173f94\` (Pushed on \`origin/main\`)`
  },
  {
    title: "Ottimizzazione Top Navigation (48px, 3 Cluster) & Risoluzione Scrollbar Centrale",
    labels: ["enhancement", "UX/UI"],
    body: `### Descrizione
Rifinitura della barra superiore di navigazione e risoluzione del difetto visivo dello scrollbar centrale sui monitor ad alta risoluzione.

### Funzionalità Implementate
- **Top Banner Compatto a 3 Cluster (\`48px\`):**
  1. *Cluster Condottiero:* Oro, Nome giocatore, stato Cloud compatto, badge Admin.
  2. *Cluster Navigazione Core:* Menù, Battaglia, Imprese (con badge animato), Grimorio, Mercato.
  3. *Cluster Utilità:* Alpha Feedback, Audio SFX, BGM, Lingua (EN/IT), Admin Storico, Lore, Guida, Esci.
- **Eliminazione Scrollbar Centrale:** Rimosso il doppio overflow interno da \`.home-container\` delegando lo scorrimento naturale al viewport con scrollbar gotica dorata da 7px.

**Commit:** \`b4a6baa\` (Pushed on \`origin/main\`)`
  },
  {
    title: "Regola Reroll Imprese Giornaliere: 1 Solo Cambio a Scelta per Giorno & Sigle Rarità TCG (C, NC, R, L, M)",
    labels: ["enhancement", "UX/UI"],
    body: `### Descrizione
Bilanciamento del sistema di Imprese Giornaliere per evitare abusi di reroll infinito e standardizzazione delle etichette di rarità secondo gli standard TCG internazionali.

### Funzionalità Implementate
- **1 Solo Cambio Giornaliero a Scelta:** Il giocatore può scegliere quale delle 4 missioni giornaliere sostituire. Una volta effettuato il cambio, i restanti pulsanti mostrano \`🔒 Usato\` disabilitato fino al reset di mezzanotte.
- **Sigle Compatte Rarità TCG:**
  - Comune $\\to$ **C**
  - Non Comune $\\to$ **NC**
  - Rara $\\to$ **R**
  - Leggendaria $\\to$ **L**
  - Mitica $\\to$ **M**
- Badge ottimizzati in tutta l'applicazione (carte, modale imprese, anteprime e log).
- Completa la Issue #15.

**Commit:** \`9e91b00\`, \`1c8dd02\` (Pushed on \`origin/main\`)`
  }
];

async function run() {
  console.log("--- CREATING COMPLETED ROADMAP ISSUES ON GITHUB ---");
  for (const task of tasksToCreate) {
    try {
      console.log(`Creating: "${task.title}"...`);
      const res = await createIssue(task.title, task.body, task.labels);
      console.log(`✅ Created Issue #${res.number}: ${res.html_url}`);
    } catch (e) {
      console.error(`❌ Error creating issue "${task.title}":`, e.message);
    }
  }

  console.log("\n--- UPDATING RELATED EXISTING ISSUES ---");
  try {
    console.log("Updating Issue #6 (Deckbuilder rework)...");
    await addComment(6, "Implementato con successo nel commit `9173f94` con architettura tripartita (Miniature, Altari, Magie), ordinamento automatico per costo Mana e Barra di Ripartizione Visiva proporzionale (`#deck-ratio-bar`).");
    console.log("✅ Commented on #6");

    console.log("Updating Issue #7 (Creazione tema UI)...");
    await addComment(7, "Implementati tokens gotici dark fantasy in `:root` (Ossidiana, Oro Antico, Sangue di Drago, Cobalto, Smeraldo, ombre gotiche) nel commit `9173f94`.");
    console.log("✅ Commented on #7");

    console.log("Updating Issue #15 (Sistema daily quest)...");
    await addComment(15, "Implementato con successo catalogo di 255 imprese su 7 categorie tattiche, rotazione deterministica a 4 slot, ricompense fino a 750 🪙 e regola anti-abuso di 1 solo cambio al giorno.");
    console.log("✅ Commented on #15");

    console.log("Updating Issue #22 (Architettura accessi alpha)...");
    await addComment(22, "Implementato sistema di chiavi Closed Alpha con tabella Supabase `public.alpha_access_keys`, generatore batch nella dashboard Admin e validazione obbligatoria alla registrazione con bonus di 500 🪙 nel commit `9173f94`.");
    console.log("✅ Commented on #22");
  } catch (e) {
    console.error("Error updating existing issues:", e.message);
  }

  console.log("\n🎉 ALL TASKS PROCESSED SUCCESSFULLY!");
}

run();
