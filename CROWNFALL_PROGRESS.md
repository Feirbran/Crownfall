# CROWNFALL — STATO DI AVANZAMENTO & GUIDA RIPRESA (HANDOVER)

> **File di memoria e tracciamento dello stato del progetto per Antigravity / AI Agent / Sviluppatore.**  
> *Ultimo aggiornamento:* 2026-10-12 20:58 (ora locale)

---

## 1. OBIETTIVI E RICHIESTE UTENTE COMPLETATI

### 🛡️ Audit Completo & Bugfix di Stabilità, Artworks Beta, P2P, Puzzle & Sicurezza
- **🎨 Sbloccati 270/270 Artworks Unici Set Beta (`CARD_ART_MAP` + `CARDS_DB`):**
  - Rimosso il blocco obsoleto di 588 righe di placeholder pre-generazione in `CARD_ART_MAP` che sovrascriveva per shadowing tutte le 270 carte uniche del Set Beta con immagini Alpha riciclate.
  - Propagato `art` sulle carte Beta in `CARDS_DB` ed eliminate tutte le 292 chiavi duplicate in `CARD_ART_MAP`. Risultato: **560/560 carte uniche con 560 artwork unici verificati su disco**, più riduzione di ~38 KB su `index.html`/`crownfall.html` (933 KB, margine di sicurezza **115 KB** sotto il limite di 1 MB di InfinityFree).
- **🎨 Fix CSS `crownfall.css` & Mobile Home Layout:**
  - Ripristinato selettore `.lobby-comm-glyph {` alla riga 4586 (corrotto da espressione JS inserita per errore con chiusura graffa sbilanciata `-1`).
  - Aggiunte regole responsive mobile (`@media (max-width: 860px)`) per `.home-title`, `.home-monolith-subtitle`, `.hh-buttons-row` e `.home-engagement-strip`.
- **🌐 Fix P2P Stanze Pubbliche Aperte & Sfida tra Amici:**
  - Risolto blocco totale di `quickJoinRoom()` / `joinMultiplayer()` dovuto al riferimento all'ID rimosso `#join-room-input`; esteso `joinFriendMatch()` con protezione anti-self-join e retry loop `HELLO_JOIN`.
  - Corretto `cancelHostMultiplayer()` per pulire `#public-host-id-display`, aggiornare la lista stanze e rimuovere il falso avanzamento quest `p2p_match` alla cancellazione.
  - Guardati tutti i fallback su `#lobby-deck-select-friend` / `onLobbyCommanderChanged()`.
- **🃏 Fix Deckbuilder, Set 0 Progression & Puzzle Tattici:**
  - Risolto crash sul pulsante `−` nel tray del Deckbuilder per tutte le carte con apostrofo (`'`) sostituendo l'`onclick` inline con listener DOM sicuro.
  - Corretto `normalizeUserState()` per sbloccare solo il Set 0 (`STARTER_BASE_POOL`, 20 carte in 4x) preservando la progressione reale delle bustine Alpha e Beta.
  - Risolti gli Enigmi Tattici Lezione 4 (`Sigillo di Kael` + `Picchiere di Presidio` in cella `13` per Allungo reale su Morbida) e Lezione 7 (`Singolarità Tascabile` al posto del Rito non-carta).
  - Applicati limiti di conformità (max 4 copie/carta, max 40 carte) in `confirmImportDeckCode()`.
- **⚔️ Fix Motore Combattimento, UI & Modali:**
  - `Sigillo di Confisca`: sincronizzati danni sul Comandante avversario in `battleState.grid` con check sconfitta; aggiunto check auto-sconfitta su `Patto della Pira`; corretto `Castigo della Legge` (`noBloodReward` azzera anche `ownerBlood`).
  - Unificate le funzioni duplicate `closeMatchHistoryModal` / `filterMatchHistory` ripristinando il filtro Admin sugli utenti ispezionati.
  - Ripristinato `#card-played-banner` in `#pane-battle`, corretto ID `#bpm-search` per traduzione placeholder, e guardate le chiamate a `SoundEngine` / `CrownfallMusic` / `unlockCrownfallAudio` / `trackQuestProgress`.
- **🔒 Hardening Sicurezza XSS & Pulizia Repo:**
  - Escapati campi non fidati (P2P `roomCode` / `commanderGlyph`, Admin Feedback `diagnostics` / `github_issue_url` con validazione `https?://` e `rel="noopener noreferrer"`, Admin Alpha Keys e Classifica Ranked).
  - Sincronizzati i 10 Comandanti in `build_cards.cjs` e rigenerato `src/data/cardsData.js`; corretto link locale in `README.md`; rimossi script temporanei `fix.js` e `test_singolarita.html`.

