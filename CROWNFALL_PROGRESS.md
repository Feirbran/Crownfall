# CROWNFALL — STATO DI AVANZAMENTO & GUIDA RIPRESA (HANDOVER)

> **File di memoria e tracciamento dello stato del progetto per Antigravity / AI Agent / Sviluppatore.**  
> *Ultimo aggiornamento:* 2026-10-10 20:20 (ora locale)

---

## 1. OBIETTIVI E RICHIESTE UTENTE COMPLETATI
- **Nuovo:** **Sistema di Imprese del Condottiero (Quests Giornaliere & Pietre Miliari) & Ribilanciamento Economia:**
  - **Motore Imprese Completo (`DEFAULT_QUESTS`, `trackQuestProgress`, `claimQuestReward`):**
    - **4 Imprese Giornaliere con Rotazione e Reset Automatico:**
      1. ⚔️ *Battesimo della Spada:* Gioca 2 partite nel Reame (vs IA o P2P) -> **+150 🪙**
      2. 👑 *Corona Trionfante:* Conquista la vittoria in 1 battaglia tattica -> **+200 🪙**
      3. 🩸 *Sangue del Condottiero:* Scatena 2 Riti d'Arma Supremi in combattimento -> **+150 🪙**
      4. 💬 *La Voce dell'Araldo:* Invia 1 Feedback / Segnalazione Alpha -> **+250 🪙** *(Incentivo diretto ai playtester)*
    - **3 Pietre Miliari di Veridia a Lungo Termine:**
      1. 🛡️ *Comandante Emerito:* Conquista 5 vittorie complessive -> **+500 🪙**
      2. 🏛️ *Architetto del Reame:* Schiera 10 Altari tattici sul campo -> **+350 🪙**
      3. ⚔️ *Duellante Senza Confini:* Gioca 3 sfide multigiocatore P2P -> **+1 Box d'Espansione Gratuito (Premio Epico)**
    - Reset giornaliero automatico con persistenza cloud Supabase (`profiles.collection._quests`) e `localStorage`.
    - Pulsante dedicato di re-roll manuale per playtester ("🔄 Nuove Giornaliere").
  - **Integrazione UI & HUD Imprese:**
    - Badge numerato dinamico ad impulsi nella barra di navigazione superiore (`#nav-quests-btn .nav-quests-badge`).
    - Widget compatto e interattivo nella schermata Home (`.home-quests-widget`) con stato e progressi in tempo reale.
    - Modale Dark Fantasy personalizzato (`#quests-modal`) con schede Giornaliere / Pietre Miliari, animazione barre di avanzamento, bottone di riscatto e feedback sonoro arpa/oro (`SoundEngine.gold()` / `SoundEngine.rite()`).
  - **Ribilanciamento Economico per i Playtester:**
    - Costo del Box d'Espansione aggiornato da **100 🪙** a **250 🪙** su tutta la UI (Home, Mercato Box, JS logic, Localizzazione IT/EN).
    - L'oro guadagnato dalle Imprese (fino a 750 🪙 al giorno) premia l'attività costante del giocatore senza saturare immediatamente la collezione di carte.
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
- **Parità Byte-for-Byte:** `index.html` e `crownfall.html` sono **100% identici** (990.055 byte ciascuno).
- **Validazione Sintassi JS:** 0 errori, passata al 100% (`node scratch/verify_parity_syntax.js`).
- **Validazione Regole di Gioco:** 100% PASS su tutti i moduli (`node scratch/verify_all_card_rules.js`).
- **Validazione i18n e Feedback:** 100% PASS (`node scratch/test_i18n_and_feedback_full.js`).
- **Validazione Motore Imprese:** 100% PASS (`node scratch/test_quests_engine.js`).
- **Integrità Repository:** Asset in `assets/arenas/` verificati e caricati.
