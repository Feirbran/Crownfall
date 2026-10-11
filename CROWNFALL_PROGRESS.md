# CROWNFALL — STATO DI AVANZAMENTO & GUIDA RIPRESA (HANDOVER)

> **File di memoria e tracciamento dello stato del progetto per Antigravity / AI Agent / Sviluppatore.**  
> *Ultimo aggiornamento:* 2026-10-11 08:36 (ora locale)

---

## 1. OBIETTIVI E RICHIESTE UTENTE COMPLETATI
- **Nuovo:** **Deckbuilder Riorganizzato con Architettura Tripartita e Barra di Ripartizione Visiva:**
  - **Categorizzazione Automatica a 3 Sezioni del Mazzo Attivo:**
    - ⚔️ **Miniature & Truppe** (`type === 'unit'`) con contatore dedicato.
    - ⛩️ **Altari Ancestrali** (`type === 'altar'`) con contatore dedicato.
    - ✨ **Sortilegi & Magie** (`type === 'spell' || type === 'reaction'`) con contatore dedicato.
  - **Ordinamento Tattico Automatico:** Le carte all'interno di ciascuna categoria sono rigorosamente ordinate per costo Mana crescente (0, 1, 2, 3, 4, 5+), poi per ordine alfabetico.
  - **Barra Segmentata di Ripartizione Visiva (`#deck-ratio-bar`):**
    - Indicatore grafico proporzionale a 3 segmenti cromatici (Rosso Truppe / Ciano Altari / Viola Magie) con percentuali in tempo reale per bilanciare la composizione del mazzo al colpo d'occhio.
- **Nuovo:** **Combattimenti Dinamici ad Alta Tensione Visiva ("Effetto WOW"):**
  - **Floating Combat Text Cinematico Esteso (`showFloatingCombatText`):**
    - Danni inflitti (`-X PV` normale o `crit` per colpi pesanti / flanking), assorbimento scudi/armature (`🛡️ -X`), contrattacco (`⚔️ -X`), cure (`+X PV`), attivazione Riti (`⚡ RITO SUPREMO!`) e caduta pedine (`💀 CADUTO`).
  - **Fendente di Spada Visivo Slash FX (`showAttackSlashFx`):**
    - Animazione CSS tagliente e luminosa (`.combat-slash-fx`) che squarcia diagonalmente la cella del difensore durante l'attacco.
  - **Screen Shake Reattivo (`triggerScreenShake`):**
    - Scossa calibrata (`shake-heavy`) su colpi pesanti (>= 4 danni), impatto contro Altari o Comandanti, crollo di strutture e colpi standard (`shake-light`).
  - **Effetto Visivo Tenaglia / Flanking:**
    - Badge dorato-cremisi `⚔️ TENAGLIA! +2` con bagliore a tenaglia simultaneo (`.flank-pincer-pulse`) su entrambe le unità alleate coinvolte nell'accerchiamento.
  - **Aura Burst del Rito Supremo (`.rite-aura-burst`):**
    - Bagliore aureo e onde concentriche radiose sul Comandante quando scatena il Rito d'Arma.
- **Nuovo:** **Plancia Dinamica & Terreni Tattici Interattivi (`battleState.terrains`):**
  - **🪦 Cimiteri & Tumuli Spettrali di Morbida:**
    - Quando le unità alleate di Morbida cadono in battaglia, sulla cella sorge un Cimitero spettrale con lapide gotica in rilievo (`🪦`), bruma eterea verde/viola ed emissione di anime.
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
  - **Chiavi di Invito per Playtester (`CROWN-ALPHA-XXXX-YYYY`):**
    - Gestite con sincronizzazione Supabase PostgreSQL 17 (`public.alpha_access_keys`) e cache offline trasparente in `localStorage`.
  - **Validazione Obbligatoria alla Registrazione & Welcome Bonus:**
    - Campo dedicato nel modale di registrazione con validazione della chiave e bonus di benvenuto di **500 🪙** (invece dei 100 base) per i tester.
    - Pre-seeding di codici fondatore pubblici (`CROWN-ALPHA-FOUNDER`, `VERIDIA-2026-PLAYTEST`) e pulsante rapido di test.
  - **Generatore Batch nella Dashboard Admin (`👑 Admin`):**
    - Quarta scheda dedicata (`🔑 Chiavi Closed Alpha`) con selettore quantità (5/10/25/50 codici), limite utilizzi (monouso/multi-uso/illimitato), bonus in oro, esportazione JSON e copia rapida negli appunti ad un click.
- **Nuovo:** **Dark Fantasy Gothic Design System Tokens:**
  - Introduzione tokens in `:root` per Ossidiana Profonda, Oro Antico, Sangue di Drago, Cobalto, Smeraldo ed ombre gotiche scolpite.

