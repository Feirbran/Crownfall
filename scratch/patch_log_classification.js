const fs = require('fs');

let indexHtml = fs.readFileSync('index.html', 'utf8');

// Normalize line endings for replacement or use clean substrings
const btnStartMarker = '<div style="display:flex; gap:6px; flex-wrap:wrap;">';
const btnEndMarker = '<input type="text" id="log-search-filter"';

const btnStartIdx = indexHtml.indexOf(btnStartMarker);
const btnEndIdx = indexHtml.indexOf(btnEndMarker, btnStartIdx);

if (btnStartIdx === -1 || btnEndIdx === -1) {
  console.error("Button markers not found!");
  process.exit(1);
}

// Find the closing </div> of the buttons group before the search input
const btnsSection = indexHtml.substring(btnStartIdx, btnEndIdx);
console.log("Found buttons section length:", btnsSection.length);

const newButtons = `<div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="btn btn-gold" id="btn-log-filter-all" onclick="filterLogsView('all')" style="padding:4px 10px; font-size:0.72rem; font-weight:700;">Tutti gli Eventi (<span id="log-count-all">0</span>)</button>
          <button class="btn" id="btn-log-filter-effects" onclick="filterLogsView('effects')" style="padding:4px 10px; font-size:0.72rem; background:#161a29;">🟢 Effetti Attivati (<span id="log-count-effects">0</span>)</button>
          <button class="btn" id="btn-log-filter-combat" onclick="filterLogsView('combat')" style="padding:4px 10px; font-size:0.72rem; background:#161a29;">⚔️ Combattimenti (<span id="log-count-combat">0</span>)</button>
          <button class="btn" id="btn-log-filter-spells" onclick="filterLogsView('spells')" style="padding:4px 10px; font-size:0.72rem; background:#161a29;">🔮 Sortilegi & Riti (<span id="log-count-spells">0</span>)</button>
          <button class="btn" id="btn-log-filter-moves" onclick="filterLogsView('moves')" style="padding:4px 10px; font-size:0.72rem; background:#161a29;">🚶 Movimenti (<span id="log-count-moves">0</span>)</button>
          <button class="btn" id="btn-log-filter-summons" onclick="filterLogsView('summons')" style="padding:4px 10px; font-size:0.72rem; background:#161a29;">🔷 Evocazioni (<span id="log-count-summons">0</span>)</button>
          <button class="btn" id="btn-log-filter-bugs" onclick="filterLogsView('bugs')" style="padding:4px 10px; font-size:0.72rem; background:#161a29; color:#ff7675;">⚠️ Bug / Avvisi (<span id="log-count-bugs">0</span>)</button>
        </div>
        <div style="min-width:200px; flex:1; max-width:320px;">
          `;

// Replace from btnStartIdx to btnEndIdx
indexHtml = indexHtml.substring(0, btnStartIdx) + newButtons + indexHtml.substring(btnEndIdx);

// Now for functions
const fnStartMarker = 'function updateLogCounts() {';
const fnEndMarker = 'function downloadCurrentMatchLogs() {';

const fnStartIdx = indexHtml.indexOf(fnStartMarker);
const fnEndIdx = indexHtml.indexOf(fnEndMarker, fnStartIdx);

if (fnStartIdx === -1 || fnEndIdx === -1) {
  console.error("Function markers not found!");
  process.exit(1);
}

console.log("Found function section length:", fnEndIdx - fnStartIdx);

