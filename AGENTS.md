# AGENTS.md — Regole Operative per Antigravity su Crownfall

## 1. Commit e Push Automatico Obbligatorio
Ad ogni modifica apportata al codice o ai documenti del progetto:
- Verificare prima la correttezza del codice (`node scratch/verify_parity_syntax.js`).
- Creare un commit git con messaggio chiaro ed esplicativo.
- Effettuare il push diretto su `origin/main` nella repository `Crownfall`.

## 2. Parità Byte-for-Byte
- `index.html` e `crownfall.html` devono rimanere **al 100% identici byte per byte**.

## 3. Database & Connettori
- Database: **PostgreSQL 17 (Relazionale SQL)** gestito tramite **Supabase**.
- Schema: Tabelle relazionali `public.profiles` e `public.feedbacks` con supporto colonne `jsonb` per dati semi-strutturati (collezione carte, mazzi).
- Fallback: Gestione localStorage offline trasparente.

## 4. Creazione Automatica Issue su GitHub
Ad ogni nuova funzionalità sviluppata o bugfix completato:
- Creare automaticamente la relativa Issue su GitHub nel repository `Feirbran/Crownfall` tramite API GitHub REST (usando il token git memorizzato).
- Includere titolo chiaro ed esplicativo, descrizione tecnica dettagliata del problema e della soluzione, etichette pertinenti (`bug`, `enhancement`, `UX/UI`, `graphics`, ecc.) e riferimento al commit git effettuato.
- Fornire all'utente il link diretto alla Issue appena creata per l'organizzazione nella dashboard o board di progetto.

## 5. Pulizia Assoluta della Working Tree & GitHub Desktop Svuotato
- Al termine di ogni azione, bugfix o implementazione:
  - Verificare che nessun file untracked o non committato rimanga pendente.
  - Tutti i file di progetto modificati o creati devono essere inclusi nel commit e pushati, o ignorati tramite `.gitignore` se strettamente temporanei.
  - `git status` deve riportare tassativamente `nothing to commit, working tree clean`, garantendo che l'applicazione GitHub Desktop rimanga sempre pulita a zero modifiche pendenti.


