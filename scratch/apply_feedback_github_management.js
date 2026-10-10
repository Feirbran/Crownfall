const fs = require('fs');

console.log("=== APPLYING GITHUB ISSUES & FEEDBACK LIFECYCLE MANAGEMENT ===");

let indexContent = fs.readFileSync('index.html', 'utf8');

// Normalize line endings to LF for consistent replacement
const isCRLF = indexContent.includes('\r\n');
let norm = indexContent.replace(/\r\n/g, '\n');

// 1. UPDATE I18N DICTIONARIES (Italian & English)
const itMarker = `feedback_empty_err: "Inserisci una descrizione prima di inviare il feedback!"`;
const itReplacement = `feedback_empty_err: "Inserisci una descrizione prima di inviare il feedback!",
        feedback_github_chk: "🐙 Apri contemporaneamente come Issue su GitHub",
        feedback_github_direct_btn: "🐙 Anteprima Issue",
        feedback_status_all: "Tutti gli Stati",
        feedback_status_nuovo: "Nuovo",
        feedback_status_in_progress: "In Progress",
        feedback_status_completed: "Risolto",
        feedback_status_ko: "KO / Respinto"`;

if (!norm.includes(itMarker)) {
  console.error("Could not find IT I18N marker!");
  process.exit(1);
}
norm = norm.replace(itMarker, itReplacement);
console.log("Updated Italian I18N dictionary ✅");

const enMarker = `feedback_empty_err: "Please enter a description before submitting feedback!"`;
const enReplacement = `feedback_empty_err: "Please enter a description before submitting feedback!",
        feedback_github_chk: "🐙 Also open automatically as an Issue on GitHub",
        feedback_github_direct_btn: "🐙 Preview Issue",
        feedback_status_all: "All Statuses",
        feedback_status_nuovo: "New",
        feedback_status_in_progress: "In Progress",
        feedback_status_completed: "Resolved",
        feedback_status_ko: "Rejected / KO"`;

if (!norm.includes(enMarker)) {
  console.error("Could not find EN I18N marker!");
  process.exit(1);
}
norm = norm.replace(enMarker, enReplacement);
console.log("Updated English I18N dictionary ✅");

// 2. UPDATE applyLanguage() FOR FEEDBACK MODAL
const applyLangMarker = `      const fbBtnSubmit = document.getElementById('fb-btn-submit');
      if (fbBtnSubmit) fbBtnSubmit.textContent = isEn ? 'SUBMIT FEEDBACK 🚀' : 'INVIA SEGNALAZIONE 🚀';`;

const applyLangReplacement = `      const fbBtnSubmit = document.getElementById('fb-btn-submit');
      if (fbBtnSubmit) fbBtnSubmit.textContent = isEn ? 'SUBMIT FEEDBACK 🚀' : 'INVIA SEGNALAZIONE 🚀';
      const fbLblGh = document.getElementById('fb-lbl-github-chk');
      if (fbLblGh) fbLblGh.textContent = isEn ? '🐙 Also open automatically as an Issue on GitHub' : '🐙 Apri contemporaneamente come Issue su GitHub';
      const fbBtnGh = document.getElementById('fb-btn-github-direct');
      if (fbBtnGh) fbBtnGh.innerHTML = isEn ? '<span>🐙 Preview Issue</span> ↗' : '<span>🐙 Anteprima Issue</span> ↗';`;

if (!norm.includes(applyLangMarker)) {
  console.error("Could not find applyLanguage marker!");
  process.exit(1);
}
norm = norm.replace(applyLangMarker, applyLangReplacement);
console.log("Updated applyLanguage() with GitHub feedback texts ✅");

// 3. UPDATE FEEDBACK MODAL HTML (#modal-feedback-form)
const modalHtmlMarker = `        <!-- Box diagnostica automatica -->
        <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); border-radius:4px; padding:8px 12px; font-size:0.72rem; color:var(--text-muted); display:flex; align-items:center; gap:8px;">
          <span>ℹ️</span>
          <span id="fb-info-diagnostics">Dati tecnici (browser, risoluzione, utente e stato partita) verranno allegati automaticamente per facilitare la risoluzione.</span>
        </div>

        <!-- Pulsanti azione -->`;

const modalHtmlReplacement = `        <!-- Box diagnostica automatica -->
        <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); border-radius:4px; padding:8px 12px; font-size:0.72rem; color:var(--text-muted); display:flex; align-items:center; gap:8px;">
          <span>ℹ️</span>
          <span id="fb-info-diagnostics">Dati tecnici (browser, risoluzione, utente e stato partita) verranno allegati automaticamente per facilitare la risoluzione.</span>
        </div>

        <!-- Integrazione Tracciamento GitHub Issue -->
        <div style="background:rgba(56,139,253,0.08); border:1px solid rgba(56,139,253,0.25); border-radius:4px; padding:8px 12px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-size:0.76rem; color:#cfe2ff; margin:0; user-select:none;">
            <input type="checkbox" id="fb-chk-github-issue" checked style="accent-color:#388bfd; cursor:pointer; width:15px; height:15px;">
            <span id="fb-lbl-github-chk">🐙 Apri contemporaneamente come Issue su GitHub</span>
          </label>
          <button type="button" class="btn" onclick="openGitHubIssueDirectFromModal()" id="fb-btn-github-direct" style="background:#171d2c; border:1px solid #388bfd; color:#79c0ff; font-size:0.72rem; padding:4px 9px;" title="Apri subito la pagina di creazione Issue su GitHub con tutti i dati compilati">
            <span>🐙 Anteprima Issue</span> ↗
          </button>
        </div>

        <!-- Pulsanti azione -->`;

if (!norm.includes(modalHtmlMarker)) {
  console.error("Could not find modal HTML marker!");
  process.exit(1);
}
norm = norm.replace(modalHtmlMarker, modalHtmlReplacement);
console.log("Updated Feedback Modal HTML ✅");

