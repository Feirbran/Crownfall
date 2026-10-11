const fs = require('fs');

console.log("Loading index.html...");
let original = fs.readFileSync('index.html', 'utf8');
const isCrlf = original.includes('\r\n');
let html = original.replace(/\r\n/g, '\n');

function applyPatch(name, search, replacement) {
  const normSearch = search.replace(/\r\n/g, '\n');
  const normRep = replacement.replace(/\r\n/g, '\n');
  if (!html.includes(normSearch)) {
    console.error(`ERROR: ${name} not found!`);
    process.exit(1);
  }
  html = html.replace(normSearch, normRep);
  console.log(`PASS: ${name}`);
}

// 1. INSERIMENTO CSS INIZIATIVA
applyPatch(
  "1. Initiative CSS",
  `    .clash-footer-hint {
      font-size: 0.65rem;
      color: var(--text-muted);
      letter-spacing: 0.5px;
      font-style: italic;
    }`,
  `    .clash-footer-hint {
      font-size: 0.65rem;
      color: var(--text-muted);
      letter-spacing: 0.5px;
      font-style: italic;
    }

    /* === INITIATIVE ROLL OVERLAY (TIRO D'INIZIATIVA DEI CONDOTTIERI) === */
    .initiative-modal {
      background: linear-gradient(135deg, #121524 0%, #070911 100%);
      border: 2px solid var(--border-gold);
      border-radius: 14px;
      padding: 24px 30px;
      max-width: 660px;
      width: 95%;
      box-shadow: 0 0 45px rgba(212, 175, 55, 0.35), 0 15px 50px rgba(0, 0, 0, 0.95);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      animation: initiativeDropIn 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.25);
    }
    @keyframes initiativeDropIn {
      0% { transform: scale(0.8) translateY(-20px); opacity: 0; }
      100% { transform: scale(1) translateY(0); opacity: 1; }
    }
    .initiative-header {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 1.15rem;
      font-weight: 900;
      font-family: 'Cinzel', serif;
      letter-spacing: 2px;
      color: var(--gold-primary);
      text-shadow: 0 0 14px var(--gold-glow);
    }
    .initiative-subtitle {
      font-size: 0.76rem;
      color: #8e97b4;
      text-align: center;
      margin-top: -8px;
    }
    .initiative-contestants-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      gap: 14px;
      margin: 8px 0;
    }
    .initiative-card {
      flex: 1;
      max-width: 180px;
      background: #141724;
      border: 2px solid #2d344d;
      border-radius: 10px;
      padding: 14px 10px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 8px;
      box-shadow: 0 6px 18px rgba(0,0,0,0.6);
      transition: all 0.3s ease;
    }
    .initiative-card.winner {
      border-color: #f1c40f !important;
      box-shadow: 0 0 25px rgba(241, 196, 15, 0.5), inset 0 0 15px rgba(241, 196, 15, 0.2) !important;
      transform: scale(1.05);
    }
    .initiative-card.loser {
      opacity: 0.65;
      transform: scale(0.96);
    }
    .initiative-player-badge {
      font-size: 0.62rem;
      font-weight: 900;
      padding: 2px 10px;
      border-radius: 4px;
      letter-spacing: 1px;
    }
    .initiative-player-badge.p1 {
      background: rgba(52, 152, 219, 0.25);
      color: #74b9ff;
      border: 1px solid rgba(52, 152, 219, 0.5);
    }
    .initiative-player-badge.p2 {
      background: rgba(231, 76, 60, 0.25);
      color: #ff7675;
      border: 1px solid rgba(231, 76, 60, 0.5);
    }
    .initiative-glyph {
      font-size: 2.5rem;
      filter: drop-shadow(0 0 8px rgba(255,255,255,0.2));
    }
    .initiative-comm-name {
      font-family: 'Cinzel', serif;
      font-weight: 800;
      font-size: 0.88rem;
      color: #ffffff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .initiative-dice-box {
      width: 74px;
      height: 74px;
      background: radial-gradient(circle at 35% 35%, #2a3148 0%, #101320 80%);
      border: 2px solid var(--border-gold);
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 16px rgba(0,0,0,0.8), inset 0 0 10px rgba(212, 175, 55, 0.25);
      position: relative;
      transition: transform 0.15s ease;
    }
    .initiative-card.winner .initiative-dice-box {
      background: radial-gradient(circle at 35% 35%, #594514 0%, #291c06 80%);
      border-color: #ffd32a;
      box-shadow: 0 0 22px rgba(255, 211, 42, 0.65);
    }
    .initiative-dice-num {
      font-family: 'Cinzel', monospace;
      font-size: 1.95rem;
      font-weight: 900;
      color: var(--gold-primary);
      line-height: 1;
      text-shadow: 0 0 10px rgba(212, 175, 55, 0.6);
    }
    .initiative-card.winner .initiative-dice-num {
      color: #fff;
      text-shadow: 0 0 14px #ffd32a;
    }
    .initiative-dice-label {
      font-size: 0.58rem;
      color: #7d86a6;
      font-weight: 800;
      letter-spacing: 1px;
      margin-top: 2px;
    }
    .initiative-vs-box {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .initiative-vs-icon {
      font-size: 2.2rem;
      animation: vsPulse 1.2s infinite ease-in-out;
    }
    @keyframes vsPulse {
      0%, 100% { transform: scale(1); filter: drop-shadow(0 0 4px rgba(255,255,255,0.2)); }
      50% { transform: scale(1.15); filter: drop-shadow(0 0 12px rgba(212,175,55,0.7)); }
    }
    .initiative-vs-text {
      font-family: 'Cinzel', serif;
      font-size: 0.75rem;
      font-weight: 800;
      color: var(--gold-primary);
      letter-spacing: 1.5px;
      text-align: center;
    }
    .initiative-result-banner {
      width: 100%;
      background: linear-gradient(90deg, rgba(212,175,55,0.05) 0%, rgba(212,175,55,0.2) 50%, rgba(212,175,55,0.05) 100%);
      border-top: 1px solid var(--border-gold);
      border-bottom: 1px solid var(--border-gold);
      padding: 10px 16px;
      text-align: center;
      border-radius: 4px;
      animation: bannerShine 0.3s ease-out;
    }
    @keyframes bannerShine {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .initiative-result-title {
      font-family: 'Cinzel', serif;
      font-size: 1rem;
      font-weight: 900;
      color: #ffd32a;
      letter-spacing: 1.5px;
      text-shadow: 0 0 10px rgba(255, 211, 42, 0.5);
    }
    .initiative-result-desc {
      font-size: 0.74rem;
      color: #cfd4e8;
      margin-top: 3px;
    }`
);

