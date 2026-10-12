const fs = require('fs');

console.log("Starting Lobby Redesign implementation...");

let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
function norm(s) { return s.replace(/\r\n/g, '\n'); }
let content = norm(html);

// =========================================================================
// 1. ADD NEW CSS RULES FOR LOBBY SECTION TABS & RANKED MATCHMAKING
// =========================================================================
const oldLobbyCssAnchor = `/* LOBBY BROWSER & OPEN ROOMS SIDEBAR (PREMIUM REDESIGN) */`;

const newLobbyCss = `/* LOBBY SECTION TABS (CASUAL vs RANKED) */
    .lobby-section-tabs-wrap {
      max-width: 1280px;
      margin: 18px auto 14px auto;
      padding: 0 16px;
    }

    .lobby-section-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      background: rgba(10, 12, 18, 0.88);
      border: 1.5px solid var(--border-frame);
      border-radius: 14px;
      padding: 8px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
    }

    .lobby-section-tab-btn {
      background: transparent;
      border: 1.5px solid transparent;
      border-radius: 10px;
      padding: 14px 20px;
      color: var(--text-muted);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative;
    }

    .lobby-section-tab-btn:hover {
      background: rgba(255, 255, 255, 0.04);
      color: #fff;
    }

    .lobby-section-tab-btn.active {
      background: linear-gradient(135deg, rgba(29, 34, 48, 0.95) 0%, rgba(17, 20, 30, 0.98) 100%);
      color: #fff;
      box-shadow: 0 4px 20px rgba(229, 185, 88, 0.15), inset 0 1px 0 rgba(229, 185, 88, 0.3);
    }

    .lobby-section-tab-btn#lobby-tab-btn-casual.active {
      border-color: #2ed573;
      box-shadow: 0 4px 20px rgba(46, 213, 115, 0.15), inset 0 1px 0 rgba(46, 213, 115, 0.3);
    }

    .lobby-section-tab-btn#lobby-tab-btn-ranked.active {
      border-color: var(--gold-primary);
      box-shadow: 0 4px 20px rgba(229, 185, 88, 0.15), inset 0 1px 0 rgba(229, 185, 88, 0.3);
    }

    .lobby-section-tab-btn .tab-icon {
      font-size: 1.8rem;
    }

    .lobby-section-tab-btn .tab-text-wrap {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      text-align: left;
    }

    .lobby-section-tab-btn .tab-title {
      font-family: 'Cinzel', serif;
      font-size: 1.05rem;
      font-weight: 800;
      letter-spacing: 1px;
    }

    .lobby-section-tab-btn#lobby-tab-btn-casual.active .tab-title {
      color: #2ed573;
    }

    .lobby-section-tab-btn#lobby-tab-btn-ranked.active .tab-title {
      color: var(--gold-primary);
    }

    .lobby-section-tab-btn .tab-subtitle {
      font-size: 0.74rem;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .lobby-section-tab-btn.active .tab-subtitle {
      color: #cad1e8;
    }

    /* RANKED LAYOUT */
    .ranked-layout-wrap {
      max-width: 1280px;
      margin: 0 auto 36px auto;
      padding: 0 16px;
      display: grid;
      grid-template-columns: 0.95fr 1.05fr;
      gap: 24px;
    }

    @media (max-width: 900px) {
      .ranked-layout-wrap {
        grid-template-columns: 1fr;
      }
    }

    .ranked-hero-card {
      background: linear-gradient(135deg, rgba(24, 28, 42, 0.95) 0%, rgba(12, 14, 22, 0.98) 100%);
      border: 1.5px solid rgba(229, 185, 88, 0.4);
      border-radius: 14px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(229, 185, 88, 0.2);
    }

    .ranked-matchmaking-card {
      background: linear-gradient(180deg, rgba(22, 25, 36, 0.96) 0%, rgba(12, 14, 22, 0.98) 100%);
      border: 1.5px solid var(--border-frame);
      border-radius: 14px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 18px;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.75);
    }

    .ranked-radar-box {
      background: radial-gradient(circle, rgba(229, 185, 88, 0.08) 0%, rgba(10, 12, 18, 0.95) 70%);
      border: 1.5px solid rgba(229, 185, 88, 0.5);
      border-radius: 12px;
      padding: 26px 20px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      position: relative;
      overflow: hidden;
    }

    .radar-pulse-ring {
      width: 76px;
      height: 76px;
      border-radius: 50%;
      border: 2px solid var(--gold-primary);
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 25px rgba(229, 185, 88, 0.4);
      animation: radarRings 2s infinite ease-out;
    }

    @keyframes radarRings {
      0% { transform: scale(0.9); opacity: 0.8; box-shadow: 0 0 15px rgba(229, 185, 88, 0.3); }
      50% { transform: scale(1.08); opacity: 1; box-shadow: 0 0 35px rgba(229, 185, 88, 0.6); }
      100% { transform: scale(0.9); opacity: 0.8; box-shadow: 0 0 15px rgba(229, 185, 88, 0.3); }
    }

    /* LOBBY BROWSER & OPEN ROOMS SIDEBAR (PREMIUM REDESIGN) */`;

content = content.replace(oldLobbyCssAnchor, newLobbyCss);

// =========================================================================
// 2. REPLACE HTML OF PANE-BATTLE-LOBBY
// =========================================================================
const sPaneLobbyIdx = content.indexOf('id="pane-battle-lobby"');
const ePaneLobbyIdx = content.indexOf('id="pane-battle"', sPaneLobbyIdx);

const oldPaneHtml = content.slice(sPaneLobbyIdx, ePaneLobbyIdx);

