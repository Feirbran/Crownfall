const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
const crownfallPath = path.join(__dirname, '..', 'crownfall.html');

let html = fs.readFileSync(indexPath, 'utf8');
const isCrlf = html.includes('\r\n');

function normalize(str) {
  return str.replace(/\r\n/g, '\n');
}

let normHtml = normalize(html);

// 1. ADD CSS FOR QUESTS
const cssMarker = '/* HUD ARENA BADGE & INTRO BANNER */';
if (!normHtml.includes(cssMarker)) throw new Error("cssMarker not found");

const questsCss = `/* === QUESTS ENGINE & IMPRESE DEL CONDOTTIERO === */
    .nav-quests-badge {
      background: #e74c3c;
      color: #fff;
      border-radius: 10px;
      padding: 1px 6px;
      font-size: 0.65rem;
      font-weight: 900;
      margin-left: 4px;
      box-shadow: 0 0 8px rgba(231, 76, 60, 0.8);
      animation: pulseBadge 1.8s infinite;
    }
    @keyframes pulseBadge {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.15); }
    }

    .home-quests-widget {
      background: linear-gradient(135deg, rgba(22, 28, 44, 0.95) 0%, rgba(12, 16, 26, 0.98) 100%);
      border: 1.5px solid rgba(212, 175, 55, 0.4);
      border-radius: 12px;
      padding: 14px 18px;
      margin-top: 14px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06);
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .home-quests-widget:hover {
      border-color: var(--gold-primary);
      box-shadow: 0 10px 30px rgba(0,0,0,0.7), 0 0 20px rgba(212, 175, 55, 0.25);
      transform: translateY(-2px);
    }
    .hqw-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      padding-bottom: 8px;
    }
    .hqw-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: 'Cinzel', serif;
      font-size: 0.95rem;
      color: var(--gold-primary);
      font-weight: 800;
      letter-spacing: 1px;
    }
    .hqw-badge {
      background: linear-gradient(135deg, #e74c3c, #c0392b);
      color: #fff;
      font-size: 0.65rem;
      font-weight: 900;
      padding: 2px 8px;
      border-radius: 12px;
      letter-spacing: 0.5px;
    }
    .hqw-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 10px;
    }
    .hqw-item {
      display: flex;
      align-items: center;
      gap: 12px;
      background: rgba(14, 18, 28, 0.6);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 8px;
      padding: 8px 12px;
      transition: border-color 0.2s ease;
    }
    .hqw-item.claimable {
      border-color: var(--gold-primary);
      background: rgba(212, 175, 55, 0.08);
    }
    .hqw-item-icon {
      font-size: 1.5rem;
    }
    .hqw-item-info {
      flex: 1;
      min-width: 0;
    }
    .hqw-item-title {
      font-size: 0.80rem;
      font-weight: 700;
      color: #f1f2f6;
      display: flex;
      justify-content: space-between;
      gap: 4px;
    }
    .hqw-progress-bar-bg {
      width: 100%;
      height: 6px;
      background: rgba(255,255,255,0.1);
      border-radius: 3px;
      margin-top: 5px;
      overflow: hidden;
    }
    .hqw-progress-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, #d4af37, #f39c12);
      border-radius: 3px;
      transition: width 0.3s ease;
    }
    .hqw-progress-bar-fill.complete {
      background: linear-gradient(90deg, #2ecc71, #27ae60);
    }

    /* MODAL QUESTS */
    .quests-modal-window {
      width: min(92vw, 760px);
      max-height: 85vh;
      background: linear-gradient(135deg, #131722 0%, #0b0e15 100%);
      border: 2px solid var(--border-gold);
      border-radius: 14px;
      box-shadow: 0 25px 80px rgba(0,0,0,0.95), 0 0 35px rgba(212, 175, 55, 0.3);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .quests-modal-header {
      padding: 16px 22px;
      background: rgba(10, 13, 20, 0.95);
      border-bottom: 1.5px solid rgba(212, 175, 55, 0.25);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .quests-modal-tabs {
      display: flex;
      gap: 8px;
      padding: 10px 22px;
      background: rgba(16, 20, 30, 0.7);
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    .quests-tab-btn {
      padding: 6px 16px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: var(--text-muted);
      font-size: 0.82rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .quests-tab-btn.active {
      background: rgba(212, 175, 55, 0.2);
      border-color: var(--gold-primary);
      color: var(--gold-primary);
    }
    .quests-list-container {
      padding: 16px 22px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      flex: 1;
    }
    .quest-card {
      background: rgba(18, 22, 34, 0.85);
      border: 1.5px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      padding: 14px 18px;
      display: flex;
      align-items: center;
      gap: 16px;
      transition: all 0.25s ease;
    }
    .quest-card.ready-to-claim {
      border-color: var(--gold-primary);
      background: linear-gradient(135deg, rgba(28, 36, 54, 0.9), rgba(20, 26, 40, 0.95));
      box-shadow: 0 0 20px rgba(212, 175, 55, 0.25);
    }
    .quest-card.claimed {
      opacity: 0.65;
      border-color: rgba(46, 204, 113, 0.3);
    }
    .qc-icon-wrap {
      font-size: 2.2rem;
      width: 52px;
      height: 52px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255,255,255,0.04);
      border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.08);
      flex-shrink: 0;
    }
    .qc-content {
      flex: 1;
      min-width: 0;
    }
    .qc-title-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .qc-title {
      font-size: 0.95rem;
      font-weight: 800;
      color: #fff;
      font-family: 'Cinzel', serif;
    }
    .qc-desc {
      font-size: 0.80rem;
      color: #a4b0be;
      margin: 3px 0 8px 0;
    }
    .qc-reward-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 0.78rem;
      font-weight: 800;
      color: #ffd32a;
      background: rgba(241, 196, 15, 0.12);
      border: 1px solid rgba(241, 196, 15, 0.35);
      border-radius: 6px;
      padding: 2px 8px;
    }
    .qc-btn-claim {
      padding: 8px 18px;
      border-radius: 8px;
      font-weight: 800;
      font-size: 0.85rem;
      cursor: pointer;
      border: 1px solid var(--border-gold);
      background: linear-gradient(135deg, #d4af37, #f39c12);
      color: #0b0e15;
      box-shadow: 0 4px 15px rgba(212, 175, 55, 0.4);
      transition: all 0.2s ease;
      white-space: nowrap;
    }
    .qc-btn-claim:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(212, 175, 55, 0.6);
    }
    .qc-status-pill {
      font-size: 0.76rem;
      font-weight: 700;
      padding: 6px 12px;
      border-radius: 6px;
      background: rgba(255,255,255,0.06);
      color: var(--text-muted);
      border: 1px solid rgba(255,255,255,0.08);
      white-space: nowrap;
    }
    .qc-status-pill.claimed {
      background: rgba(46, 204, 113, 0.15);
      color: #2ecc71;
      border-color: rgba(46, 204, 113, 0.4);
    }

    `;

