# ⚠️ 03. Dettagli Implementativi Sensibili e Punti Critici

Questo documento analizza le aree di maggiore fragilità architetturale e i dettagli implementativi a rischio del codebase di **Crownfall**. Rappresenta la guida essenziale per evitare regressioni, bug di desincronizzazione e anomalie durante future estensioni o refactoring.

---

## 1. Desincronizzazione dello Stato P2P (Assenza di Server Autorevole)

Nel modello attuale, l'architettura multiplayer è **completamente simmetrica e priva di validazione lato server**:

```mermaid
sequenceDiagram
    participant P1 as Client P1 (Local Engine)
    participant Net as P2P Relay
    participant P2 as Client P2 (Local Engine)

    P1->>P1: Valida & Esegue executeAttackAction()
    P1->>P1: Modifica battleState locale
    P1->>Net: Invia ACTION_ATTACK { from: 10, to: 18 }
    Net->>P2: Consegna ACTION_ATTACK
    P2->>P2: Esegue executeAttackAction(from, to, 'p1', false)
    Note over P1,P2: Se uno dei due client calcola un danno diverso (es. buff locale non sincronizzato),<br>la griglia diverge per sempre senza possibilità di rollback!
```

### Criticità Identificate:
- **Nessun Checksum di Validazione**: Non esiste alcuno scambio periodico di hash dello stato (es. `SHA256(JSON.stringify(battleState.grid))`). Due giocatori possono continuare a giocare vedendo pezzi e punti vita differenti sulle rispettive schermate.
- **Vulnerabilità al Cheating (Client-Authoritative)**: Poiché ogni client esegue la propria logica e notifica l'altro del risultato o dell'azione grezza, un client malevolo potrebbe iniettare pacchetti arbitrari di spostamento o azzeramento PV avversari.
- **Carte Nascoste e Informazioni Private**: L'Host genera i mazzi completi (`p1Cards`, `p2Cards`) e invia i pacchetti con l'intero array delle carte. Un giocatore che ispeziona la console del browser può conoscere in anticipo tutte le 40 carte dell'avversario e l'ordine esatto di pescata.

---

## 2. Race Conditions e Riordino dei Pacchetti di Rete

Crownfall invia simultaneamente i dati su **due canali paralleli** (WebRTC DataChannel e Supabase Realtime WebSocket):

```mermaid
flowchart LR
    A[Azione P1] -->|Canale A: WebRTC (Veloce)| R[Ricevitore P2]
    A -->|Canale B: Supabase (Lento)| R
    
    subgraph Rischio Riordino
        M1[Azione 1: Move]
        M2[Azione 2: Attack]
    end
```

### Criticità Identificate:
1. **Deduplicazione senza Ordinamento Temporale**:
   - Il set `processedNetMsgIds` previene l'esecuzione duplicata dello stesso messaggio.
   - **Tuttavia, i pacchetti non hanno un numero di sequenza progressivo monotono (`seqId`)**: se `ACTION_MOVE` subisce un rallentamento sul canale WebRTC e `ACTION_ATTACK` arriva prima tramite Supabase, il client ricevente proverà ad attaccare una casella prima che l'attaccante si sia effettivamente spostato lì, fallendo silenziosamente l'azione.
2. **Spam di Clic Utente**:
   - Se l'utente clicca freneticamente una casella mentre è in corso la trasmissione di rete, è possibile che vengano generati pacchetti multipli prima che l'HUD disabiliti le interazioni.

---

## 3. Disallineamento tra Animazioni Asincrone e Stato Sincrono

Nel layer di presentazione DOM esistono funzioni con ritardi asincroni (`setTimeout`):

- `glidePiece(fromIdx, toIdx, onDone)`: esegue una traslazione CSS di **240 millisecondi** prima di invocare il callback di aggiornamento.
- `showCombatClashOverlay(...)`: mostra una sovraimpressione di scontro con un timeout di chiusura di **600 millisecondi**.

### Il Rischio:
Se un pacchetto di rete avversario arriva **durante** i 240ms di una traslazione `glidePiece`, o se il giocatore locale interagisce con la griglia mentre il pezzo si sta muovendo:
- Il pezzo nel DOM appartiene temporaneamente alla casella di arrivo con offset visivo negativo, mentre lo stato logico `battleState.grid` potrebbe non aver ancora ripulito la casella di partenza.
- **Rischio di sovrascrittura fantasma**: un secondo comando può posizionare un'altra unità sulla stessa casella, portando alla cancellazione irreversibile del pezzo precedente.

