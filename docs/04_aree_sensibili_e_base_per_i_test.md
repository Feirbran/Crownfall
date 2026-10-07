# 🧪 04. Aree Sensibili e Base per i Test

Questo documento mappa la **Matrice del Rischio** dell'applicazione Crownfall e definisce un catalogo strutturato di **Casi di Test (Test Cases)**. Fornisce inoltre il blueprint architetturale per trasformare gli script di verifica manuali presenti in `scratch/` in una suite di test automatizzata continua (CI/CD con Vitest o Node Test Runner).

---

## 1. Matrice del Rischio e Livelli di Criticità (Criticality Tiers)

```mermaid
quadrantChart
    title Matrice Rischio / Probabilità di Regressione
    x-axis Bassa Probabilità --> Alta Probabilità
    y-axis Basso Impatto --> Alto Impatto
    quadrant-1 Massima Attenzione (Tier 1)
    quadrant-2 Rischio Critico (Tier 1)
    quadrant-3 Monitoraggio (Tier 4)
    quadrant-4 Rischio Funzionale (Tier 2-3)
    "Calcolo Danni & Armature": [0.75, 0.95]
    "Desincronizzazione P2P": [0.85, 0.90]
    "Economia Altari & Mana": [0.65, 0.85]
    "Movimento Vettoriale & Cavaliere": [0.45, 0.80]
    "Macchina Riti Comandanti": [0.70, 0.75]
    "Validazione Mazzo 4x & 40 Carte": [0.30, 0.60]
    "Inneschi Morte a Catena": [0.55, 0.70]
    "Sintesi Web Audio": [0.20, 0.25]
    "CSS Shake & Floating Text": [0.35, 0.20]
```

| Tier | Area del Sistema | Rischio Architetturale | Sintomo di Guasto |
| :---: | :--- | :--- | :--- |
| **Tier 1 (Critico)** | **Combat Math & Risoluzione Scontri** | Calcolo errato di Flanking, Armatura, Presidio o Scudo Totale | Le unità non subiscono il danno corretto; discrepanze fatali nelle partite. |
| **Tier 1 (Critico)** | **Networking & State Sync** | Pacchetti duplicati, persi o riordinati | Desincronizzazione permanente della griglia (`battleState.grid`) tra Host e Guest. |
| **Tier 2 (Alto)** | **Economia Altari & Mana** | Calcolo di `maxMana` alterato alla caduta degli Altari | Giocatori con Mana infinito o impossibilitati a schierare truppe. |
| **Tier 2 (Alto)** | **Vettori di Movimento Spaziale** | Collisioni non rilevate; salto a L del Cavaliere bloccato | Unità che scavalcano pedine senza permesso o escono dalla griglia 8×8. |
| **Tier 3 (Medio)** | **Inneschi di Morte (Death Triggers)** | Ricorsione incontrollata o mancate ricompense Sangue | Softlock della partita, mancato accumulo di Sangue per i Riti. |
| **Tier 4 (Basso)** | **UI & Audio Synth** | Errori nel contesto audio sospeso del browser | Partita muta o mancate animazioni Floating Text. |

---

## 2. Catalogo Rigoroso dei Casi di Test

### 2.1. Combattimento e Risoluzione Danni (`TC-CMB`)

#### `TC-CMB-001`: Flanking (+2) contro Bersaglio con Armatura (-1)
- **Obiettivo**: Verificare che il bonus di aggiramento (+2) si applichi solo in presenza di un secondo alleato adiacente e che l'armatura assorba correttamente fino a un minimo di 1 danno.
- **Pre-condizioni**: Griglia con Attaccante P1 su casella 10 (2 ATT, Flanking), Alleato P1 su casella 11, Difensore P2 su casella 18 (4 PV, 1 Armatura, 0 ATT, Presidio 2).
- **Azione**: P1 attacca casella 18.
- **Risultato Atteso**:
  - Danno grezzo: $2 + 2 = 4$.
  - Assorbimento armatura: $4 - 1 = 3$ danni inflitti.
  - PV residui Difensore: $4 - 3 = 1\text{ PV}$.
  - Contrattacco Presidio del Difensore: infligge 2 danni a P1.
  - Consuma 1 Azione Tattica di P1.

#### `TC-CMB-002`: Sfondamento contro Struttura (Altare/Muro)
- **Obiettivo**: Verificare che l'Ariete da Breccia infligga i 6 danni diretti fissi alle strutture ignorando la riduzione base.
- **Pre-condizioni**: Ariete da Breccia P1 su casella 20 (2 ATT, Sfondamento), Altare P2 su casella 21 (8 PV).
- **Azione**: P1 attacca casella 21.
- **Risultato Atteso**:
  - Danno applicato all'Altare: **esattamente 6 PV**.
  - PV residui Altare: $8 - 6 = 2\text{ PV}$.
  - Nessun contrattacco subito (gli Altari non contrattaccano).

#### `TC-CMB-003`: Attacco a Distanza (Tiro Coperto)
- **Obiettivo**: Verificare che un'unità con `range = 2` che colpisce a distanza non subisca alcun contrattacco in mischia dal difensore.
- **Pre-condizioni**: Balestriere P1 su casella 10 (Range 2, 2 ATT), Fante Nemico su casella 26 (distanza 2, 3 ATT).
- **Azione**: P1 attacca a distanza casella 26.
- **Risultato Atteso**:
  - Fante subisce 2 danni.
  - Balestriere P1 **non subisce alcun danno di contrattacco**.

---

### 2.2. Economia degli Altari e Gestione Mana (`TC-ALT`)

