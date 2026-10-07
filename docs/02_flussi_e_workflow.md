# 🔄 02. Flussi Operativi e Workflow di Gioco

Questo documento illustra nel dettaglio tutti i flussi di esecuzione (*workflows*) del sistema **Crownfall**, dalla creazione della stanza multiplayer alla risoluzione del turno, dalle formule matematiche di combattimento alla gestione della collezione e alla compilazione del database carte.

---

## 1. Ciclo di Vita della Partita (Match Lifecycle)

Il flusso di una partita attraversa 4 stadi fondamentali: Creazione/Connessione, Schieramento Comandanti, Game Loop a Turni e Conclusione.

```mermaid
stateDiagram-v2
    [*] --> Lobby: Selezione Mazzo & Modalità
    Lobby --> Inizializzazione: Single Player (vs IA)
    Lobby --> HandshakeP2P: Multiplayer (Host / Join Room)
    
    state HandshakeP2P {
        [*] --> InviaHelloJoin: Guest invia mazzo
        InviaHelloJoin --> ElaboraHelloHost: Host genera seed comune & mazzi
        ElaboraHelloHost --> ConfermaAck: Guest invia HELLO_ACK
        ConfermaAck --> [*]
    }
    
    HandshakeP2P --> Schieramento: SYNC_PLACEMENT
    Inizializzazione --> Schieramento: Piazza Comandante P1 / IA
    
    state Schieramento {
        [*] --> AttesaP1: Piazza su Riga 1 (a1-h1)
        AttesaP1 --> AttesaP2: Piazza su Riga 8 (a8-h8)
        AttesaP2 --> PescataIniziale: Entrambi schierati (pescano 4 carte)
        PescataIniziale --> [*]
    }

    Schieramento --> ActiveBattle: Fase 1 (Mantenimento Turno 1)
    
    state ActiveBattle {
        Fase1_Mantenimento --> Fase2_Azioni: Transizione manuale / automatica
        Fase2_Azioni --> Fase3_FineTurno: Consumo 2 Azioni ⚡
        Fase3_FineTurno --> Fase1_Mantenimento: Passaggio di Iniziativa (P1 <-> P2)
    }

    ActiveBattle --> GameOver: PV Comandante = 0 / Resa
    GameOver --> [*]: Accredito Oro & Salvataggio Cloud
```

---

## 2. Il Loop dei Turni e l'Economia delle Azioni

Ogni turno di gioco è scandito da una rigorosa **Macchina a 3 Fasi**:

| Fase | Denominazione | Risorse & Permessi | Azioni Disponibili |
| :---: | :--- | :--- | :--- |
| **Fase 1** | **Mantenimento Iniziale** | - Ricarica Mana al nuovo Cap<br>- Reset Azioni Tattiche a **2 ⚡**<br>- Innesco effetti inizio turno<br>- Pescata obbligatoria (1 carta) | - Schieramento Truppe (costo Mana 💧)<br>- Consacrazione Altari (max 1/turno, costo 0 💧)<br>- Lancio Sortilegi e Reazioni (💧)<br>*(Movimento e Attacchi bloccati)* |
| **Fase 2** | **Azioni Tattiche & Movimento** | - Spendita delle **2 Azioni Tattiche (⚡)** | - Movimento Truppa (costa 1 ⚡)<br>- Attacco in Mischia / a Distanza (costa 1 ⚡)<br>- Attivazione Rito d'Armi (costa Sangue 🩸 + 1 ⚡)<br>- Lancio Sortilegi (costo Mana 💧)<br>*(Schieramento truppe/altari bloccato)* |
| **Fase 3** | **Secondo Mantenimento** | - Spendita del Mana residuo | - Schieramento truppe residue (costo Mana 💧)<br>- Lancio Sortilegi finali<br>- Clic su **"FINE TURNO ⏳"** |

### Dettaglio Regole di Ricarica e Debolezza da Evocazione
1. **Ricarica Mana**: All'inizio del turno, il Mana corrente viene impostato a:
   $$\text{Mana} = \max(0, \text{maxMana} - \text{ManaDrain})$$
2. **Summoning Sickness**: Le truppe appena schierate entrano in stato `exhausted = true` (esaurite) e non possono muoversi o attaccare nello stesso turno, a meno che non possiedano la keyword **Slancio**.
3. **Reset Scadenze Temporanee**: All'inizio del proprio turno decadono gli scudi e i buff tattici durati "1 round" (es. *Muraglia di Scudi*, *Fendenti Incrociati*, *Bolla Sfasante*).

---

## 3. Workflow di Combattimento e Risoluzione Meccaniche

Quando viene invocata la funzione `executeAttackAction(from, to, player)`, il motore calcola l'esito dello scontro applicando una precisa sequenza gerarchica di filtri:

