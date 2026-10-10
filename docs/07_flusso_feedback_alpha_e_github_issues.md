# 🐙 07. Flusso Feedback Alpha, Lifecycle Management & Integrazione GitHub Issues

Questo documento descrive l'architettura tecnica, i contratti dati e i workflow operativi della **Feedback & Issue Tracking Suite** di Crownfall. Il sistema consente ai beta tester (community Reddit, playtester P2P e giocatori in locale) di inviare segnalazioni e al team di sviluppo di tracciarle, gestirne il ciclo di vita e convertirle in **Issue GitHub** su [`Feirbran/Crownfall`](https://github.com/Feirbran/Crownfall).

---

## 1. Architettura della Feedback Suite

La suite opera su tre livelli integrati:
1. **Client Modal (`#modal-feedback-form`):** Interfaccia utente rapida e accessibile sia dalla navbar globale che dall'HUD durante la battaglia, con raccolta diagnostica automatica in tempo reale.
2. **Persistence Layer (Ibrido Cloud & Offline):** Salvataggio relazionale su **PostgreSQL 17** (tabella `public.feedbacks` su Supabase) con sincronizzazione atomica e fallback trasparente in `localStorage.crownfall_feedbacks`.
3. **Pannello Admin (`#admin-view-feedbacks`):** Dashboard gestionale integrata con filtri combinati per categoria e stato, statistiche istantanee in pillole, selettori di stato, note di sviluppo e bridge 1-click verso GitHub.

```mermaid
graph TD
    User([Tester / Giocatore]) -->|Compila Feedback| Modal[Modal Feedback Alpha]
    Modal -->|Telemetria Automatica| Diag[Engine Diagnostica: UserAgent, Schermo, Turno, Log]
    Modal -->|Opzione Checked / Click| GHURL[Generatore URL GitHub Issue con Template Markdown]
    GHURL -->|Apre Nuova Scheda| GHIssues[GitHub Repo: Feirbran/Crownfall Issues]
    
    Modal -->|Persistenza| LocalStore[localStorage: crownfall_feedbacks]
    Modal -->|Persistenza| Supabase[Supabase DB: public.feedbacks]

    subgraph Admin Dashboard [Pannello Amministrazione]
        AdminView[Admin View Feedbacks]
        StatusCtrl[Gestione Stati: Nuovo / In Progress / Completato / KO]
        NoteCtrl[Note Interne Sviluppatore]
        LinkCtrl[Collegamento Bidirezionale Issue #]
    end

    LocalStore --> AdminView
    Supabase --> AdminView
    AdminView --> StatusCtrl
    AdminView --> NoteCtrl
    AdminView --> LinkCtrl
    StatusCtrl -->|Update| Supabase
    NoteCtrl -->|Update| Supabase
    LinkCtrl -->|Update| Supabase
```

---

## 2. Tassonomia Categorie e Mapping Etichette GitHub

Ogni feedback appartiene a una categoria funzionale che mappa automaticamente prefisso del titolo ed etichette (*labels*) ufficiali su GitHub:

| Categoria | Identificativo | Prefisso Issue GitHub | Etichette Assegnate (*Labels*) | Destinazione / Ambito |
| :--- | :--- | :--- | :--- | :--- |
| **🐛 Bug Report** | `bug` | `[BUG]` | `bug`, `alpha-feedback` | Errori di logica, freeze, crash, anomalie scacchiera. |
| **⚖️ Card Balance** | `balance` | `[BALANCE]` | `card-balance`, `gameplay`, `alpha-feedback` | Valutazioni bilanciamento, statistiche PV/ATT, costo mana/sangue. |
| **🎨 UI & Grafica** | `ui` | `[UI/UX]` | `ui-visual`, `enhancement`, `alpha-feedback` | Leggibilità testi, proporzioni miniature, layout, contrasto. |
| **💡 Suggestion** | `suggestion` | `[IDEA]` | `enhancement`, `suggestion`, `alpha-feedback` | Idee per nuove carte, keyword, modalità o funzioni di gioco. |
| **⭐ General** | `general` | `[FEEDBACK]` | `alpha-feedback` | Impressioni generali di gioco, ritmo del match, tutorial. |

---

## 3. Generazione URL e Template Markdown per GitHub Issues

Il bridge verso GitHub non richiede autorizzazioni OAuth o token personali dal browser del giocatore: sfrutta il protocollo URL query di GitHub:
```text
https://github.com/Feirbran/Crownfall/issues/new?title={TITLE}&body={BODY}&labels={LABELS}
```

