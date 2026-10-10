# CROWNFALL — STATO DI AVANZAMENTO & GUIDA RIPRESA (HANDOVER)

> **File di memoria e tracciamento dello stato del progetto per Antigravity / AI Agent / Sviluppatore.**  
> *Ultimo aggiornamento:* 2026-10-10 17:12 (ora locale)

---

## 1. OBIETTIVI E RICHIESTE UTENTE COMPLETATI
- **Nuovo:** **Motore Musicale Procedurale Dark Fantasy & Effetti Sonori Tattici (Web Audio API):**
  - **Procedural Ambient Dark Fantasy Music (`CrownfallMusic`):**
    - Sintetizzatore procedurale in tempo reale basato su Web Audio API a **zero dipendenze esterne** e **zero consumo di rete**, funzionante al 100% offline.
    - *Pedale di Basso Fondamentale (D2/A1):* drone cupo e caldo a frequenze sub-basse filtrate a 140Hz con oscillazione volumetrica LFO cattedrale.
    - *Pad Etereo Cattedrale Gotica:* progressione armonica quadri-oscillatore in Re Minore Dorico (`Dm` -> `Bb` -> `Gm` -> `A sus4`) con inviluppi a salita lenta e filtri risonanti a campana che evocano un coro gregoriano / organo a canne.
    - *Pizzichi di Liuto Medievale & Arpa:* arpeggi generativi casuali sulla scala dorica medievale con attacco acustico e decadimento metallico brillante.
    - *Tamburo di Guerra (Modalità Battaglia):* in modalità scontro (`pane-battle`), il motore introduce un battito sotterraneo a tamburo di guerra (`sine 85Hz -> 28Hz`) ogni 2,4 secondi che scandisce il ritmo del duello.
    - Controlli utente: pulsante **`🎵 Musica`** nella navbar globale con toggle istantaneo e persistenza in `localStorage`.
  - **Effetti Sonori Tattici ad Alta Fedeltà (`SoundEngine`):**
    - `stone_move`: sfregamento e assestamento su lastra di pietra quando un pezzo scorre sulla scacchiera.
    - `clash`: fendente metallico ad alta risonanza quando due miniature incrociano le lame.
    - `damage`: colpo pesante con impatto sub-basso e schianto.
    - `deploy` / `altar`: schieramento su cella con rintocco d'evocazione e monolite ancestrale.
    - `spell`: vortice arcano scintillante e cascata d'arpeggio magico.
    - `rite`: richiamo del sangue del Comandante Supremo con corno di guerra crescente e sub-bass.
    - `turn`: scatto meccanico dell'astrolabio dorato e campana di bronzo.
    - `card_hover`: delicato fruscio di scorrimento carta in mano.
    - `card_select`: scatto tattile della carta sollevata.
    - `pack_open`: scrigno celestiale ascendente all'apertura dei pacchetti.
    - `victory` / `defeat`: fanfara reale trionfale in Re Maggiore e cadenza funebre minore.
    - Pulsante **`🔊 SFX`** dedicato nella navbar per mutare/riattivare i suoni con un solo clic.
- **Carte Notevolmente Ingrandite (+30% Collezione, +45% Mano Battaglia) e Massima Leggibilità:**
  - **Collezione & Deckbuilder:** Dimensioni portate da `174x254px` a **`222x326px`** con griglia `minmax(220px, 1fr)`.
  - **Testo delle Regole Ingrandito (+20%):** Font size portato a `0.74rem` con `line-height: 1.38` e spaziatura confortevole per una lettura rilassante.
  - **Artwork Imponente:** Finestra artistica portata da `118px` a **`146px`**, watermark placeholder e badge proporzionati.
  - **Hover Card Preview Spaziosa:** Finestra di ispezione volante portata da `270x395px` a **`320x465px`** con art da `185px`, titolo da `1.02rem` e regole a `0.84rem`.
- **Plancia Fantasy Tattica & Sfondo Tranquillo d'Atmosfera per la Battaglia:**
  - **Sfondo Tranquillo & Rilassante:** Fondale notturno ardesia-ossidiana con vignette celesti asimmetriche (faint sapphire sul lato P1, faint ember sul lato P2).
  - **Plancia Fantasy in Pietra Scolpita:** Cornice in masso d'ossidiana da `8px` con filigrana dorata d'antiquariato, giunti di malta scura e ombreggiatura profonda 3D.
  - **Coordinate Tattiche a1–h8:** Impresse in filigrana aurea antica in ogni singolo tassello tramite attributo `data-coord` e pseudo-elemento `::after`.
  - **Leyline Tattici Radiosi:** Bagliori dinamici per Movimento (Smeraldo), Attacco (Fiamma rubino), Schieramento (Ciano), Bersaglio Sortilegio (Ambra) e Piazzamento (Oro).
  - **Scala della Plancia su Desktop:** Aumentata fino a `620px` per dominare visivamente la scena.
- **Gestione Eterogenea & Asimmetrica degli Spazi di Battaglia:**
  - **Top HUD Asimmetrico (3 Zone Architettoniche):** Sanctum Eroe (Sinistra), Chrono-Nexus delle Fasi (Centro), Cittadella Nemica (Destra).
  - **Mano Carte in Battaglia Ingrandita:** Carte mano portate da `102x108px` a **`140x156px`** con thumbnail da `76px`, barra comandi alta `168px` e fessure 3D per Grimorio e Cimitero.
  - **Cronaca delle Imprese (Gothic Combat Chronicle):** Registro di battaglia ridisegnato come tomo gotico con pulsante **Riduci / Espandi** (`➖ / ➕`).
  - **Dock Miniature in Campo:** Tray compatto con coordinate corrette (`D1-D8`) e interazione bidirezionale hover/click.
- **Design epico ed esclusivo per le carte dei Comandanti (Supreme Commander Cards):**
  - **Standardizzazione Terminologia:** In inglese **"COMMANDER"**, in italiano **"COMANDANTE"**.
  - **Royal Arch Crown Crest:** Arco superiore imperiale `👑 SUPREME COMMANDER 👑` (`.cf-commander-crest-banner`).
  - **Gilded Frame & Aura Pulsante:** Bordo oro a triplo spessore con animazione `commander-legendary-pulse`.
- **Autobuilder e creazione mazzi standard da 40 carte** (con migrazione automatica, quote bilanciate e tasto svuota).
- **290 dipinti dark fantasy unici generati in locale via GPU NVIDIA GeForce RTX 4060**.
- **Identità cromatica netta per fazione:** Ferro (Cobalto), Ceneri (Cremisi), Forgia (Arancio/Ambra), Marea (Turchese/Ciano), Silenzio (Oro/Avorio), Neutrali (Ardesia).
- **Consultazione dell'intera collezione (290 carte) nel Deckbuilder / Collezione, slegata dal singolo Commander**.
- **Parità al 100% byte-for-byte tra `index.html` e `crownfall.html` mantenuta ad ogni commit**.

---

## 2. INTEGRITÀ E SINCRONIZZAZIONE CODICE
- **Parità Byte-for-Byte:** `index.html` e `crownfall.html` sono **100% identici** (907.481 byte ciascuno).
- **Validazione Sintassi JS:** 0 errori, passata al 100% (`node scratch/verify_parity_syntax.js`).
- **Validazione Regole di Gioco:** 100% PASS su tutti i moduli (`node scratch/verify_all_card_rules.js`).