const newPaneHtml = `id="pane-battle-lobby" class="pane">

      <!-- NAVIGAZIONE PRINCIPALE LOBBY: AMICHEVOLE vs COMPETITIVA -->
      <div class="lobby-section-tabs-wrap">
        <div class="lobby-section-tabs">
          <button id="lobby-tab-btn-casual" class="lobby-section-tab-btn active" onclick="switchLobbySection('casual')">
            <span class="tab-icon">🌿</span>
            <div class="tab-text-wrap">
              <span class="tab-title">MODALITÀ AMICHEVOLE</span>
              <span class="tab-subtitle">Skirmish IA • Sfide tra Amici • Stanze Aperte</span>
            </div>
          </button>
          <button id="lobby-tab-btn-ranked" class="lobby-section-tab-btn" onclick="switchLobbySection('ranked')">
            <span class="tab-icon">🏆</span>
            <div class="tab-text-wrap">
              <span class="tab-title">MODALITÀ COMPETITIVA</span>
              <span class="tab-subtitle">Matchmaking Randomico 1v1 • Punti ELO in Palio</span>
            </div>
          </button>
        </div>
      </div>

      <!-- ========================================================= -->
      <!-- SEZIONE 1: AMICHEVOLE (IA, AMICI & STANZE APERTE CASUAL) -->
      <!-- ========================================================= -->
      <div id="lobby-view-casual" class="lobby-layout-wrap">
        
        <!-- COLONNA SINISTRA: SKIRMISH IA & STANZA TRA AMICI -->
        <div class="lobby-main-col" style="display: flex; flex-direction: column; gap: 16px;">
          <div>
            <h2 style="font-family: 'Cinzel', serif; font-size: 1.6rem; color: #2ed573; letter-spacing: 1.5px; display: flex; align-items: center; gap: 8px;">
              <span>🌿</span> Partite Amichevoli & Allenamento
            </h2>
            <p style="font-size: 0.82rem; color: var(--text-muted); margin-top: 4px;">Gioca liberamente senza pressione di rango: allenati contro l'IA, sfida i tuoi amici con un codice privato o crea stanze aperte.</p>
          </div>

          <div class="lobby-modes-grid">
            <!-- 1. Single Player vs IA -->
            <div class="lobby-mode-card">
              <div class="lobby-card-title">
                <span>🤖</span>
                <span>Skirmish vs IA</span>
              </div>
              
              <div>
                <label class="lobby-field-label">📜 Tuo Grimorio:</label>
                <select id="lobby-deck-select-ai" class="lobby-custom-select" onchange="onLobbyDeckChanged('ai')"></select>
              </div>
              
              <div id="lobby-p1-card"></div>
              
              <div>
                <label class="lobby-field-label">👹 Condottiero IA Avversario:</label>
                <select id="lobby-ai-select" class="lobby-custom-select" onchange="updateLobbyP2Preview()"></select>
              </div>

              <div>
                <label class="lobby-field-label">🏟️ Scenario / Arena:</label>
                <select id="lobby-arena-select-ai" class="lobby-custom-select">
                  <option value="random">🎲 Casuale / Rotazione dei Regni</option>
                  <option value="dusk">⚜️ Santuario del Crepuscolo</option>
                  <option value="forge">🔥 Forgia delle Ceneri</option>
                  <option value="crypt">✨ Cripta del Silenzio</option>
                  <option value="tide">🌊 Abisso delle Maree</option>
                  <option value="iron">🛡️ Bastione di Ferro</option>
                  <option value="blood">🩸 Rupi del Patto di Sangue</option>
                  <option value="shadow">🌙 Bosco delle Ombre</option>
                  <option value="clockwork">⚙️ Apice dell'Astrolabio</option>
                </select>
              </div>
              
              <div id="lobby-p2-card"></div>
              
              <button class="btn btn-gold" style="margin-top: auto; padding: 12px; font-weight: 800; font-size: 0.9rem;" onclick="startBattle('ai')">⚔️ GIOCA VS IA</button>
            </div>

            <!-- 2. Sfida tra Amici (Stanza Privata) -->
            <div class="lobby-mode-card" style="border-color: rgba(46, 213, 115, 0.45); box-shadow: 0 12px 36px rgba(0, 0, 0, 0.7), 0 0 20px rgba(46, 213, 115, 0.08);">
              <div class="lobby-card-title" style="color: #2ed573;">
                <span>🤝</span>
                <span>Sfida tra Amici (Privata)</span>
              </div>
              
              <p style="font-size: 0.76rem; color: #a4b0be; line-height: 1.4;">
                Crea una stanza riservata per giocare con un amico tramite codice univoco. Questa stanza non comparirà nella lista pubblica.
              </p>

              <div>
                <label class="lobby-field-label">📜 Tuo Grimorio:</label>
                <select id="lobby-deck-select-friend" class="lobby-custom-select" onchange="onLobbyDeckChanged('friend')"></select>
              </div>

              <div>
                <label class="lobby-field-label">🏟️ Arena del Duello:</label>
                <select id="lobby-arena-select-friend" class="lobby-custom-select">
                  <option value="random">🎲 Casuale / Rotazione dei Regni</option>
                  <option value="dusk">⚜️ Santuario del Crepuscolo</option>
                  <option value="forge">🔥 Forgia delle Ceneri</option>
                  <option value="crypt">✨ Cripta del Silenzio</option>
                  <option value="tide">🌊 Abisso delle Maree</option>
                  <option value="iron">🛡️ Bastione di Ferro</option>
                  <option value="blood">🩸 Rupi del Patto di Sangue</option>
                  <option value="shadow">🌙 Bosco delle Ombre</option>
                  <option value="clockwork">⚙️ Apice dell'Astrolabio</option>
                </select>
              </div>
              
              <div id="lobby-friend-p1-card"></div>
              
              <button class="btn btn-gold" onclick="hostFriendMatch()" style="font-weight: 800; padding: 12px; font-size: 0.88rem; box-shadow: 0 4px 15px rgba(229, 185, 88, 0.25);">👑 CREA STANZA PRIVATA</button>
              <div id="friend-host-id-display" style="font-size: 0.78rem; color: var(--gold-primary); word-break: break-all; min-height: 0;"></div>

              <div style="border-top: 1px solid rgba(255,255,255,0.08); margin: 6px 0;"></div>

              <div style="display: flex; flex-direction: column; gap: 8px;">
                <label class="lobby-field-label">🔑 Entra nella stanza del tuo amico:</label>
                <div class="lobby-join-group">
                  <input type="text" id="join-friend-room-input" class="lobby-join-input" placeholder="ES. CF-8492" maxlength="20">
                  <button class="lobby-btn-paste" onclick="pasteFriendRoomCode()" title="Incolla dagli appunti">📋 Incolla</button>
                </div>
                <button class="btn btn-crimson" onclick="joinFriendMatch()" style="font-weight: 800; padding: 12px; font-size: 0.88rem;">⚔️ ENTRA NELLA STANZA</button>
              </div>
            </div>
          </div>
        </div>

        <!-- COLONNA DESTRA: STANZE AMICHEVOLI APERTE A LATO -->
        <aside class="lobby-open-rooms-panel">
          <div class="open-rooms-header">
            <div class="open-rooms-title">
              <span>🏛️ STANZE APERTE</span>
              <span class="open-rooms-live-pill" style="border-color: #2ed573; color: #2ed573;"><span class="open-rooms-live-dot" style="background: #2ed573;"></span> AMICHEVOLE</span>
            </div>
            <button class="btn" onclick="refreshOpenRooms()" style="padding: 5px 12px; font-size: 0.76rem; border-color: var(--border-gold); color: var(--gold-primary); font-weight: 700;" title="Aggiorna elenco stanze">🔄 Aggiorna</button>
          </div>

          <p style="font-size: 0.76rem; color: var(--text-muted); line-height: 1.45;">
            Stanze pubbliche amichevoli aperte da altri Condottieri. Clicca su <strong>"SFIDA ORA"</strong> per duellare subito senza variazioni di rango ELO!
          </p>

          <button class="btn btn-gold" onclick="hostPublicCasualMatch()" style="width: 100%; padding: 10px; font-weight: 800; font-size: 0.82rem; margin-bottom: 6px;">👑 APRI STANZA PUBBLICA</button>
          <div id="public-host-id-display" style="font-size: 0.78rem; color: var(--gold-primary); margin-bottom: 8px;"></div>

          <div id="open-rooms-list" class="open-rooms-list">
            <!-- Renderizzato dinamicamente da renderOpenRoomsList() -->
          </div>
        </aside>

      </div>

      <!-- ========================================================= -->
      <!-- SEZIONE 2: COMPETITIVA (RANKED MATCHMAKING RANDOMICO 1V1) -->
      <!-- ========================================================= -->
      <div id="lobby-view-ranked" class="ranked-layout-wrap" style="display: none;">
        
        <!-- COLONNA SINISTRA: RANGO, STATISTICHE & SELEZIONE MAZZO -->
        <div style="display: flex; flex-direction: column; gap: 18px;">
          
          <!-- Card Rango e Statistiche del Giocatore -->
          <div class="ranked-hero-card">
            <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(229, 185, 88, 0.2); padding-bottom: 12px;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <div id="ranked-player-tier-icon" style="font-size: 2.2rem; filter: drop-shadow(0 0 10px rgba(229, 185, 88, 0.5));">🥈</div>
                <div>
                  <div id="ranked-player-tier-title" style="font-family: 'Cinzel', serif; font-size: 1.25rem; font-weight: 900; color: #fff; letter-spacing: 1px;">Guardiano d'Argento</div>
                  <div style="font-size: 0.76rem; color: var(--gold-primary); font-weight: 700; text-transform: uppercase;">Divisione Competitiva Ufficiale</div>
                </div>
              </div>
              <div style="text-align: right;">
                <div id="ranked-player-elo-display" style="font-family: 'Cinzel', serif; font-size: 1.8rem; font-weight: 900; color: var(--gold-primary); text-shadow: 0 0 15px rgba(229, 185, 88, 0.4);">1000 ELO</div>
                <div style="font-size: 0.72rem; color: #a4b0be;">Punteggio di Scala</div>
              </div>
            </div>

            <!-- Griglia Mini Statistiche -->
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; background: rgba(0,0,0,0.3); padding: 12px; border-radius: 8px; text-align: center;">
              <div>
                <div style="font-size: 0.68rem; color: #a4b0be; text-transform: uppercase;">Partite</div>
                <div id="ranked-stat-matches" style="font-size: 1.1rem; font-weight: 800; color: #fff; margin-top: 2px;">0</div>
              </div>
              <div>
                <div style="font-size: 0.68rem; color: #2ed573; text-transform: uppercase;">Vittorie</div>
                <div id="ranked-stat-wins" style="font-size: 1.1rem; font-weight: 800; color: #2ed573; margin-top: 2px;">0</div>
              </div>
              <div>
                <div style="font-size: 0.68rem; color: #ff4757; text-transform: uppercase;">Sconfitte</div>
                <div id="ranked-stat-losses" style="font-size: 1.1rem; font-weight: 800; color: #ff4757; margin-top: 2px;">0</div>
              </div>
              <div>
                <div style="font-size: 0.68rem; color: var(--gold-primary); text-transform: uppercase;">Win Rate</div>
                <div id="ranked-stat-winrate" style="font-size: 1.1rem; font-weight: 800; color: var(--gold-primary); margin-top: 2px;">0%</div>
              </div>
            </div>

            <button type="button" class="btn" onclick="openRankedLeaderboardModal()" style="padding: 9px; font-size: 0.8rem; font-weight: 800; border-color: rgba(229,185,88,0.4); color: var(--gold-primary); display: flex; align-items: center; justify-content: center; gap: 8px;">
              <span>🏆</span> Visualizza Classifica Globale Top 50 ➔
            </button>
          </div>

          <!-- Card Scelta Grimorio Classificato -->
          <div class="lobby-mode-card" style="border-color: rgba(229, 185, 88, 0.4);">
            <div class="lobby-card-title" style="color: var(--gold-primary);">
              <span>📜</span>
              <span>Grimorio da Guerra Classificato</span>
            </div>
            
            <div>
              <label class="lobby-field-label">Seleziona il mazzo per la Ranked:</label>
              <select id="lobby-deck-select-ranked" class="lobby-custom-select" onchange="onLobbyDeckChanged('ranked')"></select>
            </div>

            <div id="ranked-deck-legality-badge" style="font-size: 0.76rem; font-weight: 800; padding: 6px 10px; border-radius: 6px; background: rgba(46, 213, 115, 0.1); color: #2ed573; border: 1px solid rgba(46, 213, 115, 0.3);">
              ✓ Mazzo conforme al regolamento (30 Carte)
            </div>

            <div id="lobby-ranked-card"></div>
          </div>

        </div>

        <!-- COLONNA DESTRA: MOTORE MATCHMAKING RANDOMICO 1V1 -->
        <div class="ranked-matchmaking-card">
          <div style="border-bottom: 1px solid rgba(255, 255, 255, 0.08); padding-bottom: 14px;">
            <div style="font-family: 'Cinzel', serif; font-size: 1.4rem; color: var(--gold-primary); font-weight: 900; letter-spacing: 1px; display: flex; align-items: center; gap: 10px;">
              <span>⚔️</span> MATCHMAKING RANDOMICO 1v1
            </div>
            <p style="font-size: 0.82rem; color: #cad1e8; margin-top: 6px; line-height: 1.5;">
              Entra nella coda competitiva globale in tempo reale. Il sistema cercherà un Condottiero attivo con ELO simile al tuo per un duello classificato 1v1.
            </p>
          </div>

          <!-- Regolamento Competitivo Rapido -->
          <div style="background: rgba(0,0,0,0.35); border-left: 3px solid var(--gold-primary); padding: 12px 14px; border-radius: 0 8px 8px 0; font-size: 0.78rem; color: #a4b0be; line-height: 1.6;">
            • <strong style="color: #fff;">Formato Ufficiale:</strong> Duello 1v1 alla Prima Decapitazione (0 HP Comandante)<br>
            • <strong style="color: #fff;">Punti ELO in Palio:</strong> +25/+30 ELO per vittoria, -15 ELO per sconfitta<br>
            • <strong style="color: #fff;">Fair Play:</strong> Parità simmetrica e pairing con giocatori del tuo rango
          </div>

          <!-- STATO 1: IDLE / TROVA PARTITA -->
          <div id="ranked-idle-box" style="display: flex; flex-direction: column; gap: 14px; margin-top: 10px;">
            <button id="btn-start-ranked-mm" class="btn btn-gold" onclick="startRankedMatchmaking()" style="font-weight: 900; font-size: 1.05rem; padding: 18px 24px; width: 100%; box-shadow: 0 8px 30px rgba(229, 185, 88, 0.4); letter-spacing: 1.5px; border-radius: 10px;">
              ⚔️ TROVA PARTITA COMPETITIVA (RANDOM 1v1)
            </button>
            <div style="text-align: center; font-size: 0.74rem; color: var(--text-muted);">
              💡 Cliccando entrerai immediatamente nella coda di ricerca online.
            </div>
          </div>

          <!-- STATO 2: IN CODA (RADAR & TIMER) -->
          <div id="ranked-queue-box" class="ranked-radar-box" style="display: none;">
            <div class="radar-pulse-ring">
              <span style="font-size: 1.8rem;">⚔️</span>
            </div>
            <div>
              <div style="font-family: 'Cinzel', serif; font-size: 1.25rem; font-weight: 900; color: #fff; letter-spacing: 1px;">RICERCA CONDOTTIERO IN CORSO...</div>
              <div id="ranked-queue-elo-range" style="font-size: 0.8rem; color: var(--gold-primary); font-weight: 700; margin-top: 4px;">Filtro ELO: 850 — 1150 ELO</div>
            </div>
            
            <div style="display: flex; align-items: baseline; gap: 8px;">
              <span style="font-size: 0.78rem; color: #a4b0be; text-transform: uppercase;">Tempo trascorso:</span>
              <span id="ranked-queue-timer" style="font-family: 'Cinzel', serif; font-size: 1.6rem; font-weight: 900; color: #fff;">00:00</span>
            </div>

            <button class="btn btn-crimson" onclick="cancelRankedMatchmaking()" style="font-weight: 800; padding: 10px 24px; font-size: 0.84rem; margin-top: 6px;">
              🛑 ANNULLA RICERCA
            </button>
          </div>

          <!-- STATO 3: TIMEOUT A 20 SECONDI (SCELTA CAMPIONE OMBRA) -->
          <div id="ranked-timeout-box" style="display: none; background: rgba(229, 185, 88, 0.08); border: 1.5px solid var(--gold-primary); border-radius: 12px; padding: 20px; text-align: center;">
            <div style="font-size: 1.5rem; margin-bottom: 6px;">⏳</div>
            <div style="font-family: 'Cinzel', serif; font-size: 1.1rem; font-weight: 900; color: #ffd32a; letter-spacing: 1px;">
              NESSUN AVVERSARIO UMANO IN CODA AL MOMENTO
            </div>
            <p style="font-size: 0.8rem; color: #cad1e8; margin: 8px 0 16px 0; line-height: 1.5;">
              La coda per il tuo rango ELO è momentaneamente vuota. Puoi scegliere se affrontare un'IA d'élite <strong>"Campione Ombra"</strong> per punti ELO classificati ufficiali, oppure continuare ad attendere un giocatore reale.
            </p>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              <button class="btn btn-crimson" onclick="startRankedShadowChampion()" style="font-weight: 900; padding: 14px; font-size: 0.9rem; box-shadow: 0 4px 18px rgba(192, 57, 43, 0.4);">
                👹 SFIDA CAMPIONE OMBRA (IA RANKED)
              </button>
              <button class="btn btn-gold" onclick="continueRankedWait()" style="font-weight: 800; padding: 10px; font-size: 0.82rem;">
                ⏳ CONTINUA AD ATTENDERE IN CODA
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>

    <!-- CAMPO DI BATTAGLIA -->
    <div `;