### Struttura del Markdown Body Generato (`buildGitHubIssueUrl`)

```markdown
### 📋 Dettagli Feedback Alpha
- **ID Interno:** `fb_1791644552550_ovelnp`
- **Categoria:** ⚖️ Bilanciamento Carte
- **Valutazione:** ⭐⭐⭐⭐⭐ (5/5)
- **Segnalato da:** federiconavarra93
- **Data Segnalazione:** 10/10/2026, 17:02:32

### 💬 Descrizione della Segnalazione
Mettere a posto lo shuffle del deck

### 🔍 Diagnostica Tecnica & Ambiente
- **Dispositivo / User-Agent:** `Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/155.0.0.0`
- **Risoluzione Viewport:** `2042x1019 (screen: 2560x1440)`
- **Lingua Client:** `it`
- **In Partita:** Sì
- **Dettagli Match:** Turno `p1`, Fase `1`, Duellanti: `Garek` vs `Malakor` (P2P: No)

<details>
<summary>📜 Ultimi Registri di Battaglia (8 eventi)</summary>

```text
[17:02:15] [T1 P1] [INIZIO TURNO] P1 ottiene iniziativa.
[17:02:18] [T1 P1] [AZIONE: EVOCAZIONE] P1 schiera Fante Corazzato in b2.
```
</details>

---
*Creato automaticamente dalla Feedback Suite di Crownfall Alpha v1.0*
```

---

## 4. Macchina a Stati del Feedback (Lifecycle Management)

I feedback ricevuti possono trovarsi in 4 stati distinti:

```mermaid
stateDiagram-v2
    [*] --> nuovo: Invio dal form (Nuovo)
    nuovo --> in_progress: Presa in carico / Creazione Issue GitHub
    in_progress --> completed: Bug risolto / Test superato / Commit pushato
    in_progress --> ko: Non riproducibile / Respinto / Da non implementare
    ko --> in_progress: Ripensamento / Nuovi log disponibili
    completed --> [*]
    ko --> [*]
```

### Definizione degli Stati
- **🟡 `nuovo` (Nuovo / Da Gestire):** Stato iniziale di ogni feedback inserito. Indica una segnalazione non ancora analizzata o presa in carico dallo sviluppatore.
- **🔵 `in_progress` (In Lavorazione / In Fix):** Lo sviluppatore sta attivamente riproducendo o risolvendo il problema. Se lo sviluppatore clicca `🐙 Crea Issue GitHub`, lo stato passa automaticamente a `in_progress`.
- **🟢 `completed` (Completato / Risolto):** Il bug o miglioramento è stato risolto, testato con successo tramite la test suite di regressione e pushato su `origin/main`.
- **🔴 `ko` (KO / Respinto):** La segnalazione non è riproducibile, non è conforme al design di gioco o è stata respinta dopo analisi tecnica.

---

## 5. Schema Dati PostgreSQL (`public.feedbacks`)

La tabella Supabase `public.feedbacks` include colonne dedicate per il tracciamento completo:

```sql
CREATE TABLE IF NOT EXISTS public.feedbacks (
    id TEXT PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    timestamp TEXT,
    formattedDate TEXT,
    category TEXT,
    rating INTEGER DEFAULT 5,
    title TEXT,
    message TEXT,
    contact TEXT,
    "user" TEXT,
    "userId" TEXT,
    diagnostics JSONB,
    status TEXT DEFAULT 'nuovo',
    admin_notes TEXT DEFAULT '',
    github_issue_url TEXT DEFAULT '',
    github_issue_number TEXT DEFAULT ''
);
```

### Indicatori e Metriche nel Dashboard Admin
Il pannello mostra:
- **Filtro Categoria:** `Tutte`, `Bug Report`, `Balance`, `UI/UX`, `Idee`, `Generali`.
- **Filtro Stato:** `Tutti`, `🟡 Nuovi`, `🔵 In Progress`, `🟢 Risolti`, `🔴 KO`.
- **Barra Statistiche Dinamiche:** Pillole interattive cliccabili che aggiornano il filtro con il conteggio in tempo reale per ciascuno stato.
- **Input Note Sviluppatore:** Campo testo per salvare commenti tecnici (es. *«Risolto nel commit 117838f»* o *«Non riproducibile su Chrome»*).
- **Badge e Collegamento Issue:** Tasto `🐙 Crea Issue GitHub ↗` e `🔗 Collega #` che permette di inserire il numero o link dell'issue aperta per navigazione istantanea.