### 🔥 Sessione Corrente (Generazione Locale AI 290/290 Artworks Set Beta COMPLETATA, Fix Calendario, Header 'La caduta del monolite')
- **🎨 Generazione Locale AI di 290 Immagini Uniche per il Set Beta (NVIDIA RTX 4060 & SDXL-Turbo) — 100% COMPLETATA:**
  - **Esecuzione Batch Conclusa con Successo:** Generati e salvati con successo su GPU NVIDIA GeForce RTX 4060 locale **290 file univoci su 290** in `assets/cards/beta_<slug>.jpg` (tempo medio ~7.5s a carta, risoluzione 512x512, qualità 90).
  - **Manifest dei Prompt Artistici Dedicati (`scratch/beta_prompts_manifest.json`):**
    - 290 prompt unici, dettagliati e contestualizzati per ciascuna delle 290 carte del Set Beta (Ceneri: 38, Ferro: 38, Forgia: 38, Marea: 38, Silenzio: 38, Neutral: 100).
    - Prompt calibrati nello stile artistico ufficiale *"masterwork dark fantasy oil painting"*, con illuminazione volumetrica drammatica, fedeltà al tipo di carta (miniature, altari, magie, colossi) e al worldbuilding delle 5 fazioni.
  - **Mapping & Sincronizzazione Universale:**
    - Aggiornato `cards_beta.js` con il campo esplicito `art: "assets/cards/beta_<slug>.jpg"` su tutte le 290 carte.
    - Sincronizzato `CARD_ART_MAP` sia in `index.html` che in `crownfall.html` con tutte le 290 carte (sia per nome che per slug), garantendo che ogni carta carichi direttamente il proprio artwork dedicato.
    - Rigenerato `src/data/cardsData.js` tramite `node build_cards.cjs`.
    - Parità byte-for-byte verificata e confermata al 100% con `node scratch/verify_parity_syntax.js`.
- **⚡ Risoluzione Definitiva Persistenza Calendario Ricompense Giornaliere (7-Day Streak):**
  - **Diagnosi Tecnica del Guasto:** Il riscatto giornaliero non persisteva al riavvio/hard refresh perché:
    1. In `saveCloudState()`, il payload inviato a Supabase `profiles.collection` ometteva `_dailyLogin`, provocando la perdita dello stato sul Cloud.
    2. Al riavvio della pagina in `sbClient.auth.getSession()` e `handleAuthSubmit()`, `stateData` non ripristinava `dailyLogin`, resettando `userState.dailyLogin` al default vuoto `{ streak: 1, lastClaimDate: null }`.
    3. Mancava una persistenza su chiave dedicata `localStorage` atomica resistente a cancellazioni parziali o ritardi Cloud.
  - **Architettura a Tripla Ridondanza Implementata:**
    - Introdotta la suite unificata `getDailyLoginProgress()` che calcola matematicamente `isClaimedToday`, `claimedCount` e `nextDayToClaim` (1..7).
    - In `saveCloudState()`: sincronizzato `_dailyLogin`, `_tacticalPuzzles` e `_starterPackClaimed` sia dentro `profiles.collection` (Supabase DB) sia su chiavi dedicate `crownfall_daily_login_<userId>` e `crownfall_daily_login_global`.
    - In `normalizeUserState()`, `auth.getSession()` e `signInWithPassword`: ripristino robusto da Cloud DB con fallback di salvataggio locale e chiave dedicata, garantendo che lo stato odierno (`✓ Riscattato`) e l'avanzamento al giorno successivo siano memorizzati in modo permanente e inalterabile anche dopo bypass della cache o ricaricamenti.
    - Aggiornata la UI del modal e della Home card: se già riscattato oggi mostra chiaramente `✓ GIÀ RISCATTATO PER OGGI (Torna Domani per Giorno X)` e badge `✓ RISCATTATO`.
- **1. Header Home 'CROWNFALL — La caduta del monolite':**
  - Rimosso definitivamente l'orrendo box con testo troncato *"Entra sul campo di battaglia di Veridia"* e rimosso il sottotitolo *"Lo Skirmish Tattico di Miniature..."*.
  - Implementata la nuova testata monumentale con la corona gotica vuota dorata in filigrana semitrasparente posta maestosamente dietro al titolo `CROWNFALL`.
  - Inserito il nuovo payoff ufficiale bilingue: `La caduta del monolite` (in EN: `The Fall of the Monolith`), con font Cinzel e rilievo dark fantasy.
  - Riorganizzati i pulsanti di avvio rapido (`BATTAGLIA RAPIDA VS IA`, `LOBBY MULTIPLAYER`, `ACCADEMIA TATTICA`) in una fascia orizzontale trasparente con effetto glassmorphism pulita e priva di bordi tagliati.