// 2. AGGIORNAMENTO MODAL REGISTRAZIONE AUTH
applyPatch(
  "2. Auth Modal Alpha Key Field",
  `          <div class="form-field" id="field-alpha-key" style="display: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
              <label style="margin: 0;">Chiave Closed Alpha 🔑</label>
              <button type="button" class="btn" style="padding: 2px 8px; font-size: 0.62rem; color: var(--gold-primary); border-color: var(--border-gold);" onclick="fillDefaultAlphaKey()">Usa Chiave Test</button>
            </div>
            <input type="text" id="auth-alpha-key" placeholder="es. CROWN-ALPHA-FOUNDER" style="letter-spacing: 1px; text-transform: uppercase; font-family: 'Cinzel', monospace; font-weight: 700;">
            <div style="font-size: 0.62rem; color: #8b93b0; margin-top: 2px;">Codice playtest obbligatorio per la Closed Alpha. Sblocca 500 🪙 bonus di benvenuto!</div>
          </div>`,
  `          <div class="form-field" id="field-alpha-key" style="display: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
              <label style="margin: 0;">Chiave Closed Alpha 🔑</label>
              <span style="font-size: 0.62rem; color: var(--gold-primary); font-weight: 700; letter-spacing: 0.5px;">INVITO ESCLUSIVO</span>
            </div>
            <input type="text" id="auth-alpha-key" placeholder="es. CROWN-ALPHA-XXXX-XXXX" style="letter-spacing: 1px; text-transform: uppercase; font-family: 'Cinzel', monospace; font-weight: 700;">
            <div style="font-size: 0.62rem; color: #8b93b0; margin-top: 2px;">Codice playtest personale obbligatorio per accedere. Sblocca oro bonus di benvenuto!</div>
          </div>`
);

// 3. INSERIMENTO MODAL HTML SOVRAIMPRESSIONE INIZIATIVA
applyPatch(
  "3. Initiative Overlay HTML",
  `      <div class="clash-footer-hint">Premi Barra Spaziatrice o clicca ovunque per chiudere</div>
    </div>
  </div>`,
  `      <div class="clash-footer-hint">Premi Barra Spaziatrice o clicca ovunque per chiudere</div>
    </div>
  </div>

  <!-- SOVRAIMPRESSIONE TIRO D'INIZIATIVA DEI CONDOTTIERI -->
  <div id="initiative-overlay" class="combat-clash-overlay" style="display: none;" onclick="skipInitiativeOverlay()">
    <div class="initiative-modal" onclick="event.stopPropagation()">
      <div class="initiative-header">
        <span class="initiative-icon">🎲</span>
        <span class="initiative-title">TIRO D'INIZIATIVA DEI CONDOTTIERI</span>
        <span class="initiative-icon">🎲</span>
      </div>
      <div class="initiative-subtitle">Il destino del dado d20 decide chi apre la battaglia e ottiene il primo turno</div>

      <div class="initiative-contestants-row">
        <!-- P1 CONDOTTIERO -->
        <div class="initiative-card" id="init-card-p1">
          <div class="initiative-player-badge p1">P1 - CONDOTTIERO</div>
          <div class="initiative-glyph" id="init-glyph-p1">👑</div>
          <div class="initiative-comm-name" id="init-name-p1">Valeria</div>
          <div class="initiative-dice-box" id="init-dice-p1">
            <span class="initiative-dice-num" id="init-val-p1">--</span>
            <span class="initiative-dice-label">d20</span>
          </div>
        </div>

        <!-- VS CENTRALE -->
        <div class="initiative-vs-box">
          <div class="initiative-vs-icon">⚔️</div>
          <div class="initiative-vs-text" id="init-status-text">LANCIO DEI DADI D20...</div>
        </div>

        <!-- P2 CONDOTTIERO -->
        <div class="initiative-card" id="init-card-p2">
          <div class="initiative-player-badge p2">P2 - AVVERSARIO</div>
          <div class="initiative-glyph" id="init-glyph-p2">💀</div>
          <div class="initiative-comm-name" id="init-name-p2">Malakor</div>
          <div class="initiative-dice-box" id="init-dice-p2">
            <span class="initiative-dice-num" id="init-val-p2">--</span>
            <span class="initiative-dice-label">d20</span>
          </div>
        </div>
      </div>

      <!-- BANNER ESITO -->
      <div class="initiative-result-banner" id="init-result-banner" style="display: none;">
        <div class="initiative-result-title" id="init-result-title">👑 CONDOTTIERO VINCE L'INIZIATIVA!</div>
        <div class="initiative-result-desc" id="init-result-desc">Inizia il Turno 1 con vantaggio tattico sulla plancia.</div>
      </div>

      <button class="clash-dismiss-btn" id="init-dismiss-btn" onclick="skipInitiativeOverlay()" style="display: none;">INIZIA IL TURNO 1 ➔</button>
      <div class="clash-footer-hint">Premi Spazio, Invio o clicca ovunque per continuare</div>
    </div>
  </div>`
);

