# Regola Workflow Git Obbligatoria: Commit & Push Automatico

## Regola per ogni modifica
Ad ogni modifica completata con successo al progetto **Crownfall**:
1. Verificare la parità byte-for-byte tra `index.html` e `crownfall.html` e l'assenza di errori di sintassi JS (`node scratch/verify_parity_syntax.js`).
2. Eseguire `git add` dei file modificati.
3. Creare un commit descrittivo con `git commit -m "..."`.
4. Effettuare immediatamente il push sul repository remoto: `git push origin main`.
5. Mantenere costantemente aggiornato il file di handover `CROWNFALL_PROGRESS.md`.
