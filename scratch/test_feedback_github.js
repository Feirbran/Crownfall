const assert = require('assert');

// 1. Test buildGitHubIssueUrl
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
  const cleanTitle = fb.title ? fb.title.replace(/^\[.*?\]\s*/, '') : 'Alpha Feedback';
  const issueTitle = `${prefix} ${cleanTitle}`;
  const labels = labelMap[cat] || 'alpha-feedback';

  const author = fb.contact || fb.user || 'Anonimo';
  const authorDetail = (fb.user && fb.user !== 'Guest') ? `${author} (Profilo: ${fb.user})` : author;
  const stars = '⭐'.repeat(fb.rating || 5);
  const diag = fb.diagnostics || {};

  let diagSection = `### 🔍 Diagnostica Tecnica & Ambiente\n` +
    `- **Dispositivo / User-Agent:** \`${diag.userAgent || 'N/D'}\`\n` +
    `- **Risoluzione Viewport:** \`${diag.screen || 'N/D'}\`\n` +
    `- **Lingua Client:** \`${diag.language || 'it'}\`\n` +
    `- **In Partita:** ${diag.inMatch ? 'Sì' : 'No'}\n`;

  if (diag.inMatch) {
    diagSection += `- **Dettagli Match:** Turno: \`${diag.turn || 'N/D'}\`, Fase: \`${diag.turnPhase || 'N/D'}\`, Duellanti: \`${diag.player1 || 'P1'}\` vs \`${diag.player2 || 'P2'}\` (P2P: ${diag.isP2P ? 'Sì' : 'No'})\n`;
  }

  if (Array.isArray(diag.recentLogs) && diag.recentLogs.length > 0) {
    diagSection += `\n<details>\n<summary>📜 Ultimi Registri di Battaglia (${diag.recentLogs.length} eventi)</summary>\n\n\`\`\`text\n${diag.recentLogs.join('\n')}\n\`\`\`\n</details>\n`;
  }

  const issueBody = `### 📋 Dettagli Feedback Alpha
- **ID Interno:** \`${fb.id || 'N/D'}\`
- **Categoria:** ${catNames[cat] || cat}
- **Valutazione:** ${stars} (${fb.rating || 5}/5)
- **Segnalato da:** ${authorDetail}
- **Data Segnalazione:** ${fb.formattedDate || fb.timestamp || new Date().toLocaleString()}

### 💬 Descrizione della Segnalazione
${fb.message || 'Nessuna descrizione specificata.'}

${diagSection}

---
*Creato automaticamente dalla Feedback Suite di Crownfall Alpha v1.0*`;

  return `https://github.com/${repo}/issues/new?title=${encodeURIComponent(issueTitle)}&body=${encodeURIComponent(issueBody)}&labels=${encodeURIComponent(labels)}`;
}

// Test cases
console.log("--- TEST 1: GitHub Issue URLs ---");
const bugFb = {
  id: "fb_123",
  category: "bug",
  title: "Cella bloccata",
  message: "Non riesco a muovere la balista",
  contact: "u/Tester",
  user: "Tester42",
  rating: 4,
  diagnostics: {
    inMatch: true,
    turn: "p1",
    turnPhase: 2,
    player1: "Valeria",
    player2: "Malakor",
    recentLogs: ["Log 1", "Log 2"]
  }
};

const bugUrl = buildGitHubIssueUrl(bugFb);
assert(bugUrl.startsWith("https://github.com/Feirbran/Crownfall/issues/new?"));
assert(bugUrl.includes(encodeURIComponent("[BUG] Cella bloccata")));
assert(bugUrl.includes(encodeURIComponent("bug,alpha-feedback")));
console.log("Bug URL OK ✅");

const balFb = {
  id: "fb_456",
  category: "balance",
  title: "Garek troppo forte",
  message: "L'attacco a distanza fa troppo danno",
  rating: 3
};
const balUrl = buildGitHubIssueUrl(balFb);
assert(balUrl.includes(encodeURIComponent("[BALANCE] Garek troppo forte")));
assert(balUrl.includes(encodeURIComponent("card-balance,gameplay,alpha-feedback")));
console.log("Balance URL OK ✅");

const uiFb = {
  id: "fb_789",
  category: "ui",
  title: "Testo tagliato su mobile",
  message: "Il riquadro carte taglia i testi lunghi",
  rating: 5
};
const uiUrl = buildGitHubIssueUrl(uiFb);
assert(uiUrl.includes(encodeURIComponent("[UI/UX] Testo tagliato su mobile")));
assert(uiUrl.includes(encodeURIComponent("ui-visual,enhancement,alpha-feedback")));
console.log("UI URL OK ✅");

console.log("\n--- TEST 2: Issue Reference Parsing ---");
function parseGitHubIssueRef(input) {
  let issueUrl = '';
  let issueNum = '';
  if (!input) return { issueUrl, issueNum };
  const trimmed = input.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    issueUrl = trimmed;
    const m = trimmed.match(/\/issues\/(\d+)/i);
    if (m) issueNum = m[1];
  } else {
    const cleanNum = trimmed.replace('#', '').trim();
    if (cleanNum && /^\d+$/.test(cleanNum)) {
      issueNum = cleanNum;
      issueUrl = `https://github.com/Feirbran/Crownfall/issues/${cleanNum}`;
    }
  }
  return { issueUrl, issueNum };
}

assert.deepStrictEqual(parseGitHubIssueRef("https://github.com/Feirbran/Crownfall/issues/42"), {
  issueUrl: "https://github.com/Feirbran/Crownfall/issues/42",
  issueNum: "42"
});
assert.deepStrictEqual(parseGitHubIssueRef("#12"), {
  issueUrl: "https://github.com/Feirbran/Crownfall/issues/12",
  issueNum: "12"
});
assert.deepStrictEqual(parseGitHubIssueRef("99"), {
  issueUrl: "https://github.com/Feirbran/Crownfall/issues/99",
  issueNum: "99"
});
console.log("Issue Reference Parsing OK ✅");

console.log("\nALL TESTS PASSED! 🎉");
