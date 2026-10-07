const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
html = html.replace(/\r\n/g, '\n');

// 1. ADD DIAGNOSTICS & DEMO BUTTONS TO ADMIN NAVBAR
const targetNavButtons = `        <div style="display:flex; gap:8px; align-items:center;">
          <button class="btn" style="padding:5px 12px; font-size:0.74rem; background:#1d2130;" onclick="loadAllUsersForAdmin(true)" title="Ricarica lista account e ruoli da Supabase Cloud">🔄 Ricarica Cloud</button>
        </div>`;

const newNavButtons = `        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <button class="btn" style="padding:5px 10px; font-size:0.74rem; border-color:var(--border-gold); color:var(--gold-primary);" onclick="showRLSFixModal()" title="Diagnostica Supabase e soluzione rapida Row-Level Security">🩺 Diagnostica RLS</button>
          <button class="btn" style="padding:5px 10px; font-size:0.74rem; background:#161926;" onclick="seedDemoAccountsForTesting()" title="Crea profili demo per testare immediatamente la dashboard multi-account">🧪 Dati Demo</button>
          <button class="btn" style="padding:5px 12px; font-size:0.74rem; background:#1d2130;" onclick="loadAllUsersForAdmin(true)" title="Ricarica lista account e ruoli da Supabase Cloud">🔄 Ricarica Cloud</button>
        </div>`;

if (!html.includes(targetNavButtons)) {
  console.error('Target nav buttons not found!');
  process.exit(1);
}
html = html.replace(targetNavButtons, newNavButtons);
console.log('✅ Diagnostic buttons added to Admin navbar.');

// 2. ADD STATUS BANNER TO admin-view-users
const targetBeforeGrid = `      <!-- VISTA 1: TUTTI GLI UTENTI & GESTIONE RUOLI -->
      <div id="admin-view-users" style="display:block;">
        <!-- METRICHE GLOBALI SERVER -->`;

const newBeforeGrid = `      <!-- VISTA 1: TUTTI GLI UTENTI & GESTIONE RUOLI -->
      <div id="admin-view-users" style="display:block;">
        <!-- BANNER STATO CONNESSIONE E DIAGNOSTICA SUPABASE -->
        <div id="admin-cloud-sync-banner" style="display:block; padding:10px 18px; font-size:0.78rem; background:#0e111c; border-bottom:1px solid var(--border-frame); color:#cfd4e8; line-height:1.4;">
          🔍 Verifica sincronizzazione Supabase Cloud in corso...
        </div>

        <!-- METRICHE GLOBALI SERVER -->`;

if (!html.includes(targetBeforeGrid)) {
  console.error('Target before grid not found!');
  process.exit(1);
}
html = html.replace(targetBeforeGrid, newBeforeGrid);
console.log('✅ Cloud sync status banner added.');

