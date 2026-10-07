# 🎮 05. Scelte Tecniche: Framework e Game Engine

Questo documento fornisce un'analisi strategica e comparativa approfondita per guidare l'evoluzione tecnologica di **Crownfall**. Esamina i limiti dell'attuale approccio monolitico basato sul DOM del browser e valuta tre possibili traiettorie di migrazione: **Framework Web Moderni**, **Web Game Engine (WebGL/WebGPU)** e **Game Engine Nativi (Desktop/Mobile)**.

---

## 1. Analisi dello Stato Attuale: Il Soffitto di Cristallo del Monolite DOM

L'attuale implementazione (SPA monolitica in Vanilla JavaScript con rendering DOM diretto) ha consentito uno sviluppo iniziale rapido e accessibile (zero installazioni, avvio istantaneo su GitHub Pages). Tuttavia, presenta oggi evidenti limiti di scalabilità:

```mermaid
graph LR
    subgraph Limiti Attuali [Colli di Bottiglia del Monolite DOM]
        L1[Manutenibilità: ~14.400 righe in un unico file]
        L2[Rendering: 64 div DOM limitano effetti particellari e 3D]
        L3[Stato: Mutazione globale diretta di battleState]
        L4[Sincronizzazione UI manuale: renderPieces / updateHUD sparsi]
    end
```

1. **Assenza di Reattività nello Stato**: Ogni mutazione di `battleState` richiede invocazioni manuali e imperative a `renderPieces()`, `updateHUD()`, `renderHand()`, aumentando il rischio di dimenticanze o disallineamenti grafici.
2. **Soffitto Grafico per l'Esperienza "Tabletop Skirmish"**: Crownfall aspira a simulare un gioco da tavolo dark fantasy con miniature e carte. Il DOM CSS rende estremamente complessi effetti come:
   - Modelli 3D delle miniature con materiali PBR e luci dinamiche.
   - Sistemi di particelle GPU per magie elementali (fuoco, fulmini, nebbia).
   - Inclinazione prospettica della scacchiera con controlli di camera libera (pan & tilt).

---

## 2. Spettro delle Opzioni Tecnologiche

Per il futuro di Crownfall si delineano tre percorsi architetturali distinti:

```mermaid
graph TD
    OpzioneA["Opzione A: Framework Web Reattivo (Svelte / React) + DOM/Tailwind"]
    OpzioneB["Opzione B: Architettura Ibrida (Web Framework + Canvas WebGL PixiJS/Three.js)"]
    OpzioneC["Opzione C: Game Engine Completo (Godot 4 / Unity)"]

    OpzioneA --> FocusA["Massima velocità web, gestione UI eccellente, grafica 2D limitata"]
    OpzioneB --> FocusB["Compromesso Ideale: UI DOM reattiva + Scacchiera 3D/2D fluida a 60 FPS"]
    OpzioneC --> FocusC["Focalizzazione Desktop/Steam/Mobile, massima fedeltà 3D, export web pesante"]
```

---

### Opzione A: Framework Web Reattivo Moderno (Svelte 5 o React + Zustand)

In questo approccio il gioco rimane interamente basato su tecnologie web standard, ma il codice viene scomposto in componenti reattivi modulari:

- **Svelte 5 (Runes)** o **React 19 / Vite**:
  - Creazione di componenti isolati: `<GameBoard />`, `<Square />`, `<Piece />`, `<Deckbuilder />`, `<BoosterShop />`, `<CombatHUD />`.
  - Gestione stato reattiva centralizzata tramite **Zustand** o **Nanostores** (separazione netta tra logica di business e view).
- **Vantaggi**:
  - Tempi di caricamento quasi identici a quelli attuali (< 500 KB bundle compresso).
  - Deckbuilder e interfacce utente (filtri, curve di mana, modali) incredibilmente reattive e semplici da manutenere.
  - Zero barriere per il browser mobile.
- **Svantaggi**:
  - Non risolve il limite delle miniature fisiche: la scacchiera resta una griglia di caselle HTML piatte.

---

### Opzione B: Architettura Ibrida (UI in Web Framework + Scacchiera in PixiJS / Three.js)

È il modello adottato dai giochi di carte e tattici per browser di maggior successo (es. *Slay the Spire Web*, *Duelyst*, *Legends of Runeterra Client*):

```mermaid
flowchart TB
    subgraph UI_Layer [Layer UI Superiore (DOM / Svelte / React)]
        HUD[HUD: Mana, Sangue, Azioni, Log]
        Hand[Mano Carte con Hover e Drag-and-Drop]
        Modals[Modali: Deckbuilder, Shop, Tutorial]
    end

    subgraph Canvas_Layer [Layer di Rendering Grafico (WebGL Canvas)]
        Board3D[Scacchiera 8x8 con Texture Tettoriche]
        Miniatures[Miniature 3D / Sprites 2D con Shader e Ombre]
        FX[Particelle: Fendente, Esplosione Altar, Riti d'Armi]
    end

    subgraph Headless_Core [Motore Logico Headless (@crownfall/core)]
        Engine[Regole Pure, Vettori, Combattimento, P2P State]
    end

    Headless_Core --> UI_Layer
    Headless_Core --> Canvas_Layer
```

