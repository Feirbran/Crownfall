# CROWNFALL — STATO DI AVANZAMENTO & GUIDA RIPRESA (HANDOVER)

> **File di memoria e tracciamento dello stato del progetto per Antigravity / AI Agent / Sviluppatore.**  
> *Ultimo aggiornamento:* 2026-10-10 13:38 (ora locale)

---

## 1. OBIETTIVO E RICHIESTA DELL'UTENTE
- Creare **immagini dark fantasy uniche per ciascuna delle 290 carte del gioco che rispecchino fedelmente il titolo, il ruolo e l'effetto della carta** (risolvendo definitivamente il problema delle immagini ripetute e generiche).
- Rigenerare l'intero set di carte usando **la GPU locale NVIDIA GeForce RTX 4060** per azzerare il consumo di token API.
- Aggiungere su tutte le carte un'etichetta visiva ed elegante **"ALPHA PLACEHOLDER" / watermark "PLACEHOLDER"** per comunicare chiaramente lo stato di sviluppo alpha (evitando l'impressione di "AI slop" non dichiarato).
- Dicitura attiva: **"Feedback Alpha"** (non Beta).
- Garantire la **parità al 100% byte-for-byte tra `index.html` e `crownfall.html`**.
- Mantenere le risposte in chat concise e veloci per risparmiare token di contesto.

---

## 2. DIAGNOSI PROBLEMA "IMMAGINI TUTTE UGUALI" & RISOLUZIONE DEFINITIVA
1. **Causa 1 (Prompt generici con nomi italiani):**  
   Il vecchio generatore usava template generici (`Dark fantasy oil painting of [Nome Italiano]`). SDXL-Turbo non comprende i titoli italiani e produceva altari di pietra/pilastri marroni ripetuti per decine di carte.  
   *Soluzione:* Creato [scratch/build_rich_prompts.py](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/scratch/build_rich_prompts.py) con **290 prompt in inglese ultra-dettagliati** che descrivono armi, armature, fisionomia, pose, sfondi, luce e palette specifica per ogni singola carta.

2. **Causa 2 (Sovrascrittura nella mappa archetipi):**  
   In [scratch/sync_card_art_map.js](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/scratch/sync_card_art_map.js), la sezione dei fallback per archetipo era inserita *dopo* le carte uniche, sovrascrivendo più di 80 carte individuali con sole 10 immagini fisse.  
   *Soluzione:* Riscritto [scratch/sync_card_art_map.js](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/scratch/sync_card_art_map.js): le carte uniche hanno priorità assoluta e non vengono mai sovrascritte. Sincronizzati sia `index.html` che `crownfall.html`.

---

## 3. OVERLAY & BADGE "PLACEHOLDER" ATTIVO SULLE CARTE
Per comunicare l'intento di test e alpha development, è stato integrato direttamente nel motore di render grafico delle carte (`renderCardArtHtml`):
- **Watermark Centrale:** `.cf-art-placeholder-watermark` (`PLACEHOLDER`), diagonale a -16° a bassa opacità (22%) con bordi tratteggiati per non oscurare l'arte ma rendere evidente la natura provvisoria.
- **Badge ad Angolo:** `.cf-art-placeholder-badge` (`ALPHA PLACEHOLDER`), targhetta in vetro smerigliato scuro con punto luminoso indicatore e bordo dorato/arancio in stile Grimorio.
- **Hand Thumbnail:** `.hand-thumb-ph-tag` (`PH`) per le carte in mano durante la battaglia.
- Si applica automaticamente a **tutte le 290 carte** in Collezione, Deckbuilder, Hover Preview, Draft e Battaglia.

---

## 4. STATO AVANZAMENTO RIGENERAZIONE (100% COMPLETATO)
- **Manifest Prompt Ricchi:** **290 / 290 completati** ([scratch/card_prompts_manifest.json](file:///c:/Users/feirb/Desktop/Desktop/Git/Crownfall/scratch/card_prompts_manifest.json)).
- **Mappa `CARD_ART_MAP`:** Sincronizzata in `index.html` e `crownfall.html` con tutte le 290 carte uniche + 5 comandanti.
- **Carte Rigenerate Con Successo (Rich Prompts):** **290 / 290 (100% COMPLETATO)**
  - **Bastione di Ferro:** **38 / 38 (100%)**
  - **Ceneri del Giudizio:** **38 / 38 (100%)**
  - **Forgia del Magma:** **38 / 38 (100%)**
  - **Marea Abissale:** **38 / 38 (100%)**
  - **Ordine del Silenzio:** **38 / 38 (100%)**
  - **Neutrali & Strutture:** **100 / 100 (100%)**
  - **Comandanti Fondatori:** 5 dipinti esclusivi ad altissima fedeltà (`valeria.jpg`, `malakor.jpg`, `vespera.jpg`, `aurelius.jpg`, `vulkan.jpg`)
- **Totale file immagine unici in `assets/cards/`:** **316 immagini**.

---

## 5. INTEGRITÀ E SINCRONIZZAZIONE CODICE
- **Parità Byte-for-Byte:** `index.html` e `crownfall.html` sono **100% identici** (864.449 byte ciascuno).
- **Validazione Sintassi JS:** 0 errori, passata al 100% (`node scratch/verify_parity_syntax.js`).