// 4. AGGIORNAMENTO PANNELLO ADMIN (CHIAVI CLOSED ALPHA BATCH NOMINATIVI)
applyPatch(
  "4. Admin Alpha Keys View HTML",
  `      <!-- VISTA 4: CHIAVI CLOSED ALPHA PLAYTEST -->
      <div id="admin-view-keys" style="display:none; padding:18px;">
        <div style="background:var(--bg-surface); border:1px solid var(--border-gold); border-radius:6px; padding:14px; margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
            <div>
              <h4 style="font-family:'Cinzel',serif; color:var(--gold-primary); font-size:0.95rem; margin-bottom:3px;">✨ GENERATORE CHIAVI CLOSED ALPHA</h4>
              <p style="font-size:0.72rem; color:#8b93b0;">Crea nuovi codici di invito per tester con bonus in oro e tracciamento utilizzi.</p>
            </div>
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
              <select id="gen-key-count" style="padding:5px 8px; font-size:0.75rem; background:#121522; border:1px solid var(--border-frame); color:#fff; border-radius:4px;">
                <option value="5">5 Codici</option>
                <option value="10">10 Codici</option>
                <option value="25">25 Codici</option>
                <option value="50">50 Codici</option>
              </select>
              <select id="gen-key-uses" style="padding:5px 8px; font-size:0.75rem; background:#121522; border:1px solid var(--border-frame); color:#fff; border-radius:4px;">
                <option value="1">1 Uso (Monouso)</option>
                <option value="5">5 Usi</option>
                <option value="10">10 Usi</option>
                <option value="-1">Illimitato</option>
              </select>
              <select id="gen-key-gold" style="padding:5px 8px; font-size:0.75rem; background:#121522; border:1px solid var(--border-frame); color:#fff; border-radius:4px;">
                <option value="500">500 🪙 Bonus</option>
                <option value="750">750 🪙 Bonus</option>
                <option value="1000">1000 🪙 Bonus</option>
              </select>
              <button class="btn btn-gold" style="padding:6px 14px; font-weight:800; font-size:0.75rem;" onclick="generateBatchAlphaKeys()">✨ Genera Batch</button>
              <button class="btn" style="padding:6px 12px; font-size:0.75rem; border-color:var(--border-frame);" onclick="exportAlphaKeysJson()">📋 Esporta JSON</button>
            </div>
          </div>
        </div>

        <div style="background:#141724; border:1px solid var(--border-frame); border-radius:6px; overflow:hidden;">
          <div style="padding:10px 14px; background:#10131e; border-bottom:1px solid var(--border-frame); display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.76rem; font-weight:800; font-family:'Cinzel',serif; color:#cfd4e8;">REGISTRO CHIAVI DI ACCESSO ALPHA</span>
            <button class="btn" style="padding:3px 8px; font-size:0.68rem;" onclick="renderAdminAlphaKeysTable()">🔄 Aggiorna</button>
          </div>
          <div id="admin-alpha-keys-table-container" style="max-height:480px; overflow-y:auto; padding:10px;"></div>
        </div>
      </div>`,
  `      <!-- VISTA 4: CHIAVI CLOSED ALPHA PLAYTEST (GESTIONE A BATCH NOMINATIVI) -->
      <div id="admin-view-keys" style="display:none; padding:18px;">
        <!-- GENERATORE DI BATCH -->
        <div style="background:var(--bg-surface); border:1px solid var(--border-gold); border-radius:8px; padding:16px; margin-bottom:16px; box-shadow:0 4px 18px rgba(0,0,0,0.4);">
          <div style="margin-bottom:12px;">
            <h4 style="font-family:'Cinzel',serif; color:var(--gold-primary); font-size:1.02rem; margin-bottom:4px; display:flex; align-items:center; gap:8px;">
              <span>✨ GESTIONE BATCH CHIAVI CLOSED ALPHA</span>
            </h4>
            <p style="font-size:0.74rem; color:#8b93b0;">Genera gruppi di chiavi univoche con nome (es. "Discord Onda 1", "Reddit Testers"), monitora lo stato di riscatto e copia solo i codici ancora liberi con un click.</p>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:10px; margin-bottom:12px;">
            <div>
              <label style="font-size:0.68rem; color:#8b93b0; font-weight:700; display:block; margin-bottom:4px;">NOME BATCH:</label>
              <input type="text" id="gen-batch-name" placeholder="es. Discord Onda 1" style="width:100%; padding:7px 10px; font-size:0.75rem; background:#121522; border:1px solid var(--border-frame); color:#fff; border-radius:4px;">
            </div>
            <div>
              <label style="font-size:0.68rem; color:#8b93b0; font-weight:700; display:block; margin-bottom:4px;">TAG / PREFISSO:</label>
              <input type="text" id="gen-batch-prefix" value="ALPHA" placeholder="es. DISC" style="width:100%; padding:7px 10px; font-size:0.75rem; background:#121522; border:1px solid var(--border-frame); color:#fff; border-radius:4px; text-transform:uppercase;">
            </div>
            <div>
              <label style="font-size:0.68rem; color:#8b93b0; font-weight:700; display:block; margin-bottom:4px;">QUANTITÀ:</label>
              <select id="gen-key-count" style="width:100%; padding:7px 8px; font-size:0.75rem; background:#121522; border:1px solid var(--border-frame); color:#fff; border-radius:4px;">
                <option value="5">5 Chiavi</option>
                <option value="10" selected>10 Chiavi</option>
                <option value="25">25 Chiavi</option>
                <option value="50">50 Chiavi</option>
                <option value="100">100 Chiavi</option>
              </select>
            </div>
            <div>
              <label style="font-size:0.68rem; color:#8b93b0; font-weight:700; display:block; margin-bottom:4px;">USI PER CHIAVE:</label>
              <select id="gen-key-uses" style="width:100%; padding:7px 8px; font-size:0.75rem; background:#121522; border:1px solid var(--border-frame); color:#fff; border-radius:4px;">
                <option value="1" selected>1 Uso (Monouso univoca)</option>
                <option value="5">5 Usi</option>
                <option value="10">10 Usi</option>
                <option value="-1">Illimitato</option>
              </select>
            </div>
            <div>
              <label style="font-size:0.68rem; color:#8b93b0; font-weight:700; display:block; margin-bottom:4px;">ORO BENVENUTO:</label>
              <select id="gen-key-gold" style="width:100%; padding:7px 8px; font-size:0.75rem; background:#121522; border:1px solid var(--border-frame); color:#fff; border-radius:4px;">
                <option value="500" selected>500 🪙 Oro</option>
                <option value="750">750 🪙 Oro</option>
                <option value="1000">1000 🪙 Oro (VIP)</option>
                <option value="1500">1500 🪙 Oro</option>
              </select>
            </div>
          </div>

          <div style="display:flex; justify-content:flex-end; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-gold" style="padding:7px 18px; font-weight:800; font-size:0.78rem;" onclick="generateBatchAlphaKeys()">✨ Genera Nuovo Batch</button>
            <button class="btn" style="padding:7px 14px; font-size:0.76rem; border-color:var(--border-frame);" onclick="exportAlphaKeysJson()">💾 Esporta Registro JSON</button>
          </div>
        </div>

        <!-- METRICHE GLOBALI CHIAVI -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(130px, 1fr)); gap:10px; margin-bottom:16px;">
          <div style="background:#10131e; border:1px solid var(--border-frame); border-radius:6px; padding:10px 14px; text-align:center;">
            <div style="font-size:0.68rem; color:#8b93b0; font-weight:700;">BATCHES ATTIVI</div>
            <div id="admin-stat-batches" style="font-size:1.3rem; font-family:'Cinzel',serif; font-weight:900; color:var(--gold-primary); margin-top:2px;">0</div>
          </div>
          <div style="background:#10131e; border:1px solid var(--border-frame); border-radius:6px; padding:10px 14px; text-align:center;">
            <div style="font-size:0.68rem; color:#8b93b0; font-weight:700;">CHIAVI TOTALI</div>
            <div id="admin-stat-total-keys" style="font-size:1.3rem; font-family:'Cinzel',serif; font-weight:900; color:#fff; margin-top:2px;">0</div>
          </div>
          <div style="background:#10131e; border:1px solid var(--border-frame); border-radius:6px; padding:10px 14px; text-align:center;">
            <div style="font-size:0.68rem; color:#8b93b0; font-weight:700;">CHIAVI RISCATTATE</div>
            <div id="admin-stat-claimed-keys" style="font-size:1.3rem; font-family:'Cinzel',serif; font-weight:900; color:#2ecc71; margin-top:2px;">0</div>
          </div>
          <div style="background:#10131e; border:1px solid var(--border-frame); border-radius:6px; padding:10px 14px; text-align:center;">
            <div style="font-size:0.68rem; color:#8b93b0; font-weight:700;">TASSO RISCATTO</div>
            <div id="admin-stat-claim-rate" style="font-size:1.3rem; font-family:'Cinzel',serif; font-weight:900; color:#ffd32a; margin-top:2px;">0%</div>
          </div>
        </div>

        <!-- ELENCO BATCHES -->
        <div style="background:#141724; border:1px solid var(--border-frame); border-radius:8px; overflow:hidden;">
          <div style="padding:10px 16px; background:#0e111a; border-bottom:1px solid var(--border-frame); display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.78rem; font-weight:800; font-family:'Cinzel',serif; color:#cfd4e8;">ELENCO BATCHES & CODICI INVITO</span>
            <button class="btn" style="padding:3px 10px; font-size:0.68rem;" onclick="renderAdminAlphaKeysTable()">🔄 Aggiorna</button>
          </div>
          <div id="admin-alpha-batches-list" style="padding:14px; display:flex; flex-direction:column; gap:12px; max-height:560px; overflow-y:auto;">
            <!-- Generato dinamicamente -->
          </div>
        </div>
      </div>`
);