## 2. INTEGRITÀ E SINCRONIZZAZIONE CODICE
- **Nuovo:** **Ottimizzazione UI Top Banner & Risoluzione Scroll Centrale:**
  - **Banner Superiore Compatto (`.global-nav`):**
    - Ridotta altezza da 52px a 48px con padding ottimizzato e raggruppamento in 3 cluster orizzontali ben distinti:
      1. *Cluster Condottiero:* Oro, Nome giocatore, stato Cloud compatto, pill ADMIN.
      2. *Cluster Navigazione Core:* Menu, Battaglia, Imprese (con contatore badge animato), Grimorio, Mercato.
      3. *Cluster Utilità & Strumenti:* Alpha Feedback, Audio SFX, Musica BGM, Lingua (EN/IT), Admin Storico (visibile solo se admin), Lore, Guida, Esci.
    - Etichette pulsanti snellite ed eleganti, con allineamento i18n (`applyLanguage` e `updateAdminUIState`).
  - **Eliminazione Scrollbar Centrale Anti-estetica:**
    - Rimosso `height: 100%` e `overflow-y: auto` interno da `.home-container` che generava una doppia scrollbar tagliata a metà schermo sui monitor larghi.
    - Lo scorrimento è ora delegato unicamente al viewport/pane naturale ai bordi dello schermo, con scrollbar personalizzata dark fantasy dorata (7px).
- **Nuovo:** **Motore Musicale Procedurale da Battaglia V2 (Dinamico, Marziale & Reattivo):**
  - **Transizione Istantanea & Stinger d'Ingresso in Battaglia (`playBattleStinger`):**
    - Corretto il ritardo di 5.2s e la permanenza dei toni del menu: all'ingresso in battaglia, tutti i pad e i droni ambientali della taverna vengono interrotti istantaneamente.
    - Esecuzione immediata di una fanfara di corni da guerra (quinte parallele in glissando ascendente) e impatto percussivo/gong di scontro sul primo millisecondo di combattimento.
  - **Clock Ritmico Marziale Incalzante (100–124 BPM su Griglia in Ottavi):**
    - Sostituito il vecchio battito statico a 27 BPM con un vero motore ritmico da skirmish: griglia in ottavi con kick pesante/taiko (step 0), colpi di rullante/incudine (step 4, 12), cassa secondaria (step 8) e rullata di pickup (step 14).
  - **Ostinato di Basso Ritmico Incalzante (`playBattleBassStep`):**
    - Linea di basso sawtooth scolpita con filtro risonante che pompa ritmicamente ad ogni ottavo per creare autentica tensione da scontro campale (linee dedicate per ciascuna delle 8 arene).
  - **Stoccate di Accordi d'Attacco & Fanfare d'Avanzata:**
    - Accordi d'impatto ad attacco immediato (brass/strings) ogni misura e riff tematici improvvisati ad ogni ciclo.
- **Nuovo:** **Regola Reroll Imprese Giornaliere: 1 Solo Cambio a Scelta per Giorno (Anti-Abuso):**
  - **1 Cambio Giornaliero a Scelta (`userState.quests.rerollsRemaining = 1`):**
    - Il giocatore può scegliere esattamente quale delle 4 missioni giornaliere sostituire (tasto `🔄 Cambia` sulla singola carta desiderata).
    - Una volta effettuato il cambio, il contatore giornaliero si esaurisce (0/1) e tutti i tasti delle altre missioni mostrano lo stato `🔒 Usato` disabilitato, impedendo rotazioni infinite.
    - Ricarica automatica a 1/1 ogni giorno a mezzanotte alla nuova rotazione.
  - **Nuovo:** **Standardizzazione Sigle Compatte delle Rarità (C, NC, R, L, M):**
  - Sostituite le etichette per esteso con le sigle minimali standard da TCG in tutta l'applicazione (carte, deckbuilder, modale imprese, anteprime e log):
    - *Comune* $\to$ **C**
    - *Non Comune* $\to$ **NC**
    - *Rara* $\to$ **R**
    - *Leggendaria* $\to$ **L**
    - *Mitica* $\to$ **M**
  - Badge `.quest-rarity-badge` e `.rarity-badge` ottimizzati con larghezza minima calibrata e centratura perfetta per un look pulito e compatto.
- **Parità Byte-for-Byte:** `index.html` e `crownfall.html` sono **100% identici** (1.067.456 byte ciascuno).
- **Validazione Sintassi JS:** 0 errori, passata al 100% (`node scratch/verify_parity_syntax.js`).
- **Validazione Regole di Gioco:** 100% PASS su tutti i moduli (`node scratch/verify_all_card_rules.js`).
- **Validazione i18n e Feedback:** 100% PASS (`node scratch/test_i18n_and_feedback_full.js`).
- **Validazione Catalogo 255 Imprese:** 100% PASS (`node scratch/test_full_quest_rotation_system.js`).
- **Integrità Repository:** Asset in `assets/arenas/` verificati e caricati.

---

## 3. PROSSIME INIZIATIVE IN ROADMAP & PIANO DI SVILUPPO
1. **Creare un Tema Unificato per la UI (Dark Fantasy Gothic Design System):**
   - **Obiettivo:** Definire un set organico di CSS Tokens, palette imperiale (Ossidiana, Oro Antico, Sangue di Drago, Cobalto), typography gotica ad alta leggibilità, bordi scolpiti e componenti standardizzati (`.btn-gold`, `.card-frame`, `.glass-panel`).
   - **Fattibilità:** 100% Fattibile | **Stima Tempi:** ~1 - 2 ore.
