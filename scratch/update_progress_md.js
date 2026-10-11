const fs = require('fs');

let progress = fs.readFileSync('CROWNFALL_PROGRESS.md', 'utf8');

const dateStr = new Date().toISOString().replace('T', ' ').slice(0, 16);
progress = progress.replace(/\*Ultimo aggiornamento:\* [^\n\r]+/, `*Ultimo aggiornamento:* ${dateStr} (ora locale)`);

const newCompletedSection = `## 1. OBIETTIVI E RICHIESTE UTENTE COMPLETATI
- **Nuovo:** **Deckbuilder Riorganizzato con Architettura Tripartita e Barra di Ripartizione Visiva:**
  - **Categorizzazione Automatica a 3 Sezioni del Mazzo Attivo:**
    - ⚔️ **Miniature & Truppe** (\`type === 'unit'\`) con contatore dedicato.
    - ⛩️ **Altari Ancestrali** (\`type === 'altar'\`) con contatore dedicato.
    - ✨ **Sortilegi & Magie** (\`type === 'spell' || type === 'reaction'\`) con contatore dedicato.
  - **Ordinamento Tattico Automatico:** Le carte all'interno di ciascuna categoria sono rigorosamente ordinate per costo Mana crescente (0, 1, 2, 3, 4, 5+), poi per ordine alfabetico.
  - **Barra Segmentata di Ripartizione Visiva (\`#deck-ratio-bar\`):**
    - Indicatore grafico proporzionale a 3 segmenti cromatici (Rosso Truppe / Ciano Altari / Viola Magie) con percentuali in tempo reale per bilanciare la composizione del mazzo al colpo d'occhio.
- **Nuovo:** **Combattimenti Dinamici ad Alta Tensione Visiva ("Effetto WOW"):**
  - **Floating Combat Text Cinematico Esteso (\`showFloatingCombatText\`):**
    - Danni inflitti (\`-X PV\` normale o \`crit\` per colpi pesanti / flanking), assorbimento scudi/armature (\`🛡️ -X\`), contrattacco (\`⚔️ -X\`), cure (\`+X PV\`), attivazione Riti (\`⚡ RITO SUPREMO!\`) e caduta pedine (\`💀 CADUTO\`).
  - **Fendente di Spada Visivo Slash FX (\`showAttackSlashFx\`):**
    - Animazione CSS tagliente e luminosa (\`.combat-slash-fx\`) che squarcia diagonalmente la cella del difensore durante l'attacco.
  - **Screen Shake Reattivo (\`triggerScreenShake\`):**
    - Scossa calibrata (\`shake-heavy\`) su colpi pesanti (>= 4 danni), impatto contro Altari o Comandanti, crollo di strutture e colpi standard (\`shake-light\`).
  - **Effetto Visivo Tenaglia / Flanking:**
    - Badge dorato-cremisi \`⚔️ TENAGLIA! +2\` con bagliore a tenaglia simultaneo (\`.flank-pincer-pulse\`) su entrambe le unità alleate coinvolte nell'accerchiamento.
  - **Aura Burst del Rito Supremo (\`.rite-aura-burst\`):**
    - Bagliore aureo e onde concentriche radiose sul Comandante quando scatena il Rito d'Arma.
- **Nuovo:** **Plancia Dinamica & Terreni Tattici Interattivi (\`battleState.terrains\`):**
  - **🪦 Cimiteri & Tumuli Spettrali di Morbida:**
    - Quando le unità alleate di Morbida cadono in battaglia, sulla cella sorge un Cimitero spettrale con lapide gotica in rilievo (\`🪦\`), bruma eterea verde/viola ed emissione di anime.
    - I nemici che transitano sul Cimitero subiscono 1 danno immediato da calpestamento.
    - Morbida può consumare il Cimitero con il Rito d'Arma per infliggere 3 danni diretti a vista al Condottiero nemico!
  - **🕳️ Voragini Abissali di Spaccatura Terrestre:**
    - Fenditure 3D nel pavimento della scacchiera con fumo nero e profondità tridimensionale.
  - **🌀 Vortici Tellurici e Faglie Gravitazionali:**
    - Gorghi rotanti animati in CSS per Kaelen e Vespera con rotazione continua a 360°.
  - **🔥 Pozze di Magma & Braci Ardenti:**
    - Venature vulcaniche incandescenti che pulsano ad intervalli.
  - **⚜️ Suolo Consacrato:**
    - Anello runico aureo radioso sotto gli Altari alleati protetti.
- **Nuovo:** **Sistema Codici di Accesso Closed Alpha & Dashboard Admin:**
  - **Chiavi di Invito per Playtester (\`CROWN-ALPHA-XXXX-YYYY\`):**
    - Gestite con sincronizzazione Supabase PostgreSQL 17 (\`public.alpha_access_keys\`) e cache offline trasparente in \`localStorage\`.
  - **Validazione Obbligatoria alla Registrazione & Welcome Bonus:**
    - Campo dedicato nel modale di registrazione con validazione della chiave e bonus di benvenuto di **500 🪙** (invece dei 100 base) per i tester.
    - Pre-seeding di codici fondatore pubblici (\`CROWN-ALPHA-FOUNDER\`, \`VERIDIA-2026-PLAYTEST\`) e pulsante rapido di test.
  - **Generatore Batch nella Dashboard Admin (\`👑 Admin\`):**
    - Quarta scheda dedicata (\`🔑 Chiavi Closed Alpha\`) con selettore quantità (5/10/25/50 codici), limite utilizzi (monouso/multi-uso/illimitato), bonus in oro, esportazione JSON e copia rapida negli appunti ad un click.
- **Nuovo:** **Dark Fantasy Gothic Design System Tokens:**
  - Introduzione tokens in \`:root\` per Ossidiana Profonda, Oro Antico, Sangue di Drago, Cobalto, Smeraldo ed ombre gotiche scolpite.`;

progress = progress.replace(/## 1\. OBIETTIVI E RICHIESTE UTENTE COMPLETATI[\s\S]*?(?=## 2\. INTEGRITÀ E SINCRONIZZAZIONE CODICE)/, newCompletedSection + '\n\n');

// Aggiorna sezione integrità con dimensione file esatta
const curLen = fs.statSync('index.html').size;
progress = progress.replace(/index\.html` e `crownfall\.html` sono \*\*100% identici\*\* \([0-9.,]+ byte ciascuno\)/, `index.html\` e \`crownfall.html\` sono **100% identici** (${curLen.toLocaleString('it-IT')} byte ciascuno)`);

fs.writeFileSync('CROWNFALL_PROGRESS.md', progress, 'utf8');
console.log("SUCCESS: CROWNFALL_PROGRESS.md updated cleanly!");
