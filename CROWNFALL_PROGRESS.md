# CROWNFALL — STATO DI AVANZAMENTO & GUIDA RIPRESA (HANDOVER)

> **File di memoria e tracciamento dello stato del progetto per Antigravity / AI Agent / Sviluppatore.**  
> *Ultimo aggiornamento:* 2026-10-10 20:20 (ora locale)

---

## 1. OBIETTIVI E RICHIESTE UTENTE COMPLETATI
- **Nuovo:** **Sistema di Imprese del Condottiero (Catalogo di 255 Imprese Uniche, Rotazione Giornaliera & Reroll Playtester):**
  - **Catalogo di 255 Imprese di Veridia (`generateCrownfallQuestPool`):**
    - **7 Categorie Tattiche & Lore Distinte:**
      1. ⚔️ *Gloria della Guerra & Sfide del Reame (42 Imprese):* Partite giocate, vittorie vs IA, vittorie duelli P2P, vittorie rapide in 8 turni (*Trionfo Lampo*), vittorie incontaminate (*Vittoria Incontaminata*, PV cmd >= 15) e rimonte al cardiopalma (*Rimonta Disperata*, PV cmd <= 8).
      2. 👑 *Maestria dei 10 Comandanti (60 Imprese):* 6 imprese per ciascun condottiero (Aurelius, Valeria, Malakor, Vespera, Vulkan, Ignis, Selene, Morvath, Zephyr, Lyra) per partite, vittorie e attivazione dei rispettivi Riti d'Arma Supremi.
      3. 🌲 *Devozione alle 6 Fazioni (60 Imprese):* 10 imprese per ciascuna gemma/fazione (Smeraldo, Rubino, Zaffiro, Ametista, Ambra, Ossidiana) per carte giocate, unità schierate, incantesimi lanciati, altari eretti, titani evocati e vittorie tematiche.
      4. 📐 *Strategia della Griglia Tattica (50 Imprese):* Manovre a tenaglia con bonus Accerchiamento (Flank), abbattimento unità nemiche, frantumazione altari nemici, breccia nelle barricate e ostacoli, presidio e danni da controffensiva, assorbimento danni tramite armature, ripristino PV (cure) e movimento truppe per caselle.
      5. ✨ *Grimori, Altari & Titani (42 Imprese):* Sortilegi arcani, presidi dei leyline, riti d'arma, risveglio dei colossi titanici (costo 5+) e avanguardie rapide (costo 1-2).
      6. 🏛️ *I Viaggiatori delle 8 Arene (24 Imprese):* Combattimenti e trionfi ambientati in ciascuno degli 8 reami (*Santuario del Crepuscolo*, *Forgia delle Ceneri*, *Cripta del Silenzio*, *Abisso delle Maree*, *Bastione di Ferro*, *Rupi del Sangue*, *Bosco delle Ombre*, *Apice dell'Astrolabio*).
      7. 💬 *Community Alpha, Mercato & Deckbuilding (30 Imprese):* Feedback e note per i dev, sbustamento Skirmish Box, modifica mazzi nel Deckbuilder e creazione mazzi con l'Auto-Builder.
  - **Motore di Rotazione Giornaliera Bilanciata a 4 Slot (`pickDailyQuests`):**
    - Selezione deterministica basata su data (oppure casuale con reroll) che garantisce sempre 4 imprese variegate: 1 x Partita/Vittoria, 1 x Combattimento/Griglia, 1 x Comandante/Fazione, 1 x Grimorio/Arena/Community.
    - Sistema di rarità a 4 livelli visivi: `COMUNE` (grigio), `NON COMUNE` (ciano), `RARA` (oro) e `LEGGENDARIA` (viola ametista animato).
    - Tasto rapido di reroll per singola impresa (`[🔄 Cambia]`) nel modale per consentire ai tester di sostituire obiettivi non desiderati.
  - **10 Pietre Miliari di Veridia a Lungo Termine (`DEFAULT_MILESTONES`):**
    - Traguardi permanenti per 5/15 vittorie, 10 altari, 10 riti, 15 incantesimi, 3 duelli P2P, 10 flank, 25 uccisioni, 5 box e 3 feedback alpha con ricompense fino a 750 🪙 e Box d'Espansione Gratuiti.
  - **Integrazione Totale di 10 Hook nel Gameplay:**
    - `executeMoveAction`, `executeAttackAction` (attacco, danno, flank, assorbimento armatura, controffensiva), `handlePieceDefeated` (uccisione unità, distruzione altari/muri), `executeDeployAction` (unità, titani, costo basso, fazioni), `executeSpellAction` (incantesimi e fazioni), `executeRiteAction`, `finalizeMatchRecord`, `finishDeckBuilding`, `autoCompleteDeck`, `submitUserFeedback`, `buyExpansion1Pack`.
  - **UI Gotica & Dark Fantasy Raffinata:**
    - Modale Dark Fantasy con riquadro icona da 52px (`.qc-icon-wrap`), badge di rarità, barra di avanzamento aurea e pulsanti di riscatto dorati animati (`.qc-btn-claim`).
    - Widget compatto nella schermata Home e contatore numerato dinamico ad impulsi nella barra superiore.
  - **Ribilanciamento Economia:**
    - Costo del Box d'Espansione impostato a **250 🪙** in tutta l'applicazione per dare un peso strategico all'oro guadagnato dalle Imprese.
- **8 Scenari & Arene Tematiche di Battaglia con Plancia Dinamica e Motore Musicale Duale:**
  - **8 Arene Panoramic Fantasy con Frazioni e Lore di Veridia (`assets/arenas/`):**
    1. ⚜️ **Santuario del Crepuscolo (`dusk`):** Rovine gotiche e nebbia lunare di Veridia, spesse volte in pietra e bracieri ardenti (`assets/arenas/arena_dusk.jpg`).
    2. 🔥 **Forgia delle Ceneri (`forge`):** Crateri vulcanici, basalto nero, fiumi di magma fuso e incudini titaniche (`assets/arenas/arena_forge.jpg`).
    3. ✨ **Cripta del Silenzio (`crypt`):** Alabastro sacro, runi auree ancestrali e raggi solari celestiali che trapassano arcate spezzate (`assets/arenas/arena_crypt.jpg`).
    4. 🌊 **Abisso delle Maree (`tide`):** Rovine sommerse negli abissi marini, coralli bioluminescenti turchesi e zaffiro (`assets/arenas/arena_tide.jpg`).
    5. 🛡️ **Bastione di Ferro (`iron`):** Cittadella militare fortificata, lastre di granito bagnate dalla pioggia, catene d'acciaio e stendardi cobalto (`assets/arenas/arena_iron.jpg`).
    6. 🩸 **Rupi del Patto di Sangue (`blood`):** Eclissi solare cremisi, picchi d'ossidiana e glifi di sangue ardenti nel suolo fratturato (`assets/arenas/arena_blood.jpg`).
    7. 🌙 **Bosco delle Ombre (`shadow`):** Foresta druidica notturna, funghi bioluminescenti violacei, querce millenarie e bruma eterea (`assets/arenas/arena_shadow.jpg`).
    8. ⚙️ **Apice dell'Astrolabio (`clockwork`):** Terrazza astronomica sopra un mare di nubi crepuscolari, ingranaggi celesti d'ottone e intarsi zodiacali in oro (`assets/arenas/arena_clockwork.jpg`).
  - **Scacchiera Tattica Themed a Tema per Ciascuna Arena (`#chessboard`):**
    - Cornici personalizzate in pietra e metallo scolpito per ciascun reame.
    - Fregi angolari tematici distinti: `⚜` (Crepuscolo), `🔥` (Forgia), `✨` (Cripta), `🌊` (Maree), `🛡️` (Ferro), `🩸` (Sangue), `🌙` (Ombre), `⚙️` (Astrolabio).
    - Tasselli chiari e scuri texturizzati con materiali unici (basalto vulcanico con venature d'ambra, marmo d'alabastro dorato, lastre marine coralline, piastre d'acciaio rivettate, ecc.).
    - Bagliore perimetrale radioso e coordinate tattiche stampate in tinta con l'arena.
  - **Banner d'Ingresso Cinematografico (`#arena-intro-banner`):**
    - Cartiglio dorato con icona, titolo reame, sottotitolo lore e transizione d'ingresso a scorrimento e dissolvenza di 2.9 secondi all'inizio di ogni match.
    - Badge contestuale sempre visibile nella barra HUD di combattimento (`#hud-arena-badge`) cliccabile per visualizzare i dettagli del territorio.
  - **Selettore Arena nella Lobby & Rotazione Dinamica:**
    - Dropdown dedicato nella colonna Skirmish IA (`#lobby-arena-select-ai`) e Multiplayer (`#lobby-arena-select-p2p`) con opzione predefinita `🎲 Casuale / Rotazione dei Regni` o selezione manuale.
  - **Motore Audio WebAudio Duale (Menu vs Battaglia con 8 Soundscape):**
    - **Modalità Menu / Home / Grimorio / Mercato (`ambient`):**
      - Musica d'atmosfera nobile, rilassante e meditativa da taverna e corte imperiale.
      - Drone armonico caldo (73.4Hz / 110Hz).
      - Pad cattedrale a 4 oscillatori in Re Minore / Fa Maggiore con attacco lento da 2.5s.
      - Arpeggi generativi acustici di Liuto Medievale e Arpa Angelica (scala estesa pentatonica/dorica).
      - **Zero tamburi di guerra o percussioni aggressive nel menù.**
    - **Modalità Battaglia (`battle`):**
      - Variazione tematica in tempo reale sincronizzata con l'arena attiva:
        - `dusk`: Dorian scale, Dm-C-Bb-Asus4 chords, deep war drum + ghost echo.
        - `forge`: Phrygian aggressive scale, Dm-Eb-Cm-D, incudine metallica (clank square-wave) + tamburo vulcanico a 1600ms.
        - `crypt`: Lydian sacred scale, Fmaj7-Dm7-Am7-Cmaj7, rintocco solenne di gong celestiale e campane tubolari.
        - `tide`: Minor pentatonic, Gm-Bb-F-Dm, sub-bass wave surge & risacca marina.
        - `iron`: Martial fifths power chords (D5-Bb5-C5-G5), cadenza di marcia militare con grancassa d'acciaio.
        - `blood`: Harmonic minor tension (Dm-Ebdim-Bb-C#dim), doppio battito cardiaco accelerato (*thump-thump*).
        - `shadow`: Mystical Aeolian mode, Am-Em-F-G, percussione legnosa druidica / kalimba e ghost sub-tap.
        - `clockwork`: Lydian celestial brass, Cmaj7-D-G-Em, ticchettio meccanico dell'astrolabio e rintocco d'armillare.
      - Volume calibrato: MasterGain a `0.38` (ambient) e `0.44` (battle). Zero clipping o distorsioni.
- **Artwork Sfondo Battaglia 'Dusk Sanctuary' & Overhaul Architettura Audio WebAudio:**
  - Fondale Scenografico Santuario Gotico al Crepuscolo (`assets/battle_bg_dusk_arena.jpg`).
  - Scacchiera Tattica Scolpita con Fregi Aurei (`#chessboard`).
  - Risoluzione Bug Ricorsione Audio & Architettura Unificata WebAudio.
- **Integrazione GitHub Issues, Feedback Lifecycle Management & Telemetria Alpha:**
  - Bridge 1-Click GitHub Issues (`buildGitHubIssueUrl`) su repository `Feirbran/Crownfall`.
  - Checkbox contestuale e anteprima issue prima dell'invio.
  - Pannello di gestione feedback con macchina a stati (`nuovo`, `in_progress`, `completed`, `ko`), note dev e statistiche.
  - Schema PostgreSQL 17 / Supabase esteso con fallback offline trasparente.
- **Effetti Sonori Tattici ad Alta Fedeltà (`SoundEngine`):**
  - Suite SFX completa (spostamento pietra, fendente clash, danni, schieramento, incantesimi, riti, turni, pack opening).
- **Carte Notevolmente Ingrandite (+30% Collezione, +45% Mano Battaglia) e Massima Leggibilità.**
- **Top HUD Asimmetrico (3 Zone Architettoniche) & Cronaca delle Imprese Gotica.**
- **Autobuilder e creazione mazzi standard da 40 carte.**
- **290 dipinti dark fantasy unici generati in locale via GPU NVIDIA GeForce RTX 4060.**
- **Identità cromatica netta per fazione.**
- **Parità al 100% byte-for-byte tra `index.html` e `crownfall.html` mantenuta ad ogni commit.**

---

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
- **Parità Byte-for-Byte:** `index.html` e `crownfall.html` sono **100% identici** (1.027.404 byte ciascuno).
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