normHtml = normHtml.replace(cssMarker, questsCss + cssMarker);
console.log("1. Quests CSS added.");

// 2. ADD NAV BUTTON
const oldNavDeck = '<button class="btn-nav" id="btn-nav-deck" onclick="openDeckBuilder()">Grimorio</button>';
const newNavButtons = `<button class="btn-nav" id="btn-nav-quests" onclick="openQuestsModal()" title="Imprese e Ricompense del Condottiero" style="font-weight: 700; border-color: var(--border-gold); color: var(--gold-primary);">📜 Imprese <span id="nav-quests-badge" class="nav-quests-badge" style="display:none;">0</span></button>
      <button class="btn-nav" id="btn-nav-deck" onclick="openDeckBuilder()">Grimorio</button>`;

if (!normHtml.includes(oldNavDeck)) throw new Error("oldNavDeck not found");
normHtml = normHtml.replace(oldNavDeck, newNavButtons);
console.log("2. Nav Quests button added.");

// 3. ADD HOME QUESTS WIDGET
const homeHeroCtaEnd = `            <button class="btn btn-gold hsb-btn" onclick="handleAdminDashboardClick()" title="Accesso riservato agli Amministratori">
              👑 Storico Admin & Dettagli
            </button>
          </div>
        </div>`;

const homeQuestsWidgetHtml = `            <button class="btn btn-gold hsb-btn" onclick="handleAdminDashboardClick()" title="Accesso riservato agli Amministratori">
              👑 Storico Admin & Dettagli
            </button>
          </div>
        </div>

        <!-- BANNER IMPRESE & MISSIONI ATTIVE (QUESTS WIDGET) -->
        <div class="home-quests-widget" id="home-quests-widget" onclick="openQuestsModal()">
          <div class="hqw-header">
            <div class="hqw-title">
              <span class="hqw-icon">📜</span>
              <span>IMPRESE DEL CONDOTTIERO & RICOMPENSE</span>
              <span class="hqw-badge" id="hqw-claimable-badge" style="display:none;">0 DA RISCATTARE</span>
            </div>
            <button class="btn btn-gold" style="padding: 4px 12px; font-size: 0.78rem;" onclick="event.stopPropagation(); openQuestsModal()">Tutte le Imprese ➔</button>
          </div>
          <div class="hqw-grid" id="home-quests-summary-list"></div>
        </div>`;

