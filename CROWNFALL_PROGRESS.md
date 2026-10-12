# CROWNFALL — STATO DI AVANZAMENTO & GUIDA RIPRESA (HANDOVER)

> **File di memoria e tracciamento dello stato del progetto per Antigravity / AI Agent / Sviluppatore.**  
> *Ultimo aggiornamento:* 2026-10-12 12:45 (ora locale)

---

## 1. OBIETTIVI E RICHIESTE UTENTE COMPLETATI

### 🔥 Sessione Corrente (Ottobre 2026 - Milestone Flavour Text, Artworks Beta & Core Fixes)
- **Generazione e Integrazione Artwork Set Beta (5 Comandanti + Colossi Mitici):**
  - **Garek (`assets/cards/garek.jpg`):** Cavaliere d'acciaio del Bastione di Ferro in corazza d'ossidiana con elmo cornuto, scudo a torre e stendardi di trincea.
  - **Morbida (`assets/cards/morbida.jpg`):** Tessitrice di Cimiteri delle Ceneri in abiti di seta funebre, circondata da anime verdi, vermi spettrali e fiamme di mausoleo.
  - **Kaelen (`assets/cards/kaelen.jpg`):** Stregone oceanico della Marea che manipola un vortice cosmico-gravitazionale sollevando macerie e onde starlit.
  - **Justiciar Kael (`assets/cards/justiciar_kael.jpg`):** Magistrato della Legge del Silenzio in armatura cerimoniale d'alabastro e oro, benda di giustizia, spada dell'esecuzione e pergamena runica di giudizio.
  - **Ignis (`assets/cards/ignis.jpg`):** Piromante delle scorie della Forgia di Vulkan con armatura bronzea rivettata, sfiati di magma e colossale martello d'incudine gocciolante metallo fuso.
  - **Golia di Ossidiana (`assets/cards/golia_di_ossidiana.jpg`):** Titano mitico del Bastione di Ferro con crepe dorate che devasta i bastioni nemici.
  - **Verme Behemoth (`assets/cards/verme_behemoth.jpg`):** Mostruosità cimiteriale mitica delle Ceneri che squarcia il pavimento della cripta con anelli concentrici di zanne d'osso.
  - **Registrazione Mappa Grafica:** Registrati in `CARD_ART_MAP` sia per ID che per Nome in `index.html` e `crownfall.html`. Motore di fallback semantico `getCardArtUrl` garantisce artwork coerenti per il 100% del catalogo.
- **Risoluzione Popup Starter Commander Free (One-Time Claim):**
  - Risolto il difetto che costringeva a riselezionare il Comandante starter ad ogni refresh/login.
  - Aggiunta la persistenza `starterPackClaimed: true` nel payload Cloud Supabase (`savePayload`), in `normalizeUserState` e memorizzato il flag permanente in `localStorage.setItem('crownfall_starter_claimed', 'true')`.
  - Dopo il primo riscatto, la selezione non viene mai più riproposta.
- **Persistenza Ricompense Giornaliere (Daily Login):**
  - Integrata la sincronizzazione di `dailyLogin` e `streak` nel salvataggio cloud Supabase e in `normalizeUserState`.
- **Risoluzione Caricamento Board "Sfida del Giorno" / Enigma Tattico:**
  - Risolto il bug per cui la scacchiera dell'enigma non caricava i pezzi:
    - `startDailyTacticalPuzzle()` ora invoca esplicitamente `createBoard()`, generando le 64 caselle `.square` nel DOM.
    - Assegnato `myRole: 'p1'` in `battleState` per permettere l'interazione del giocatore con le pedine e la mano.
    - Sostituite le carte fittizie della mano con ID di carte reali esistenti in `CARDS_DB` (`Carica Sfondante`, `Picchiere della Guardia`, `Spaccatura Terrestre`).