// 4. UPDATE ADMIN VIEW FEEDBACKS HTML (#admin-view-feedbacks)
const adminViewMarker = `      <!-- VISTA 3: FEEDBACK RICEVUTI DAI TESTER (REDDIT & BETA) -->
      <div id="admin-view-feedbacks" style="display:none;">
        <div style="padding:10px 18px; background:#0c0e17; border-bottom:1px solid var(--border-frame); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span style="font-size:0.76rem; color:var(--gold-primary); font-weight:800; text-transform:uppercase;">Filtra Categoria:</span>
            <select id="admin-feedback-filter-cat" onchange="renderAdminFeedbacksTable()" style="padding:6px 10px; background:#080910; border:1px solid var(--border-frame); color:#fff; border-radius:4px; font-size:0.76rem;">
              <option value="all">Tutte le Categorie</option>
              <option value="bug">🐛 Solo Bug Report</option>
              <option value="balance">⚖️ Bilanciamento Carte</option>
              <option value="ui">🎨 UI & Grafica</option>
              <option value="suggestion">💡 Suggerimenti & Idee</option>
              <option value="general">⭐ Impressioni Generali</option>
            </select>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-gold" style="padding:5px 12px; font-size:0.74rem;" onclick="exportAllFeedbacksJson()" title="Scarica tutti i feedback raccolti in formato JSON">💾 Esporta Feedback JSON</button>
          </div>
        </div>

        <div id="admin-feedbacks-container" style="padding:14px 18px; max-height:52vh; overflow-y:auto; display:flex; flex-direction:column; gap:10px;">
          <!-- Popolato dinamicamente da renderAdminFeedbacksTable() -->
        </div>
      </div>`;

const adminViewReplacement = `      <!-- VISTA 3: FEEDBACK RICEVUTI DAI TESTER (REDDIT & BETA) -->
      <div id="admin-view-feedbacks" style="display:none;">
        <div style="padding:10px 18px; background:#0c0e17; border-bottom:1px solid var(--border-frame); display:flex; flex-direction:column; gap:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
              <div style="display:flex; align-items:center; gap:6px;">
                <span style="font-size:0.76rem; color:var(--gold-primary); font-weight:800; text-transform:uppercase;">Categoria:</span>
                <select id="admin-feedback-filter-cat" onchange="renderAdminFeedbacksTable()" style="padding:5px 9px; background:#080910; border:1px solid var(--border-frame); color:#fff; border-radius:4px; font-size:0.76rem;">
                  <option value="all">Tutte le Categorie</option>
                  <option value="bug">🐛 Solo Bug Report</option>
                  <option value="balance">⚖️ Bilanciamento Carte</option>
                  <option value="ui">🎨 UI & Grafica</option>
                  <option value="suggestion">💡 Suggerimenti & Idee</option>
                  <option value="general">⭐ Impressioni Generali</option>
                </select>
              </div>
              <div style="display:flex; align-items:center; gap:6px;">
                <span style="font-size:0.76rem; color:var(--gold-primary); font-weight:800; text-transform:uppercase;">Stato:</span>
                <select id="admin-feedback-filter-status" onchange="renderAdminFeedbacksTable()" style="padding:5px 9px; background:#080910; border:1px solid var(--border-frame); color:#fff; border-radius:4px; font-size:0.76rem;">
                  <option value="all">Tutti gli Stati</option>
                  <option value="nuovo">🟡 Nuovi (Da Gestire)</option>
                  <option value="in_progress">🔵 In Progress (In Fix)</option>
                  <option value="completed">🟢 Completati / Risolti</option>
                  <option value="ko">🔴 KO / Respinti</option>
                </select>
              </div>
            </div>
            <div style="display:flex; gap:8px;">
              <button class="btn" style="padding:5px 11px; font-size:0.74rem; background:#161926;" onclick="refreshAdminFeedbacks()" title="Ricarica i feedback da Supabase Cloud e storage locale">🔄 Aggiorna</button>
              <button class="btn btn-gold" style="padding:5px 12px; font-size:0.74rem;" onclick="exportAllFeedbacksJson()" title="Scarica tutti i feedback raccolti in formato JSON">💾 Esporta JSON</button>
            </div>
          </div>
          <!-- Barra Pills Riepilogo Statistiche Stati Feedback -->
          <div id="admin-feedback-stats-bar" style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; font-size:0.72rem;">
            <!-- Popolato dinamicamente da renderAdminFeedbacksTable() -->
          </div>
        </div>

        <div id="admin-feedbacks-container" style="padding:14px 18px; max-height:52vh; overflow-y:auto; display:flex; flex-direction:column; gap:10px;">
          <!-- Popolato dinamicamente da renderAdminFeedbacksTable() -->
        </div>
      </div>`;

if (!norm.includes(adminViewMarker)) {
  console.error("Could not find admin view HTML marker!");
  process.exit(1);
}
norm = norm.replace(adminViewMarker, adminViewReplacement);
console.log("Updated Admin View Feedbacks HTML ✅");

// 5. UPDATE FEEDBACK JAVASCRIPT SYSTEM
// We replace selectFeedbackCategory, submitUserFeedback, loadAllFeedbacksForAdmin, renderAdminFeedbacksTable, exportAllFeedbacksJson
const jsOldStart = `    function selectFeedbackCategory(cat) {`;
const jsOldEnd = `    function exportAllFeedbacksJson() {
      if (!adminFeedbacksCache || adminFeedbacksCache.length === 0) {
        showToast("Nessun feedback disponibile per l'esportazione.");
        return;
      }
      try {
        const jsonStr = JSON.stringify(adminFeedbacksCache, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = \`crownfall_beta_feedbacks_\${new Date().toISOString().slice(0, 10)}.json\`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("💾 Feedback esportati in JSON con successo!");
      } catch (e) {
        console.error("Errore export feedback JSON:", e);
        showToast("Errore durante l'esportazione del file.");
      }
    }`;

const oldJsBlockIndex = norm.indexOf(jsOldStart);
const oldJsBlockEndIndex = norm.indexOf(jsOldEnd);

if (oldJsBlockIndex === -1 || oldJsBlockEndIndex === -1) {
  console.error("Could not find old JS feedback block!");
  process.exit(1);
}

const jsOldBlock = norm.substring(oldJsBlockIndex, oldJsBlockEndIndex + jsOldEnd.length);

