# 🏗️ 06. Scelte Architetturali ed Evoluzione Infrastrutturale

Questo documento delinea la roadmap per l'evoluzione architetturale e infrastrutturale di **Crownfall**. Definisce il piano di **modularizzazione del monolite**, la transizione da P2P a **Server Autorevole**, il design del layer dati e persistenza (PostgreSQL/Supabase) e la pipeline per collegare il motore digitale alla futura **versione fisica da tavolo (Tabletop Skirmish)**.

---

## 1. Strategia di Modularizzazione del Monolite

Per trasformare il monolite da ~14.400 righe in un'architettura manutenibile e scalabile, si raccomanda l'adozione di un **Monorepo (pnpm workspaces o npm workspaces)** suddiviso nei seguenti package:

```
Crownfall/
├── packages/
│   ├── core/                  # @crownfall/core: Motore logico headless puro (TypeScript)
│   │   ├── src/rules/         # Vettori, combattimento, keyword, riti
│   │   ├── src/state/         # Macchina a stati Fasi/Turni, clamp mana
│   │   └── src/database/      # Schemi carte, validatore 4x, cataloghi Set α & β
│   │
│   ├── net/                   # @crownfall/net: Layer di rete e protocollo pacchetti
│   │   ├── src/transports/    # Adapter: WebRTC, WebSocket, BroadcastChannel
│   │   └── src/protocol/      # Serializzazione, monotonic seqId, checksum
│   │
│   ├── audio/                 # @crownfall/audio: Sintetizzatore Web Audio procedurale
│   │   └── src/synths/        # Modulatori ADSR, filtri biquad, generatori rumore
│   │
│   ├── ai/                    # @crownfall/ai: Bot tattico e simulatore headless
│   │   └── src/evaluator/     # Euristica di campo, minimax, calcolo minacce
│   │
│   └── client/                # @crownfall/client: Layer di presentazione (UI)
│       ├── src/components/    # HUD, Scacchiera, Deckbuilder, Shop, Modali
│       └── src/renderer/      # Adapter grafico (DOM attuale o Three.js/PixiJS)
```

---

## 2. Transizione da Multiplayer P2P a Server Autorevole

Attualmente, l'architettura P2P diretta è stata ottimale per l'avvio della fase Alpha a costo zero. Tuttavia, per supportare un'esperienza competitiva e priva di cheater, è necessaria la migrazione verso un **Server Autorevole basato su State Deltas**:

```mermaid
sequenceDiagram
    autonumber
    actor C1 as Client Giocatore 1
    participant Srv as Server Autorevole (Node/Colyseus)
    actor C2 as Client Giocatore 2

    Note over Srv: Il server mantiene in memoria l'UNICA copia vera di battleState
    C1->>Srv: Invia Intento: REQUEST_ATTACK { from: 10, to: 18 }
    
    critical Validazione Server
        Srv->>Srv: Verifica turno corrente == C1
        Srv->>Srv: Verifica raggio, azioni residue e bersaglio valido
        Srv->>Srv: Calcola Flanking, Armatura e Contrattacco
        Srv->>Srv: Aggiorna lo stato autorevole interno
    end

    Srv-->>C1: Notifica Delta: STATE_UPDATE { event: "ATTACK_RESOLVED", diff: {...} }
    Srv-->>C2: Notifica Delta: STATE_UPDATE { event: "ATTACK_RESOLVED", diff: {...} }

    Note over C1,C2: I client si limitano a renderizzare l'esito calcolato dal server
```

### Vantaggi Determinanti del Server Autorevole:
1. **Protezione Assoluta delle Carte Private (Nebbia di Guerra)**:
   - Nel modello attuale, l'Host conosce l'intero mazzo dell'Ospite sin dall'inizio.
   - Con il server autorevole, al Client viene inviato solo l'identificativo delle carte che ha *in mano*; il mazzo rimane un array protetto sul server, eliminando qualsiasi cheat di ispezione memoria.
2. **Eliminazione Radicale della Desincronizzazione**:
   - I client non eseguono calcoli locali discordanti: ricevono direttamente lo stato serializzato dal server.
   - In caso di riconnessione dopo un calo di rete, il client scarica l'ultimo snapshot valido ripristinando istantaneamente la partita.
3. **Classifiche Competitive & Matchmaking ELO**:
   - Gestione centralizzata di code di matchmaking basate su abilità e rating ELO, impossibile da gestire in P2P puro non controllato.

---

## 3. Schema Dati e Persistenza Cloud (PostgreSQL / Supabase)

L'infrastruttura backend sfrutterà PostgreSQL e le Row Level Security (RLS) di Supabase:

```mermaid
erDiagram
    USERS ||--o{ DECKS : possiede
    USERS ||--o{ COLLECTION : possiede
    USERS ||--o{ MATCH_HISTORY : gioca
    MATCH_HISTORY ||--o{ MATCH_REPLAYS : registra

    USERS {
        uuid id PK
        string username
        int gold
        string[] unlocked_commanders
        int elo_rating
        timestamp created_at
    }

    DECKS {
        uuid id PK
        uuid user_id FK
        string name
        string commander_id
        jsonb cards_array
        boolean is_active
    }

    COLLECTION {
        uuid user_id FK
        string card_id
        int copies_owned
    }

    MATCH_HISTORY {
        uuid id PK
        uuid p1_id FK
        uuid p2_id FK
        uuid winner_id FK
        string game_mode
        int duration_seconds
        timestamp ended_at
    }

    MATCH_REPLAYS {
        uuid match_id FK
        int action_seq PK
        string player_role
        string action_type
        jsonb payload
    }
```

---

## 4. Pipeline Digitale per il Gioco da Tavolo Fisico (Tabletop Pipeline)

La visione primaria di Crownfall è quella di diventare un **gioco da tavolo skirmish con miniature fisiche**. L'architettura del software deve quindi fungere da *Single Source of Truth* per la produzione materiale:

```mermaid
flowchart TD
    DB[Database Master Carte & Comandanti<br>cards_alpha.js / cards_beta.js] --> Script[Export Pipeline Node.js]
    
    Script --> AppDigital[Client Web / Game Engine]
    Script --> TTS[Tabletop Simulator Mod (JSON)]
    Script --> Print[Fogli di Stampa CMYK (PDF / Tarot Size)]
    Script --> Rules[Regolamento Cartaceo (Markdown Sync)]

    TTS --> Playtest[Playtest Globale della Community]
    Print --> Prototipi[Stampa Prototipi Fisici & Miniature]
```

1. **Esportazione per Tabletop Simulator (TTS)**:
   - Script che converte l'elenco delle carte in sprite sheet ad alta risoluzione e file `.json` per il simulatore Steam Tabletop Simulator, permettendo alla community di testare le carte con dadi e modelli fisici prima della stampa.
2. **Generazione Automatica di Fogli di Stampa (Print & Play)**:
   - Script che legge i valori numerici (`cost`, `att`, `pv`, `gittata`), le icone e i testi narrativi (*lore*) formattandoli su template tipografici standardizzati a 300 DPI (formato Tarocco 70×120 mm).
3. **Sincronizzazione Dinamica del Regolamento**:
   - I testi delle keyword (`KEYWORD_REMINDERS_MAP`) e le descrizioni dei Riti vengono generati automaticamente all'interno del manuale d'istruzioni cartaceo, garantendo che non vi sia mai discrepanza tra il codice del videogioco e il regolamento del gioco fisico.