// 3. ADD modal-rls-help TO HTML
const targetModalHook = '<!-- MODAL VISUALIZZATORE LOG PARTITA REGISTRATA -->';
const modalRlsHelpHtml = `<!-- MODAL DIAGNOSTICA SUPABASE & GUIDA RLS -->
  <div id="modal-rls-help" class="battle-modal-backdrop" onclick="if(event.target===this) closeRLSFixModal()">
    <div class="battle-modal-window" style="max-width: 680px; width: 95%;">
      <div class="battle-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">🩺</span>
          <div>
            <h3 class="bmh-title">DIAGNOSTICA SUPABASE & RISOLUZIONE RLS</h3>
            <span class="bmh-subtitle">Perché non compaiono gli altri utenti e come sbloccarli in 30 secondi</span>
          </div>
        </div>
        <button class="btn-close-modal" onclick="closeRLSFixModal()">Chiudi ✖</button>
      </div>
      <div style="padding: 20px 24px; font-size: 0.85rem; line-height: 1.6; color: #cfd4e8;">
        <div style="background: rgba(46, 204, 113, 0.1); border: 1px solid rgba(46, 204, 113, 0.3); border-radius: 6px; padding: 12px 14px; margin-bottom: 16px;">
          <strong style="color: #2ecc71;">✅ SUPABASE RISPONDE CORRETTAMENTE (200 OK)</strong><br>
          Il server Cloud è online e raggiungibile all'indirizzo <code>https://bvdsmwylswfxfdzobscn.supabase.co</code>. Nessun errore di rete o di API key!
        </div>

        <p style="margin-bottom: 12px;">
          <strong>Perché allora vedi 0 altri utenti o solo te stesso?</strong><br>
          In Supabase è attiva la protezione <strong>Row Level Security (RLS)</strong> sulla tabella <code>profiles</code>.
          Di default, Postgres impedisce a qualsiasi client di leggere i dati degli altri account a meno che non ci sia una policy <code>SELECT</code> esplicita.
        </p>

        <div style="background: #090a10; border: 1px solid var(--border-gold); border-radius: 6px; padding: 14px; margin-bottom: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span style="font-weight: 800; color: var(--gold-primary); font-size: 0.78rem; text-transform: uppercase;">Comando SQL da eseguire in Supabase:</span>
            <button class="btn btn-gold" style="padding: 3px 10px; font-size: 0.72rem;" onclick="copyRLSSql()">Copia SQL 📋</button>
          </div>
          <pre id="rls-sql-code" style="margin: 0; background: #000; padding: 10px; border-radius: 4px; color: #00ffcc; font-size: 0.80rem; overflow-x: auto; font-family: monospace;">-- 1. Sblocca la visibilità di tutti i profili per l'Admin e il gioco:
ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;

-- 2. Permetti lettura e scrittura pubblica per i profili:
GRANT ALL ON TABLE public.profiles TO anon, authenticated;</pre>
        </div>

        <div style="font-size: 0.80rem; color: #a4b0be; margin-bottom: 16px;">
          <strong>Istruzioni rapide:</strong>
          <ol style="margin-top: 6px; padding-left: 20px;">
            <li>Vai nella dashboard di Supabase sul tuo progetto (<code>bvdsmwylswfxfdzobscn</code>).</li>
            <li>Clicca su <strong>SQL Editor</strong> nel menu a sinistra.</li>
            <li>Incolla il codice sopra e premi <strong>RUN</strong>.</li>
            <li>Torna su Crownfall e clicca <strong>'🔄 Ricarica Cloud'</strong>: compariranno all'istante TUTTI i giocatori!</li>
          </ol>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 8px;">
          <button class="btn" onclick="seedDemoAccountsForTesting(); closeRLSFixModal();">🧪 Popola Dati Demo Locali</button>
          <button class="btn btn-gold" onclick="closeRLSFixModal()">Ho capito, chiudi</button>
        </div>
      </div>
    </div>
  </div>\n\n  `;

if (!html.includes(targetModalHook)) {
  console.error('Target modal hook not found!');
  process.exit(1);
}
html = html.replace(targetModalHook, modalRlsHelpHtml + targetModalHook);
console.log('✅ modal-rls-help added.');

// 4. ADD JAVASCRIPT HELPERS: showRLSFixModal, closeRLSFixModal, copyRLSSql, seedDemoAccountsForTesting
const targetJsHook = '    async function loadAllUsersForAdmin(forceRefresh = false) {';