// 5. AUDIO: INSERIMENTO SFX 'dice' IN SoundEngine.play
applyPatch(
  "5. SoundEngine dice SFX",
  `            } else if (soundName === 'turn') {
              // Scatto astrolabio e campana di bronzo
              playTone(520, 0.09, 'sine', 0.25);
              setTimeout(() => playTone(680, 0.25, 'triangle', 0.22), 60);`,
  `            } else if (soundName === 'turn') {
              // Scatto astrolabio e campana di bronzo
              playTone(520, 0.09, 'sine', 0.25);
              setTimeout(() => playTone(680, 0.25, 'triangle', 0.22), 60);
            } else if (soundName === 'dice') {
              // Rotolamento dadi: rimbalzi acustici risonanti e impatto decisivo
              const clickTimes = [0, 0.05, 0.11, 0.16, 0.21, 0.27, 0.34, 0.43];
              clickTimes.forEach((delay, idx) => {
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = (idx % 2 === 0) ? 'triangle' : 'sine';
                const freq = 420 + Math.random() * 180 - (idx * 20);
                osc.frequency.setValueAtTime(freq, t + delay);
                osc.frequency.exponentialRampToValueAtTime(75, t + delay + 0.04);
                const vol = (idx === clickTimes.length - 1) ? 0.34 : 0.18 + (idx * 0.02);
                gain.gain.setValueAtTime(vol, t + delay);
                gain.gain.exponentialRampToValueAtTime(0.001, t + delay + 0.05);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(t + delay);
                osc.stop(t + delay + 0.06);
              });`
);

// 6. AGGIORNAMENTO handleAuthSubmit PER RIMUOVERE DEFAULT PUBLIC KEY
applyPatch(
  "6. handleAuthSubmit Message",
  `        if (!keyInput) {
          return alert("🔑 CODICE CLOSED ALPHA RICHIESTO:\\nPer registrarsi al playtest di Crownfall è necessario un codice di invito Closed Alpha valido.\\n\\nSe sei un tester, puoi inserire 'CROWN-ALPHA-FOUNDER' o cliccare su 'Usa Chiave Test'!");
        }

        const keyResult = validateAndClaimAlphaKey(keyInput, user);
        if (!keyResult.success) {
          return alert(\`❌ CHIAVE NON VALIDA:\\n\${keyResult.reason}\\n\\nInserisci un codice valido o usa la chiave 'CROWN-ALPHA-FOUNDER'.\`);
        }`,
  `        if (!keyInput) {
          return alert("🔑 CODICE CLOSED ALPHA RICHIESTO:\\nPer registrarsi al playtest di Crownfall è necessario un codice di invito Closed Alpha personale rilasciato dal team.\\n\\nInserisci la chiave ricevuta per attivare il tuo profilo.");
        }

        const keyResult = validateAndClaimAlphaKey(keyInput, user);
        if (!keyResult.success) {
          return alert(\`❌ CHIAVE NON VALIDA:\\n\${keyResult.reason}\\n\\nVerifica di aver digitato correttamente il codice invito o contatta gli amministratori.\`);
        }`
);

// 7. SYNC_INITIATIVE_ROLL IN onNetMsg
applyPatch(
  "7. P2P onNetMsg SYNC_INITIATIVE_ROLL",
  `        if (battleState.p1Placed && battleState.p2Placed && !battleState.hasDrawnInitialCards) {
          battleState.hasDrawnInitialCards = true;
          document.querySelectorAll('.square').forEach(s => s.classList.remove('highlight-placement'));
          battleState.phase = 'active';
          battleState.turn = 'p1';
          for (let i = 0; i < 4; i++) {
            drawCard('p1');
            drawCard('p2');
          }
          renderPieces();
          updateHUD();
          renderHand();
          showToast("Entrambi i Comandanti schierati! Turno di P1.");
          addLog("--- INIZIO BATTAGLIA (Turno P1) ---", 'sys');
        }
      } else if (data.type === 'ACTION_MOVE') {`,
  `        if (battleState.p1Placed && battleState.p2Placed && !battleState.hasDrawnInitialCards) {
          startMatchInitiativePhase();
        }
      } else if (data.type === 'SYNC_INITIATIVE_ROLL') {
        triggerInitiativeRollSequence(data.roll1, data.roll2, data.winner);
      } else if (data.type === 'ACTION_MOVE') {`
);

// 8. SOSTITUZIONE LOGICA PIAZZAMENTO LOCALE P1
applyPatch(
  "8. P1 Local Placement",
  `          if (isP2P) {
            sendNetMsg({ type: 'SYNC_PLACEMENT', role: 'p1', idx });
            renderPieces();
            if (battleState.p2Placed && !battleState.hasDrawnInitialCards) {
              battleState.hasDrawnInitialCards = true;
              document.querySelectorAll('.square').forEach(s => s.classList.remove('highlight-placement'));
              battleState.phase = 'active';
              battleState.turn = 'p1';
              for (let i = 0; i < 4; i++) { drawCard('p1'); drawCard('p2'); }
              renderPieces();
              updateHUD();
              renderHand();
              showToast("Entrambi i Comandanti schierati! Inizia il duello. Turno di P1.");
              addLog("--- INIZIO BATTAGLIA (Turno P1) ---", 'sys');
            } else if (!battleState.p2Placed) {
              showToast("Comandante schierato! In attesa che l'avversario piazzi il suo...");
            }
          } else {
            // Modalità IA
            const aiIdx = selectStrategicAIPlacement(idx);
            const aiComm = battleState.p2.commander;
            battleState.grid[aiIdx] = {
              owner: 'p2',
              type: 'commander',
              cardId: aiComm.id,
              name: aiComm.name,
              hp: aiComm.hp,
              att: aiComm.att,
              move: aiComm.move,
              range: 1,
              glyph: aiComm.glyph,
              rarity: 'legendary',
              riteDesc: aiComm.riteDesc,
              riteCost: aiComm.riteCost,
              archetype: aiComm.archetype,
              exhausted: false
            };
            battleState.p2Placed = true;
            addLog(\`IA piazza Comandante su cella \${aiIdx}\`, 'p2');
            battleState.phase = 'active';
            document.querySelectorAll('.square').forEach(s => s.classList.remove('highlight-placement'));
            for (let i = 0; i < 4; i++) { drawCard('p1'); drawCard('p2'); }
            renderPieces();
            updateHUD();
            renderHand();
            showToast("Comandanti schierati! Inizia la battaglia.");
          }`,
  `          if (isP2P) {
            sendNetMsg({ type: 'SYNC_PLACEMENT', role: 'p1', idx });
            renderPieces();
            if (battleState.p2Placed && !battleState.hasDrawnInitialCards) {
              startMatchInitiativePhase();
            } else if (!battleState.p2Placed) {
              showToast("Comandante schierato! In attesa che l'avversario piazzi il suo...");
            }
          } else {
            // Modalità IA
            const aiIdx = selectStrategicAIPlacement(idx);
            const aiComm = battleState.p2.commander;
            battleState.grid[aiIdx] = {
              owner: 'p2',
              type: 'commander',
              cardId: aiComm.id,
              name: aiComm.name,
              hp: aiComm.hp,
              att: aiComm.att,
              move: aiComm.move,
              range: 1,
              glyph: aiComm.glyph,
              rarity: 'legendary',
              riteDesc: aiComm.riteDesc,
              riteCost: aiComm.riteCost,
              archetype: aiComm.archetype,
              exhausted: false
            };
            battleState.p2Placed = true;
            addLog(\`IA piazza Comandante su cella \${aiIdx}\`, 'p2');
            renderPieces();
            startMatchInitiativePhase();
          }`
);