if (!normHtml.includes(homeHeroCtaEnd)) throw new Error("homeHeroCtaEnd not found");
normHtml = normHtml.replace(homeHeroCtaEnd, homeQuestsWidgetHtml);
console.log("3. Home quests widget added.");

// 4. ADD MODAL QUESTS
const modalAnchor = '<!-- MODAL CRONOLOGIA PARTITE & STATISTICHE CONDOTTIERO -->';
if (!normHtml.includes(modalAnchor)) throw new Error("modalAnchor not found");

const modalQuestsHtml = `<!-- MODAL IMPRESE E MISSIONI (QUESTS ENGINE) -->
  <div id="modal-quests" class="battle-modal-backdrop" onclick="if(event.target===this) closeQuestsModal()">
    <div class="quests-modal-window">
      <div class="quests-modal-header">
        <div class="bmh-title-wrap">
          <span class="bmh-icon">📜</span>
          <div>
            <h3 class="bmh-title" id="mq-header-title">IMPRESE DI VERIDIA & RICOMPENSE</h3>
            <span class="bmh-subtitle" id="mq-header-subtitle">Completa gli obiettivi del reame per guadagnare Oro ed espandere il tuo Grimorio</span>
          </div>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn" style="padding:4px 10px; font-size:0.75rem; border-color:var(--border-gold); color:var(--gold-primary);" onclick="resetDailyQuests(true)" title="Rigenera missioni per testing">🔄 Nuove Giornaliere</button>
          <button class="btn-close-modal" onclick="closeQuestsModal()">Chiudi ✖</button>
        </div>
      </div>

      <div class="quests-modal-tabs">
        <button class="quests-tab-btn active" id="tab-quests-daily" onclick="switchQuestsTab('daily')">📅 IMPRESE GIORNALIERE (<span id="count-daily-claimable">0</span>)</button>
        <button class="quests-tab-btn" id="tab-quests-milestones" onclick="switchQuestsTab('milestones')">🏆 PIETRE MILIARI DI VERIDIA (<span id="count-ms-claimable">0</span>)</button>
      </div>

      <div class="quests-list-container" id="quests-list-container">
        <!-- Renderizzato dinamicamente da renderQuestsModal() -->
      </div>
    </div>
  </div>

  `;

normHtml = normHtml.replace(modalAnchor, modalQuestsHtml + modalAnchor);
console.log("4. Quests modal added.");

// 5. UPDATE PACK SHOP TO 250 GOLD
const oldPackText = `<div style="font-size: 1.2rem; font-weight: 900; color: #ffd700;">Costo: 100 🪙</div>
          <button class="btn-arena-done" onclick="buyExpansion1Pack()">ACQUISTA BOX (100 🪙)</button>`;

const newPackText = `<div style="font-size: 1.2rem; font-weight: 900; color: #ffd700;">Costo: 250 🪙</div>
          <button class="btn-arena-done" onclick="buyExpansion1Pack()">ACQUISTA BOX (250 🪙)</button>`;

if (!normHtml.includes(oldPackText)) throw new Error("oldPackText not found");
normHtml = normHtml.replace(oldPackText, newPackText);
console.log("5. Pack shop cost updated in HTML.");

// 6. UPDATE buyExpansion1Pack FUNCTION
const oldBuyPackFn = `    function buyExpansion1Pack() {
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      if ((userState.gold || 0) < 100) return showToast(isEn ? "Insufficient Gold! Win more battles (100 🪙 needed)." : "Oro insufficiente! Vinci altre partite (serve 100 🪙).");
      userState.gold -= 100;`;

const newBuyPackFn = `    function buyExpansion1Pack() {
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      if ((userState.gold || 0) < 250) return showToast(isEn ? "Insufficient Gold! Win battles or complete Quests (250 🪙 needed)." : "Oro insufficiente! Vinci battaglie o completa le Imprese (serve 250 🪙).");
      userState.gold -= 250;
      trackQuestProgress('open_packs', 1);`;

if (!normHtml.includes(oldBuyPackFn)) throw new Error("oldBuyPackFn not found");
normHtml = normHtml.replace(oldBuyPackFn, newBuyPackFn);
console.log("6. buyExpansion1Pack function updated to 250 gold & quest tracking.");