- **Canvas 2D Avanzato (PixiJS v8)**:
  - Rendering 2D accelerato via WebGPU/WebGL a 60–120 FPS.
  - Spine Animation per miniature 2D che respirano o attaccano con animazioni fluide.
  - Effetti di luce dinamica e shader GLSL per caselle infuocate o voragini.
- **Canvas 3D Tabletop (Three.js / React Three Fiber / Babylon.js)**:
  - Permette di riprodurre fedelmente la visione di Crownfall: **miniature 3D dipinte stile tabletop**, dadi, segnalini sangue fisici in acrilico e carte con finitura metallica dorata su tavolo di pietra.
  - Supporto per formati 3D standard (`.glb`, `.gltf`).
  - Funziona direttamente nel browser web senza alcun download.

---

### Opzione C: Game Engine Nativo (Godot 4.x o Unity)

Transizione verso un engine di sviluppo giochi dedicato per il rilascio su **Steam, Google Play Store e Apple App Store**:

- **Godot Engine 4 (GDScript / C#)**:
  - Open source, licenza MIT, zero royalty.
  - Architettura a nodi e scene perfetta per giochi a turni su griglia.
  - Supporto nativo per WebGL/WebAssembly (WASM), benché con un download iniziale di ~15-25 MB.
- **Unity (C#)**:
  - Lo standard de-facto per i card game digitali commerciali (*Hearthstone*, *Marvel Snap*).
  - Ecosistema sterminato di asset 3D, shader e sistemi multiplayer (Photon, Mirror, Netcode for GameObjects).
- **Vantaggi**:
  - Permette di pubblicare direttamente eseguibili nativi `.exe` per Windows e bundle per Steam/Mobile.
  - Supporto nativo per gamepad, risoluzioni 4K e shader complessi di post-processing.
- **Svantaggi**:
  - Perdita dell'accesso web istantaneo "1-click zero installazione" di cui Crownfall gode oggi su GitHub Pages.
  - Richiede la riscrittura quasi totale dell'attuale codice JavaScript in C# o GDScript.

---

## 3. Matrice Decisionale e Scorecard Comparativa

| Criterio di Valutazione | Vanilla DOM (Attuale) | Framework Web (Svelte/React) | Ibrido WebGL (Svelte + Three.js/Pixi) | Game Engine Nativo (Godot 4) |
| :--- | :---: | :---: | :---: | :---: |
| **Qualità e Fedeltà Visiva Tabletop** | ⭐⭐ (2/5) | ⭐⭐ (2/5) | ⭐⭐⭐⭐⭐ (5/5) | ⭐⭐⭐⭐⭐ (5/5) |
| **Manutenibilità del Codice** | ⭐ (1/5) | ⭐⭐⭐⭐ (4/5) | ⭐⭐⭐⭐⭐ (5/5) | ⭐⭐⭐⭐ (4/5) |
| **Esperienza Web Istantanea (0 Download)** | ⭐⭐⭐⭐⭐ (5/5) | ⭐⭐⭐⭐⭐ (5/5) | ⭐⭐⭐⭐ (4/5) | ⭐⭐ (2/5) |
| **Portabilità Desktop / Steam / Mobile** | ⭐⭐ (2/5) | ⭐⭐⭐ (3/5 via PWA/Capacitor) | ⭐⭐⭐⭐ (4/5 via Tauri/Electron) | ⭐⭐⭐⭐⭐ (5/5 Nativo) |
| **Costo & Rischio di Migrazione** | Zero | Basso (1-2 settimane) | Medio (3-4 settimane) | Elevato (2-3 mesi) |
| **Preservazione delle Regole Esistenti** | 100% | 100% (JS/TS riutilizzabile) | 100% (JS/TS riutilizzabile) | 0% (Riscrittura C#/GDScript) |

---

## 4. Il Prerequisito Universale: Disaccoppiare il "Headless Rules Engine"

Indipendentemente dalla scelta tecnologica finale, **il passo architetturale obbligatorio e prioritario** è estrarre la logica di gioco dal DOM:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   PACCHETTO INDIPENDENTE: @crownfall/core              │
│        (TypeScript puro, zero riferimenti a window, document, DOM)     │
├────────────────────────────────────────────────────────────────────────┤
│  • Modello dati griglia 8x8 e vettori di movimento                     │
│  • Calcolo formule danni (Flanking, Armature, Presidio, Sfondamento)   │
│  • Macchina degli stati delle Fasi e dei Turni                         │
│  • Risoluzione dei 10 Riti Comandante                                  │
│  • Database carte (Set Alpha & Beta) con validatore 4x a 40 carte      │
│  • Protocollo di serializzazione pacchetti per multiplayer             │
└──────────────────────────────────┬─────────────────────────────────────┘
                                   │
         ┌─────────────────────────┼─────────────────────────┐
         ▼                         ▼                         ▼
  Web Client (Svelte/React)   WebGL Board (Three.js)   Server Autorevole (Node/Bun)
```

> [!TIP]
> Una volta completato il disaccoppiamento di `@crownfall/core`:
> 1. Lo stesso motore potrà girare sia nel browser sia su un server backend (Node.js/Bun) per verificare la validità delle mosse.
> 2. Qualsiasi interfaccia visiva (dal DOM attuale a Three.js o Godot) diventerà un semplice consumatore di eventi reattivi emessi dal motore.