---

## 4. Macchine a Stati Interattive Multi-Step (Riti Comandante)

Alcuni Riti dei Comandanti richiedono selezioni sequenziali complesse. L'esempio più critico è il **Rito di Kaelen (*Faglia Gravitazionale*)**:

```mermaid
stateDiagram-v2
    [*] --> Idle: Stato Normale
    Idle --> Step1: Clic su Rito di Kaelen (Spende 7 🩸)
    Step1 --> Step2: Clic su Prima Unità (raggio <= 4)
    Step2 --> Concluso: Clic su Seconda Unità (raggio <= 4)
    Concluso --> Idle: Scambia le due unità sulla griglia
    
    Step1 --> Idle: Clic su 'Annulla' / Casella non valida
    Step2 --> Idle: Clic su 'Annulla'
```

### Punti Sensibili:
1. **Interruzione dello Stato**: Se durante `step: 1` o `step: 2` l'utente riceve un pacchetto avversario, scade il turno, o clicca su una carta in mano, `battleState.kaelenRiteState` rischia di rimanere orfano, intercettando tutti i clic successivi di `onSquareClick` e bloccando l'intera UI.
2. **Validazione della Distanza**: Kaelen deve poter scambiare due unità entro un raggio massimo di 4 passi. La validazione geometrica (distanza di Chebyshev vs Euclidea vs Manhattan) deve essere perfettamente identica tra chi esegue e chi riceve il pacchetto `ACTION_KAELEN_SWAP`.

---

## 5. Ciclo di Vita degli Altari ed Economia del Mana

La gestione del Mana è legata fisicamente alla presenza degli Altari sulla griglia:

$$\text{maxMana} = \min(4, 1 + \text{altari\_attivi})$$

### Edge Cases e Fragilità:
1. **Distruzione Altare a Mana Pieno**:
   - Se un giocatore ha 4 Mana su 4 e durante il turno nemico un suo Altare viene distrutto, `recalculatePlayerMaxMana` riduce `maxMana` a 3.
   - **Regola di clamping**: `if (mana > maxMana) mana = maxMana;`. Se non applicata istantaneamente, il giocatore inizierebbe il turno con più Mana del massimo consentito.
2. **Regola di Adiacenza di Schieramento**:
   - Gli Altari possono essere consacrati **esclusivamente su caselle vuote ortogonalmente adiacenti al proprio Comandante o a un altro Altare alleato già esistente**.
   - Se il Comandante viene spinto lontano o rimane isolato da Voragini, e tutti gli altri Altari sono distrutti, il giocatore potrebbe trovarsi in una condizione di blocco dove non può più schierare Altari a causa della mancanza di caselle legali adiacenti.

---

## 6. Risoluzione a Catena degli Inneschi di Morte (Death Triggers)

Nella funzione `handlePieceDefeated(idx, killerOwner)`, la distruzione di un pezzo può innescare effetti che distruggono altri pezzi:

- **Esempio Reazione a Catena**:
  1. Un'unità attacca e distrugge un *Guscio Esplosivo*.
  2. Il Guscio detona infliggendo 2 danni alle 4 caselle ortogonali adiacenti.
  3. Una delle caselle contiene un *Monaco Mendicante* alleato a 1 PV.
  4. Il Monaco muore: innesca `handlePieceDefeated` ricorsivamente, che fa pescare 1 carta al proprietario e genera Sangue.
  5. Un'altra casella contiene un secondo *Guscio Esplosivo*.

### Il Rischio:
- **Stack Overflow / Ricorsione Infinita**: Senza un meccanismo a coda (*Event Queue* / *Action Stack*), inneschi circolari o reciproci possono causare il superamento del call stack del browser.
- **Stato della Griglia Incoerente a Metà Innesco**: Durante l'esecuzione del primo innesco, le coordinate delle unità adiacenti potrebbero mutare prima che il secondo innesco calcoli il proprio raggio.

---

## 7. Rischio di Memory Leak e "Ghost Highlights" nel DOM

L'applicazione manipola direttamente le classi CSS di 64 nodi DOM:
- `highlight-move`, `highlight-attack`, `highlight-deploy`, `highlight-placement`.

Se una funzione esce prematuramente (tramite `return` precoce) a causa di una guardia di errore senza aver invocato `clearHighlights()`, le classi visive rimangono appese agli elementi `.square`. Il giocatore vedrà caselle evidenziate di verde o rosso che non corrispondono più ad alcuna azione logica reale.