content = content.replace(oldPaneHtml, newPaneHtml);

// =========================================================================
// 3. ADD JAVASCRIPT LOGIC FOR LOBBY SWITCHING, FRIEND MATCH & RANKED MATCHMAKING
// =========================================================================
const oldInitLobbyAnchor = `    function initLobby() {`;

const newLobbyJsLogic = `    // --- GESTIONE MODALITÀ LOBBY (AMICHEVOLE vs COMPETITIVA) ---
    let currentLobbySection = 'casual';
    let rankedQueueTimerInterval = null;
    let rankedQueueSeconds = 0;
    let isRankedSearching = false;
    let rankedSearchTicket = null;
    let rankedMatchBC = null;
    let rankedMatchChannel = null;

    function switchLobbySection(section) {
      currentLobbySection = section;
      const btnCasual = document.getElementById('lobby-tab-btn-casual');
      const btnRanked = document.getElementById('lobby-tab-btn-ranked');
      const viewCasual = document.getElementById('lobby-view-casual');
      const viewRanked = document.getElementById('lobby-view-ranked');
      if (!viewCasual || !viewRanked) return;

      if (section === 'ranked') {
        if (btnCasual) btnCasual.classList.remove('active');
        if (btnRanked) btnRanked.classList.add('active');
        viewCasual.style.display = 'none';
        viewRanked.style.display = 'grid';
        updateRankedLobbyView();
      } else {
        if (btnRanked) btnRanked.classList.remove('active');
        if (btnCasual) btnCasual.classList.add('active');
        viewRanked.style.display = 'none';
        viewCasual.style.display = 'grid';
      }
      if (typeof playSfx === 'function') playSfx('turn');
    }

    function updateRankedLobbyView() {
      if (!userState) return;
      const myElo = userState.elo || 1000;
      const myTier = (typeof getRankTier === 'function') ? getRankTier(myElo) : { name: "Guardiano d'Argento", icon: "🥈" };
      
      const iconEl = document.getElementById('ranked-player-tier-icon');
      const titleEl = document.getElementById('ranked-player-tier-title');
      const eloEl = document.getElementById('ranked-player-elo-display');
      
      if (iconEl) iconEl.textContent = myTier.icon || "🥈";
      if (titleEl) titleEl.textContent = myTier.name || "Guardiano d'Argento";
      if (eloEl) eloEl.textContent = \`\${myElo} ELO\`;

      const matches = userState.matchesPlayed || 0;
      const wins = userState.rankedWins || 0;
      const losses = userState.rankedLosses || 0;
      const winRate = (wins + losses > 0) ? Math.round((wins / (wins + losses)) * 100) + '%' : '0%';

      const statM = document.getElementById('ranked-stat-matches');
      const statW = document.getElementById('ranked-stat-wins');
      const statL = document.getElementById('ranked-stat-losses');
      const statR = document.getElementById('ranked-stat-winrate');

      if (statM) statM.textContent = matches;
      if (statW) statW.textContent = wins;
      if (statL) statL.textContent = losses;
      if (statR) statR.textContent = winRate;

      updateLobbyRankedPreview();
    }

    function updateLobbyFriendPreview() {
      const deckSelect = document.getElementById('lobby-deck-select-friend');
      if (!deckSelect) return;
      const deckName = deckSelect.value;
      const deck = userState.decks[deckName] || userState.decks['Mazzo Base'] || Object.values(userState.decks)[0];
      const comm = (deck && deck.commanderId && COMMANDERS[deck.commanderId]) ? COMMANDERS[deck.commanderId] : COMMANDERS['valeria'];
      const previewEl = document.getElementById('lobby-friend-p1-card');
      if (previewEl) previewEl.innerHTML = renderLobbyCommanderCard(comm, 'friend');
    }

    function updateLobbyRankedPreview() {
      const deckSelect = document.getElementById('lobby-deck-select-ranked');
      if (!deckSelect) return;
      const deckName = deckSelect.value;
      const deck = userState.decks[deckName] || userState.decks['Mazzo Base'] || Object.values(userState.decks)[0];
      const len = deck && deck.cards ? deck.cards.length : 0;
      const badge = document.getElementById('ranked-deck-legality-badge');
      if (badge) {
        if (len >= 30 && len <= 40) {
          badge.className = "";
          badge.style.cssText = "font-size: 0.76rem; font-weight: 800; padding: 6px 10px; border-radius: 6px; background: rgba(46, 213, 115, 0.1); color: #2ed573; border: 1px solid rgba(46, 213, 115, 0.3);";
          badge.textContent = \`✓ Mazzo conforme al regolamento (\${len} Carte)\`;
        } else {
          badge.className = "";
          badge.style.cssText = "font-size: 0.76rem; font-weight: 800; padding: 6px 10px; border-radius: 6px; background: rgba(235, 77, 75, 0.1); color: #ff7675; border: 1px solid rgba(235, 77, 75, 0.3);";
          badge.textContent = \`⚠️ Mazzo non conforme (\${len} carte, ne servono 30-40)\`;
        }
      }
      const comm = (deck && deck.commanderId && COMMANDERS[deck.commanderId]) ? COMMANDERS[deck.commanderId] : COMMANDERS['valeria'];
      const previewEl = document.getElementById('lobby-ranked-card');
      if (previewEl) previewEl.innerHTML = renderLobbyCommanderCard(comm, 'ranked');
    }

    // --- PARTITA TRA AMICI (STANZA PRIVATA NON TRACCIATA PUBBLICAMENTE) ---
    function hostFriendMatch() {
      cleanupNetwork();
      const deckSelect = document.getElementById('lobby-deck-select-friend');
      const deckName = deckSelect ? deckSelect.value : userState.activeDeckName;
      let deck = userState.decks[deckName] || userState.decks['Mazzo Base'] || Object.values(userState.decks)[0];
      deck.cards = ensureDeck30Cards(deck);

      const rawNum = Math.floor(1000 + Math.random() * 9000);
      const displayCode = 'CF-' + rawNum;
      const peerCode = 'cf' + rawNum;
      currentRoomCode = displayCode;
      isP2P = true;
      myP2PRole = 'p1';

      const hostDisplay = document.getElementById('friend-host-id-display');
      if (hostDisplay) {
        hostDisplay.innerHTML = \`
          <div style="background: rgba(46,213,115,0.08); border: 2px dashed #2ed573; border-radius: 8px; padding: 12px; text-align: center; margin-top: 8px;">
            <div style="font-size: 0.72rem; font-weight: 800; color: #2ed573; text-transform: uppercase;">CODICE STANZA PRIVATA AMICO:</div>
            <div style="font-size: 1.8rem; font-weight: 900; color: #fff; letter-spacing: 3px; margin: 4px 0; user-select: all;">\${displayCode}</div>
            <div style="display: flex; justify-content: center; gap: 8px; margin-top: 4px;">
              <button type="button" class="btn btn-gold" onclick="copyFriendRoomCode('\${displayCode}')" style="padding: 5px 12px; font-size: 0.78rem; font-weight: 800;">📋 COPIA CODICE</button>
              <button type="button" class="btn btn-crimson" onclick="cancelFriendMatch()" style="padding: 5px 12px; font-size: 0.78rem; font-weight: 800;">🛑 ANNULLA</button>
            </div>
            <div style="font-size: 0.74rem; color: #2ed573; margin-top: 8px;">
              🟢 In attesa che il tuo amico entri con questo codice...
            </div>
          </div>
        \`;
      }

      initNetwork(peerCode, true);
      // NON viene tracciata nella lista pubblica aperta! Rimane privata tra amici.
      showToast(\`Stanza privata \${displayCode} creata! Invia il codice al tuo amico.\`);
    }

    function copyFriendRoomCode(code) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code).then(() => showToast("Codice copiato negli appunti!"));
      } else {
        showToast(\`Codice: \${code}\`);
      }
    }

    function cancelFriendMatch() {
      cleanupNetwork();
      currentRoomCode = null;
      isP2P = false;
      const hostDisplay = document.getElementById('friend-host-id-display');
      if (hostDisplay) hostDisplay.innerHTML = '';
      showToast("Stanza privata annullata.");
    }

    function pasteFriendRoomCode() {
      if (navigator.clipboard) {
        navigator.clipboard.readText().then(text => {
          const input = document.getElementById('join-friend-room-input');
          if (input) input.value = text.trim();
        }).catch(() => showToast("Impossibile accedere agli appunti."));
      }
    }

    function joinFriendMatch() {
      const inputEl = document.getElementById('join-friend-room-input');
      const rawVal = (inputEl ? inputEl.value : '').trim();
      if (!rawVal) return showToast("Inserisci il codice fornito dal tuo amico!");

      const deckSelect = document.getElementById('lobby-deck-select-friend');
      if (deckSelect) userState.activeDeckName = deckSelect.value;

      const norm = normalizePeerCode(rawVal);
      cleanupNetwork();
      currentRoomCode = ('CF-' + norm.replace(/^cf/i, '')).toUpperCase();
      isP2P = true;
      myP2PRole = 'p2';
      initNetwork(norm, false);
      showToast(\`Connessione alla stanza privata \${currentRoomCode}...\`);
    }

    // --- STANZE APERTE PUBBLICHE (AMICHEVOLI) ---
    function hostPublicCasualMatch() {
      const pDisplay = document.getElementById('public-host-id-display');
      hostMultiplayer();
      if (pDisplay && currentRoomCode) {
        pDisplay.innerHTML = \`<span style="color:#2ed573; font-weight:700;">🟢 La tua stanza pubblica \${currentRoomCode} è aperta a tutti!</span>\`;
      }
    }

    // --- MOTORE DI MATCHMAKING RANDOMICO 1V1 COMPETITIVO ---
    function initRankedMatchmakingChannels() {
      if (!rankedMatchBC && typeof BroadcastChannel !== 'undefined') {
        try {
          rankedMatchBC = new BroadcastChannel('crownfall_ranked_matchmaking_v1');
          rankedMatchBC.onmessage = (ev) => handleRankedMatchmakingMsg(ev.data);
        } catch(e) { console.warn("Ranked BC err:", e); }
      }

      if (!rankedMatchChannel && sbClient) {
        try {
          rankedMatchChannel = sbClient.channel('crownfall_ranked_matchmaking_realtime', {
            config: { broadcast: { self: false } }
          });
          rankedMatchChannel.on('broadcast', { event: 'ranked_msg' }, ({ payload }) => {
            handleRankedMatchmakingMsg(payload);
          });
          rankedMatchChannel.subscribe();
        } catch(e) { console.warn("Ranked SB Realtime err:", e); }
      }
    }

    function broadcastRankedMsg(msg) {
      if (rankedMatchBC) {
        try { rankedMatchBC.postMessage(msg); } catch(e){}
      }
      if (rankedMatchChannel && rankedMatchChannel.state === 'joined') {
        try { rankedMatchChannel.send({ type: 'broadcast', event: 'ranked_msg', payload: msg }); } catch(e){}
      }
    }

    function startRankedMatchmaking() {
      const deckSelect = document.getElementById('lobby-deck-select-ranked');
      const deckName = deckSelect ? deckSelect.value : userState.activeDeckName;
      let deck = userState.decks[deckName] || userState.decks['Mazzo Base'] || Object.values(userState.decks)[0];
      const cardCount = deck && deck.cards ? deck.cards.length : 0;
      if (cardCount < 30 || cardCount > 40) {
        return alert(\`⚠️ Il tuo mazzo "\${deckName}" contiene \${cardCount} carte. Per giocare in Classificata è richiesto un mazzo regolamentare tra 30 e 40 carte!\`);
      }

      userState.activeDeckName = deckName;
      saveCloudState();
      initRankedMatchmakingChannels();

      isRankedSearching = true;
      rankedQueueSeconds = 0;
      const myElo = userState.elo || 1000;

      rankedSearchTicket = {
        playerId: localClientId || ('p_' + Math.random().toString(36).substr(2, 9)),
        playerName: currentUser ? (currentUser.username || 'Condottiero') : 'Condottiero',
        elo: myElo,
        commanderId: deck.commanderId || 'valeria',
        deckName: deckName,
        joinedAt: Date.now()
      };

      document.getElementById('ranked-idle-box').style.display = 'none';
      document.getElementById('ranked-timeout-box').style.display = 'none';
      const qBox = document.getElementById('ranked-queue-box');
      if (qBox) qBox.style.display = 'flex';

      updateRankedQueueDisplay();

      // Annuncia ingresso in coda
      broadcastRankedMsg({
        type: 'QUEUE_JOIN',
        ticket: rankedSearchTicket
      });

      if (rankedQueueTimerInterval) clearInterval(rankedQueueTimerInterval);
      rankedQueueTimerInterval = setInterval(() => {
        rankedQueueSeconds++;
        updateRankedQueueDisplay();

        // Ri-annuncia periodicamente presenza
        if (rankedQueueSeconds % 3 === 0 && isRankedSearching) {
          broadcastRankedMsg({
            type: 'QUEUE_PING',
            ticket: rankedSearchTicket
          });
        }

        // Dopo 20 secondi: mostra il timeout con scelta Campione Ombra
        if (rankedQueueSeconds >= 20 && isRankedSearching) {
          const timeoutBox = document.getElementById('ranked-timeout-box');
          if (timeoutBox && timeoutBox.style.display === 'none') {
            timeoutBox.style.display = 'block';
            if (typeof playSfx === 'function') playSfx('turn');
          }
        }
      }, 1000);

      showToast("⚔️ Sei entrato nella coda di Matchmaking Competitivo!");
    }

    function updateRankedQueueDisplay() {
      const timerEl = document.getElementById('ranked-queue-timer');
      const rangeEl = document.getElementById('ranked-queue-elo-range');
      if (timerEl) {
        const m = Math.floor(rankedQueueSeconds / 60);
        const s = rankedQueueSeconds % 60;
        timerEl.textContent = \`\${String(m).padStart(2, '0')}:\${String(s).padStart(2, '0')}\`;
      }
      if (rangeEl && rankedSearchTicket) {
        const delta = 150 + Math.min(250, rankedQueueSeconds * 8);
        const minElo = Math.max(600, rankedSearchTicket.elo - delta);
        const maxElo = rankedSearchTicket.elo + delta;
        rangeEl.textContent = \`Filtro ELO: \${minElo} — \${maxElo} ELO\`;
      }
    }

    function cancelRankedMatchmaking() {
      isRankedSearching = false;
      if (rankedQueueTimerInterval) {
        clearInterval(rankedQueueTimerInterval);
        rankedQueueTimerInterval = null;
      }
      if (rankedSearchTicket) {
        broadcastRankedMsg({
          type: 'QUEUE_LEAVE',
          playerId: rankedSearchTicket.playerId
        });
        rankedSearchTicket = null;
      }

      const qBox = document.getElementById('ranked-queue-box');
      const tBox = document.getElementById('ranked-timeout-box');
      const iBox = document.getElementById('ranked-idle-box');
      if (qBox) qBox.style.display = 'none';
      if (tBox) tBox.style.display = 'none';
      if (iBox) iBox.style.display = 'flex';

      showToast("Ricerca partita competitiva annullata.");
    }

    function continueRankedWait() {
      const tBox = document.getElementById('ranked-timeout-box');
      if (tBox) tBox.style.display = 'none';
      showToast("Ricerca estesa in corso... Cerchiamo altri Condottieri!");
    }

    function handleRankedMatchmakingMsg(data) {
      if (!data || !isRankedSearching || !rankedSearchTicket) return;

      if (data.type === 'QUEUE_JOIN' || data.type === 'QUEUE_PING') {
        const oppTicket = data.ticket;
        if (!oppTicket || oppTicket.playerId === rankedSearchTicket.playerId) return;

        // Verifica compatibilità ELO
        const eloDiff = Math.abs(oppTicket.elo - rankedSearchTicket.elo);
        const allowedDelta = 200 + Math.min(300, rankedQueueSeconds * 10);
        if (eloDiff <= allowedDelta) {
          // Il giocatore con playerId alfanumericamente inferiore coordina il match
          if (rankedSearchTicket.playerId < oppTicket.playerId) {
            const rawNum = Math.floor(1000 + Math.random() * 9000);
            const rankedRoomCode = 'CF-RK' + rawNum;
            const pairMsg = {
              type: 'MATCH_PAIRED',
              roomCode: rankedRoomCode,
              hostPlayerId: rankedSearchTicket.playerId,
              guestPlayerId: oppTicket.playerId,
              hostName: rankedSearchTicket.playerName,
              guestName: oppTicket.playerName,
              hostElo: rankedSearchTicket.elo,
              guestElo: oppTicket.elo,
              isRanked: true
            };
            broadcastRankedMsg(pairMsg);
            executeRankedMatchLaunch(pairMsg, true);
          }
        }
      } else if (data.type === 'MATCH_PAIRED') {
        if (data.guestPlayerId === rankedSearchTicket.playerId) {
          executeRankedMatchLaunch(data, false);
        } else if (data.hostPlayerId === rankedSearchTicket.playerId) {
          executeRankedMatchLaunch(data, true);
        }
      }
    }

    function executeRankedMatchLaunch(pairData, isHost) {
      isRankedSearching = false;
      if (rankedQueueTimerInterval) {
        clearInterval(rankedQueueTimerInterval);
        rankedQueueTimerInterval = null;
      }

      if (typeof playSfx === 'function') playSfx('turn');

      const opponentName = isHost ? pairData.guestName : pairData.hostName;
      const opponentElo = isHost ? pairData.guestElo : pairData.hostElo;

      // Banner di avviso epico prima di entrare
      const qBox = document.getElementById('ranked-queue-box');
      if (qBox) {
        qBox.innerHTML = \`
          <div style="font-size:2.5rem; animation: bounce 0.6s infinite alternate;">⚔️</div>
          <div style="font-family:'Cinzel', serif; font-size:1.5rem; font-weight:900; color:var(--gold-primary); text-shadow:0 0 20px rgba(229,185,88,0.6);">
            AVVERSARIO TROVATO!
          </div>
          <div style="font-size:1rem; font-weight:800; color:#fff; margin-top:4px;">
            \${escapeLobbyHtml(opponentName)} (\${opponentElo} ELO)
          </div>
          <div style="font-size:0.8rem; color:#2ed573; margin-top:8px;">
            Inizio scontro classificato in corso...
          </div>
        \`;
      }

      setTimeout(() => {
        cleanupNetwork();
        currentRoomCode = pairData.roomCode;
        isP2P = true;
        myP2PRole = isHost ? 'p1' : 'p2';
        
        // Imposta stato classificato
        battleState = battleState || {};
        battleState.isRanked = true;

        const peerCode = normalizePeerCode(pairData.roomCode);
        initNetwork(peerCode, isHost);

        cancelRankedMatchmaking();
        showToast(\`Partita Classificata avviata contro \${opponentName}!\`);
      }, 1800);
    }

    // --- SFIDA CAMPIONE OMBRA (IA RANKED CON ASSEGNAZIONE ELO) ---
    function startRankedShadowChampion() {
      cancelRankedMatchmaking();
      unlockCrownfallAudio();
      if (typeof CrownfallMusic !== 'undefined' && CrownfallMusic.isEnabled()) {
        CrownfallMusic.start();
      }

      const deckSelect = document.getElementById('lobby-deck-select-ranked');
      const deckName = deckSelect ? deckSelect.value : userState.activeDeckName;
      let deck = userState.decks[deckName] || userState.decks['Mazzo Base'] || Object.values(userState.decks)[0];
      deck.cards = ensureDeck30Cards(deck);

      const myElo = userState.elo || 1000;
      const commandersList = Object.values(COMMANDERS);
      const chosenAiComm = commandersList[Math.floor(Math.random() * commandersList.length)] || COMMANDERS['malakor'];
      const shadowElo = myElo + Math.floor(-30 + Math.random() * 60);
      const shadowName = \`Campione Ombra \${chosenAiComm.name} [\${shadowElo} ELO]\`;

      const activeArena = setupBattleArena('random');
      isP2P = false;
      myP2PRole = 'p1';

      battleLogs = [];
      const logContainer = document.getElementById('log-entries');
      if (logContainer) logContainer.innerHTML = '';

      battleState = {
        isP2P: false,
        isRanked: true,
        isShadowChampion: true,
        shadowElo: shadowElo,
        myRole: 'p1',
        phase: 'placement',
        turn: 'p1',
        round: 1,
        p1: {
          name: currentUser ? (currentUser.username || 'Condottiero 1') : 'Condottiero 1',
          commander: COMMANDERS[deck.commanderId] || COMMANDERS['valeria'],
          hp: (COMMANDERS[deck.commanderId] || COMMANDERS['valeria']).hp,
          maxHp: (COMMANDERS[deck.commanderId] || COMMANDERS['valeria']).hp,
          blood: 0,
          mana: 1,
          actions: 0,
          deck: [...deck.cards],
          hand: [],
          discard: []
        },
        p2: {
          name: shadowName,
          commander: chosenAiComm,
          hp: chosenAiComm.hp,
          maxHp: chosenAiComm.hp,
          blood: 0,
          mana: 1,
          actions: 0,
          deck: [...deck.cards],
          hand: [],
          discard: []
        },
        grid: new Array(64).fill(null),
        activeArena: activeArena,
        consecutivePasses: 0,
        initiativeWinner: null
      };

      shuffleArray(battleState.p1.deck);
      shuffleArray(battleState.p2.deck);

      setupInitialPieces();
      showPane('battle');
      updateHUD();
      renderBoard();

      showToast(\`🏆 Partita Classificata contro \${shadowName}!\`);
      playSfx('turn');
    }

    function initLobby() {`;