// 7. ADD QUEST ENGINE JAVASCRIPT LOGIC
const jsAnchor = '    /* ==========================================================================\n       ARENAS DATABASE & DYNAMIC THEMES OF VERIDIA';
if (!normHtml.includes(jsAnchor)) throw new Error("jsAnchor not found");

const questsJs = `    /* ==========================================================================
       QUESTS ENGINE & IMPRESE DEL CONDOTTIERO (DAILY & MILESTONES)
       ========================================================================== */
    const DEFAULT_QUESTS = {
      lastDailyDate: new Date().toISOString().split('T')[0],
      daily: [
        {
          id: 'daily_play_2',
          title: 'Battesimo della Spada',
          titleEn: 'Baptism of the Blade',
          desc: 'Gioca 2 partite nel Reame (vs IA o Duello Online).',
          descEn: 'Play 2 matches in the Realm (vs AI or Online Duel).',
          type: 'play_matches',
          target: 2,
          progress: 0,
          rewardGold: 150,
          icon: '⚔️',
          claimed: false
        },
        {
          id: 'daily_win_1',
          title: 'Corona Trionfante',
          titleEn: 'Triumphant Crown',
          desc: 'Conquista la vittoria in 1 battaglia tattica.',
          descEn: 'Claim victory in 1 tactical skirmish.',
          type: 'win_matches',
          target: 1,
          progress: 0,
          rewardGold: 200,
          icon: '👑',
          claimed: false
        },
        {
          id: 'daily_rites',
          title: 'Sangue del Condottiero',
          titleEn: 'Blood of the Commander',
          desc: 'Scatena 2 Riti d\\'Arma Supremi in combattimento.',
          descEn: 'Unleash 2 Supreme Weapon Rites in battle.',
          type: 'use_rites',
          target: 2,
          progress: 0,
          rewardGold: 150,
          icon: '🩸',
          claimed: false
        },
        {
          id: 'daily_feedback',
          title: 'La Voce dell\\'Araldo',
          titleEn: 'Herald\\'s Voice',
          desc: 'Invia 1 Feedback o segnalazione per plasmare l\\'Alpha.',
          descEn: 'Submit 1 Feedback or report to shape the Alpha.',
          type: 'submit_feedback',
          target: 1,
          progress: 0,
          rewardGold: 250,
          icon: '💬',
          claimed: false
        }
      ],
      milestones: [
        {
          id: 'ms_altars_5',
          title: 'Architetto dei Leyline',
          titleEn: 'Leyline Architect',
          desc: 'Schiera 5 Altari per canalizzare l\\'Etere di Veridia.',
          descEn: 'Deploy 5 Altars to channel the Ether of Veridia.',
          type: 'deploy_altars',
          target: 5,
          progress: 0,
          rewardGold: 250,
          icon: '🏛️',
          claimed: false
        },
        {
          id: 'ms_win_5',
          title: 'Veterano delle Cento Guerre',
          titleEn: 'Veteran of a Hundred Skirmishes',
          desc: 'Ottieni 5 vittorie gloriose sul campo di battaglia.',
          descEn: 'Achieve 5 glorious victories on the battlefield.',
          type: 'win_matches',
          target: 5,
          progress: 0,
          rewardGold: 400,
          rewardPack: true,
          icon: '🏆',
          claimed: false
        },
        {
          id: 'ms_open_packs_3',
          title: 'Collezionista di Reliquie',
          titleEn: 'Relic Collector',
          desc: 'Apri 3 Skirmish Box nel Mercato.',
          descEn: 'Open 3 Skirmish Boxes in the Market.',
          type: 'open_packs',
          target: 3,
          progress: 0,
          rewardGold: 300,
          icon: '📦',
          claimed: false
        },
        {
          id: 'ms_cast_spells_8',
          title: 'Maestro dei Grimori',
          titleEn: 'Master of Grimoires',
          desc: 'Lancia 8 Incantesimi o Sortilegi tattici.',
          descEn: 'Cast 8 Spells or tactical incantations.',
          type: 'cast_spells',
          target: 8,
          progress: 0,
          rewardGold: 250,
          icon: '✨',
          claimed: false
        },
        {
          id: 'ms_p2p_duel',
          title: 'Sfida dell\\'Aether Online',
          titleEn: 'Online Aether Duel',
          desc: 'Duella o crea una stanza Multiplayer Online.',
          descEn: 'Duel or host a Multiplayer Online room.',
          type: 'p2p_match',
          target: 1,
          progress: 0,
          rewardGold: 300,
          rewardPack: true,
          icon: '🌐',
          claimed: false
        }
      ]
    };

    let currentQuestsTab = 'daily';

    function ensureUserStateQuests() {
      if (!userState) return;
      const today = new Date().toISOString().split('T')[0];
      if (!userState.quests || !Array.isArray(userState.quests.daily)) {
        userState.quests = JSON.parse(JSON.stringify(DEFAULT_QUESTS));
      } else {
        // Reset giornaliero automatico a mezzanotte
        if (userState.quests.lastDailyDate !== today) {
          resetDailyQuests(false);
        }
      }
      updateQuestsNavBadge();
    }

    function resetDailyQuests(force = false) {
      if (!userState || !userState.quests) return;
      const today = new Date().toISOString().split('T')[0];
      userState.quests.lastDailyDate = today;
      userState.quests.daily = JSON.parse(JSON.stringify(DEFAULT_QUESTS.daily));
      if (typeof saveCloudState === 'function') saveCloudState();
      updateQuestsNavBadge();
      renderQuestsModal();
      renderHomeQuestsSummary();
      if (force) {
        const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
        showToast(isEn ? "🔄 Daily Quests refreshed!" : "🔄 Nuove Imprese Giornaliere generate!");
      }
    }

    function trackQuestProgress(actionType, amount = 1) {
      if (!userState) return;
      ensureUserStateQuests();
      let completedCount = 0;
      const allQuests = [...(userState.quests.daily || []), ...(userState.quests.milestones || [])];
      allQuests.forEach(q => {
        if (q.type === actionType && !q.claimed) {
          const prev = q.progress || 0;
          q.progress = Math.min(q.target, prev + amount);
          if (q.progress >= q.target && prev < q.target) {
            completedCount++;
            const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
            const qTitle = isEn ? (q.titleEn || q.title) : q.title;
            showToast(isEn ? \`✨ Quest Complete: \${qTitle}! Claim your reward!\` : \`✨ Impresa Completata: \${qTitle}! Riscatta la ricompensa!\`);
            if (typeof SoundEngine !== 'undefined') SoundEngine.play('pack_open');
          }
        }
      });
      if (completedCount > 0 || amount > 0) {
        if (typeof saveCloudState === 'function') saveCloudState();
        updateQuestsNavBadge();
        renderHomeQuestsSummary();
        renderQuestsModal();
      }
    }

    function claimQuestReward(questId) {
      if (!userState || !userState.quests) return;
      const allQuests = [...(userState.quests.daily || []), ...(userState.quests.milestones || [])];
      const q = allQuests.find(item => item.id === questId);
      if (!q || q.claimed || (q.progress || 0) < q.target) return;

      q.claimed = true;
      const goldReward = q.rewardGold || 0;
      userState.gold = (userState.gold || 0) + goldReward;

      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      let msg = isEn ? \`🎉 Reward Claimed: +\${goldReward} 🪙 Gold!\` : \`🎉 Ricompensa Riscattata: +\${goldReward} 🪙 Oro!\`;

      if (q.rewardPack) {
        msg += isEn ? " + 📦 FREE SKIRMISH BOX EARNED!" : " + 📦 BOX SKIRMISH OMAGGIO OTTENUTO!";
        setTimeout(() => {
          if (typeof buyExpansion1PackDirectFree === 'function') buyExpansion1PackDirectFree();
        }, 600);
      }

      showToast(msg);
      if (typeof SoundEngine !== 'undefined') SoundEngine.play('pack_open');
      if (typeof updateNavGold === 'function') updateNavGold();
      if (typeof saveCloudState === 'function') saveCloudState();

      updateQuestsNavBadge();
      renderQuestsModal();
      renderHomeQuestsSummary();
    }

    function buyExpansion1PackDirectFree() {
      // Apertura Box gratuita come ricompensa milestone
      userState.gold = (userState.gold || 0) + 250;
      buyExpansion1Pack();
    }

    function getClaimableQuestsCount() {
      if (!userState || !userState.quests) return { daily: 0, ms: 0, total: 0 };
      const dCount = (userState.quests.daily || []).filter(q => !q.claimed && (q.progress || 0) >= q.target).length;
      const mCount = (userState.quests.milestones || []).filter(q => !q.claimed && (q.progress || 0) >= q.target).length;
      return { daily: dCount, ms: mCount, total: dCount + mCount };
    }

    function updateQuestsNavBadge() {
      const counts = getClaimableQuestsCount();
      const badge = document.getElementById('nav-quests-badge');
      if (badge) {
        if (counts.total > 0) {
          badge.textContent = counts.total;
          badge.style.display = 'inline-block';
        } else {
          badge.style.display = 'none';
        }
      }
      const hBadge = document.getElementById('hqw-claimable-badge');
      if (hBadge) {
        if (counts.total > 0) {
          const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
          hBadge.textContent = isEn ? \`\${counts.total} TO CLAIM\` : \`\${counts.total} DA RISCATTARE\`;
          hBadge.style.display = 'inline-block';
        } else {
          hBadge.style.display = 'none';
        }
      }
    }

    function openQuestsModal() {
      ensureUserStateQuests();
      const modal = document.getElementById('modal-quests');
      if (!modal) return;
      modal.classList.add('active');
      renderQuestsModal();
    }

    function closeQuestsModal() {
      const modal = document.getElementById('modal-quests');
      if (modal) modal.classList.remove('active');
    }

    function switchQuestsTab(tab) {
      currentQuestsTab = tab;
      const btnD = document.getElementById('tab-quests-daily');
      const btnM = document.getElementById('tab-quests-milestones');
      if (btnD) btnD.className = tab === 'daily' ? 'quests-tab-btn active' : 'quests-tab-btn';
      if (btnM) btnM.className = tab === 'milestones' ? 'quests-tab-btn active' : 'quests-tab-btn';
      renderQuestsModal();
    }

    function renderQuestsModal() {
      const container = document.getElementById('quests-list-container');
      if (!container || !userState || !userState.quests) return;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const counts = getClaimableQuestsCount();

      const dCountEl = document.getElementById('count-daily-claimable');
      const mCountEl = document.getElementById('count-ms-claimable');
      if (dCountEl) dCountEl.textContent = counts.daily;
      if (mCountEl) mCountEl.textContent = counts.ms;

      const list = currentQuestsTab === 'daily' ? (userState.quests.daily || []) : (userState.quests.milestones || []);
      if (list.length === 0) {
        container.innerHTML = \`<div style="text-align:center; padding:30px; color:var(--text-muted);">\${isEn ? 'No quests available.' : 'Nessuna impresa disponibile.'}</div>\`;
        return;
      }

      container.innerHTML = list.map(q => {
        const title = isEn ? (q.titleEn || q.title) : q.title;
        const desc = isEn ? (q.descEn || q.desc) : q.desc;
        const prog = Math.min(q.target, q.progress || 0);
        const pct = Math.min(100, Math.round((prog / q.target) * 100));
        const isReady = prog >= q.target && !q.claimed;

        let actionBtnHtml = '';
        if (q.claimed) {
          actionBtnHtml = \`<span class="qc-status-pill claimed">✓ \${isEn ? 'COMPLETED' : 'COMPLETATA'}</span>\`;
        } else if (isReady) {
          actionBtnHtml = \`<button class="qc-btn-claim" onclick="claimQuestReward('\${q.id}')">✨ \${isEn ? 'CLAIM' : 'RISCATTA'} (+\${q.rewardGold} 🪙)</button>\`;
        } else {
          actionBtnHtml = \`<span class="qc-status-pill">\${prog}/\${q.target}</span>\`;
        }

        return \`
          <div class="quest-card \${isReady ? 'ready-to-claim' : ''} \${q.claimed ? 'claimed' : ''}">
            <div class="qc-icon-wrap">\${q.icon || '⚔️'}</div>
            <div class="qc-content">
              <div class="qc-title-row">
                <span class="qc-title">\${title}</span>
                <span class="qc-reward-badge">+\${q.rewardGold} 🪙\${q.rewardPack ? ' + 📦 Box' : ''}</span>
              </div>
              <div class="qc-desc">\${desc}</div>
              <div class="hqw-progress-bar-bg">
                <div class="hqw-progress-bar-fill \${pct >= 100 ? 'complete' : ''}" style="width: \${pct}%;"></div>
              </div>
            </div>
            <div>\${actionBtnHtml}</div>
          </div>
        \`;
      }).join('');
    }

    function renderHomeQuestsSummary() {
      const container = document.getElementById('home-quests-summary-list');
      if (!container || !userState || !userState.quests) return;
      const isEn = (typeof currentLanguage !== 'undefined' && currentLanguage === 'en');
      const dailyList = userState.quests.daily || [];

      container.innerHTML = dailyList.slice(0, 4).map(q => {
        const title = isEn ? (q.titleEn || q.title) : q.title;
        const prog = Math.min(q.target, q.progress || 0);
        const pct = Math.min(100, Math.round((prog / q.target) * 100));
        const isReady = prog >= q.target && !q.claimed;

        return \`
          <div class="hqw-item \${isReady ? 'claimable' : ''}">
            <span class="hqw-item-icon">\${q.icon || '⚔️'}</span>
            <div class="hqw-item-info">
              <div class="hqw-item-title">
                <span>\${title}</span>
                <span style="color:\${isReady ? '#ffd32a' : (q.claimed ? '#2ecc71' : 'var(--text-muted)')}; font-weight:800;">
                  \${q.claimed ? '✓' : (isReady ? '✨ Riscatta' : \`\${prog}/\${q.target}\`)}
                </span>
              </div>
              <div class="hqw-progress-bar-bg">
                <div class="hqw-progress-bar-fill \${pct >= 100 ? 'complete' : ''}" style="width: \${pct}%;"></div>
              </div>
            </div>
          </div>
        \`;
      }).join('');
    }

`;

