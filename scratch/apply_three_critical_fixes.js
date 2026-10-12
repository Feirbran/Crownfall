const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// 1. Rimuovere <div class="hh-tag">
const hhTagHtml = '<div class="hh-tag">⚡ SKIRMISH TATTICO DARK FANTASY</div>\r\n          ';
const hhTagHtmlLF = '<div class="hh-tag">⚡ SKIRMISH TATTICO DARK FANTASY</div>\n          ';
if (content.includes(hhTagHtml)) {
  content = content.replace(hhTagHtml, '');
  console.log('Removed hh-tag from HTML (CRLF)');
} else if (content.includes(hhTagHtmlLF)) {
  content = content.replace(hhTagHtmlLF, '');
  console.log('Removed hh-tag from HTML (LF)');
} else {
  // Try regex
  content = content.replace(/<div class="hh-tag">[\s\S]*?<\/div>\s*/g, '');
  console.log('Removed hh-tag via regex');
}

// Rimuovere heroTag da applyLanguage
const heroTagJs = `const heroTag = document.querySelector('#pane-home .hh-tag');
      if (heroTag) heroTag.textContent = isEn ? 'VERSION 4.7 • STANDARD LEAGUE' : 'VERSIONE 4.7 • LEGA STANDARD';`;
const heroTagJsCRLF = heroTagJs.replace(/\n/g, '\r\n');

if (content.includes(heroTagJs)) {
  content = content.replace(heroTagJs, '');
  console.log('Removed heroTag logic from applyLanguage (LF)');
} else if (content.includes(heroTagJsCRLF)) {
  content = content.replace(heroTagJsCRLF, '');
  console.log('Removed heroTag logic from applyLanguage (CRLF)');
}

// 2. Persistenza stato in saveCloudState
const savePayloadOld = `const savePayload = {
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

const savePayloadNew = `const savePayload = {
        gold: userState.gold,
        decks: userState.decks,
        collection: userState.collection,
        activeDeckName: userState.activeDeckName,
        unlockedCommanders: userState.unlockedCommanders,
        starterPackClaimed: Boolean(userState.starterPackClaimed || localStorage.getItem('crownfall_starter_claimed') === 'true'),
        dailyLogin: userState.dailyLogin || { streak: 1, lastClaimDate: null },
        tacticalPuzzles: userState.tacticalPuzzles || { lastSolvedDate: null },
        elo: (typeof userState.elo === 'number') ? userState.elo : 1000,
        matchesPlayed: userState.matchesPlayed || 0,
        matchesWon: userState.matchesWon || 0,
        matchesLost: userState.matchesLost || 0,
        matchHistory: userState.matchHistory || [],
        quests: userState.quests || null,
        _savedAt: new Date().toISOString()
      };`;

if (content.includes(savePayloadOld)) {
  content = content.replace(savePayloadOld, savePayloadNew);
  console.log('Updated savePayload in saveCloudState (LF)');
} else if (content.includes(savePayloadOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(savePayloadOld.replace(/\n/g, '\r\n'), savePayloadNew.replace(/\n/g, '\r\n'));
  console.log('Updated savePayload in saveCloudState (CRLF)');
}

// Aggiornare normalizeUserState
const normOld = `if (state.collection && (state.collection._isAdmin === true || state.collection.isAdmin === true)) {
        state.isAdmin = true;
      }`;
const normNew = `if (state.collection && (state.collection._isAdmin === true || state.collection.isAdmin === true)) {
        state.isAdmin = true;
      }
      state.starterPackClaimed = Boolean(state.starterPackClaimed || (state.collection && state.collection._starterPackClaimed) || localStorage.getItem('crownfall_starter_claimed') === 'true');
      state.dailyLogin = state.dailyLogin || (state.collection && state.collection._dailyLogin) || { streak: 1, lastClaimDate: null };
      state.tacticalPuzzles = state.tacticalPuzzles || (state.collection && state.collection._tacticalPuzzles) || { lastSolvedDate: null };
      state.elo = (typeof state.elo === 'number') ? state.elo : ((state.collection && typeof state.collection._elo === 'number') ? state.collection._elo : 1000);`;

if (content.includes(normOld)) {
  content = content.replace(normOld, normNew);
  console.log('Updated normalizeUserState with full persistence (LF)');
} else if (content.includes(normOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(normOld.replace(/\n/g, '\r\n'), normNew.replace(/\n/g, '\r\n'));
  console.log('Updated normalizeUserState with full persistence (CRLF)');
}

// Aggiornare checkAndShowStarterKit per non riaprire mai
const checkStarterOld = `function checkAndShowStarterKit() {
      // Controlla se l'utente non ha ancora riscattato il kit o ha il vecchio array con tutti e 10 sbloccati senza partite
      if (!userState.starterPackClaimed || (userState.unlockedCommanders && userState.unlockedCommanders.length === 10 && (!userState.matchesPlayed || userState.matchesPlayed === 0))) {
        userState.starterPackClaimed = false;
        setTimeout(() => {
          openStarterKitModal();
        }, 600);
      }
    }`;

const checkStarterNew = `function checkAndShowStarterKit() {
      if (userState.starterPackClaimed || localStorage.getItem('crownfall_starter_claimed') === 'true') {
        userState.starterPackClaimed = true;
        return;
      }
      setTimeout(() => {
        openStarterKitModal();
      }, 600);
    }`;

if (content.includes(checkStarterOld)) {
  content = content.replace(checkStarterOld, checkStarterNew);
  console.log('Updated checkAndShowStarterKit to prevent reopen (LF)');
} else if (content.includes(checkStarterOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(checkStarterOld.replace(/\n/g, '\r\n'), checkStarterNew.replace(/\n/g, '\r\n'));
  console.log('Updated checkAndShowStarterKit to prevent reopen (CRLF)');
}

// Salvare in localStorage quando si riscatta lo starter kit
const claimStarterOld = `userState.starterPackClaimed = true;
      userState.unlockedCommanders = [chosenId]; // SOLO IL COMANDANTE SCELTO!`;