const newJs = `function classifyLogLine(line) {
      if (!line) return 'sys';
      const t = line.toLowerCase();

      // 1. Bug, Anomalie & Avvisi
      if (t.includes('[bug') || t.includes('[errore') || t.includes('[avviso') || t.includes('fallito') || t.includes('inefficace') || t.includes('anomalia') || t.includes('eccezione')) {
        return 'bug';
      }

      // 2. Combattimenti (Attacchi, Contrattacchi, Danni Inflitti, Flanking, Sfondamento, Assorbimento)
      if (t.includes('[attacco') || t.includes('[contrattacco') || t.includes('danni inflitti') || t.includes('danni contrattacco') || 
          t.includes('sferra attacco') || t.includes('colpo a distanza') || t.includes('[combattimento') || t.includes('[sfondamento') || 
          t.includes('flanking') || t.includes('aggiramento') || t.includes('calcolo danno') || t.includes('contrattacco!') || t.includes('danni da urto') || 
          t.includes('danni diretti') || t.includes('[scudo totale]') || t.includes('[perforazione armatura]') || t.includes('armatura/scudo assorbe') || 
          t.includes('danno assorbito') || t.includes('[bolla sfasante]')) {
        return 'combat';
      }

      // 3. Sortilegi & Riti
      if (t.includes('[sortilegio') || t.includes('[rito') || t.includes('sortilegio:') || t.includes('rito d\\'armi') || 
          t.includes('rito supremo') || t.includes('scatena il rito') || t.includes('attiva il rito') || t.includes('= [lanciato]') || 
          t.includes('ia lancia ') || t.includes('attiva altare:')) {
        return 'spell';
      }

      // 4. Effetti, Abilità Passive, Cure, Pescate, Triggers
      if (t.includes('[effetto') || t.includes('attivato') || t.includes('attivata') || t.includes('on-death') || t.includes('passiva') ||
          t.includes('[pescata]') || t.includes('pesca ') || t.includes('carte pescate') || t.includes('pescata ignorata') ||
          t.includes('erige ') || t.includes('apre una voragine') || t.includes('rigenera') || t.includes('ripristina') || 
          t.includes('curato') || t.includes('curando') || t.includes('guarisce') || t.includes('rinvigorisce') || 
          t.includes('restituisce l\\'azione') || t.includes('sacrifica') || t.includes('demolisce') || t.includes('prosciugati') || 
          t.includes('prosciuga') || t.includes('polverizza') || t.includes('trasforma') || t.includes('pietrifica') || 
          t.includes('fonde') || t.includes('conferisce') || t.includes('annulla le abilità') || t.includes('immobilizzano') || 
          t.includes('acceca') || t.includes('infetta') || t.includes('respinto di') || t.includes('trascinato') || 
          t.includes('trascina') || t.includes('attira il nemico') || t.includes('deflagra') || t.includes('detona') || 
          t.includes('esplode') || t.includes('elemosina:') || t.includes('prende vita') || t.includes('infonde l\\'altare') || 
          t.includes('azzera la riserva') || t.includes('irradia calore') || t.includes('assorbe l\\'essenza') || t.includes('genera +1') ||
          t.includes('subisce') || t.includes('danno vitale') || t.includes('danno affaticamento') || t.includes('ferisce') ||
          t.includes('colpisce') || t.includes('punisce') || t.includes('devasta') || t.includes('investe') || t.includes('incassa +2 mana') ||
          t.includes('bloccati per 1 round') || t.includes('attivo:') || t.includes('attiva (') || t.includes('fucina da campo') ||
          t.includes('barricata improvvisata') || t.includes('ottiene +') || t.includes('riceve +') || t.includes('ottiene armatura') ||
          t.includes('lasciando un blocco') || t.includes('gittata ridotta')) {
        return 'effect';
      }

      // 5. Evocazioni & Schieramento
      if (t.includes('[evocazione') || t.includes('[summon') || t.includes('schiera') || t.includes('evoca') || t.includes('piazza comandante')) {
        return 'summon';
      }

      // 6. Movimenti
      if (t.includes('[movimento') || t.includes('avanza di') || t.includes('si sposta')) {
        return 'move';
      }

      // 7. Morti & Cadute
      if (t.includes('[morte') || t.includes('eliminato') || t.includes('abbattuto') || t.includes('cade in battaglia') || t.includes('distrutto!') || t.includes('caduta di')) {
        return 'death';
      }

      // 8. Turni & Fasi di Gioco
      if (t.includes('[turno') || t.includes('[round') || t.includes('inizio turno') || t.includes('fine turno') || t.includes('tuo turno') || 
          t.includes('turno ia') || t.includes('turno avversario') || t.includes('fase') || t.includes('>>>') || t.includes('---') ||
          t.includes('battaglia conclusa') || t.includes('nuova battaglia') || t.includes('resa:')) {
        return 'round';
      }

      return 'sys';
    }

    function updateLogCounts() {
      const allCount = currentLoadedMatchLogsArray.length;
      let effectsCount = 0;
      let combatCount = 0;
      let spellsCount = 0;
      let movesCount = 0;
      let summonsCount = 0;
      let bugsCount = 0;

      currentLoadedMatchLogsArray.forEach(l => {
        const cat = classifyLogLine(l);
        if (cat === 'combat') combatCount++;
        else if (cat === 'effect') effectsCount++;
        else if (cat === 'spell') spellsCount++;
        else if (cat === 'move') movesCount++;
        else if (cat === 'summon') summonsCount++;
        else if (cat === 'bug') bugsCount++;
      });

      const elAll = document.getElementById('log-count-all');
      const elEff = document.getElementById('log-count-effects');
      const elCom = document.getElementById('log-count-combat');
      const elSpl = document.getElementById('log-count-spells');
      const elMov = document.getElementById('log-count-moves');
      const elSum = document.getElementById('log-count-summons');
      const elBug = document.getElementById('log-count-bugs');

      if (elAll) elAll.textContent = allCount;
      if (elEff) elEff.textContent = effectsCount;
      if (elCom) elCom.textContent = combatCount;
      if (elSpl) elSpl.textContent = spellsCount;
      if (elMov) elMov.textContent = movesCount;
      if (elSum) elSum.textContent = summonsCount;
      if (elBug) elBug.textContent = bugsCount;
    }

    function filterLogsView(mode) {
      currentLogFilterMode = mode;
      const filters = ['all', 'effects', 'combat', 'spells', 'moves', 'summons', 'bugs'];
      filters.forEach(f => {
        const btn = document.getElementById(\`btn-log-filter-\${f}\`);
        if (btn) {
          if (f === mode) {
            btn.className = 'btn btn-gold';
            btn.style.background = '';
          } else {
            btn.className = 'btn';
            btn.style.background = '#161a29';
          }
        }
      });
      renderFormattedLogsView();
    }

    function renderFormattedLogsView() {
      const contentEl = document.getElementById('match-logs-content');
      if (!contentEl) return;
      contentEl.innerHTML = '';

      if (currentLoadedMatchLogsArray.length === 0) {
        contentEl.innerHTML = \`
          <div style="text-align: center; padding: 36px 16px; color: var(--text-muted);">
            <div style="font-size: 2.2rem; margin-bottom: 8px;">📜</div>
            <strong>Nessun evento registrato per questa partita.</strong><br>
            <span style="font-size: 0.74rem;">Questa partita è stata giocata in una sessione precedente o non contiene log registrati.<br>Le nuove partite registrano in tempo reale ogni turno, evocazione, attivazione effetto e calcolo di danno!</span>
          </div>
        \`;
        return;
      }

      const searchInp = document.getElementById('log-search-filter');
      const searchTerm = searchInp ? searchInp.value.trim().toLowerCase() : '';

      const filtered = currentLoadedMatchLogsArray.filter(l => {
        const text = l.toLowerCase();
        if (searchTerm && !text.includes(searchTerm)) return false;

        const cat = classifyLogLine(l);
        if (currentLogFilterMode === 'effects') return cat === 'effect';
        if (currentLogFilterMode === 'combat') return cat === 'combat';
        if (currentLogFilterMode === 'spells') return cat === 'spell';
        if (currentLogFilterMode === 'moves') return cat === 'move';
        if (currentLogFilterMode === 'summons') return cat === 'summon';
        if (currentLogFilterMode === 'bugs') return cat === 'bug';
        return true;
      });

      if (filtered.length === 0) {
        contentEl.innerHTML = \`
          <div style="text-align: center; padding: 28px 16px; color: var(--text-muted); font-size: 0.80rem;">
            🔍 Nessun evento corrisponde al filtro o termine di ricerca selezionato.
          </div>
        \`;
        return;
      }

      filtered.forEach((line) => {
        const row = document.createElement('div');
        row.style.padding = '4px 8px';
        row.style.borderBottom = '1px solid rgba(255,255,255,0.04)';
        row.style.display = 'flex';
        row.style.alignItems = 'flex-start';
        row.style.gap = '8px';
        row.style.wordBreak = 'break-word';
        row.style.borderRadius = '3px';
        row.style.marginBottom = '2px';

        const cat = classifyLogLine(line);
        let badgeColor = '#9bb1cf';
        let badgeBg = 'rgba(255,255,255,0.06)';
        let badgeText = 'SYS';

        if (cat === 'combat') {
          badgeColor = 'var(--gold-primary)';
          badgeBg = 'rgba(229, 185, 88, 0.2)';
          badgeText = 'COMBAT';
          row.style.background = 'rgba(229, 185, 88, 0.05)';
          row.style.borderLeft = '3px solid #e5b958';
        } else if (cat === 'effect') {
          badgeColor = '#2ecc71';
          badgeBg = 'rgba(46, 204, 113, 0.2)';
          badgeText = 'EFFETTO';
          row.style.background = 'rgba(46, 204, 113, 0.05)';
          row.style.borderLeft = '3px solid #2ecc71';
        } else if (cat === 'spell') {
          const isRite = line.toLowerCase().includes('rito');
          badgeColor = isRite ? '#e056fd' : '#9b59b6';
          badgeBg = isRite ? 'rgba(224, 86, 253, 0.2)' : 'rgba(155, 89, 182, 0.2)';
          badgeText = isRite ? 'RITO' : 'SPELL';
          row.style.background = isRite ? 'rgba(224, 86, 253, 0.04)' : 'rgba(155, 89, 182, 0.04)';
          row.style.borderLeft = isRite ? '3px solid #e056fd' : '3px solid #9b59b6';
        } else if (cat === 'summon') {
          badgeColor = '#00d2d3';
          badgeBg = 'rgba(0, 210, 211, 0.2)';
          badgeText = 'SUMMON';
          row.style.borderLeft = '3px solid #00d2d3';
        } else if (cat === 'move') {
          badgeColor = '#00cec9';
          badgeBg = 'rgba(0, 206, 201, 0.16)';
          badgeText = 'MOVE';
          row.style.borderLeft = '3px solid rgba(0, 206, 201, 0.45)';
        } else if (cat === 'death') {
          badgeColor = '#ff4757';
          badgeBg = 'rgba(255, 71, 87, 0.2)';
          badgeText = 'DEATH';
          row.style.background = 'rgba(255, 71, 87, 0.05)';
          row.style.borderLeft = '3px solid #ff4757';
        } else if (cat === 'round') {
          badgeColor = '#f1c40f';
          badgeBg = 'rgba(241, 196, 15, 0.18)';
          badgeText = 'ROUND';
          row.style.background = 'rgba(241, 196, 15, 0.03)';
          row.style.borderLeft = '3px solid #f1c40f';
        } else if (cat === 'bug') {
          badgeColor = '#ff6b6b';
          badgeBg = 'rgba(255, 107, 107, 0.25)';
          badgeText = 'AVVISO';
          row.style.background = 'rgba(231, 76, 60, 0.12)';
          row.style.borderLeft = '3px solid #ff4757';
        } else {
          row.style.borderLeft = '3px solid rgba(116, 185, 255, 0.25)';
        }

        row.innerHTML = \`
          <span style="font-size:0.65rem; padding:1px 5px; border-radius:3px; background:\${badgeBg}; color:\${badgeColor}; font-weight:800; text-transform:uppercase; white-space:nowrap; margin-top:2px;">
            \${badgeText}
          </span>
          <span style="flex:1; color:#edf0f8;">\${escapeLobbyHtml(line)}</span>
        \`;
        contentEl.appendChild(row);
      });
    }

    `;

indexHtml = indexHtml.substring(0, fnStartIdx) + newJs + indexHtml.substring(fnEndIdx);

fs.writeFileSync('index.html', indexHtml, 'utf8');
fs.writeFileSync('crownfall.html', indexHtml, 'utf8');

console.log("Successfully patched both index.html and crownfall.html!");