- **2. Opera d'Arte di Sfondo Dark Fantasy (Il Monolito Spezzato di Veridia):**
  - Generata ed integrata l'illustrazione panoramica [assets/bg_monolith_fall.jpg](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/assets/bg_monolith_fall.jpg) raffigurante il Monolito primordiale di ossidiana spezzato al centro dell'orizzonte, circondato da crepe di luce cosmica dorata e violetta, nebbia tellurica e l'antica scacchiera a 64 zolle di pietra in rovina.
  - Applicato a livello di `body` con velatura dark sfumata e trasparenza integrata su `pane-home`, conferendo all'intera schermata un'atmosfera epica e immersiva coerente con il worldbuilding.
- **3. Imprese del Condottiero Ripartite su 2 Colonne (2 per Riga):**
  - Riconfigurato `.hqw-grid` con `grid-template-columns: repeat(2, 1fr) !important`, eliminando il difetto della disposizione 3 e 1 a capo.
  - Le 4 imprese giornaliere attive formano ora una matrice 2x2 perfettamente simmetrica, pulita e bilanciata su desktop e tablet (con fallback responsive a colonna singola su mobile).
- **4. Simulazione Giornaliera & Fix Wrapping Font:**
  - Rinominato *"Enigma Tattico"* in **"Simulazione Giornaliera"** su card di engagement della home, modal, pulsanti e log di combattimento.
  - Risolti i problemi di wrapping e overflow del testo: applicato `white-space: nowrap` e `text-overflow: ellipsis` al titolo dello scenario e ai badge, garantendo che nessun testo strabordi o vada a capo deformando la card.
- **0. Risoluzione Blocco Hosting InfinityFree (Superamento Limite File 1MB):**
  - **Diagnosi Tecnica del Guasto:** InfinityFree (piattaforma iFastNet) impone un limite hardware/filesystem invalicabile di **1 MB (1.048.576 byte)** per ciascun file HTML, PHP e JS. File eccedenti tale soglia vengono automaticamente rifiutati o rimossi dal filesystem, provocando un errore 404 e l'attivazione della pagina di benvenuto di default (`index2.html`). Avendo `index.html` e `crownfall.html` raggiunto la dimensione di **1.248.302 byte (~1.25 MB)**, il server cancellava il file all'upload FTP, impedendo l'avvio del gioco.
  - **Modularizzazione Architetturale Sotto 1MB:**
    - Estratto l'intero blocco di stile CSS in [crownfall.css](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/crownfall.css) (253 KB).
    - Estratto il motore audio procedurale live in [crownfall_audio.js](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/crownfall_audio.js) (80 KB).
    - Dimensione finale di `index.html` e `crownfall.html`: **914.708 byte (893 KB)**, con oltre 133 KB di margine di sicurezza rispetto al limite di 1 MB.
    - Generato [.htaccess](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/.htaccess) con priorità `DirectoryIndex index.html index2.html`, forzatura automatica HTTPS permanente e MIME-types espliciti.
    - Generato [index2.html](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/index2.html) con meta-redirect immediato su `index.html` per sovrascrivere definitivamente la landing page predefinita dell'hosting.
    - Parità byte-for-byte al 100% e validità sintattica verificate con successo tramite `verify_parity_syntax.js`.
- **1. Header Home Regale con Corona Vuota & Duel Badge:**
  - Risolto il difetto del box isolato: eliminato l'orrendo rettangolo vuoto evidenziato nello screenshot dell'utente.
  - Implementato nel `.home-header` il nuovo stemma monumentale:
    - Simbolo della **corona gotica vuota filigranata** (`.crown-symbol-empty`, SVG dorato con bagliore tellurico in trasparenza dietro al logo).
    - Badge regale rifinito `.home-duel-badge`: `IL DUELLO DELLA CORONA` (in EN: `THE DUEL FOR THE CROWN`) posizionato con eleganza direttamente **affianco al titolo CROWNFALL**.
    - Nel banner Hero sottostante, `.hh-title` visualizza ora coerentemente: *"Entra sul Campo di Battaglia di Veridia"* (in EN: *"Enter the Battlefield of Veridia"*), eliminando qualsiasi testo troncato o ridondante.