const jsNewBlock = `    function selectFeedbackCategory(cat) {
      currentFeedbackCategory = cat;
      const cats = ['bug', 'balance', 'ui', 'suggestion', 'general'];
      cats.forEach(c => {
        const btn = document.getElementById(\`fb-cat-\${c}\`);
        if (btn) {
          if (c === cat) {
            btn.className = 'btn active';
            btn.style.background = 'var(--bg-gold-glow, rgba(229,185,88,0.2))';
            btn.style.borderColor = 'var(--gold-primary)';
          } else {
            btn.className = 'btn';
            btn.style.background = '#141724';
            btn.style.borderColor = 'var(--border-frame)';
          }
        }
      });
      // Auto-check GitHub Issue per segnalazioni tecniche
      const ghChk = document.getElementById('fb-chk-github-issue');
      if (ghChk && (cat === 'bug' || cat === 'balance' || cat === 'ui')) {
        ghChk.checked = true;
      }
    }

    function setFeedbackRating(stars) {
      currentFeedbackRating = Math.max(1, Math.min(5, stars));
      for (let i = 1; i <= 5; i++) {
        const btn = document.getElementById(\`fb-star-\${i}\`);
        if (btn) {
          if (i <= currentFeedbackRating) {
            btn.style.background = 'rgba(229,185,88,0.2)';
            btn.style.borderColor = 'var(--border-gold)';
            btn.style.color = '#fff';
          } else {
            btn.style.background = '#141724';
            btn.style.borderColor = 'var(--border-frame)';
            btn.style.color = 'var(--text-muted)';
          }
        }
      }
    }

    /* GITHUB ISSUES GENERATOR ENGINE */
    function buildGitHubIssueUrl(fb) {
      const repo = "Feirbran/Crownfall";
      const cat = fb.category || 'general';
      
      const prefixes = {
        'bug': '[BUG]',
        'balance': '[BALANCE]',
        'ui': '[UI/UX]',
        'suggestion': '[IDEA]',
        'general': '[FEEDBACK]'
      };
      
      const labelMap = {
        'bug': 'bug,alpha-feedback',
        'balance': 'card-balance,gameplay,alpha-feedback',
        'ui': 'ui-visual,enhancement,alpha-feedback',
        'suggestion': 'enhancement,suggestion,alpha-feedback',
        'general': 'alpha-feedback'
      };

      const catNames = {
        'bug': '🐛 Bug Report',
        'balance': '⚖️ Bilanciamento Carte',
        'ui': '🎨 UI & Grafica',
        'suggestion': '💡 Suggerimento / Idea',
        'general': '⭐ Impressione Generale'
      };

      const prefix = prefixes[cat] || '[FEEDBACK]';
      const cleanTitle = fb.title ? String(fb.title).replace(/^\\[.*?\\]\\s*/, '') : 'Alpha Feedback';
      const issueTitle = \`\${prefix} \${cleanTitle}\`;
      const labels = labelMap[cat] || 'alpha-feedback';

      const author = fb.contact || fb.user || 'Anonimo';
      const authorDetail = (fb.user && fb.user !== 'Guest') ? \`\${author} (User: \${fb.user})\` : author;
      const stars = '⭐'.repeat(fb.rating || 5);
      const diag = fb.diagnostics || {};

      let diagSection = \`### 🔍 Diagnostica Tecnica & Ambiente\\n\` +
        \`- **Dispositivo / User-Agent:** \\\`\${diag.userAgent || 'N/D'}\\\`\\n\` +
        \`- **Risoluzione Viewport:** \\\`\${diag.screen || 'N/D'}\\\`\\n\` +
        \`- **Lingua Client:** \\\`\${diag.language || 'it'}\\\`\\n\` +
        \`- **In Partita:** \${diag.inMatch ? 'Sì' : 'No'}\\n\`;

      if (diag.inMatch) {
        diagSection += \`- **Dettagli Match:** Turno \\\`\${diag.turn || 'N/D'}\\\`, Fase \\\`\${diag.turnPhase || 'N/D'}\\\`, Duellanti: \\\`\${diag.player1 || 'P1'}\\\` vs \\\`\${diag.player2 || 'P2'}\\\` (P2P: \${diag.isP2P ? 'Sì' : 'No'})\\n\`;
      }

      if (Array.isArray(diag.recentLogs) && diag.recentLogs.length > 0) {
        diagSection += \`\\n<details>\\n<summary>📜 Ultimi Registri di Battaglia (\${diag.recentLogs.length} eventi)</summary>\\n\\n\\\`\\\`\\\`text\\n\${diag.recentLogs.join('\\n')}\\n\\\`\\\`\\\`\\n</details>\\n\`;
      }

      const issueBody = \`### 📋 Dettagli Feedback Alpha
- **ID Interno:** \\\`\${fb.id || 'N/D'}\\\`
- **Categoria:** \${catNames[cat] || cat}
- **Valutazione:** \${stars} (\${fb.rating || 5}/5)
- **Segnalato da:** \${authorDetail}
- **Data Segnalazione:** \${fb.formattedDate || fb.timestamp || new Date().toLocaleString()}

### 💬 Descrizione della Segnalazione
\${fb.message || 'Nessuna descrizione specificata.'}

\${diagSection}

---
*Creato automaticamente dalla Feedback Suite di Crownfall Alpha v1.0*\`;

      return \`https://github.com/\${repo}/issues/new?title=\${encodeURIComponent(issueTitle)}&body=\${encodeURIComponent(issueBody)}&labels=\${encodeURIComponent(labels)}\`;
    }

    function openGitHubIssueDirectFromModal() {
      const msgInp = document.getElementById('fb-input-message');
      const msg = msgInp ? msgInp.value.trim() : '';
      const titleInp = document.getElementById('fb-input-title');
      const contactInp = document.getElementById('fb-input-contact');
      const title = (titleInp && titleInp.value.trim()) ? titleInp.value.trim() : (currentFeedbackCategory.toUpperCase() + ' - Alpha Feedback');
      const contact = contactInp ? contactInp.value.trim() : '';

      const diag = collectFeedbackDiagnostics();
      const tempFb = {
        id: 'fb_preview_' + Date.now(),
        category: currentFeedbackCategory,
        rating: currentFeedbackRating,
        title: title,
        message: msg || '(Descrizione provvisoria da completare su GitHub)',
        contact: contact,
        user: diag.user,
        userId: diag.userId,
        diagnostics: diag
      };

      const url = buildGitHubIssueUrl(tempFb);
      window.open(url, '_blank');
      showToast("🐙 Anteprima Issue aperta su GitHub in nuova scheda!");
    }

    function collectFeedbackDiagnostics() {
      const diag = {
        userAgent: navigator.userAgent,
        language: currentLanguage,
        screen: \`\${window.innerWidth}x\${window.innerHeight} (screen: \${window.screen.width}x\${window.screen.height})\`,
        user: (typeof currentUser !== 'undefined' && currentUser) ? currentUser.username : 'Guest',
        userId: (typeof currentUser !== 'undefined' && currentUser) ? currentUser.id : 'guest',
        inMatch: false
      };

      if (typeof battleState !== 'undefined' && battleState) {
        diag.inMatch = true;
        diag.turn = battleState.turn;
        diag.turnPhase = battleState.turnPhase;
        diag.isP2P = !!battleState.isP2P;
        diag.player1 = (battleState.p1 && battleState.p1.commander) ? battleState.p1.commander.name : null;
        diag.player2 = (battleState.p2 && battleState.p2.commander) ? battleState.p2.commander.name : null;
        diag.recentLogs = Array.isArray(battleState.logs) ? battleState.logs.slice(-8) : [];
      }
      return diag;
    }

    async function submitUserFeedback() {
      const msgInp = document.getElementById('fb-input-message');
      const msg = msgInp ? msgInp.value.trim() : '';

      if (!msg) {
        showToast(t('feedback_empty_err'));
        if (msgInp) msgInp.focus();
        return;
      }

      const titleInp = document.getElementById('fb-input-title');
      const contactInp = document.getElementById('fb-input-contact');
      const title = (titleInp && titleInp.value.trim()) ? titleInp.value.trim() : (currentFeedbackCategory.toUpperCase() + ' - Alpha Feedback');
      const contact = contactInp ? contactInp.value.trim() : '';

      if (contact) {
        try { localStorage.setItem('crownfall_feedback_contact', contact); } catch (e) {}
      }

      const diag = collectFeedbackDiagnostics();

      const feedbackItem = {
        id: 'fb_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
        timestamp: new Date().toISOString(),
        formattedDate: new Date().toLocaleString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        category: currentFeedbackCategory,
        rating: currentFeedbackRating,
        title: title,
        message: msg,
        contact: contact,
        user: diag.user,
        userId: diag.userId,
        diagnostics: diag,
        status: 'nuovo',
        admin_notes: '',
        github_issue_url: '',
        github_issue_number: ''
      };

      // Controllo opzione GitHub Issue
      const ghChk = document.getElementById('fb-chk-github-issue');
      const openOnGit = !!(ghChk && ghChk.checked);
      let ghUrl = '';
      if (openOnGit) {
        ghUrl = buildGitHubIssueUrl(feedbackItem);
        try {
          window.open(ghUrl, '_blank');
        } catch(e) {
          console.warn("Popup bloccato dal browser per GitHub Issue:", e);
        }
      }

      // 1. Salva in LocalStorage
      let localFeedbacks = [];
      try {
        localFeedbacks = JSON.parse(localStorage.getItem('crownfall_feedbacks') || '[]');
      } catch (e) {}
      localFeedbacks.unshift(feedbackItem);
      try {
        localStorage.setItem('crownfall_feedbacks', JSON.stringify(localFeedbacks));
      } catch (e) {}

      // 2. Tenta invio a Supabase Cloud
      if (typeof sbClient !== 'undefined' && sbClient) {
        try {
          const { error } = await sbClient.from('feedbacks').insert([feedbackItem]);
          if (error) {
            console.warn("Supabase table 'feedbacks' insert fallback:", error.message);
            if (typeof userState !== 'undefined' && userState) {
              userState._feedbacks = userState._feedbacks || [];
              userState._feedbacks.unshift(feedbackItem);
              if (typeof saveCloudState === 'function') saveCloudState();
            }
          }
        } catch (e) {
          console.warn("Errore salvataggio feedback su cloud:", e);
        }
      }

      closeFeedbackModal();
      if (openOnGit) {
        showToast("Grazie! Feedback salvato e scheda GitHub aperta per l'Issue 🐙");
      } else {
        showToast(t('feedback_success_toast'));
      }

      // Se il pannello admin è aperto, aggiorna la cache e la vista
      if (typeof loadAllFeedbacksForAdmin === 'function') {
        loadAllFeedbacksForAdmin().then(() => {
          if (typeof renderAdminFeedbacksTable === 'function' && typeof currentAdminActiveTab !== 'undefined' && currentAdminActiveTab === 'feedbacks') {
            renderAdminFeedbacksTable();
          }
        });
      }
    }

    /* ==========================================================================
       ADMIN FEEDBACKS VIEWER & LIFECYCLE MANAGEMENT SUITE
       ========================================================================== */
    let adminFeedbacksCache = [];

    async function loadAllFeedbacksForAdmin(forceRefresh = false) {
      adminFeedbacksCache = [];
      const fbMap = new Map();

      // 1. Leggi da localStorage
      try {
        const localList = JSON.parse(localStorage.getItem('crownfall_feedbacks') || '[]');
        if (Array.isArray(localList)) {
          localList.forEach(fb => { 
            if (fb && fb.id) {
              fb.status = fb.status || 'nuovo';
              fb.admin_notes = fb.admin_notes || fb.adminNotes || '';
              fb.github_issue_url = fb.github_issue_url || fb.githubIssueUrl || '';
              fb.github_issue_number = fb.github_issue_number || fb.githubIssueNumber || '';
              fbMap.set(fb.id, fb); 
            }
          });
        }
      } catch (e) {}

      // 2. Leggi dai profili utenti in adminUsersMap
      if (typeof adminUsersMap !== 'undefined' && adminUsersMap) {
        adminUsersMap.forEach(u => {
          if (u.rawCollection && Array.isArray(u.rawCollection._feedbacks)) {
            u.rawCollection._feedbacks.forEach(fb => { 
              if (fb && fb.id) {
                fb.status = fb.status || 'nuovo';
                fb.admin_notes = fb.admin_notes || fb.adminNotes || '';
                fb.github_issue_url = fb.github_issue_url || fb.githubIssueUrl || '';
                fb.github_issue_number = fb.github_issue_number || fb.githubIssueNumber || '';
                if (!fbMap.has(fb.id)) fbMap.set(fb.id, fb);
              }
            });
          }
          if (u.rawCollection && Array.isArray(u.rawCollection.feedbacks)) {
            u.rawCollection.feedbacks.forEach(fb => { 
              if (fb && fb.id) {
                fb.status = fb.status || 'nuovo';
                fb.admin_notes = fb.admin_notes || fb.adminNotes || '';
                fb.github_issue_url = fb.github_issue_url || fb.githubIssueUrl || '';
                fb.github_issue_number = fb.github_issue_number || fb.githubIssueNumber || '';
                if (!fbMap.has(fb.id)) fbMap.set(fb.id, fb);
              }
            });
          }
        });
      }

      // 3. Leggi da tabella Supabase 'feedbacks'
      if (typeof sbClient !== 'undefined' && sbClient) {
        try {
          const { data, error } = await sbClient.from('feedbacks').select('*');
          if (!error && Array.isArray(data)) {
            data.forEach(fb => { 
              if (fb && fb.id) {
                fb.status = fb.status || 'nuovo';
                fb.admin_notes = fb.admin_notes || fb.adminNotes || '';
                fb.github_issue_url = fb.github_issue_url || fb.githubIssueUrl || '';
                fb.github_issue_number = fb.github_issue_number || fb.githubIssueNumber || '';
                fbMap.set(fb.id, fb); 
              }
            });
          }
        } catch (e) {}
      }

      adminFeedbacksCache = Array.from(fbMap.values()).sort((a, b) => {
        return new Date(b.timestamp || b.created_at || 0) - new Date(a.timestamp || a.created_at || 0);
      });

      const badgeCount = document.getElementById('admin-feedbacks-badge-count');
      if (badgeCount) badgeCount.textContent = adminFeedbacksCache.length;

      return adminFeedbacksCache;
    }

    async function refreshAdminFeedbacks() {
      showToast("Aggiornamento feedback in corso...");
      await loadAllFeedbacksForAdmin(true);
      renderAdminFeedbacksTable();
      showToast("Feedback sincronizzati con successo!");
    }

    function setAdminFeedbackStatusFilter(status) {
      const sel = document.getElementById('admin-feedback-filter-status');
      if (sel) {
        sel.value = status;
        renderAdminFeedbacksTable();
      }
    }

    function formatFeedbackStatusBadge(status) {
      const s = status || 'nuovo';
      switch (s) {
        case 'nuovo':
          return '<span style="background:rgba(241,196,15,0.2); color:#f1c40f; border:1px solid #f1c40f; padding:2px 7px; border-radius:4px; font-size:0.70rem; font-weight:800;">🟡 NUOVO</span>';
        case 'in_progress':
          return '<span style="background:rgba(52,152,219,0.2); color:#3498db; border:1px solid #3498db; padding:2px 7px; border-radius:4px; font-size:0.70rem; font-weight:800;">🔵 IN PROGRESS</span>';
        case 'completed':
          return '<span style="background:rgba(46,204,113,0.2); color:#2ecc71; border:1px solid #2ecc71; padding:2px 7px; border-radius:4px; font-size:0.70rem; font-weight:800;">🟢 COMPLETATO</span>';
        case 'ko':
          return '<span style="background:rgba(231,76,60,0.2); color:#e74c3c; border:1px solid #e74c3c; padding:2px 7px; border-radius:4px; font-size:0.70rem; font-weight:800;">🔴 KO / RESPINTO</span>';
        default:
          return '<span style="background:#1b2838; color:#cfd4e8; border:1px solid var(--border-frame); padding:2px 7px; border-radius:4px; font-size:0.70rem;">' + escapeLobbyHtml(s) + '</span>';
      }
    }

    function renderAdminFeedbackStatsBar() {
      const bar = document.getElementById('admin-feedback-stats-bar');
      if (!bar) return;

      const total = adminFeedbacksCache.length;
      const counts = {
        'nuovo': 0,
        'in_progress': 0,
        'completed': 0,
        'ko': 0
      };

      adminFeedbacksCache.forEach(fb => {
        const s = fb.status || 'nuovo';
        if (counts[s] !== undefined) counts[s]++;
        else counts['nuovo']++;
      });

      const selStatus = document.getElementById('admin-feedback-filter-status')?.value || 'all';

      bar.innerHTML = \`
        <span onclick="setAdminFeedbackStatusFilter('all')" style="cursor:pointer; padding:3px 8px; border-radius:12px; background:\${selStatus==='all'?'rgba(229,185,88,0.25)':'#141724'}; border:1px solid \${selStatus==='all'?'var(--gold-primary)':'var(--border-frame)'}; color:#fff; font-weight:700;">
          📋 Totale: \${total}
        </span>
        <span onclick="setAdminFeedbackStatusFilter('nuovo')" style="cursor:pointer; padding:3px 8px; border-radius:12px; background:\${selStatus==='nuovo'?'rgba(241,196,15,0.25)':'#141724'}; border:1px solid \${selStatus==='nuovo'?'#f1c40f':'var(--border-frame)'}; color:#f1c40f; font-weight:700;">
          🟡 Nuovi: \${counts['nuovo']}
        </span>
        <span onclick="setAdminFeedbackStatusFilter('in_progress')" style="cursor:pointer; padding:3px 8px; border-radius:12px; background:\${selStatus==='in_progress'?'rgba(52,152,219,0.25)':'#141724'}; border:1px solid \${selStatus==='in_progress'?'#3498db':'var(--border-frame)'}; color:#3498db; font-weight:700;">
          🔵 In Progress: \${counts['in_progress']}
        </span>
        <span onclick="setAdminFeedbackStatusFilter('completed')" style="cursor:pointer; padding:3px 8px; border-radius:12px; background:\${selStatus==='completed'?'rgba(46,204,113,0.25)':'#141724'}; border:1px solid \${selStatus==='completed'?'#2ecc71':'var(--border-frame)'}; color:#2ecc71; font-weight:700;">
          🟢 Risolti: \${counts['completed']}
        </span>
        <span onclick="setAdminFeedbackStatusFilter('ko')" style="cursor:pointer; padding:3px 8px; border-radius:12px; background:\${selStatus==='ko'?'rgba(231,76,60,0.25)':'#141724'}; border:1px solid \${selStatus==='ko'?'#e74c3c':'var(--border-frame)'}; color:#ff7675; font-weight:700;">
          🔴 KO: \${counts['ko']}
        </span>
      \`;
    }

    function renderAdminFeedbacksTable() {
      const container = document.getElementById('admin-feedbacks-container');
      if (!container) return;
      container.innerHTML = '';

      renderAdminFeedbackStatsBar();

      const filterCatSel = document.getElementById('admin-feedback-filter-cat');
      const catFilter = filterCatSel ? filterCatSel.value : 'all';

      const filterStatusSel = document.getElementById('admin-feedback-filter-status');
      const statusFilter = filterStatusSel ? filterStatusSel.value : 'all';

      const filtered = adminFeedbacksCache.filter(fb => {
        const matchesCat = (catFilter === 'all' || fb.category === catFilter);
        const fbStatus = fb.status || 'nuovo';
        const matchesStatus = (statusFilter === 'all' || fbStatus === statusFilter);
        return matchesCat && matchesStatus;
      });

      if (filtered.length === 0) {
        container.innerHTML = \`
          <div style="text-align: center; padding: 40px 16px; color: var(--text-muted); font-size: 0.88rem;">
            <div style="font-size: 2.2rem; margin-bottom: 8px;">💬</div>
            <strong>Nessun feedback corrisponde ai filtri selezionati.</strong><br>
            Modifica i filtri Categoria o Stato per visualizzare le altre segnalazioni.
          </div>
        \`;
        return;
      }

      const catBadges = {
        'bug': '<span style="background:rgba(231,76,60,0.2); color:#ff7675; border:1px solid #e74c3c; padding:2px 8px; border-radius:4px; font-size:0.72rem; font-weight:800;">🐛 BUG</span>',
        'balance': '<span style="background:rgba(229,185,88,0.2); color:var(--gold-primary); border:1px solid var(--border-gold); padding:2px 8px; border-radius:4px; font-size:0.72rem; font-weight:800;">⚖️ BALANCE</span>',
        'ui': '<span style="background:rgba(155,89,182,0.2); color:#c39bd3; border:1px solid #9b59b6; padding:2px 8px; border-radius:4px; font-size:0.72rem; font-weight:800;">🎨 UI/UX</span>',
        'suggestion': '<span style="background:rgba(46,204,113,0.2); color:#2ecc71; border:1px solid #2ecc71; padding:2px 8px; border-radius:4px; font-size:0.72rem; font-weight:800;">💡 IDEA</span>',
        'general': '<span style="background:rgba(52,152,219,0.2); color:#74b9ff; border:1px solid #3498db; padding:2px 8px; border-radius:4px; font-size:0.72rem; font-weight:800;">⭐ GENERAL</span>'
      };

      filtered.forEach((fb, idx) => {
        const stars = '⭐'.repeat(fb.rating || 5);
        const card = document.createElement('div');
        card.style.background = '#0e111a';
        card.style.border = '1px solid var(--border-frame)';
        card.style.borderRadius = '6px';
        card.style.padding = '14px 16px';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.gap = '10px';

        const fbStatus = fb.status || 'nuovo';
        const contactText = fb.contact ? \`<span style="color:#74b9ff; font-weight:700;">👤 \${escapeLobbyHtml(fb.contact)}</span>\` : '<span style="color:var(--text-muted);">Anonimo</span>';
        
        // GitHub Action Button / Link
        const ghIssueBtn = fb.github_issue_url ? \`
          <div style="display:flex; align-items:center; gap:4px;">
            <a href="\${escapeLobbyHtml(fb.github_issue_url)}" target="_blank" class="btn" style="background:rgba(56,139,253,0.18); border:1px solid #388bfd; color:#79c0ff; font-size:0.72rem; padding:3px 9px; display:inline-flex; align-items:center; gap:5px; text-decoration:none; font-weight:700;" title="Apri Issue su GitHub in nuova scheda">
              <span>🐙 Issue #\${escapeLobbyHtml(fb.github_issue_number || 'Git')}</span> ↗
            </a>
            <button class="btn" onclick="promptLinkGitHubIssue('\${fb.id}')" style="background:#141724; border:1px solid var(--border-frame); color:var(--text-muted); font-size:0.70rem; padding:3px 6px;" title="Modifica o scollega Issue GitHub">✏️</button>
          </div>
        \` : \`
          <div style="display:flex; align-items:center; gap:4px;">
            <button class="btn" onclick="openGitHubIssueForFeedback('\${fb.id}')" style="background:rgba(56,139,253,0.12); border:1px solid #388bfd; color:#79c0ff; font-size:0.72rem; padding:3px 9px; font-weight:700; display:inline-flex; align-items:center; gap:4px;" title="Apri GitHub con titolo, etichette e diagnostica precompilati">
              <span>🐙 Crea Issue GitHub</span> ↗
            </button>
            <button class="btn" onclick="promptLinkGitHubIssue('\${fb.id}')" style="background:#141724; border:1px solid var(--border-frame); color:var(--text-muted); font-size:0.70rem; padding:3px 6px;" title="Collega un'issue GitHub già esistente">
              🔗 Collega #
            </button>
          </div>
        \`;

        // Diagnostica collassabile
        const diagInfo = fb.diagnostics ? \`
          <details style="font-size:0.72rem; color:var(--text-muted); background:rgba(0,0,0,0.25); padding:6px 10px; border-radius:4px;">
            <summary style="cursor:pointer; font-weight:700; color:var(--gold-primary);">🔍 Diagnostica Tecnica & Stato Partita</summary>
            <div style="margin-top:6px; font-family:monospace; line-height:1.4;">
              <div>• <strong>Browser:</strong> \${escapeLobbyHtml(fb.diagnostics.userAgent || 'N/D')}</div>
              <div>• <strong>Lingua / Schermo:</strong> \${escapeLobbyHtml(fb.diagnostics.language || 'en')} | \${escapeLobbyHtml(fb.diagnostics.screen || 'N/D')}</div>
              <div>• <strong>In Match:</strong> \${fb.diagnostics.inMatch ? \`Sì (Turno \${fb.diagnostics.turn}, Fase \${fb.diagnostics.turnPhase}, \${fb.diagnostics.player1} vs \${fb.diagnostics.player2}, P2P: \${fb.diagnostics.isP2P ? 'Sì' : 'No'})\` : 'No (Lobby/Menu)'}</div>
              \${Array.isArray(fb.diagnostics.recentLogs) && fb.diagnostics.recentLogs.length > 0 ? \`
                <div style="margin-top:4px;">• <strong>Ultimi Log:</strong></div>
                <div style="background:#050608; padding:4px 8px; border-radius:3px; margin-top:2px;">
                  \${fb.diagnostics.recentLogs.map(l => \`<div>\${escapeLobbyHtml(l)}</div>\`).join('')}
                </div>
              \` : ''}
            </div>
          </details>
        \` : '';

        card.innerHTML = \`
          <!-- RIGA 1: BADGE CATEGORIA, STATO, TITOLO E DATA -->
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              \${catBadges[fb.category] || catBadges['general']}
              \${formatFeedbackStatusBadge(fbStatus)}
              <span style="font-weight:800; font-size:0.88rem; color:#fff;">\${escapeLobbyHtml(fb.title || 'Feedback')}</span>
              <span style="font-size:0.78rem;">\${stars}</span>
            </div>
            <div style="display:flex; align-items:center; gap:8px; font-size:0.72rem; color:var(--text-muted);">
              <span>\${escapeLobbyHtml(fb.formattedDate || fb.timestamp || '')}</span>
              <button class="btn" onclick="deleteFeedbackItem('\${fb.id}')" style="background:rgba(231,76,60,0.12); border:1px solid rgba(231,76,60,0.35); color:#ff7675; font-size:0.70rem; padding:2px 6px;" title="Elimina feedback definitivamente">🗑️</button>
            </div>
          </div>

          <!-- RIGA 2: CONTENUTO MESSAGGIO -->
          <div style="font-size:0.83rem; color:#dfe6e9; white-space:pre-wrap; line-height:1.45; background:#080910; padding:10px 14px; border-radius:4px; border:1px solid rgba(255,255,255,0.04);">
            \${escapeLobbyHtml(fb.message || '')}
          </div>

          <!-- RIGA 3: CONTROLLI GESTIONALI (STATO, GITHUB ISSUES, AUTORE) -->
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; background:#07090f; padding:8px 12px; border-radius:4px; border:1px solid var(--border-frame);">
            <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
              <div style="display:flex; align-items:center; gap:6px;">
                <span style="font-size:0.73rem; color:var(--gold-primary); font-weight:700;">Imposta Stato:</span>
                <select onchange="updateFeedbackStatus('\${fb.id}', this.value)" style="background:#0e111a; border:1px solid var(--border-frame); color:#fff; font-size:0.74rem; padding:3px 8px; border-radius:4px; font-weight:700;">
                  <option value="nuovo" \${fbStatus==='nuovo'?'selected':''}>🟡 Nuovo</option>
                  <option value="in_progress" \${fbStatus==='in_progress'?'selected':''}>🔵 In Progress</option>
                  <option value="completed" \${fbStatus==='completed'?'selected':''}>🟢 Completato / Fix</option>
                  <option value="ko" \${fbStatus==='ko'?'selected':''}>🔴 KO / Respinto</option>
                </select>
              </div>
              <div style="display:flex; align-items:center; gap:6px;">
                <span style="font-size:0.73rem; color:#79c0ff; font-weight:700;">GitHub:</span>
                \${ghIssueBtn}
              </div>
            </div>
            <div style="font-size:0.74rem; color:var(--text-muted);">
              Inviato da: \${contactText} \${fb.user && fb.user !== 'Guest' ? \`(\${escapeLobbyHtml(fb.user)})\` : ''}
            </div>
          </div>

          <!-- RIGA 4: NOTE SVILUPPATORE (ADMIN NOTES) -->
          <div style="display:flex; gap:6px; align-items:center;">
            <span style="font-size:0.72rem; color:var(--text-muted); font-weight:700; white-space:nowrap;">📝 Note Dev:</span>
            <input type="text" id="admin-fb-note-\${fb.id}" value="\${escapeLobbyHtml(fb.admin_notes || '')}" placeholder="Note di fix (es: 'Risolto in commit 117838f', 'Non riprodotto su Firefox')..." style="flex:1; padding:4px 8px; background:#06080e; border:1px solid var(--border-frame); color:#fff; border-radius:4px; font-size:0.74rem;" onkeydown="if(event.key==='Enter') saveFeedbackNoteFromInput('\${fb.id}')">
            <button class="btn btn-gold" onclick="saveFeedbackNoteFromInput('\${fb.id}')" style="padding:3px 9px; font-size:0.70rem; font-weight:700;" title="Salva nota di sviluppo">💾 Salva</button>
          </div>

          \${diagInfo}
        \`;

        container.appendChild(card);
      });
    }

    async function updateFeedbackStatus(id, newStatus, showToastMsg = true) {
      const fb = adminFeedbacksCache.find(x => x.id === id);
      if (!fb) return;
      fb.status = newStatus;
      fb.updated_at = new Date().toISOString();

      // 1. LocalStorage
      try {
        let list = JSON.parse(localStorage.getItem('crownfall_feedbacks') || '[]');
        const idx = list.findIndex(x => x.id === id);
        if (idx !== -1) {
          list[idx].status = newStatus;
          list[idx].updated_at = fb.updated_at;
        } else {
          list.unshift(fb);
        }
        localStorage.setItem('crownfall_feedbacks', JSON.stringify(list));
      } catch (e) {}

      // 2. Supabase Cloud
      if (typeof sbClient !== 'undefined' && sbClient) {
        try {
          await sbClient.from('feedbacks').update({
            status: newStatus,
            updated_at: fb.updated_at
          }).eq('id', id);
        } catch (e) {
          console.warn("Supabase feedback status update error:", e);
        }
      }

      if (showToastMsg) {
        const statusNames = { 'nuovo': '🟡 Nuovo', 'in_progress': '🔵 In Progress', 'completed': '🟢 Completato', 'ko': '🔴 KO' };
        showToast(\`Stato aggiornato: \${statusNames[newStatus] || newStatus}\`);
      }
      renderAdminFeedbacksTable();
    }

    async function saveFeedbackNoteFromInput(id) {
      const inp = document.getElementById(\`admin-fb-note-\${id}\`);
      if (!inp) return;
      const notes = inp.value.trim();
      const fb = adminFeedbacksCache.find(x => x.id === id);
      if (!fb) return;
      fb.admin_notes = notes;
      fb.updated_at = new Date().toISOString();

      // 1. LocalStorage
      try {
        let list = JSON.parse(localStorage.getItem('crownfall_feedbacks') || '[]');
        const idx = list.findIndex(x => x.id === id);
        if (idx !== -1) {
          list[idx].admin_notes = notes;
          list[idx].updated_at = fb.updated_at;
        }
        localStorage.setItem('crownfall_feedbacks', JSON.stringify(list));
      } catch (e) {}

      // 2. Supabase Cloud
      if (typeof sbClient !== 'undefined' && sbClient) {
        try {
          await sbClient.from('feedbacks').update({
            admin_notes: notes,
            updated_at: fb.updated_at
          }).eq('id', id);
        } catch (e) {
          console.warn("Supabase feedback note update error:", e);
        }
      }

      showToast("💾 Note sviluppatore salvate con successo!");
      renderAdminFeedbacksTable();
    }

    function openGitHubIssueForFeedback(id) {
      const fb = adminFeedbacksCache.find(x => x.id === id);
      if (!fb) return;
      const url = buildGitHubIssueUrl(fb);
      window.open(url, '_blank');

      if (fb.status === 'nuovo') {
        updateFeedbackStatus(id, 'in_progress', false);
        showToast("Issue GitHub aperta! Feedback impostato su 'In Progress' 🔵");
      } else {
        showToast("Issue GitHub aperta in una nuova scheda 🐙");
      }
    }

    function promptLinkGitHubIssue(id) {
      const fb = adminFeedbacksCache.find(x => x.id === id);
      const current = fb ? (fb.github_issue_url || fb.github_issue_number || '') : '';
      const input = prompt("Inserisci l'URL dell'Issue GitHub o il numero (es. #42 o https://github.com/Feirbran/Crownfall/issues/42):\\nLascia vuoto per rimuovere il collegamento.", current);
      if (input !== null) {
        linkFeedbackGitHubIssue(id, input);
      }
    }

    async function linkFeedbackGitHubIssue(id, issueInput) {
      const fb = adminFeedbacksCache.find(x => x.id === id);
      if (!fb) return;

      let issueUrl = '';
      let issueNum = '';

      if (issueInput) {
        const trimmed = issueInput.trim();
        if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
          issueUrl = trimmed;
          const numMatch = trimmed.match(/\\/issues\\/(\\d+)/i);
          if (numMatch) issueNum = numMatch[1];
        } else {
          const cleanNum = trimmed.replace('#', '').trim();
          if (cleanNum && /^\\d+$/.test(cleanNum)) {
            issueNum = cleanNum;
            issueUrl = \`https://github.com/Feirbran/Crownfall/issues/\${cleanNum}\`;
          }
        }
      }

      fb.github_issue_url = issueUrl;
      fb.github_issue_number = issueNum;
      fb.updated_at = new Date().toISOString();

      // 1. LocalStorage
      try {
        let list = JSON.parse(localStorage.getItem('crownfall_feedbacks') || '[]');
        const idx = list.findIndex(x => x.id === id);
        if (idx !== -1) {
          list[idx].github_issue_url = issueUrl;
          list[idx].github_issue_number = issueNum;
          list[idx].updated_at = fb.updated_at;
        }
        localStorage.setItem('crownfall_feedbacks', JSON.stringify(list));
      } catch (e) {}

      // 2. Supabase Cloud
      if (typeof sbClient !== 'undefined' && sbClient) {
        try {
          await sbClient.from('feedbacks').update({
            github_issue_url: issueUrl,
            github_issue_number: issueNum,
            updated_at: fb.updated_at
          }).eq('id', id);
        } catch (e) {
          console.warn("Supabase feedback github link update error:", e);
        }
      }

      showToast(issueUrl ? \`Issue GitHub #\${issueNum || 'link'} collegata! 🐙\` : "Collegamento GitHub rimosso.");
      renderAdminFeedbacksTable();
    }

    async function deleteFeedbackItem(id) {
      if (!confirm("Sei sicuro di voler eliminare definitivamente questo feedback?")) return;
      adminFeedbacksCache = adminFeedbacksCache.filter(x => x.id !== id);

      // 1. LocalStorage
      try {
        let list = JSON.parse(localStorage.getItem('crownfall_feedbacks') || '[]');
        list = list.filter(x => x.id !== id);
        localStorage.setItem('crownfall_feedbacks', JSON.stringify(list));
      } catch (e) {}

      // 2. Supabase Cloud
      if (typeof sbClient !== 'undefined' && sbClient) {
        try {
          await sbClient.from('feedbacks').delete().eq('id', id);
        } catch (e) {
          console.warn("Supabase delete feedback error:", e);
        }
      }

      showToast("Feedback eliminato con successo.");
      renderAdminFeedbacksTable();
    }

    function exportAllFeedbacksJson() {
      if (!adminFeedbacksCache || adminFeedbacksCache.length === 0) {
        showToast("Nessun feedback disponibile per l'esportazione.");
        return;
      }
      try {
        const jsonStr = JSON.stringify(adminFeedbacksCache, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = \`crownfall_beta_feedbacks_\${new Date().toISOString().slice(0, 10)}.json\`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("💾 Feedback esportati in JSON con successo!");
      } catch (e) {
        console.error("Errore export feedback JSON:", e);
        showToast("Errore durante l'esportazione del file.");
      }
    }`;

norm = norm.substring(0, oldJsBlockIndex) + jsNewBlock + norm.substring(oldJsBlockEndIndex + jsOldEnd.length);
console.log("Updated JavaScript feedback suite with GitHub issues & lifecycle ✅");

// Restore original line endings (CRLF if was CRLF)
const finalContent = isCRLF ? norm.replace(/\n/g, '\r\n') : norm;

fs.writeFileSync('index.html', finalContent, 'utf8');
fs.writeFileSync('crownfall.html', finalContent, 'utf8');
console.log("Written index.html and crownfall.html identically! ✅");