normHtml = normHtml.replace(jsAnchor, questsJs + jsAnchor);
console.log("7. Quests JavaScript engine added.");

// 8. ADD HOOKS TO FINALIZE MATCH RECORD
const oldFinalize = `      userState.matchesPlayed = (userState.matchesPlayed || 0) + 1;
      if (isWinner) {
        userState.matchesWon = (userState.matchesWon || 0) + 1;
      } else {
        userState.matchesLost = (userState.matchesLost || 0) + 1;
      }`;

const newFinalize = `      userState.matchesPlayed = (userState.matchesPlayed || 0) + 1;
      trackQuestProgress('play_matches', 1);
      if (isWinner) {
        userState.matchesWon = (userState.matchesWon || 0) + 1;
        trackQuestProgress('win_matches', 1);
      } else {
        userState.matchesLost = (userState.matchesLost || 0) + 1;
      }`;

if (!normHtml.includes(oldFinalize)) throw new Error("oldFinalize not found");
normHtml = normHtml.replace(oldFinalize, newFinalize);
console.log("8. Match played/won quest hooks added to finalizeMatchRecord.");

// 9. ADD HOOK TO EXECUTE RITE ACTION
const oldRiteHook = `      if (player === getMyRole()) {
        trackPlayerAction('rite', { commander: comm.id });
      }`;

