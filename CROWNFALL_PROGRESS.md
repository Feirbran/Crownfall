# CROWNFALL — STATO DI AVANZAMENTO & GUIDA RIPRESA (HANDOVER)

> **File di memoria e tracciamento dello stato del progetto per Antigravity / AI Agent / Sviluppatore.**  
> *Ultimo aggiornamento:* 2026-10-10 15:58 (ora locale)

---

## 1. OBIETTIVI E RICHIESTE UTENTE COMPLETATI
- **Nuovo:** **Design epico ed esclusivo per le carte dei Comandanti (Supreme Commander Cards):**
  - **Standardizzazione Terminologia:** In inglese è ora sempre rigorosamente **"COMMANDER"** (non più "CHAMPION"). In italiano sempre **"COMANDANTE"**.
  - **Royal Arch Crown Crest:** Aggiunto un arco superiore dorato imperiale `👑 SUPREME COMMANDER 👑` (`.cf-commander-crest-banner`) su tutte le carte comandante.
  - **Gilded Frame & Aura Pulsante:** Bordo oro a triplo spessore (`#ffd32a`) con animazione CSS `commander-legendary-pulse` che emana una lucentezza leggendaria sul campo e nel Deckbuilder.
  - **Evidenziazione Leader Attivo (`active-leader`):** Il Comandante correntemente assegnato al grimorio ha un doppio contorno oro/bianco brillante.
  - **Pillola di Tipo e Basamento Statistiche Dedicati:** Badge `👑 COMMANDER` dorato ad altissima visibilità e basamento statistiche (`⚔️ ATT / 🩸 PV`) dorato con icone runiche.
  - **Floating Hover Preview Sincronizzato:** Anche l'anteprima in sovraimpressione acquisisce istantaneamente lo stile imperiale `is-commander`.
- **L'Autobuilder e la creazione mazzi costruiscono ora mazzi da esattamente 40 carte** (non più 30):
  - `defaultBaseDeck` portato da 30 a **40 carte standard perfettamente bilanciate** (4 Altari, 16 Unità Costo 1, 12 Unità Costo 2, 8 Sortilegi/Reazioni neutrali Set Alpha).
  - `ensureDeckStandardCards` configurato per riempire rigorosamente fino a **40 carte** (e non fermarsi a 30).
  - `autoCompleteDeck` ottimizzato con calcolo delle quote per raggiungere esattamente **40 carte** conformi e sinergiche con la fazione del Comandante.
  - Se il mazzo ha già 40 carte, l'autobuilder chiede conferma per **ricostruirlo da zero** con 40 carte ottimizzate.
  - Aggiunto tasto **"🗑️ Svuota"** nella tray del Deckbuilder per svuotare il mazzo prima di un rebuild completo con un solo clic.
  - Migrazione automatica all'avvio: i vecchi mazzi base salvati con meno di 40 carte vengono migrati al nuovo formato standard a 40 carte.
- Creare **immagini dark fantasy uniche per ciascuna delle 290 carte del gioco che rispecchino fedelmente il titolo, il ruolo e l'effetto della carta** (risolto al 100%, 290 dipinti unici generati in locale).
- Rigenerare l'intero set di carte usando **la GPU locale NVIDIA GeForce RTX 4060** per azzerare il consumo di token API (290/290 completati a costo zero).
- Aggiungere su tutte le carte un'etichetta visiva ed elegante **"ALPHA PLACEHOLDER" / watermark "PLACEHOLDER"** (completato e attivo ovunque).
- Creare **un'identità cromatica netta e visibile per ciascuna fazione**:
  - **Bastione di Ferro:** Blu Cobalto / Acciaio (`#4a69bd`, `#54a0ff`, `#70a1ff`)
  - **Ceneri del Giudizio:** Cremisi Sangue / Rosso Brace (`#c0392b`, `#ff6b6b`)
  - **Forgia del Magma:** Arancio Magma / Ambra Fuoco (`#e67e22`, `#ff9f43`)
  - **Marea Abissale:** Turchese Abissale / Ciano Astrale (`#0abde3`, `#48dbfb`)
  - **Ordine del Silenzio:** Oro Sacro / Avorio Solare (`#f1c40f`, `#fed330`)
  - **Neutrali & Strutture:** Ardesia Ossidiana / Runa Grigia (`#636e72`, `#a4b0be`, `#dfe4ea`)
- Permettere di **vedere e consultare l'intera collezione (290 carte) nel Deckbuilder / Collezione, slegata dal singolo Commander**:
  - Aggiunti pulsanti pillola per fazione nella filter bar (`Tutte le Fazioni`, `🛡️ Ferro`, `💀 Ceneri`, `🌋 Forgia`, `🌊 Marea`, `⚖️ Silenzio`, `⚔️ Neutrali`).
  - Aggiunto selettore di ambito nel banner: `[🛡️ Carte Mazzo Legali]` vs `[📖 Tutta la Collezione (290)]`.
- Dicitura attiva: **"Feedback Alpha"** (non Beta).
- Garantire la **parità al 100% byte-for-byte tra `index.html` e `crownfall.html`**.

---

## 2. DETTAGLIO GRAFICA CARTE COMANDANTE
1. **Regal Header Arch:** Banda aurea sagomata `👑 SUPREME COMMANDER 👑` sopra il titolo della carta.
2. **Cornice Dorata & Legendary Aura:** Bordo quadruplo dorato con pulsazione di luminosità dinamica.
3. **Plinth Crest Statistiche:** Riquadro dorato ad alto contrasto per i valori di combattimento (`⚔️ ATT / 🩸 PV`).
4. **Distinzione Fazione Coerente:** La fazione del comandante rimane evidente sia nell'art che nel type banner coordinato.

---

## 3. INTEGRITÀ E SINCRONIZZAZIONE CODICE
- **Parità Byte-for-Byte:** `index.html` e `crownfall.html` sono **100% identici** (886.072 byte ciascuno).
- **Validazione Sintassi JS:** 0 errori, passata al 100% (`node scratch/verify_parity_syntax.js`).
- **Validazione Regole di Gioco:** 100% PASS su tutti i moduli (`node scratch/verify_all_card_rules.js`).
- **Test Suite Autobuilder:** 100% PASS su tutti i 10 Comandanti (`node scratch/test_autobuilder.js`).
- **Verifica Visiva:** Ispezione effettuata nel browser con screenshot archiviato `commander_selection_view_1791640635822.png`.