content = content.replace(oldInitLobbyAnchor, newLobbyJsLogic);

// =========================================================================
// 4. UPDATE initLobby TO POPULATE ALL 4 DECK SELECTS
// =========================================================================
const oldInitLobbyBody = `    function initLobby() {
      const s1 = document.getElementById('lobby-deck-select-ai');
      const s2 = document.getElementById('lobby-deck-select-p2p');
      s1.innerHTML = ''; s2.innerHTML = '';
      Object.keys(userState.decks).forEach(name => {
        const len = userState.decks[name].cards.length;
        const status = (len >= 30 && len <= 40) ? \`\${len} carte\` : \`\${len}/30-40 ⚠️\`;
        const o1 = document.createElement('option'); o1.value = name; o1.textContent = \`\${name} (\${status})\`;
        const o2 = document.createElement('option'); o2.value = name; o2.textContent = \`\${name} (\${status})\`;
        if (name === userState.activeDeckName) { o1.selected = true; o2.selected = true; }
        s1.appendChild(o1); s2.appendChild(o2);
      });`;

const newInitLobbyBody = `    function initLobby() {
      const s1 = document.getElementById('lobby-deck-select-ai');
      const s2 = document.getElementById('lobby-deck-select-friend');
      const s3 = document.getElementById('lobby-deck-select-ranked');
      const selects = [s1, s2, s3].filter(Boolean);
      selects.forEach(s => s.innerHTML = '');

      Object.keys(userState.decks).forEach(name => {
        const len = userState.decks[name].cards.length;
        const status = (len >= 30 && len <= 40) ? \`\${len} carte\` : \`\${len}/30-40 ⚠️\`;
        selects.forEach(sel => {
          const opt = document.createElement('option');
          opt.value = name;
          opt.textContent = \`\${name} (\${status})\`;
          if (name === userState.activeDeckName) opt.selected = true;
          sel.appendChild(opt);
        });
      });`;