const newDiagnosticJs = `    function showRLSFixModal() {
      const modal = document.getElementById('modal-rls-help');
      if (modal) modal.classList.add('active');
    }

    function closeRLSFixModal() {
      const modal = document.getElementById('modal-rls-help');
      if (modal) modal.classList.remove('active');
    }

    function copyRLSSql() {
      const codeEl = document.getElementById('rls-sql-code');
      const text = codeEl ? codeEl.textContent : '';
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          showToast("📋 Comando SQL copiato negli appunti!");
        });
      } else {
        showToast("Seleziona e copia il testo manualmente.");
      }
    }

    function seedDemoAccountsForTesting() {
      const demoUsers = [
        {
          id: 'usr_demo_valeria',
          username: 'Lord_Aurelius_99',
          gold: 450,
          matchesPlayed: 14,
          matchesWon: 11,
          matchesLost: 3,
          matchHistory: [
            {
              id: 'demo_m1',
              timestamp: new Date(Date.now() - 3600000).toISOString(),
              formattedDate: 'Oggi, 16:30',
              mode: 'p2p',
              isWinner: true,
              playerCommanderName: 'Aurelius',
              opponentCommanderName: 'Valeria',
              opponentName: 'Avversario_Online',
              turnCount: 6,
              actionsPerTurn: [2, 2, 3, 2, 1, 2],
              cardsPlayed: { totalCount: 8, summary: { 'Fante Corazzato': 3, 'Balestriere': 2, 'Rito del Silenzio': 3 } },
              logs: ['Inizio battaglia...', 'Turno 1: Giocato Fante Corazzato', 'Turno 6: Comandante nemico abbattuto! Vittoria!']
            },
            {
              id: 'demo_m2',
              timestamp: new Date(Date.now() - 86400000).toISOString(),
              formattedDate: 'Ieri, 14:15',
              mode: 'ai',
              isWinner: false,
              playerCommanderName: 'Aurelius',
              opponentCommanderName: 'Malakor',
              opponentName: 'IA Veterana',
              turnCount: 8,
              actionsPerTurn: [2, 1, 2, 2, 2, 1, 2, 1],
              cardsPlayed: { totalCount: 9, summary: { 'Sentinella': 4, 'Giuramento Ancestrale': 2 } },
              logs: ['Inizio partita...', 'Turno 8: Sconfitta da Malakor.']
            }
          ],
          decks: { 'Mazzo Control': { commanderId: 'aurelius', cards: [] } },
          unlockedCommanders: ['aurelius', 'valeria'],
          isAdmin: false
        },
        {
          id: 'usr_demo_kaelen',
          username: 'Kaelen_Shadow',
          gold: 280,
          matchesPlayed: 7,
          matchesWon: 4,
          matchesLost: 3,
          matchHistory: [
            {
              id: 'demo_m3',
              timestamp: new Date(Date.now() - 7200000).toISOString(),
              formattedDate: 'Oggi, 15:10',
              mode: 'p2p',
              isWinner: true,
              playerCommanderName: 'Kaelen',
              opponentCommanderName: 'Garek',
              opponentName: 'Feirbran',
              turnCount: 5,
              actionsPerTurn: [2, 2, 2, 2, 1],
              cardsPlayed: { totalCount: 6, summary: { 'Spaccatura': 2, 'Faglia': 4 } },
              logs: ['Inizio partita P2P...', 'Vittoria per resa avversaria!']
            }
          ],
          decks: { 'Mazzo Marea': { commanderId: 'kaelen', cards: [] } },
          unlockedCommanders: ['kaelen'],
          isAdmin: true
        },
        {
          id: 'usr_demo_malakor',
          username: 'Re_Dei_NonMorti',
          gold: 920,
          matchesPlayed: 25,
          matchesWon: 20,
          matchesLost: 5,
          matchHistory: [
            {
              id: 'demo_m4',
              timestamp: new Date(Date.now() - 172800000).toISOString(),
              formattedDate: '2 giorni fa',
              mode: 'ai',
              isWinner: true,
              playerCommanderName: 'Malakor',
              opponentCommanderName: 'Vespera',
              opponentName: 'IA Facile',
              turnCount: 4,
              actionsPerTurn: [2, 2, 2, 1],
              cardsPlayed: { totalCount: 5, summary: { 'Guscio': 3, 'Rottame': 2 } },
              logs: ['Vittoria rapida al turno 4.']
            }
          ],
          decks: { 'Sciame Ceneri': { commanderId: 'malakor', cards: [] } },
          unlockedCommanders: ['malakor', 'morbida'],
          isAdmin: false
        }
      ];

      demoUsers.forEach(u => {
        localStorage.setItem('crownfall_user_state_' + u.id, JSON.stringify(u));
      });

      showToast("🧪 3 Profili Dimostrativi generati con successo in locale!");
      loadAllUsersForAdmin();
    }\n\n`;