// 9. SOSTITUZIONE LOGICA PIAZZAMENTO LOCALE P2
applyPatch(
  "9. P2 Local Placement",
  `          if (battleState.p1Placed && !battleState.hasDrawnInitialCards) {
            battleState.hasDrawnInitialCards = true;
            document.querySelectorAll('.square').forEach(s => s.classList.remove('highlight-placement'));
            battleState.phase = 'active';
            battleState.turn = 'p1';
            for (let i = 0; i < 4; i++) { drawCard('p1'); drawCard('p2'); }
            renderPieces();
            updateHUD();
            renderHand();
            showToast("Entrambi i Comandanti schierati! Turno di P1.");
            addLog("--- INIZIO BATTAGLIA (Turno P1) ---", 'sys');
          } else if (!battleState.p1Placed) {
            showToast("Comandante schierato! In attesa che P1 piazzi il suo...");
          }`,
  `          if (battleState.p1Placed && !battleState.hasDrawnInitialCards) {
            startMatchInitiativePhase();
          } else if (!battleState.p1Placed) {
            showToast("Comandante schierato! In attesa che P1 piazzi il suo...");
          }`
);

// 10. SOSTITUZIONE COMPLETA SISTEMA CHIAVI ALPHA & INSERIMENTO MOTORE INIZIATIVA DADI
const alphaStart = html.indexOf('/* === SISTEMA GESTIONE CHIAVI CLOSED ALPHA PLAYTEST === */');
const alphaEnd = html.indexOf("window.addEventListener('keydown'", alphaStart);

if (alphaStart === -1 || alphaEnd === -1) {
  console.error("Alpha keys block slice not found!");
  process.exit(1);
}