2. **Rivedere tutta la UI (Login / Auth, Menù Home, Lobby di Battaglia, Modali):**
   - **Obiettivo:** Trasformare l'esperienza visiva in un'interfaccia dark fantasy monumentale e coerente; portale d'ingresso cinematografico, home page immersiva, lobby di selezione match con preview visiva dei comandanti e delle arene.
   - **Fattibilità:** 100% Fattibile | **Stima Tempi:** ~2 - 3 ore.
3. **Gestione, Generazione e Implementazione Codici di Accesso Closed Alpha:**
   - **Obiettivo:** Sistema di chiavi di invito per playtester (`CROWN-ALPHA-XXXX-YYYY` o `VERIDIA-XXXX-YYYY`) gestite tramite tabella relazionale PostgreSQL 17 / Supabase (`public.alpha_access_keys`) con fallback locale. Supporto codici monouso e multi-uso, generatore batch integrato nella dashboard Admin (`👑 Admin`) e verifica obbligatoria in fase di registrazione con bonus di benvenuto per i tester.
   - **Fattibilità:** 100% Fattibile | **Stima Tempi:** ~1.5 - 2 ore.
4. **Deckbuilder Riorganizzato & Professionale (Divisione Tripartita: Miniature, Altari, Magie):**
   - **Obiettivo:** Riorganizzare la colonna del mazzo attivo in 3 categorie distinte con intestazioni, contatori dedicati e ordinamento per costo Mana crescente:
     - ⚔️ **Miniature & Truppe** (con conteggio dedicato es. `18`)
     - ⛩️ **Altari Ancestrali** (con conteggio dedicato es. `10`)
     - ✨ **Sortilegi & Incantesimi** (con conteggio dedicato es. `12`)
     - **Barra di Ripartizione Visiva:** Barra segmentata in cima al mazzo con percentuali cromatiche (Rosso Truppe / Ciano Altari / Viola Incantesimi) per capire al volo il bilanciamento strategico.
   - **Fattibilità:** 100% Fattibile | **Stima Tempi:** ~1 - 1.5 ore.
5. **Combattimenti Dinamici & "Effetto WOW" (Feedback Visivo, Screen Shake, Floating Numbers & Flanking Visual):**
   - **Obiettivo:** Portare il combattimento tattico a un livello visivo memorabile che catturi i giocatori:
     - **Floating Combat Text Animato:** Numeri di danno fluttuanti con fisica parabolica (`-4 PV` cremisi, `+3 PV` verde smeraldo, `🛡️ -1 ARMATURA` metallo).
     - **Screen Shake Dinamico:** Micro-scossa calibrata sui colpi pesanti, crollo degli altari e decapitazione dei Comandanti.
     - **Effetto Fendente & Slash Scenografico:** Animazioni di taglio e impatto all'attacco.
     - **Animazione "TENAGLIA / FLANK!":** Evidenziazione visiva drammatica dell'accerchiamento con badge galleggiante ed effetto energetico sulle due pedine alleate.
     - **Aura Mistica Rito Supremo:** Effetto aureola/scarica energetica attorno al Comandante quando scatena il Rito d'Arma.
   - **Fattibilità:** 100% Fattibile | **Stima Tempi:** ~1.5 - 2 ore.
6. **Plancia Dinamica & Terreni Tattici Interattivi (Cimiteri di Morbida, Vortici, Voragini, Magma):**
   - **Obiettivo:** Trasformare le 64 caselle della scacchiera in un campo di battaglia vivente con overlay a più livelli visivi (`battleState.terrains`):
     - 🪦 **Cimiteri & Tombe di Morbida:** Quando muoiono unità alleate sotto la guida di Morbida, sulla casella compare un overlay tematico con lapide gotica in rilievo e nebbia spettrale verde/viola. I nemici che transitano subiscono 1 danno e Morbida può consumare il cimitero con il Rito per scatenare 3 danni diretti.
     - 🕳️ **Voragini Abissali & Fenditure:** Fenditure tridimensionali nel pavimento della scacchiera con fumo nero e profondità visiva per le caselle distrutte da Spaccatura Terrestre.
     - 🌀 **Vortici Tellurici & Faglie Gravitazionali:** Gorghi rotanti animati in CSS che visualizzano il risucchio e il rallentamento per le abilità di Kaelen e Vespera.
     - 🔥 **Pozze di Magma & Braci Ardenti:** Venature incandescenti che pulsano ad intervalli sulle caselle devastate dal fuoco.
     - ⚜️ **Suolo Consacrato & Leyline Radiosi:** Fasci di luce dorata e rune celestiali che scaturiscono attorno agli Altari alleati protetti.
   - **Fattibilità:** 100% Fattibile | **Stima Tempi:** ~2 - 2.5 ore.