content = content.replace(oldInitLobbyBody, newInitLobbyBody);

// =========================================================================
// 5. UPDATE onLobbyDeckChanged TO SUPPORT 'friend' AND 'ranked' MODES
// =========================================================================
const oldOnLobbyDeckChanged = `    function onLobbyDeckChanged(mode) {
      if (mode === 'ai') {
        const deckName = document.getElementById('lobby-deck-select-ai').value;
        userState.activeDeckName = deckName;
        updateLobbyP1Preview();
      } else {
        const deckName = document.getElementById('lobby-deck-select-p2p').value;
        userState.activeDeckName = deckName;
        updateLobbyP2PPreview();
      }
      saveCloudState();
    }`;

const newOnLobbyDeckChanged = `    function onLobbyDeckChanged(mode) {
      if (mode === 'ai') {
        const sel = document.getElementById('lobby-deck-select-ai');
        if (sel) { userState.activeDeckName = sel.value; updateLobbyP1Preview(); }
      } else if (mode === 'friend') {
        const sel = document.getElementById('lobby-deck-select-friend');
        if (sel) { userState.activeDeckName = sel.value; updateLobbyFriendPreview(); }
      } else if (mode === 'ranked') {
        const sel = document.getElementById('lobby-deck-select-ranked');
        if (sel) { userState.activeDeckName = sel.value; updateLobbyRankedPreview(); }
      } else {
        const sel = document.getElementById('lobby-deck-select-p2p');
        if (sel) { userState.activeDeckName = sel.value; updateLobbyP2PPreview(); }
      }
      saveCloudState();
    }`;

content = content.replace(oldOnLobbyDeckChanged, newOnLobbyDeckChanged);

// Make sure initLobby calls updateLobbyFriendPreview and updateLobbyRankedPreview
content = content.replace(
  'updateLobbyP1Preview();\n      updateLobbyP2PPreview();\n      updateLobbyP2Preview();',
  'updateLobbyP1Preview();\n      updateLobbyFriendPreview();\n      updateLobbyRankedPreview();\n      updateLobbyP2Preview();'
);

// Save back
if (isCRLF) {
  content = content.replace(/\n/g, '\r\n');
}

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');

console.log("✓ Applied Lobby redesign to index.html and crownfall.html!");