const alphaBatchesAndInitiativeCode = `/* ==========================================================================
       SISTEMA GESTIONE CHIAVI CLOSED ALPHA PLAYTEST (BATCH NOMINATIVI)
       ========================================================================== */
    const DEFAULT_ALPHA_BATCHES = [
      {
        id: 'batch_alpha_founders',
        name: 'VIP & Founders Wave',
        prefix: 'VIP',
        created_at: new Date().toISOString(),
        bonus_gold: 1000,
        max_uses_per_key: 1,
        keys: [
          { key: 'CROWN-VIP-A782-99B1', uses_count: 0, max_uses: 1, claimed_by: [], status: 'active', bonus_gold: 1000, created_at: new Date().toISOString() },
          { key: 'CROWN-VIP-C341-88F4', uses_count: 0, max_uses: 1, claimed_by: [], status: 'active', bonus_gold: 1000, created_at: new Date().toISOString() },
          { key: 'CROWN-VIP-E902-12D3', uses_count: 0, max_uses: 1, claimed_by: [], status: 'active', bonus_gold: 1000, created_at: new Date().toISOString() }
        ]
      },
      {
        id: 'batch_alpha_discord',
        name: 'Discord Community Wave 1',
        prefix: 'DISC',
        created_at: new Date().toISOString(),
        bonus_gold: 500,
        max_uses_per_key: 1,
        keys: [
          { key: 'CROWN-DISC-77B2-3490', uses_count: 0, max_uses: 1, claimed_by: [], status: 'active', bonus_gold: 500, created_at: new Date().toISOString() },
          { key: 'CROWN-DISC-8812-45DA', uses_count: 0, max_uses: 1, claimed_by: [], status: 'active', bonus_gold: 500, created_at: new Date().toISOString() },
          { key: 'CROWN-DISC-99CA-6721', uses_count: 0, max_uses: 1, claimed_by: [], status: 'active', bonus_gold: 500, created_at: new Date().toISOString() },
          { key: 'CROWN-DISC-55EF-1122', uses_count: 0, max_uses: 1, claimed_by: [], status: 'active', bonus_gold: 500, created_at: new Date().toISOString() },
          { key: 'CROWN-DISC-22AA-8899', uses_count: 0, max_uses: 1, claimed_by: [], status: 'active', bonus_gold: 500, created_at: new Date().toISOString() }
        ]
      }
    ];

    function getAlphaBatches() {
      try {
        const stored = localStorage.getItem('crownfall_alpha_batches');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch (e) {
        console.warn("Lettura batches alpha fallita, ripristino default:", e);
      }
      localStorage.setItem('crownfall_alpha_batches', JSON.stringify(DEFAULT_ALPHA_BATCHES));
      return JSON.parse(JSON.stringify(DEFAULT_ALPHA_BATCHES));
    }

    function saveAlphaBatches(batches) {
      localStorage.setItem('crownfall_alpha_batches', JSON.stringify(batches));
      updateAdminAlphaKeysBadge();
    }

    function getAlphaKeysPool() {
      const batches = getAlphaBatches();
      const allKeys = [];
      batches.forEach(b => {
        if (Array.isArray(b.keys)) {
          b.keys.forEach(k => {
            allKeys.push({ ...k, batch_name: b.name, batch_id: b.id });
          });
        }
      });
      return allKeys;
    }

    function updateAdminAlphaKeysBadge() {
      const badge = document.getElementById('admin-keys-badge-count');
      if (badge) {
        const pool = getAlphaKeysPool();
        const available = pool.filter(k => k.status === 'active' && (k.max_uses === -1 || k.uses_count < k.max_uses)).length;
        badge.textContent = available;
      }
    }

    function validateAndClaimAlphaKey(enteredKey, username) {
      const clean = (enteredKey || '').trim().toUpperCase();
      const batches = getAlphaBatches();
      let foundKey = null;
      let parentBatch = null;

      for (const b of batches) {
        if (Array.isArray(b.keys)) {
          const k = b.keys.find(item => item.key === clean);
          if (k) {
            foundKey = k;
            parentBatch = b;
            break;
          }
        }
      }

      if (!foundKey) {
        return { success: false, reason: "Il codice inserito non esiste nel registro della Closed Alpha." };
      }
      if (foundKey.status === 'revoked') {
        return { success: false, reason: "Questo codice di invito è stato revocato." };
      }
      if (foundKey.max_uses !== -1 && foundKey.uses_count >= foundKey.max_uses) {
        foundKey.status = 'exhausted';
        saveAlphaBatches(batches);
        return { success: false, reason: "Questo codice di invito è già stato riscattato ed ha raggiunto il limite massimo di utilizzi." };
      }

      foundKey.uses_count++;
      if (!Array.isArray(foundKey.claimed_by)) foundKey.claimed_by = [];
      if (!foundKey.claimed_by.includes(username)) {
        foundKey.claimed_by.push(username);
      }
      if (foundKey.max_uses !== -1 && foundKey.uses_count >= foundKey.max_uses) {
        foundKey.status = 'exhausted';
      }

      saveAlphaBatches(batches);
      const bonusGold = foundKey.bonus_gold || parentBatch.bonus_gold || 500;
      return { success: true, bonusGold, key: foundKey.key, batchName: parentBatch.name };
    }

    function generateRandomAlphaCode(prefix = 'ALPHA') {
      const p = (prefix || 'ALPHA').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      const seg1 = Math.random().toString(36).substring(2, 6).toUpperCase();
      const seg2 = Math.random().toString(36).substring(2, 6).toUpperCase();
      return 'CROWN-' + (p ? p + '-' : '') + seg1 + '-' + seg2;
    }

    function generateBatchAlphaKeys() {
      const nameInput = document.getElementById('gen-batch-name');
      const prefixInput = document.getElementById('gen-batch-prefix');
      const count = parseInt(document.getElementById('gen-key-count')?.value || '10', 10);
      const maxUses = parseInt(document.getElementById('gen-key-uses')?.value || '1', 10);
      const bonusGold = parseInt(document.getElementById('gen-key-gold')?.value || '500', 10);

      const batchName = (nameInput?.value || '').trim() || ('Batch Playtest (' + new Date().toLocaleDateString() + ')');
      const prefix = (prefixInput?.value || '').trim().toUpperCase() || 'ALPHA';

      const batches = getAlphaBatches();
      const existingKeys = new Set(getAlphaKeysPool().map(k => k.key));
      const newKeysList = [];

      for (let i = 0; i < count; i++) {
        let code;
        do {
          code = generateRandomAlphaCode(prefix);
        } while (existingKeys.has(code));

        existingKeys.add(code);
        newKeysList.push({
          key: code,
          max_uses: maxUses,
          uses_count: 0,
          claimed_by: [],
          bonus_gold: bonusGold,
          status: 'active',
          created_at: new Date().toISOString()
        });
      }

      const newBatch = {
        id: 'batch_' + Date.now(),
        name: batchName,
        prefix: prefix,
        created_at: new Date().toISOString(),
        bonus_gold: bonusGold,
        max_uses_per_key: maxUses,
        keys: newKeysList
      };

      batches.unshift(newBatch);
      saveAlphaBatches(batches);
      if (nameInput) nameInput.value = '';
      renderAdminAlphaKeysTable();
      showToast('✨ Creato batch "' + batchName + '" con ' + count + ' chiavi univoche!');
    }

    function renderAdminAlphaKeysTable() {
      const container = document.getElementById('admin-alpha-batches-list');
      if (!container) return;
      const batches = getAlphaBatches();
      updateAdminAlphaKeysBadge();

      // Calcolo metriche generali
      let totalKeys = 0;
      let totalClaimed = 0;
      batches.forEach(b => {
        if (Array.isArray(b.keys)) {
          totalKeys += b.keys.length;
          b.keys.forEach(k => {
            if (k.uses_count > 0 || k.status === 'exhausted') totalClaimed++;
          });
        }
      });

      const ratePct = totalKeys > 0 ? Math.round((totalClaimed / totalKeys) * 100) : 0;
      const statBatches = document.getElementById('admin-stat-batches');
      const statTotal = document.getElementById('admin-stat-total-keys');
      const statClaimed = document.getElementById('admin-stat-claimed-keys');
      const statRate = document.getElementById('admin-stat-claim-rate');

      if (statBatches) statBatches.textContent = batches.length;
      if (statTotal) statTotal.textContent = totalKeys;
      if (statClaimed) statClaimed.textContent = totalClaimed;
      if (statRate) statRate.textContent = ratePct + '%';

      if (batches.length === 0) {
        container.innerHTML = '<div style="padding:24px; text-align:center; color:#8b93b0; font-size:0.8rem;">Nessun batch di chiavi presente. Generane uno sopra!</div>';
        return;
      }

      let html = '';
      batches.forEach((b, bIdx) => {
        const keys = b.keys || [];
        const claimedInBatch = keys.filter(k => k.uses_count > 0 || k.status === 'exhausted').length;
        const freeInBatch = keys.length - claimedInBatch;
        const batchRate = keys.length > 0 ? Math.round((claimedInBatch / keys.length) * 100) : 0;
        const createdDate = new Date(b.created_at).toLocaleDateString();

        html += '<div style="background:#0f121d; border:1px solid var(--border-frame); border-radius:8px; padding:14px; box-shadow:0 2px 10px rgba(0,0,0,0.3);">';
        
        // Intestazione Batch
        html += '<div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px; margin-bottom:10px;">';
        html += '  <div>';
        html += '    <div style="display:flex; align-items:center; gap:8px;">';
        html += '      <span style="font-family:Cinzel,serif; font-size:0.95rem; font-weight:800; color:var(--gold-primary);">' + b.name + '</span>';
        html += '      <span style="font-size:0.62rem; padding:1px 6px; border-radius:3px; background:#1b2234; color:#74b9ff; font-weight:700;">' + (b.prefix || 'ALPHA') + '</span>';
        html += '      <span style="font-size:0.62rem; padding:1px 6px; border-radius:3px; background:#291e0a; color:#ffd32a; font-weight:700;">' + (b.bonus_gold || 500) + ' 🪙</span>';
        html += '    </div>';
        html += '    <div style="font-size:0.68rem; color:#8b93b0; margin-top:2px;">Creato il ' + createdDate + ' • ' + keys.length + ' chiavi totali (' + (b.max_uses_per_key === 1 ? 'Monouso' : b.max_uses_per_key + ' usi') + ')</div>';
        html += '  </div>';

        // Bottoni azione batch
        html += '  <div style="display:flex; gap:6px; flex-wrap:wrap;">';
        html += '    <button class="btn btn-gold" style="padding:4px 10px; font-size:0.7rem; font-weight:800;" onclick="copyUnclaimedBatchKeys(\\'' + b.id + '\\')">📋 Copia Solo Libere (' + freeInBatch + ')</button>';
        html += '    <button class="btn" style="padding:4px 8px; font-size:0.7rem;" onclick="downloadUnclaimedBatchKeys(\\'' + b.id + '\\')">💾 Scarica TXT</button>';
        html += '    <button class="btn" style="padding:4px 8px; font-size:0.7rem;" onclick="toggleBatchDetails(\\'' + b.id + '\\')">👁️ Codici</button>';
        html += '    <button class="btn" style="padding:4px 8px; font-size:0.7rem; color:#e74c3c; border-color:rgba(231,76,60,0.4);" onclick="deleteAlphaBatch(\\'' + b.id + '\\')">🗑️</button>';
        html += '  </div>';
        html += '</div>';

        // Barra di avanzamento riscatto
        html += '<div style="margin-bottom:8px;">';
        html += '  <div style="display:flex; justify-content:space-between; font-size:0.65rem; color:#8b93b0; margin-bottom:3px;">';
        html += '    <span>Stato riscatto: ' + claimedInBatch + ' / ' + keys.length + ' (' + batchRate + '%)</span>';
        html += '    <span style="color:' + (freeInBatch > 0 ? '#2ecc71' : '#e74c3c') + '; font-weight:700;">' + (freeInBatch > 0 ? freeInBatch + ' disponibili' : 'Esaurito') + '</span>';
        html += '  </div>';
        html += '  <div style="height:6px; background:#1b1f2e; border-radius:3px; overflow:hidden;">';
        html += '    <div style="height:100%; width:' + batchRate + '%; background:linear-gradient(90deg, #2ecc71, #f1c40f); border-radius:3px;"></div>';
        html += '  </div>';
        html += '</div>';

        // Tabella dettagli codici (nascosta di default)
        html += '<div id="batch-details-' + b.id + '" style="display:none; margin-top:10px; border-top:1px solid rgba(255,255,255,0.06); padding-top:10px;">';
        html += '  <table style="width:100%; border-collapse:collapse; font-size:0.7rem;">';
        html += '    <tr style="color:#8b93b0; text-align:left; border-bottom:1px solid rgba(255,255,255,0.05);">';
        html += '      <th style="padding:4px 6px;">Codice</th>';
        html += '      <th style="padding:4px 6px;">Stato</th>';
        html += '      <th style="padding:4px 6px;">Usi</th>';
        html += '      <th style="padding:4px 6px;">Riscattato Da</th>';
        html += '      <th style="padding:4px 6px; text-align:right;">Azione</th>';
        html += '    </tr>';

        keys.forEach(k => {
          const isExhausted = (k.max_uses !== -1 && k.uses_count >= k.max_uses) || k.status === 'exhausted';
          const badge = isExhausted 
            ? '<span style="color:#e74c3c; font-weight:800;">🔒 RISCATTATA</span>' 
            : '<span style="color:#2ecc71; font-weight:800;">🟢 LIBERA</span>';
          const claimers = k.claimed_by && k.claimed_by.length > 0 ? k.claimed_by.join(', ') : '<span style="color:#57606f;">-</span>';

          html += '    <tr style="border-bottom:1px solid rgba(255,255,255,0.03);">';
          html += '      <td style="padding:5px 6px; font-family:Cinzel,monospace; font-weight:700; color:' + (isExhausted ? '#8b93b0' : 'var(--gold-primary)') + ';">' + k.key + '</td>';
          html += '      <td style="padding:5px 6px;">' + badge + '</td>';
          html += '      <td style="padding:5px 6px;">' + k.uses_count + '/' + (k.max_uses === -1 ? '∞' : k.max_uses) + '</td>';
          html += '      <td style="padding:5px 6px; max-width:140px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' + claimers + '</td>';
          html += '      <td style="padding:5px 6px; text-align:right;">';
          html += '        <button class="btn" style="padding:1px 6px; font-size:0.62rem;" onclick="copyAlphaKeyToClipboard(\\'' + k.key + '\\')">Copia</button>';
          html += '      </td>';
          html += '    </tr>';
        });

        html += '  </table>';
        html += '</div>';

        html += '</div>';
      });

      container.innerHTML = html;
    }

    function toggleBatchDetails(batchId) {
      const el = document.getElementById('batch-details-' + batchId);
      if (el) {
        el.style.display = (el.style.display === 'none' || !el.style.display) ? 'block' : 'none';
      }
    }

    function copyUnclaimedBatchKeys(batchId) {
      const batches = getAlphaBatches();
      const batch = batches.find(b => b.id === batchId);
      if (!batch || !Array.isArray(batch.keys)) return showToast("Batch non trovato!");

      const unredeemed = batch.keys
        .filter(k => k.status === 'active' && (k.max_uses === -1 || k.uses_count < k.max_uses))
        .map(k => k.key);

      if (unredeemed.length === 0) {
        return showToast("Tutte le chiavi di questo batch sono già state riscattate!");
      }

      const text = unredeemed.join('\\n');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          showToast('📋 Copiate ' + unredeemed.length + ' chiavi libere negli appunti per il batch "' + batch.name + '"!');
        });
      } else {
        showToast('Chiavi libere: ' + unredeemed.length);
      }
    }

    function downloadUnclaimedBatchKeys(batchId) {
      const batches = getAlphaBatches();
      const batch = batches.find(b => b.id === batchId);
      if (!batch || !Array.isArray(batch.keys)) return showToast("Batch non trovato!");

      const unredeemed = batch.keys
        .filter(k => k.status === 'active' && (k.max_uses === -1 || k.uses_count < k.max_uses))
        .map(k => k.key);

      if (unredeemed.length === 0) {
        return showToast("Nessuna chiave libera da esportare in questo batch!");
      }

      const content = "=== CROWNFALL CLOSED ALPHA - CHIAVI DISPONIBILI ===\\nBatch: " + batch.name + "\\nData: " + new Date().toISOString() + "\\nQuantita: " + unredeemed.length + " chiavi libere\\n\\n" + unredeemed.join('\\n');
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'crownfall_chiavi_libere_' + (batch.prefix || 'alpha').toLowerCase() + '_' + Date.now() + '.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('💾 Scaricato file TXT con ' + unredeemed.length + ' chiavi libere!');
    }

    function deleteAlphaBatch(batchId) {
      const batches = getAlphaBatches();
      const batch = batches.find(b => b.id === batchId);
      if (!batch) return;

      if (!confirm('Sei sicuro di voler eliminare il batch "' + batch.name + '"? Le chiavi non saranno più valide.')) {
        return;
      }

      const updated = batches.filter(b => b.id !== batchId);
      saveAlphaBatches(updated);
      renderAdminAlphaKeysTable();
      showToast('🗑️ Batch rimosso con successo.');
    }

    function copyAlphaKeyToClipboard(key) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(key).then(() => {
          showToast('📋 Codice ' + key + ' copiato negli appunti!');
        });
      } else {
        showToast('Chiave: ' + key);
      }
    }

    function exportAlphaKeysJson() {
      try {
        const batches = getAlphaBatches();
        const blob = new Blob([JSON.stringify(batches, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'crownfall_alpha_batches_' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('💾 Registro completo esportato con successo!');
      } catch (e) {
        showToast('Errore esportazione chiavi.');
      }
    }


    /* ==========================================================================
       MOTORE TIRO D'INIZIATIVA DEI CONDOTTIERI (DECISIONE PRIMO TURNO)
       ========================================================================== */
    let initiativeRollTimeout = null;

    function startMatchInitiativePhase() {
      if (battleState.hasDrawnInitialCards) return;
      battleState.hasDrawnInitialCards = true;
      document.querySelectorAll('.square').forEach(s => s.classList.remove('highlight-placement'));
      battleState.phase = 'active';

      // Pescata iniziale di 4 carte per entrambi i giocatori
      for (let i = 0; i < 4; i++) {
        drawCard('p1');
        drawCard('p2');
      }
      renderPieces();
      updateHUD();
      renderHand();

      if (isP2P) {
        const myRole = getMyRole();
        if (myRole === 'p1') {
          // L'Host P1 calcola il tiro per garantire sincronizzazione totale senza conflitti
          let roll1 = Math.floor(Math.random() * 20) + 1;
          let roll2 = Math.floor(Math.random() * 20) + 1;
          while (roll1 === roll2) {
            roll2 = Math.floor(Math.random() * 20) + 1;
          }
          const winner = (roll1 > roll2) ? 'p1' : 'p2';
          sendNetMsg({ type: 'SYNC_INITIATIVE_ROLL', roll1, roll2, winner });
          triggerInitiativeRollSequence(roll1, roll2, winner);
        } else {
          showToast("🎲 Comandanti pronti! In attesa del Tiro d'Iniziativa...");
        }
      } else {
        // Modalità Singola / vs IA
        let roll1 = Math.floor(Math.random() * 20) + 1;
        let roll2 = Math.floor(Math.random() * 20) + 1;
        while (roll1 === roll2) {
          roll2 = Math.floor(Math.random() * 20) + 1;
        }
        const winner = (roll1 > roll2) ? 'p1' : 'p2';
        triggerInitiativeRollSequence(roll1, roll2, winner);
      }
    }

    function triggerInitiativeRollSequence(roll1, roll2, winner) {
      const overlay = document.getElementById('initiative-overlay');
      if (!overlay) {
        finalizeInitiativeWinner(winner, roll1, roll2);
        return;
      }

      const comm1 = battleState.p1?.commander || { name: 'Valeria', glyph: '👑' };
      const comm2 = battleState.p2?.commander || { name: 'Malakor', glyph: '💀' };

      const glyph1El = document.getElementById('init-glyph-p1');
      const name1El = document.getElementById('init-name-p1');
      const glyph2El = document.getElementById('init-glyph-p2');
      const name2El = document.getElementById('init-name-p2');
      const val1El = document.getElementById('init-val-p1');
      const val2El = document.getElementById('init-val-p2');
      const statusEl = document.getElementById('init-status-text');
      const bannerEl = document.getElementById('init-result-banner');
      const bannerTitle = document.getElementById('init-result-title');
      const bannerDesc = document.getElementById('init-result-desc');
      const dismissBtn = document.getElementById('init-dismiss-btn');
      const card1El = document.getElementById('init-card-p1');
      const card2El = document.getElementById('init-card-p2');

      if (glyph1El) glyph1El.textContent = comm1.glyph || '👑';
      if (name1El) name1El.textContent = comm1.name || 'P1';
      if (glyph2El) glyph2El.textContent = comm2.glyph || '💀';
      if (name2El) name2El.textContent = comm2.name || 'P2';

      if (card1El) { card1El.classList.remove('winner', 'loser'); }
      if (card2El) { card2El.classList.remove('winner', 'loser'); }
      if (bannerEl) bannerEl.style.display = 'none';
      if (dismissBtn) dismissBtn.style.display = 'none';
      if (statusEl) statusEl.textContent = "LANCIO DEI DADI D20...";

      overlay.style.display = 'flex';
      playSfx('dice');

      // Animazione dadi in rapida oscillazione
      let ticks = 0;
      const maxTicks = 14;
      const rollInterval = setInterval(() => {
        ticks++;
        if (val1El) val1El.textContent = Math.floor(Math.random() * 20) + 1;
        if (val2El) val2El.textContent = Math.floor(Math.random() * 20) + 1;

        if (ticks >= maxTicks) {
          clearInterval(rollInterval);
          if (val1El) val1El.textContent = roll1;
          if (val2El) val2El.textContent = roll2;

          playSfx('dice');
          setTimeout(() => {
            playSfx('turn');
            const winnerComm = (winner === 'p1') ? comm1 : comm2;
            const winnerTitle = winnerComm.name.toUpperCase() + " VINCE L'INIZIATIVA!";
            if (card1El) card1El.classList.add(winner === 'p1' ? 'winner' : 'loser');
            if (card2El) card2El.classList.add(winner === 'p2' ? 'winner' : 'loser');
            if (statusEl) statusEl.textContent = (winner === 'p1') ? "P1 VINCE IL DADO!" : "P2 VINCE IL DADO!";
            if (bannerTitle) bannerTitle.textContent = "👑 " + winnerTitle;
            if (bannerDesc) bannerDesc.textContent = "P1: [" + roll1 + "] vs P2: [" + roll2 + "] — " + winnerComm.name + " (" + winner.toUpperCase() + ") effettua la prima mossa!";
            if (bannerEl) bannerEl.style.display = 'block';
            if (dismissBtn) dismissBtn.style.display = 'inline-block';

            initiativeRollTimeout = setTimeout(() => {
              skipInitiativeOverlay(winner, roll1, roll2);
            }, 2600);
          }, 250);
        }
      }, 85);

      overlay._pendingInitiative = { winner, roll1, roll2 };
    }

    function skipInitiativeOverlay(forcedWinner, forcedRoll1, forcedRoll2) {
      const overlay = document.getElementById('initiative-overlay');
      if (!overlay || overlay.style.display === 'none') return;
      if (initiativeRollTimeout) {
        clearTimeout(initiativeRollTimeout);
        initiativeRollTimeout = null;
      }
      const pending = overlay._pendingInitiative || {};
      const winner = forcedWinner || pending.winner || 'p1';
      const roll1 = forcedRoll1 || pending.roll1 || 10;
      const roll2 = forcedRoll2 || pending.roll2 || 10;
      overlay.style.display = 'none';
      overlay._pendingInitiative = null;
      finalizeInitiativeWinner(winner, roll1, roll2);
    }

    function finalizeInitiativeWinner(winner, roll1, roll2) {
      battleState.firstPlayer = winner;
      battleState.turn = winner;
      battleState[winner].actions = 2;
      recalculatePlayerMaxMana(winner);
      battleState[winner].mana = battleState[winner].maxMana;
      battleState.turnPhase = 1;

      const winnerComm = (winner === 'p1') ? (battleState.p1?.commander?.name || 'P1') : (battleState.p2?.commander?.name || 'P2');
      addLog("🎲 [Tiro d'Iniziativa] P1 ottiene " + roll1 + ", P2 ottiene " + roll2 + "!", 'sys');
      addLog("👑 " + winnerComm + " (" + winner.toUpperCase() + ") vince l'iniziativa e comincia la battaglia (Turno 1)!", winner);
      showToast("🎲 " + winnerComm + " vince l'Iniziativa! Inizia " + winner.toUpperCase() + ".");

      updateHUD();
      updatePhaseUI();
      renderHand();
      renderPieces();

      if (!isP2P && winner === 'p2') {
        addLog("Inizio Turno IA: Mana=" + battleState.p2.mana + "/" + battleState.p2.maxMana + ", Azioni=" + battleState.p2.actions, 'p2');
        setTimeout(runAI, 800);
      }
    }

    `;