#### `TC-ALT-001`: Consacrazione Altare e Aumento Cap Mana
- **Obiettivo**: Verificare che lo schieramento di un Altare incrementi il `maxMana` da 1 a 2 e rispetti il limite di 1 altare per turno.
- **Pre-condizioni**: Inizio Turno 1. P1 ha Comandante su casella 3, Mana 1/1, `altarDeployedThisTurn = false`.
- **Azione**: P1 schiera una carta Altare su casella 4 (ortogonalmente adiacente al Comandante).
- **Risultato Atteso**:
  - Casella 4 contiene l'Altare P1.
  - `battleState.p1.maxMana` passa da 1 a 2.
  - `battleState.p1.altarDeployedThisTurn` diventa `true`.
  - Un secondo tentativo di schieramento Altare nello stesso turno viene respinto con errore.

#### `TC-ALT-002`: Distruzione Altare e Riduzione Massimale Mana
- **Obiettivo**: Verificare che la caduta di un Altare riduca permanentemente `maxMana` e conceda +2 Sangue al distruttore.
- **Pre-condizioni**: P1 ha 2 Altari (`maxMana = 3`, `mana = 3`). P2 distrugge uno degli Altari di P1.
- **Azione**: Esecuzione di `handlePieceDefeated` sull'Altare di P1 da parte di P2.
- **Risultato Atteso**:
  - Altare rimosso dalla griglia (`null`).
  - `battleState.p1.maxMana` ricalcolato a 2.
  - `battleState.p1.mana` bloccato (clamped) a 2.
  - P2 riceve +2 Sangue nella propria riserva.

---

### 2.3. Vettori Spaziali e Regole di Movimento (`TC-MOV`)

#### `TC-MOV-001`: Balzo a L del Cavaliere (Garek / Cavalleria)
- **Obiettivo**: Verificare che un'unità con movimento `knight` possa saltare oltre pedine alleate o nemiche intermedie per raggiungere la destinazione.
- **Pre-condizioni**: Cavaliere su casella 18 (riga 2, col 2). Caselle adiacenti 19 e 26 occupate da Muri o truppe.
- **Azione**: Movimento su casella 35 (riga 4, col 3: delta +2 righe, +1 col).
- **Risultato Atteso**: Movimento consentito con successo; il Cavaliere occupa la casella 35.

#### `TC-MOV-002`: Ostruzione Movimento Ortogonale
- **Obiettivo**: Verificare che un'unità con movimento `ortho` (Fante) non possa attraversare una casella occupata.
- **Pre-condizioni**: Fante su casella 10, pezzo intermedio su casella 11.
- **Azione**: Tentativo di movimento su casella 12.
- **Risultato Atteso**: Movimento respinto; la casella 12 non è tra gli highlight validi.

---

### 2.4. Idempotenza e Sincronizzazione di Rete (`TC-NET`)

#### `TC-NET-001`: Deduplicazione Pacchetti Gemelli
- **Obiettivo**: Verificare che lo stesso pacchetto ricevuto simultaneamente via WebRTC e via Supabase Realtime venga elaborato una sola volta.
- **Pre-condizioni**: Client P2 connesso. `processedNetMsgIds` vuoto.
- **Azione**: Invio di due messaggi identici `{ msgId: 'uuid-1234', type: 'ACTION_MOVE', from: 10, to: 18 }`.
- **Risultato Atteso**:
  - Il primo messaggio sposta l'unità da 10 a 18.
  - Il secondo messaggio viene scartato silenziosamente.
  - Le azioni del giocatore non vengono scalate due volte.

---

## 3. Blueprint per una Test Suite Automatizzata

Attualmente i test risiedono in script isolati che mockano il DOM (come `scratch/verify_all_card_rules.js`). 

Il percorso raccomandato consiste nell'adottare **Vitest** (o il runner integrato `node --test`) strutturando i test in una cartella standardizzata `tests/`:

```javascript
// Blueprint: tests/combat_engine.test.js
import { describe, it, expect, beforeEach } from 'vitest';
import { CrownfallEngine } from '../src/core/engine.js';

describe('Crownfall Combat Engine', () => {
  let engine;

  beforeEach(() => {
    engine = new CrownfallEngine();
    engine.initTestMatch({ p1Commander: 'valeria', p2Commander: 'garek' });
  });

  it('calcola correttamente il Flanking con armatura', () => {
    engine.spawnPiece(10, { id: 'alabardiere', owner: 'p1', att: 2, desc: 'flanking' });
    engine.spawnPiece(11, { id: 'fante_alleato', owner: 'p1', att: 1 });
    engine.spawnPiece(18, { id: 'sentinella', owner: 'p2', hp: 5, armor: 1, desc: 'presidio' });

    const result = engine.executeAttack(10, 18);

    expect(result.damageDealt).toBe(3); // (2 base + 2 flanking) - 1 armor
    expect(engine.getPiece(18).hp).toBe(2);
    expect(result.counterDamage).toBe(2); // Presidio contrattacca a 2
    expect(engine.getPiece(10).hp).toBe(2);
  });

  it('riduce il cap Mana quando un Altare viene distrutto', () => {
    engine.spawnPiece(4, { type: 'altar', owner: 'p1', hp: 1 });
    engine.recalculateMaxMana('p1');
    expect(engine.getState().p1.maxMana).toBe(2);

    engine.destroyPiece(4, 'p2');
    expect(engine.getState().p1.maxMana).toBe(1);
    expect(engine.getState().p2.blood).toBe(2); // +2 Sangue per distruzione Altare
  });
});
```
