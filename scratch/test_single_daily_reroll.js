const CROWNFALL_QUEST_POOL = [
  { id: 'q1', title: 'Quest 1', target: 1, type: 'match_play', rewardGold: 50 },
  { id: 'q2', title: 'Quest 2', target: 2, type: 'match_win', rewardGold: 75 },
  { id: 'q3', title: 'Quest 3', target: 3, type: 'altar_deploy', rewardGold: 60 },
  { id: 'q4', title: 'Quest 4', target: 4, type: 'unit_kill', rewardGold: 80 },
  { id: 'q5', title: 'Quest 5', target: 5, type: 'spell_cast', rewardGold: 90 },
  { id: 'q6', title: 'Quest 6', target: 6, type: 'flank_attack', rewardGold: 100 }
];

let userState = {
  gold: 100,
  quests: {
    lastDailyDate: '2026-10-10',
    daily: [
      { id: 'q1', title: 'Quest 1', target: 1, progress: 0, claimed: false },
      { id: 'q2', title: 'Quest 2', target: 2, progress: 0, claimed: false },
      { id: 'q3', title: 'Quest 3', target: 3, progress: 0, claimed: false },
      { id: 'q4', title: 'Quest 4', target: 4, progress: 0, claimed: false }
    ],
    milestones: [],
    rerollsRemaining: 1
  }
};

let toasts = [];
function showToast(msg) { toasts.push(msg); }

function rerollSingleDailyQuest(questId) {
  if (!userState || !userState.quests || !Array.isArray(userState.quests.daily)) return;
  if (typeof userState.quests.rerollsRemaining !== 'number') {
    userState.quests.rerollsRemaining = 1;
  }

  if (userState.quests.rerollsRemaining <= 0) {
    return showToast("⚠️ Hai già utilizzato il tuo cambio giornaliero per oggi (1/1). Ritorna domani a mezzanotte!");
  }

  const idx = userState.quests.daily.findIndex(q => q.id === questId);
  if (idx === -1) return;

  const targetQ = userState.quests.daily[idx];
  if (targetQ.claimed || (targetQ.progress || 0) >= targetQ.target) {
    return showToast("Non puoi cambiare un'impresa già completata o riscossa.");
  }

  const currentIds = new Set(userState.quests.daily.map(q => q.id));
  const candidates = CROWNFALL_QUEST_POOL.filter(q => !currentIds.has(q.id));
  if (candidates.length === 0) return;

  const newQ = candidates[Math.floor(Math.random() * candidates.length)];
  userState.quests.daily[idx] = {
    id: newQ.id,
    title: newQ.title,
    target: newQ.target,
    progress: 0,
    claimed: false
  };

  userState.quests.rerollsRemaining = 0;
  showToast("🔄 Impresa sostituita! Cambio giornaliero utilizzato (0/1 rimanenti per oggi).");
}

console.log('Initial rerolls:', userState.quests.rerollsRemaining);
console.log('Initial quests:', userState.quests.daily.map(q => q.id));

// 1. Reroll specific quest 'q2'
rerollSingleDailyQuest('q2');
console.log('After reroll q2:');
console.log('Rerolls remaining:', userState.quests.rerollsRemaining);
console.log('Quests now:', userState.quests.daily.map(q => q.id));
console.log('Toasts:', toasts);

// 2. Attempt second reroll on 'q3'
rerollSingleDailyQuest('q3');
console.log('After attempted 2nd reroll:');
console.log('Rerolls remaining:', userState.quests.rerollsRemaining);
console.log('Quests now:', userState.quests.daily.map(q => q.id));
console.log('Last toast:', toasts[toasts.length - 1]);

// 3. New day reset:
userState.quests.lastDailyDate = '2026-10-11';
userState.quests.rerollsRemaining = 1;
console.log('Next day reset: rerolls remaining =', userState.quests.rerollsRemaining);

if (userState.quests.rerollsRemaining === 1 && toasts[1].includes('Hai già utilizzato')) {
  console.log('✅ TEST PASSED: Exactly 1 single quest swap per day enforced!');
} else {
  console.error('❌ TEST FAILED');
  process.exit(1);
}