const newRiteHook = `      if (player === getMyRole()) {
        trackPlayerAction('rite', { commander: comm.id });
        trackQuestProgress('use_rites', 1);
      }`;

if (!normHtml.includes(oldRiteHook)) throw new Error("oldRiteHook not found");
normHtml = normHtml.replace(oldRiteHook, newRiteHook);
console.log("9. Rite quest hook added to executeRiteAction.");

// 10. ADD HOOK TO SUBMIT USER FEEDBACK
const oldFbHook = 'closeFeedbackModal();';
const newFbHook = `closeFeedbackModal();
      trackQuestProgress('submit_feedback', 1);`;

if (!normHtml.includes(oldFbHook)) throw new Error("oldFbHook not found");
normHtml = normHtml.replace(oldFbHook, newFbHook);
console.log("10. Feedback quest hook added to submitUserFeedback.");

// 11. ADD HOOK TO START BATTLE P2P
const oldP2pHook = 'untrackLobbyRoom();';
const newP2pHook = `untrackLobbyRoom();
      trackQuestProgress('p2p_match', 1);`;

if (!normHtml.includes(oldP2pHook)) throw new Error("oldP2pHook not found");
normHtml = normHtml.replace(oldP2pHook, newP2pHook);
console.log("11. P2P match quest hook added.");