- **2. Suite Didattica 7 Enigmi Tattici dell'Accademia (Zero Spoiler, Rotazione Giornaliera):**
  - Risolto il problema del puzzle troppo banale e con la soluzione scritta nella descrizione:
    - Rimosso qualsiasi spoiler dalla descrizione (`solutionTip` non viene mostrato).
    - Creata una vera **Accademia Tattica con 7 Lezioni Didattiche Tutorial** che insegnano le meccaniche avanzate del gioco:
      1. *Lezione 1 — Accademia: L'Accerchiamento (Flanking)*: insegna la manovra a tenaglia con 2 truppe adiacenti per +2 danni.
      2. *Lezione 2 — Accademia: Impatto Tellurico & Urto*: insegna la fisica di proiezione contro ostacoli per danni da collisione.
      3. *Lezione 3 — Accademia: Il Balzo della Cavalleria*: insegna il movimento a 'L' che scavalca barricate e pedine nemiche.
      4. *Lezione 4 — Accademia: Allungo & Difesa Sicura*: insegna l'attacco lineare a 2 caselle senza subire contrattacco.
      5. *Lezione 5 — Accademia: Il Tributo del Sangue*: insegna il sacrificio calcolato per generare Sangue e sbloccare il Rito Supremo.
      6. *Lezione 6 — Accademia: Sfondamento degli Altari*: insegna il collasso tellurico generato dall'abbattimento degli Altari nemici.
      7. *Lezione 7 — Accademia: La Distorsione Spaziale*: insegna la manipolazione delle coordinate per attirare il comandante nemico nel fuoco incrociato.
    - Ciascun puzzle include il box teorico: `📖 Dottrina dell'Accademia: ...` con la spiegazione formale della regola.
    - Rotazione deterministica giornaliera basata sul giorno della settimana (`pIdx = (new Date().getDay()) % TACTICAL_PUZZLES.length`).
    - Gestione fine turno: se il giocatore conclude il turno senza aver eliminato il Comandante nemico, scatta `handlePuzzleFailed()` che notifica il fallimento e permette di riprovare immediatamente la sequenza.
- **3. Flavour Text 100% Unici su Tutto il Database (580 Carte):**
  - Risolto il problema dei testi duplicati negli altari:
    - Riscritto individualmente il flavour text di CIASCUNO dei 67 Altari di Alpha e Beta, assegnando a ciascuno una storia specifica e dark fantasy sul Monolito, granito, catacombe, fiamme o maree.
    - Diversificati tutti i flavour text delle carte del Set Alpha e Set Beta: **580 carte con 580 testi di lore unici al 100%** (zero duplicati garantiti).
    - Sincronizzato [cards_alpha.js](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/cards_alpha.js), [cards_beta.js](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/cards_beta.js), [cards_i18n.js](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/cards_i18n.js) e rigenerato [src/data/cardsData.js](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/src/data/cardsData.js).
- **4. Assegnazione Artworks Diversificati per il Set Beta (290/290 Carte):**
  - Risolto il problema delle carte tutte uguali in Set Beta:
    - Generati e integrati nuovi colossi e unità d'élite del Set Beta:
      - 🐘 **Mastodonte d'Acciaio** (`assets/cards/mastodonte_d_acciaio.jpg`)
      - 🧟 **Abominio Putrescente** (`assets/cards/abominio_putrescente.jpg`)
      - 🌀 **Singolarità Stabile** (`assets/cards/singolarita_stabile.jpg`)
      - ⚖️ **Inquisitore della Decima** (`assets/cards/inquisitore_della_decima.jpg`)
      - 🌋 **Golia della Fornace** (`assets/cards/golia_della_fornace.jpg`)
    - Oltre ai 5 Comandanti Beta (Garek, Morbida, Kaelen, Justiciar Kael, Ignis), a Golia di Ossidiana e Verme Behemoth.
    - Mappate esplicitamente in `CARD_ART_MAP` tutte le 290 carte del Set Beta collegandole al catalogo di oltre 325 illustrazioni uniche divise per archetipo (fanti, arcieri, cavalleria, maghi, colossi, altari, spettri, automi, mostri).
    - Nessuna carta del Set Beta ricade più sul fallback generico di fazione.

---

### Milestone Precedenti
- **Starter Commander One-Time Claim & Persistenza Cloud:**
  - Risolto il popup continuo ad ogni riavvio: memorizzazione stabile su Cloud Supabase e in `localStorage`.
- **Starter Base Pool Bilanciato (Set 0 Monolito):**
  - 20 carte Neutre del Monolito garantite in 4x per tutti, con 270 carte Alpha e 290 Beta collezionabili.
- **Deckbuilder Riorganizzato Tripartito:**
  - Miniature, Altari, Magie con barre di ripartizione visiva e filtri Set 0, Alpha, Beta.
- **Regola 5 AGENTS.md (Working Tree & GitHub Desktop Puliti):**
  - Mantenimento perenne di `nothing to commit, working tree clean`.

---

## 2. INTEGRITÀ E SINCRONIZZAZIONE CODICE
- **Parità Byte-for-Byte:** `index.html` e `crownfall.html` sono **100% identici byte per byte**.
- **Validazione Sintassi JS:** 0 errori, passata al 100% (`node scratch/verify_parity_syntax.js`).
- **Database & Connettori:** PostgreSQL 17 gestito tramite Supabase con sincronizzazione cloud e fallback offline.