const claimStarterNew = `userState.starterPackClaimed = true;
      try { localStorage.setItem('crownfall_starter_claimed', 'true'); } catch (e) {}
      userState.unlockedCommanders = [chosenId]; // SOLO IL COMANDANTE SCELTO!`;

if (content.includes(claimStarterOld)) {
  content = content.replace(claimStarterOld, claimStarterNew);
  console.log('Updated claimStarterKit localStorage flag (LF)');
} else if (content.includes(claimStarterOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(claimStarterOld.replace(/\n/g, '\r\n'), claimStarterNew.replace(/\n/g, '\r\n'));
  console.log('Updated claimStarterKit localStorage flag (CRLF)');
}

// 3. Fix TACTICAL_PUZZLES e startDailyTacticalPuzzle
const puzzleCardsOld = `hand: ['Fendente d\\'Urto', 'Picchiere di Guardia'],`;
const puzzleCardsNew = `hand: ['Carica Sfondante', 'Picchiere della Guardia'],`;

if (content.includes(puzzleCardsOld)) {
  content = content.replace(puzzleCardsOld, puzzleCardsNew);
  console.log('Updated puzzle 1 cards to valid CARDS_DB (LF)');
} else if (content.includes(puzzleCardsOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(puzzleCardsOld.replace(/\n/g, '\r\n'), puzzleCardsNew.replace(/\n/g, '\r\n'));
  console.log('Updated puzzle 1 cards to valid CARDS_DB (CRLF)');
}

const puzzle2CardsOld = `hand: ['Dardo d\\'Acqua'],`;
const puzzle2CardsNew = `hand: ['Spaccatura Terrestre'],`;

if (content.includes(puzzle2CardsOld)) {
  content = content.replace(puzzle2CardsOld, puzzle2CardsNew);
  console.log('Updated puzzle 2 cards to valid CARDS_DB (LF)');
} else if (content.includes(puzzle2CardsOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(puzzle2CardsOld.replace(/\n/g, '\r\n'), puzzle2CardsNew.replace(/\n/g, '\r\n'));
  console.log('Updated puzzle 2 cards to valid CARDS_DB (CRLF)');
}

// Aggiungere createBoard() e setup completo in startDailyTacticalPuzzle
const startPuzzleOld = `function startDailyTacticalPuzzle(pIdx = 0) {
      closeTacticalPuzzleModal();
      const pz = TACTICAL_PUZZLES[pIdx];

      showPaneDirect('battle');
      setupBattleArena('dusk');

      const p1Cmd = COMMANDERS[pz.commander] || COMMANDERS['valeria'];`;

const startPuzzleNew = `function startDailyTacticalPuzzle(pIdx = 0) {
      closeTacticalPuzzleModal();
      const pz = TACTICAL_PUZZLES[pIdx];
      if (!pz) return showToast("Enigma tattico non trovato!");

      showPaneDirect('battle');
      setupBattleArena('dusk');
      createBoard(); // FONDAMENTALE: genera i 64 quadrati della scacchiera

      const p1Cmd = COMMANDERS[pz.commander] || COMMANDERS['valeria'];`;

if (content.includes(startPuzzleOld)) {
  content = content.replace(startPuzzleOld, startPuzzleNew);
  console.log('Added createBoard() to startDailyTacticalPuzzle (LF)');
} else if (content.includes(startPuzzleOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(startPuzzleOld.replace(/\n/g, '\r\n'), startPuzzleNew.replace(/\n/g, '\r\n'));
  console.log('Added createBoard() to startDailyTacticalPuzzle (CRLF)');
}

// Aggiungere myRole in battleState del puzzle
const pzBattleStateOld = `isGameOver: false,
        isPuzzle: true,
        puzzleId: pz.id,`;

const pzBattleStateNew = `isGameOver: false,
        isPuzzle: true,
        myRole: 'p1',
        puzzleId: pz.id,`;

if (content.includes(pzBattleStateOld)) {
  content = content.replace(pzBattleStateOld, pzBattleStateNew);
  console.log('Added myRole: p1 to puzzle battleState (LF)');
} else if (content.includes(pzBattleStateOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(pzBattleStateOld.replace(/\n/g, '\r\n'), pzBattleStateNew.replace(/\n/g, '\r\n'));
  console.log('Added myRole: p1 to puzzle battleState (CRLF)');
}

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log('Synchronized index.html and crownfall.html successfully!');