// 12. ADD HOOK TO ALTAR PLACEMENT
const oldAltarDeploy = `        if (card.type === 'altar') {
          battleState[player].altarDeployedThisTurn = true;`;

const newAltarDeploy = `        if (card.type === 'altar') {
          battleState[player].altarDeployedThisTurn = true;
          if (player === getMyRole()) trackQuestProgress('deploy_altars', 1);`;

if (!normHtml.includes(oldAltarDeploy)) throw new Error("oldAltarDeploy not found");
normHtml = normHtml.replace(oldAltarDeploy, newAltarDeploy);
console.log("12. Altar quest hook added to executeDeployAction.");

// 13. ADD HOOK TO SPELL CAST ACTION
const oldSpellCast = `      if (player === getMyRole()) {
        trackPlayerCardPlayed(cardId, card);
        trackPlayerAction('spell', { cardId, targetIdx });
      }`;

const newSpellCast = `      if (player === getMyRole()) {
        trackPlayerCardPlayed(cardId, card);
        trackPlayerAction('spell', { cardId, targetIdx });
        trackQuestProgress('cast_spells', 1);
      }`;

if (!normHtml.includes(oldSpellCast)) throw new Error("oldSpellCast not found");
normHtml = normHtml.replace(oldSpellCast, newSpellCast);
console.log("13. Spell cast quest hook added to executeSpellAction.");

