# 🏛️ 01. Architettura e Infrastruttura Attuale

Questo documento analizza lo stato implementativo e infrastrutturale dell'applicazione **Crownfall**, descrivendo l'organizzazione del codice, la gestione dello stato in memoria e su storage, lo stack di networking ibrido, il motore audio sintetico procedurale e il layer di rendering basato su DOM.

---

## 1. Struttura dei File e Anatomia del Repository

L'intero progetto è attualmente strutturato attorno a un'architettura **Monolitica Single-Page Application (SPA)** senza pipeline di compilazione obbligatoria per l'esecuzione runtime:

```
Crownfall/
├── index.html                 # Applicazione SPA completa (~14.380 righe: HTML, CSS, JavaScript)
├── crownfall.html             # Mirror identico al 100% (byte-parity per backup e deploy ridondante)
├── cards_alpha.js             # Database Set α (290 carte uniche, comandanti e archetipi)
├── cards_beta.js              # Database Set β (270 carte uniche, comandanti ed espansioni)
├── build_cards.cjs            # Script Node.js di compilazione, validazione e sync database
├── scratch/                   # Test suite headless, script diagnostici e benchmark
│   ├── verify_all_card_rules.js # Suite di verifica regole di combattimento e carte
│   ├── test_rules_engine.js     # Test di regressione isolati sul motore logico
│   └── test_ai_match.js         # Simulatore headless di partite AI vs AI
├── docs/                      # Compendio documentale tecnico e architetturale
└── README.md                  # Presentazione del progetto, regole e lore di Veridia
```

### Il Modello SPA a File Singolo
- **Nessuna dipendenza npm a runtime**: Il gioco viene servito come file statico tramite GitHub Pages o qualsiasi server web statico HTTP (`http-server`, Nginx, Apache).
- **Librerie esterne caricate via CDN gratuita**:
  - `Supabase JS v2` (`https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`): Gestione Auth, Database Postgres e WebSocket Realtime Presence.
  - `PeerJS v1.5.2` (`https://unpkg.com/peerjs@1.5.2/dist/peerjs.min.js`): Wrapper di alto livello per WebRTC DataChannels P2P.
  - `Google Fonts` (Cinzel, Cinzel Decorative, Crimson Pro, Inter).

---

## 2. Gestione dello Stato di Runtime

L'architettura dello stato è suddivisa nettamente in due entità distinte: lo **Stato Utente Persistente (`userState`)** e lo **Stato di Battaglia in Memoria (`battleState`)**.

### 2.1. Stato Utente (`userState`)

Rappresenta il profilo del giocatore, l'economia di gioco e la collezione di carte:

```javascript
let userState = {
  gold: 50,                                      // Valuta per acquisto bustine nello Shop
  unlockedCommanders: ['valeria', 'garek', ...], // Array dei Comandanti sbloccati (10 totali)
  collection: {},                                // Dizionario { [cardId]: count }
  decks: {
    'Mazzo Base': { commanderId: 'valeria', cards: [...] }
  },
  activeDeckName: 'Mazzo Base',
  matchesPlayed: 0,                              // Totale partite giocate
  matchesWon: 0,                                 // Totale vittorie
  matchesLost: 0,                                // Totale sconfitte
  matchHistory: [                                // Cronologia completa metadati e log per partita
    {
      id: "cf_match_123...",
      timestamp: "2026-10-07T15:45:00Z",
      formattedDate: "07/10/2026, 15:45",
      mode: "ai" | "p2p",
      isWinner: true | false,
      endReason: "commander_slain" | "surrendered" | "opponent_surrendered",
      playerRole: "p1" | "p2",
      playerCommander: "valeria",
      playerCommanderName: "Valeria del Bastione",
      opponentCommander: "malakor",
      opponentCommanderName: "Malakor del Rogo",
      opponentName: "IA Avversaria" | "Username",
      turnCount: 4,
      actionsPerTurn: [2, 3, 2, 1],              // Azioni eseguite per ciascun turno (array)
      cardsPlayed: {
        totalCount: 3,
        list: [{ id, name, type, cost, turn }, ...],
        summary: { "Fante Corazzato": 2, "Marcia Forzata": 1 }
      },
      logs: ["...", "..."]                       // Transcript completo di tutti i log della partita
    }
  ]
};
```

#### Persistenza a Doppio Livello:
1. **Locale (`localStorage`)**: Chiave `crownfall_active_save` / `crownfall_user_profile`. Salva istantaneamente l'intero stato inclusa la cronologia e le statistiche per utenti Offline e Guest.
2. **Cloud Sync (Supabase)**: Quando l'utente effettua il login (`supabase.auth`), il client sincronizza `userState` con PostgreSQL, archiviando `_matchStats` (partite, vittorie, sconfitte e cronologia) all'interno del payload profilo/collezione JSONB.

