# CROWNFALL — STATO DI AVANZAMENTO & GUIDA RIPRESA (HANDOVER)

> **File di memoria e tracciamento dello stato del progetto per Antigravity / AI Agent / Sviluppatore.**  
> *Ultimo aggiornamento:* 2026-10-10 16:38 (ora locale)

---

## 1. OBIETTIVI E RICHIESTE UTENTE COMPLETATI
- **Nuovo:** **Carte Notevolmente Ingrandite (+30% Collezione, +45% Mano Battaglia) e Massima Leggibilità:**
  - **Collezione & Deckbuilder:** Dimensioni portate da `174x254px` a **`222x326px`** con griglia `minmax(220px, 1fr)`.
  - **Testo delle Regole Ingrandito (+20%):** Font size portato a `0.74rem` con `line-height: 1.38` e spaziatura confortevole per una lettura rilassante senza dover strizzare gli occhi.
  - **Artwork Imponente:** Finestra artistica portata da `118px` a **`146px`**, watermark placeholder e badge proporzionati.
  - **Basamento Statistiche:** Crest `⚔️ ATT / 🩸 PV` allargato (`0.84rem`) a 2px di spessore oro.
  - **Hover Card Preview Spaziosa:** Finestra di ispezione volante portata da `270x395px` a **`320x465px`** con art da `185px`, titolo da `1.02rem` e regole a `0.84rem`.
- **Nuovo:** **Plancia Fantasy Tattica & Sfondo Tranquillo d'Atmosfera per la Battaglia:**
  - **Sfondo Tranquillo & Rilassante:** Fondale notturno ardesia-ossidiana con vignette celesti asimmetriche (faint sapphire sul lato P1, faint ember sul lato P2) che eliminano il disordine visivo e non affaticano gli occhi.
  - **Plancia Fantasy in Pietra Scolpita:** Cornice in masso d'ossidiana da `8px` con filigrana dorata d'antiquariato (`outline: 2px solid rgba(212, 175, 55, 0.4)`), giunti di malta scura e ombreggiatura profonda 3D.
  - **Tasselli in Pietra di Luna & Basalto:** Caselle chiare in granito lunare texturizzato (`#272e40`) e caselle scure in basalto profondo (`#131722`).
  - **Coordinate Tattiche a1–h8:** Impresse in filigrana aurea antica in ogni singolo tassello tramite attributo `data-coord` e pseudo-elemento `::after`, persistenti e immuni ai redraw dei pezzi.
  - **Leyline Tattici Radiosi:** Bagliori dinamici per Movimento (Smeraldo leylines), Attacco (Fiamma rubino), Schieramento (Ciano etereo), Bersaglio Sortilegio (Ambra sigillata) e Piazzamento (Santuario d'oro).
  - **Scala della Plancia su Desktop:** Aumentata fino a `620px` (`min(88vw, calc(100vh - 330px), 620px)`) per dominare visivamente la scena e rendere i pezzi e i loro badge di vita/attacco immediatamente distinguibili.
- **Nuovo:** **Gestione Eterogenea & Asimmetrica degli Spazi di Battaglia:**
  - **Top HUD Asimmetrico (3 Zone Architettoniche):**
    - *Sanctum Eroe (P1 - Sinistra):* Nome del comandante, cristalli di mana celesti (`💧 1/4`), fiala di sangue (`🩸`), scintille d'azione (`⚡`) e tasto Rito d'Armi integrato.
    - *Chrono-Nexus delle Fasi (Centro):* Astrolabio delle 4 fasi del turno a gioielli runici affiancato dal pulsante maestoso di avanzamento fase (`Passa a Fase X ⚔️`).
    - *Cittadella Nemica & Consiglio di Guerra (Destra):* Statistiche del comandante avversario, tasto feedback, resa e log toggle.
  - **Mano Carte in Battaglia Ingrandita:** Carte mano portate da `102x108px` a **`140x156px`** con thumbnail da `76px`, barra comandi alta `168px` e fessure 3D per Grimorio e Cimitero.
  - **Cronaca delle Imprese (Gothic Combat Chronicle):** Registro di battaglia ridisegnato come tomo gotico miniato in cuoio e oro sul fianco destro, provvisto di pulsante **Riduci / Espandi** (`➖ / ➕`) per consentire di compattarlo a una linguetta minimale.
  - **Dock Miniature in Campo:** Tray compatto con coordinate corrette (`D1-D8`) e interazione bidirezionale hover/click collegata ai pezzi sulla plancia.
- **Design epico ed esclusivo per le carte dei Comandanti (Supreme Commander Cards):**
  - **Standardizzazione Terminologia:** In inglese **"COMMANDER"**, in italiano **"COMANDANTE"**.
  - **Royal Arch Crown Crest:** Arco superiore imperiale `👑 SUPREME COMMANDER 👑` (`.cf-commander-crest-banner`).
  - **Gilded Frame & Aura Pulsante:** Bordo oro a triplo spessore con animazione `commander-legendary-pulse`.
  - **Evidenziazione Leader Attivo (`active-leader`):** Doppio contorno bianco-oro lucente.
- **Autobuilder e creazione mazzi standard da 40 carte** (con migrazione automatica, quote bilanciate e tasto svuota).
- **290 dipinti dark fantasy unici generati in locale via GPU NVIDIA GeForce RTX 4060**.
- **Identità cromatica netta per fazione:** Ferro (Cobalto), Ceneri (Cremisi), Forgia (Arancio/Ambra), Marea (Turchese/Ciano), Silenzio (Oro/Avorio), Neutrali (Ardesia).
- **Consultazione dell'intera collezione (290 carte) nel Deckbuilder / Collezione, slegata dal singolo Commander**.
- **Parità al 100% byte-for-byte tra `index.html` e `crownfall.html` mantenuta ad ogni commit**.

---

## 2. INTEGRITÀ E SINCRONIZZAZIONE CODICE
- **Parità Byte-for-Byte:** `index.html` e `crownfall.html` sono **100% identici** (893.304 byte ciascuno).
- **Validazione Sintassi JS:** 0 errori, passata al 100% (`node scratch/verify_parity_syntax.js`).
- **Validazione Regole di Gioco:** 100% PASS su tutti i moduli (`node scratch/verify_all_card_rules.js`).
- **Verifica Visiva:** Ispezioni effettuate e screenshot archiviati:
  - `deckbuilder_grid_1791642496071.png` (Carte ingrandite e leggibili nella collezione)
  - `hover_card_preview_1791642511970.png` (Hover card preview 320x465px)
  - `battlefield_hand_cards_1791642889818.png` (Plancia fantasy, sfondo tranquillo, mano ingrandita)