```mermaid
flowchart TD
    Start([Dichiarazione Attacco da 'from' a 'to']) --> DannoBase[Danno Base = Attaccante.ATT]
    DannoBase --> CheckStruttura{Il difensore è un Altare o Muro?}
    
    CheckStruttura -- Sì --> ModSfondamento[Verifica Sfondamento:<br>Ariete: 6 o 8 danni fissi<br>Keyword: Danni raddoppiati x2]
    CheckStruttura -- No --> CheckFlanking{Attaccante ha Flanking &<br>Difensore è adiacente ad altro alleato?}
    
    ModSfondamento --> CheckShield
    CheckFlanking -- Sì --> AddFlanking[Danno += 2 danni bonus Flanking]
    CheckFlanking -- No --> CheckShield
    AddFlanking --> CheckShield
    
    CheckShield{Difensore ha Scudo Totale<br>o Immunità Fisica?} -- Sì --> AssorbiTutto[Danno = 0<br>Consuma Scudo Totale]
    CheckShield -- No --> CalcolaArmatura[Calcola Armatura Totale Difensore<br>Armor + TempArmor + MuragliaScudi + AltareFerro]
    
    CalcolaArmatura --> PerforaArmatura{L'attacco ignora l'armatura?}
    PerforaArmatura -- Sì --> ApplicaDanno
    PerforaArmatura -- No --> SottraiArmatura[Assorbimento = min(Danno - 1, Armatura)<br>Danno -= Assorbimento (minimo 1 danno)]
    
    AssorbiTutto --> ApplicaDanno[Applica Danno a Difensore:<br>Difensore.HP -= Danno]
    SottraiArmatura --> ApplicaDanno
    
    ApplicaDanno --> CheckMorteDifensore{Difensore.HP <= 0?}
    CheckMorteDifensore -- Sì --> HandleDeathDef[handlePieceDefeated difensore<br>Nessun contrattacco possibile]
    CheckMorteDifensore -- No --> CheckContrattacco{Può contrattaccare?<br>Mischia + Non Disabilitato + Non Struttura}
    
    CheckContrattacco -- Sì --> CalcolaContrattacco[Calcola Contrattacco Difensore<br>Valore ATT o 2 se Presidio<br>Mitigato da Armatura Attaccante]
    CalcolaContrattacco --> ApplicaContrattacco[Attaccante.HP -= Contrattacco]
    ApplicaContrattacco --> CheckMorteAttaccante{Attaccante.HP <= 0?}
    CheckMorteAttaccante -- Sì --> HandleDeathAtt[handlePieceDefeated attaccante]
    CheckMorteAttaccante -- No --> FineCombattimento
    
    CheckContrattacco -- No --> FineCombattimento
    HandleDeathDef --> FineCombattimento
    HandleDeathAtt --> FineCombattimento
    FineCombattimento([Aggiorna HUD, Consuma 1 Azione, Check Vittoria])
```

---

## 4. Workflow del Deckbuilding e Validazione Mazzi

Il Deckbuilder integrato nell'applicazione rispetta le regole agonistiche del gioco:

1. **Vincoli di Validità**:
   - **Dimensione Mazzo**: Esattamente **40 carte** (con tolleranza legacy a 30 per profili base non ancora migrati).
   - **Limite Copie (Regola 4x)**: Massimo **4 copie** della stessa carta all'interno del grimorio.
   - **1 Comandante**: Ogni mazzo deve essere vincolato a uno dei 10 Comandanti ufficiali.
2. **Algoritmo di Auto-Completamento IA (`autoCompleteDeckAI`)**:
   - Analizza la fazione del Comandante e il suo archetipo tattico (es. *Ferro Control*, *Ceneri Swarm*, *Marea Spostamenti*).
   - Calcola la curva di Mana ideale (target: 35% carte a costo 1, 40% a costo 2, 25% a costo 3+).
   - Completa gli slot mancanti selezionando le carte con il punteggio di sinergia più elevato dalla collezione sbloccata.
3. **Economia dello Shop e Unboxing**:
   - Costo bustina: 100 Oro 🪙.
   - Ogni pacchetto estrae 5 carte con pesi di rarità:
     - Comune (C): ~60%
     - Non Comune (U): ~25%
     - Rara (R): ~12%
     - Mitica (M): ~3%
   - Le carte estratte incrementano il contatore in `userState.collection[cardId]`.

---

## 5. Workflow di Compilazione e Verifica Carte (`build_cards.cjs`)

Il database master delle carte è mantenuto in due file sorgente:
- `cards_alpha.js`: Set α (290 carte, espansione base delle 5 Fazioni).
- `cards_beta.js`: Set β (270 carte, espansioni sinergiche e nuove meccaniche).

### Il Processo di Build e Sync:
```mermaid
sequenceDiagram
    participant Dev as Sviluppatore / CI
    participant Script as build_cards.cjs
    participant Test as scratch/verify_all_card_rules.js
    participant App as index.html / crownfall.html

    Dev->>Script: Esegue 'node build_cards.cjs'
    Script->>Script: Legge cards_alpha.js e cards_beta.js
    Script->>Script: Inietta descrizioni keyword da KEYWORD_REMINDERS_MAP
    Script->>Script: Valida la coerenza di tipi (unit, altar, spell, reaction)
    Script->>App: Sincronizza CARDS_DB e COMMANDERS_POOL
    Dev->>Test: Esegue 'node scratch/verify_all_card_rules.js'
    Test->>Test: Verifica parità byte-per-byte tra index.html e crownfall.html
    Test->>Test: Esegue suite di simulazione su VM isolata Node.js
    Test-->>Dev: Esito: 100% PASS ✅
```