#### 2.1.1. Controllo Accessi Admin & Ispezione Multi-Account (Solo Admin)
La visualizzazione della cronologia completa, delle azioni per turno e dei log integrali di gioco è protetta e **riservata esclusivamente agli account con ruolo Amministratore**:
- **Verifica Ruolo (`isCurrentAccountAdmin`)**: L'accesso è consentito solo se l'utente possiede il flag `is_admin` nel profilo, email/username admin autorizzati, o se ha superato l'autenticazione tramite chiave di sicurezza admin (`crownfall2026`).
- **Pannello Ispettore Multi-Utente (`#modal-match-history`)**:
  - Gli amministratori dispongono di un selettore account per visualizzare e filtrare i dati di qualsiasi giocatore registrato sul Cloud Supabase o salvato in locale.
  - Permette di esaminare per ciascun utente: vittorie/sconfitte, turni, azioni per turno (`actionsPerTurn`), carte giocate e l'intero transcript cronologico dei log.
  - Funzione di **Export JSON (`exportSelectedUserJson`)** per esportare i metadati e i log in formato file JSON.

---

### 2.2. Stato di Battaglia (`battleState`)

È un oggetto **singleton effimero** creato all'inizio di ogni match (`startBattle` o `startBattleP2P`) e distrutto alla chiusura della schermata di gioco:

```mermaid
classDiagram
    class BattleState {
      +Boolean isP2P
      +String myRole ("p1" | "p2")
      +String turn ("p1" | "p2")
      +Number turnPhase (1, 2, 3)
      +String phase ("placement" | "active" | "ended")
      +Number round
      +Array~64~ grid
      +Number selectedSquare
      +Number selectedHandIndex
      +Object kaelenRiteState
      +Boolean isGameOver
      +PlayerState p1
      +PlayerState p2
    }

    class PlayerState {
      +String name
      +Object commander
      +Number hp
      +Number mana
      +Number maxMana
      +Number blood
      +Number actions (AP)
      +Boolean altarDeployedThisTurn
      +Boolean riteUsedThisTurn
      +Array~String~ deck
      +Array~String~ hand
      +Array~String~ graveyard
    }

    class GridPiece {
      +String owner ("p1" | "p2" | "neutral")
      +String type ("commander" | "unit" | "altar" | "wall")
      +String cardId
      +String name
      +Number hp
      +Number att
      +Number range
      +String move ("ortho" | "diag" | "omni" | "knight" | "none")
      +Boolean exhausted
      +Number armor
      +Boolean hasTotalShield
    }

    BattleState *-- PlayerState : p1, p2
    BattleState *-- GridPiece : grid[0..63]
```

#### Anatomia della Griglia 8×8:
La scacchiera è serializzata come un array monodimensionale piatto di **64 elementi** (da indice `0` a `63`):
- Indici `0..7`: Prima riga (Zona di schieramento e linea difensiva di P1).
- Indici `56..63`: Ottava riga (Zona di schieramento e linea difensiva di P2 / IA).
- Conversione spaziale bidimensionale:
  $$\text{riga} = \lfloor \text{idx} / 8 \rfloor, \quad \text{colonna} = \text{idx} \pmod 8$$
- Le caselle vuote contengono il valore primitivo `null`.

---

## 3. Infrastruttura di Networking Ibrida (P2P + Cloud Relay)

Per garantire partite multiplayer senza costi di infrastruttura server dedicata, Crownfall utilizza un'architettura **P2P Ibrida a Tripla Ridondanza**:

```mermaid
sequenceDiagram
    autonumber
    actor Host as P1 (Host)
    participant BC as BroadcastChannel (Local)
    participant PeerJS as WebRTC (P2P Diretto)
    participant SBRT as Supabase Realtime (Cloud WebSocket)
    actor Guest as P2 (Guest)

    Note over Host,Guest: Handshake Iniziale & Scambio Mazzi
    Host->>SBRT: Crea stanza & ascolta su 'crownfall_room_CODE'
    Guest->>SBRT: Iscrizione & invia HELLO_JOIN (deck P2)
    Host-->>Guest: Riceve HELLO_JOIN, genera shuffle comune e invia HELLO_HOST
    Guest-->>Host: Conferma ricezione con HELLO_ACK

    Note over Host,Guest: Fase di Gioco (Tripla Ridondanza)
    Host->>PeerJS: Invia ACTION_MOVE (via WebRTC DataChannel)
    Host->>SBRT: Invia ACTION_MOVE (via Supabase Realtime Broadcast)
    Host->>BC: Invia ACTION_MOVE (via BroadcastChannel locale)
    
    Note over Guest: Deduplicazione dei pacchetti tramite 'msgId'
    Guest->>Guest: Elabora il primo pacchetto arrivato, scarta i successivi duplicati
```