html = html.slice(0, alphaStart) + alphaBatchesAndInitiativeCode + html.slice(alphaEnd);
console.log("PASS: 10. Alpha Batches System & Initiative Roll Engine");

// 11. GESTIONE ESC / SPAZIO PER INITIATIVE OVERLAY
applyPatch(
  "11. Keydown Escape / Space / Enter",
  `      if (e.key === 'Escape') {
        const summonOverlay = document.getElementById('card-summon-overlay');
        if (summonOverlay && (summonOverlay.classList.contains('active') || summonOverlay.style.display !== 'none')) {
          hideCardSummonOverlay();
          return;
        }`,
  `      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        const initOverlay = document.getElementById('initiative-overlay');
        if (initOverlay && initOverlay.style.display !== 'none') {
          skipInitiativeOverlay();
          return;
        }
      }

      if (e.key === 'Escape') {
        const summonOverlay = document.getElementById('card-summon-overlay');
        if (summonOverlay && (summonOverlay.classList.contains('active') || summonOverlay.style.display !== 'none')) {
          hideCardSummonOverlay();
          return;
        }`
);

// RICONVERSIONE CRLF SE ORIGINARIO
let finalOutput = html;
if (isCrlf) {
  finalOutput = html.replace(/\n/g, '\r\n');
}

console.log("Writing to index.html and crownfall.html...");
fs.writeFileSync('index.html', finalOutput, 'utf8');
fs.writeFileSync('crownfall.html', finalOutput, 'utf8');
console.log("ALL PATCHES APPLIED SUCCESSFULLY!");