- **Flavour Text Narrativi Integrati per il 100% del Catalogo:**
  - **Set Alpha (290 carte):** 290/290 carte con testo di colore e lore dark fantasy gotico in `cards_alpha.js`.
  - **Set Beta (290 carte):** 290/290 carte con testo di colore in `cards_beta.js`.
  - **Traduzioni Bilingue:** Tutte le voci sincronizzate e tradotte in inglese in `cards_i18n.js`.
  - **Sincronizzazione React Module:** Eseguito `build_cards.cjs` per rigenerare `src/data/cardsData.js`.
  - **Interfaccia Gothic Relic:** Hover card e Deckbuilder mostrano i flavour text con tipografia *Crimson Pro*, bordo cremisi ed estratti narrativi bilingue tramite `getCardDisplayFlavor()`.
- **Rimozione Banner Versione da Screenshot Utente:**
  - Rimosso il tag `<div class="hh-tag">⚡ SKIRMISH TATTICO DARK FANTASY</div>` e la dicitura `VERSIONE 4.7 • LEGA STANDARD` dall'Hero Banner della Home in `index.html` e `crownfall.html`.
- **Pulizia Working Tree per GitHub Desktop & Regola 5 AGENTS.md:**
  - Creato `.gitignore` per escludere file temporanei e file di log.
  - Aggiunta in `AGENTS.md` la **Regola 5 (Working Tree & GitHub Desktop Svuotato)** che impone di mantenere sempre `git status` pulito a zero modifiche pendenti.

---

### Milestone Precedenti
- **Starter Base Pool Bilanciato (Set 0 Monolito):**
  - Risolta la discrepanza della collezione: 20 carte Neutre base del Monolito garantite in 4x (80 carte iniziali per comporre mazzi funzionanti per ogni Comandante), mentre le 270 carte Alpha e 290 carte Beta sono collezionabili e bloccate all'inizio.
- **Bilanciamento Dinamico Skirmish 50% Winrate:**
  - Simulatore headless da 1.000 battaglie con winrate P1/P2 al 50.1% / 49.9%.
- **Deckbuilder Riorganizzato Tripartito:**
  - Suddivisione visiva e logica in Miniature, Altari e Sortilegi con ordinamento crescente per costo Mana e barra segmentata proporzionale.
- **Combattimenti Dinamici "Effetto WOW":**
  - Floating Combat Text cinematico, animazione Slash FX a fendente luminoso, scossa dello schermo (Screen Shake), tenaglia Flanking con pulsazione visiva, aurea del Rito Supremo.
- **Plancia Dinamica e Terreni Tattici:**
  - Cimiteri con lapidi gotiche di Morbida, Voragini abissali, Vortici gravitazionali, Pozze di Magma e Suolo Consacrato.

---

## 2. INTEGRITÀ E SINCRONIZZAZIONE CODICE
- **Parità Byte-for-Byte:** `index.html` e `crownfall.html` sono **100% identici byte per byte**.
- **Validazione Sintassi JS:** 0 errori, passata al 100% (`node scratch/verify_parity_syntax.js`).
- **Database & Connettori:** PostgreSQL 17 gestito tramite Supabase con sincronizzazione cloud di profili, mazzi, collezione, chiavi alpha e fallback offline su localStorage.

---

## 3. CHECKLIST PER LA CONTINUITÀ / PROSSIMI PASSI
In caso di esaurimento token o interruzione sessione, il prossimo agente/sviluppatore deve:
1. Verificare lo stato del repository con `git status` (deve essere `working tree clean`).
2. Eseguire sempre `node scratch/verify_parity_syntax.js` prima di qualsiasi commit.
3. Se si aggiungono nuove carte o illustrazioni, registrarle in `CARD_ART_MAP` sia su `index.html` che su `crownfall.html`.
4. Mantenere sincronizzati i file `cards_alpha.js`, `cards_beta.js`, `cards_i18n.js` ed eseguire `node build_cards.cjs`.
5. Creare la relativa Issue GitHub su `Feirbran/Crownfall` dopo ogni push.