### 3.1. Canali di Trasporto

1. **WebRTC Diretto (PeerJS)**:
   - Utilizza i server STUN pubblici di Google e Cloudflare (`stun:stun.l.google.com:19302`, `stun:stun.cloudflare.com:3478`).
   - Fornisce la minima latenza possibile per le azioni di gioco.
2. **Cloud Relay (Supabase Realtime Channels)**:
   - Utilizza canali WebSocket dedicati (`crownfall_room_<CODE>`).
   - **Garantisce la connettività al 100%**: aggira automaticamente problemi di Carrier-Grade NAT (CGNAT), firewall aziendali e reti mobili dove il protocollo UDP di WebRTC fallisce la negoziazione ICE.
3. **BroadcastChannel (`crownfall_<CODE>`)**:
   - Canale nativo del browser a livello di processo.
   - Permette il testing multi-scheda istantaneo sullo stesso computer a latenza zero.

### 3.2. Deduplicazione e Idempotenza dei Pacchetti
Poiché lo stesso messaggio può percorrere simultaneamente sia il canale WebRTC sia il Cloud Relay di Supabase, ogni pacchetto di rete include un UUID univoco `msgId`:
- Il ricevitore mantiene un set circolare in memoria: `processedNetMsgIds = new Set()`.
- Se `processedNetMsgIds.has(data.msgId)` restituisce `true`, il pacchetto viene scartato istantaneamente.
- La dimensione massima del set è limitata a 250 elementi per prevenire memory leak in sessioni prolungate.

---

## 4. Motore Audio Sintetico Procedurale (Web Audio API)

Un elemento cardine dell'infrastruttura è l'assenza totale di asset audio esterni (`.mp3` o `.wav`). Tutti gli effetti sonori sono generati in tempo reale tramite la **Web Audio API**:

- **Zero overhead di banda**: 0 KB di file audio scaricati dal server.
- **Latenza di riproduzione istantanea**: nessun buffer da decodificare o attendere via rete.
- **Sintesi parametrica**:
  - `attack`: Oscillatore Sawtooth modulato rapidamente verso il basso (da 320 Hz a 60 Hz) con inviluppo esponenziale per simulare il fendente di una lama.
  - `shield`: Generatore di rumore bianco (*White Noise Buffer*) filtrato con un passa-basso Biquad + oscillatore sinusoidale risonante metallico per simulare il clangore del ferro.
  - `altar`: Onda quadra a bassa frequenza (sub-bass 45 Hz) con decadimento lungo per dare la sensazione di un blocco di granito sismico.
  - `rite`: Sweep armonico ascendente sinusoidale con modulazione di ampiezza ad anello.
  - `victory / defeat`: Arpeggio polifonico di 3 note maggiori/minori sintetizzate in cascata temporale.

```javascript
// Esempio dell'architettura di sintesi (indice riga ~7530 in index.html)
const ctx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(type) {
  if (isMuted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  // Modulazione ADSR ed esecuzione...
}
```

---

## 5. Layer di Rendering e Presentazione (DOM & CSS)

A differenza dei giochi basati su Canvas 2D (`<canvas>`) o WebGL, Crownfall implementa il rendering direttamente sul **DOM del browser**:

1. **Scacchiera Reattiva**:
   - Elemento genitore `#board` con display CSS Grid (`grid-template-columns: repeat(8, 1fr)`).
   - 64 elementi `div.square` indicizzati con l'attributo `data-index="0..63"`.
2. **Pezzi e Miniature (`.piece`)**:
   - Ogni unità in campo è un nodo DOM contenente il glifo testuale, badge PV/ATT, badge armatura e barre di stato.
3. **Feedback Visivo e Juice**:
   - **Floating Combat Text (`.fct`)**: Numeri animati flottanti (`-3 💥`, `SHIELD 🛡️`, `COUNTER!`) creati dinamicamente al momento dell'impatto con animazione CSS keyframe `float-up-fade`.
   - **Interpolazione di Movimento (`glidePiece`)**: Calcolo delle coordinate bounding box tra casella di partenza e casella di arrivo tramite `getBoundingClientRect()`, applicazione di `translate3d(dx, dy, 0)` e transizione CSS bezier cubica di 240ms.
   - **Screen Shake**: Classi CSS `.shake-light` e `.shake-heavy` applicate alla scacchiera per colpi critici o distruzione di altari.