// 14. UPDATE updateHomeStatsUI
const oldUpdateHome = `      if (pEl) pEl.textContent = played;
      if (wEl) wEl.textContent = won;
      if (lEl) lEl.textContent = lost;
      if (rEl) rEl.textContent = rate + '%';
    }`;

const newUpdateHome = `      if (pEl) pEl.textContent = played;
      if (wEl) wEl.textContent = won;
      if (lEl) lEl.textContent = lost;
      if (rEl) rEl.textContent = rate + '%';
      if (typeof renderHomeQuestsSummary === 'function') renderHomeQuestsSummary();
      if (typeof updateQuestsNavBadge === 'function') updateQuestsNavBadge();
    }`;

if (!normHtml.includes(oldUpdateHome)) throw new Error("oldUpdateHome not found");
normHtml = normHtml.replace(oldUpdateHome, newUpdateHome);
console.log("14. updateHomeStatsUI updated with quest renderers.");

// 15. UPDATE normalizeUserState
const oldNormalize = `      if (state.collection && (state.collection._isAdmin === true || state.collection.isAdmin === true)) {
        state.isAdmin = true;
      }`;

const newNormalize = `      if (state.collection && (state.collection._isAdmin === true || state.collection.isAdmin === true)) {
        state.isAdmin = true;
      }
      if (state.collection && state.collection._quests && !state.quests) {
        state.quests = state.collection._quests;
      }
      if (typeof ensureUserStateQuests === 'function') {
        ensureUserStateQuests();
      }`;

if (!normHtml.includes(oldNormalize)) throw new Error("oldNormalize not found");
normHtml = normHtml.replace(oldNormalize, newNormalize);
console.log("15. normalizeUserState updated with quest initialization.");

// 16. UPDATE saveCloudState
const oldSaveCloud = `      const savePayload = {
        gold: userState.gold,
        decks: userState.decks,
        collection: userState.collection,
        activeDeckName: userState.activeDeckName,
        unlockedCommanders: userState.unlockedCommanders,
        matchesPlayed: userState.matchesPlayed || 0,
        matchesWon: userState.matchesWon || 0,
        matchesLost: userState.matchesLost || 0,
        matchHistory: userState.matchHistory || [],
        _savedAt: new Date().toISOString()
      };`;

const newSaveCloud = `      if (userState.quests) {
        userState.collection._quests = userState.quests;
      }
      const savePayload = {
        gold: userState.gold,
        decks: userState.decks,
        collection: userState.collection,
        activeDeckName: userState.activeDeckName,
        unlockedCommanders: userState.unlockedCommanders,
        matchesPlayed: userState.matchesPlayed || 0,
        matchesWon: userState.matchesWon || 0,
        matchesLost: userState.matchesLost || 0,
        matchHistory: userState.matchHistory || [],
        quests: userState.quests || null,
        _savedAt: new Date().toISOString()
      };`;

if (!normHtml.includes(oldSaveCloud)) throw new Error("oldSaveCloud not found");
normHtml = normHtml.replace(oldSaveCloud, newSaveCloud);

const oldSupabaseSave = `              _matchStats: {
                matchesPlayed: userState.matchesPlayed || 0,
                matchesWon: userState.matchesWon || 0,
                matchesLost: userState.matchesLost || 0,
                matchHistory: userState.matchHistory || []
              }
            },`;

const newSupabaseSave = `              _matchStats: {
                matchesPlayed: userState.matchesPlayed || 0,
                matchesWon: userState.matchesWon || 0,
                matchesLost: userState.matchesLost || 0,
                matchHistory: userState.matchHistory || []
              },
              _quests: userState.quests || null
            },`;

if (!normHtml.includes(oldSupabaseSave)) throw new Error("oldSupabaseSave not found");
normHtml = normHtml.replace(oldSupabaseSave, newSupabaseSave);
console.log("16. saveCloudState updated to persist quests in local and Supabase profiles.");

// Convert back to original CRLF
const finalOutput = isCrlf ? normHtml.replace(/\n/g, '\r\n') : normHtml;

fs.writeFileSync(indexPath, finalOutput, 'utf8');
fs.writeFileSync(crownfallPath, finalOutput, 'utf8');

console.log("SUCCESS: index.html and crownfall.html updated with Quests Engine & 250 Gold Pack cost!");