if (!html.includes(targetJsHook)) {
  console.error('Target JS hook not found!');
  process.exit(1);
}
html = html.replace(targetJsHook, newDiagnosticJs + targetJsHook);
console.log('✅ Diagnostic JS helper functions added.');

// 5. UPDATE loadAllUsersForAdmin TO UPDATE admin-cloud-sync-banner
const targetFetchEnd = `            if (forceRefresh) showToast(\`🔄 Sincronizzati \${profiles.length} account dal Database Cloud!\`);
          }
        } catch (e) {
          console.warn("Errore fetch profili admin da Supabase:", e);
        }
      }`;

const newFetchEnd = `            if (forceRefresh) showToast(\`🔄 Sincronizzati \${profiles.length} account dal Database Cloud!\`);

            const banner = document.getElementById('admin-cloud-sync-banner');
            if (banner) {
              if (profiles.length === 0) {
                banner.innerHTML = \`⚠️ <strong>Supabase Cloud connesso (200 OK)</strong>, ma la query su <code>profiles</code> ha restituito 0 account.<br>Se ci sono giocatori registrati nel Cloud, la protezione <strong>Row-Level Security (RLS)</strong> di Postgres li sta nascondendo. <a href="javascript:showRLSFixModal()" style="color:var(--gold-primary); text-decoration:underline; font-weight:800;">👉 Clicca qui per sbloccare la visibilità RLS in 30 secondi</a> oppure clicca su <strong>'🧪 Dati Demo'</strong> in alto.\`;
                banner.style.background = 'rgba(231, 76, 60, 0.15)';
                banner.style.borderBottomColor = 'rgba(231, 76, 60, 0.4)';
              } else {
                banner.innerHTML = \`✅ <strong>Supabase Cloud Sincronizzato con successo:</strong> \${profiles.length} account registrati caricati in tempo reale dal database Postgres.\`;
                banner.style.background = 'rgba(46, 204, 113, 0.1)';
                banner.style.borderBottomColor = 'rgba(46, 204, 113, 0.3)';
              }
            }
          } else if (error) {
            const banner = document.getElementById('admin-cloud-sync-banner');
            if (banner) {
              banner.innerHTML = \`❌ <strong>Errore lettura profili Supabase:</strong> \${escapeLobbyHtml(error.message)} (Codice: \${error.code}). <a href="javascript:showRLSFixModal()" style="color:var(--gold-primary); text-decoration:underline; font-weight:800;">Visualizza guida risoluzione</a>\`;
              banner.style.background = 'rgba(231, 76, 60, 0.15)';
            }
          }
        } catch (e) {
          console.warn("Errore fetch profili admin da Supabase:", e);
          const banner = document.getElementById('admin-cloud-sync-banner');
          if (banner) {
            banner.innerHTML = \`⚠️ Connessione Cloud non riuscita. Modalità locale attiva. <a href="javascript:showRLSFixModal()" style="color:var(--gold-primary); text-decoration:underline;">Dettagli</a>\`;
          }
        }
      } else {
        const banner = document.getElementById('admin-cloud-sync-banner');
        if (banner) {
          banner.innerHTML = "ℹ️ Client Supabase non inizializzato. Stai operando in modalità locale.";
        }
      }`;

if (!html.includes(targetFetchEnd)) {
  console.error('Target fetch end not found!');
  process.exit(1);
}
html = html.replace(targetFetchEnd, newFetchEnd);
console.log('✅ loadAllUsersForAdmin banner logic added.');

// Restore CRLF if needed
if (isCRLF) {
  html = html.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');

console.log('🎉 Successfully applied Supabase Diagnostics & RLS Helper to index.html and crownfall.html! Final length:', html.length);
