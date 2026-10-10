# 📚 CROWNFALL — Documentazione Tecnica & Architetturale

Benvenuto nella documentazione tecnica ufficiale di **Crownfall** (*Tactical Commander Skirmish*).

Questo compendio documentale è stato redatto per analizzare in profondità lo stato attuale del codebase, chiarire i flussi di gioco, identificare le criticità implementative, fornire una solida base per il testing e guidare le decisioni strategiche future in merito a **framework web, game engine e architettura server**.

---

## 🧭 Indice dei Documenti

La documentazione è suddivisa in 6 macro-moduli tecnici tematici:

| Documento | Titolo | Obiettivo Principale |
| :--- | :--- | :--- |
| [**01. Architettura e Infrastruttura Attuale**](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/01_architettura_e_infrastruttura_attuale.md) | Architettura & Stack Tecnologico Corrente | Mappa completa del monolite SPA, stack di rete ibrido (WebRTC + Supabase Realtime), sintesi audio procedurale, storage locale e cloud. |
| [**02. Flussi e Workflow**](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/02_flussi_e_workflow.md) | Flussi Operativi e Game Loop | Analisi dettagliata di Matchmaking, Handshake, Turn Phase Loop, Combat & Spatial Engine, Deckbuilding e Build Pipeline. |
| [**03. Dettagli Implementativi Sensibili**](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/03_dettagli_implementativi_sensibili.md) | Punti Critici, Edge Cases & Fragilità | Disamina dei rischi di desync P2P, macchine a stati asincrone, animazioni vs stato logico, penalità mana/altari e keyword complesse. |
| [**04. Aree Sensibili e Base per i Test**](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/04_aree_sensibili_e_base_per_i_test.md) | Matrice del Rischio & Test Suite Blueprint | Catalogo rigoroso dei test case (combattimento, posizionamento, inneschi, rete) e blueprint per harness di test automatici (Vitest/Node). |
| [**05. Scelte Tecniche: Framework e Game Engine**](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/05_scelte_tecniche_framework_e_game_engine.md) | Valutazione Framework Web & Game Engine | Analisi comparativa (DOM vs Canvas/WebGL vs Native): React/Svelte vs PixiJS/Phaser vs Godot 4/Unity; scorecard di migrazione e disaccoppiamento headless. |
| [**06. Scelte Architetturali ed Evoluzione Infrastrutturale**](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/06_scelte_architetturali_e_infrastrutturali.md) | Modularizzazione & Server Autorevole | Disaccoppiamento a package (`@crownfall/core`), transizione verso server autorevole con state deltas, schema database PostgreSQL e pipeline tabletop. |
| [**07. Flusso Feedback Alpha & GitHub Issues**](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/07_flusso_feedback_alpha_e_github_issues.md) | Feedback Lifecycle & Tracciamento GitHub | Flusso di telemetria, template markdown per GitHub issues, stati di lavorazione e persistenza relazionale PostgreSQL 17. |


---

## 🎯 Mappa di Contesto del Progetto

```mermaid
graph TD
    subgraph Client [Browser Client (Single-Page App)]
        UI[UI / DOM & CSS Layer]
        Engine[Tactical Engine (Grid 8x8, Rules)]
        Audio[Web Audio Procedural Synth]
        AI[Combat Heuristic AI]
        NetBridge[Networking Bridge Layer]
    end

    subgraph Network [P2P & Cloud Relay]
        PeerJS[WebRTC P2P (PeerJS / STUN)]
        SBRT[Supabase Realtime Channels]
        BC[BroadcastChannel (Tab-to-Tab)]
    end

    subgraph Cloud [Persistence & BaaS]
        SBAuth[Supabase Auth]
        SBDb[Supabase Postgres DB]
    end

    UI --> Engine
    Engine --> Audio
    Engine --> AI
    Engine <--> NetBridge
    NetBridge <--> PeerJS
    NetBridge <--> SBRT
    NetBridge <--> BC
    Client <--> SBAuth
    Client <--> SBDb
```

---

## 📖 Glossario Tecnico del Sistema

- **BattleState**: Oggetto di runtime singleton in memoria che gestisce lo stato completo della partita in corso (`grid[64]`, PV comandanti, mana, blood, azioni, mazzo, mano, cimitero).
- **UserState**: Stato persistito del profilo utente (oro, carte sbloccate, mazzi creati, comandante attivo).
- **Presidio**: Keyword difensiva. L'unità non effettua attacchi attivi nel proprio turno, ma reagisce con un valore di contrattacco prestabilito (o fisso a 2 ATT) se ingaggiata in mischia.
- **Flanking (Aggiramento)**: Bonus tattico di posizionamento (+2 danni diretti) che si attiva se il bersaglio è adiacente ad almeno un'altra unità alleata oltre all'attaccante.
- **Slancio**: Annulla la "debolezza da evocazione", consentendo a un'unità di muoversi e attaccare nel turno stesso in cui viene schierata.
- **Altar Economy**: Strutture consacrate sulla scacchiera che definiscono il massimale di Mana (da 1 a 4). La distruzione di un altare riduce permanentemente il cap di Mana del proprietario e alimenta la riserva di Sangue nemica.
- **Weapon Rite (Rito d'Armi)**: Abilità suprema del Comandante attivabile spendendo Sangue (generalmente 7-8 🩸) accumulato tramite la caduta di pezzi in combattimento.
- **Hybrid Relay**: Meccanismo a tripla ridondanza per il multiplayer: prioritario WebRTC P2P diretto (bassa latenza), fallback Cloud Relay via Supabase Realtime WebSocket (garantito attraverso NAT/firewall) e BroadcastChannel locale (sviluppo/test multi-tab).

---

## 🛠️ Come Utilizzare Questa Documentazione

1. **Per capire come funziona il codice attuale:** Consulta [01_architettura_e_infrastruttura_attuale.md](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/01_architettura_e_infrastruttura_attuale.md) e [02_flussi_e_workflow.md](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/02_flussi_e_workflow.md).
2. **Prima di toccare o refattorizzare la logica di combattimento/rete:** Leggi attentamente [03_dettagli_implementativi_sensibili.md](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/03_dettagli_implementativi_sensibili.md).
3. **Per scrivere test di regressione o validare nuove carte:** Segui le specifiche in [04_aree_sensibili_e_base_per_i_test.md](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/04_aree_sensibili_e_base_per_i_test.md).
4. **Per pianificare la riscrittura o la scelta del motore di gioco:** Approfondisci [05_scelte_tecniche_framework_e_game_engine.md](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/05_scelte_tecniche_framework_e_game_engine.md) e [06_scelte_architetturali_e_infrastrutturali.md](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/docs/06_scelte_architetturali_e_infrastrutturali.md).
