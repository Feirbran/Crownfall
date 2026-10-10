// Test Quest Engine logic in node
const DEFAULT_QUESTS = {
  lastDailyDate: new Date().toISOString().split('T')[0],
  daily: [
    {
      id: 'daily_play_2',
      title: 'Battesimo della Spada',
      titleEn: 'Baptism of the Blade',
      desc: 'Gioca 2 partite nel Reame (vs IA o Online).',
      descEn: 'Play 2 matches in the Realm (vs AI or Online).',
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
      desc: 'Scatena 2 Riti d\'Arma Supremi in combattimento.',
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
      title: 'La Voce dell\'Araldo',
      titleEn: 'Herald\'s Voice',
      desc: 'Invia 1 Feedback o segnalazione per plasmare l\'Alpha.',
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
      desc: 'Schiera 5 Altari per canalizzare l\'Etere di Veridia.',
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
      title: 'Sfida dell\'Aether Online',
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

let userState = {
  gold: 100,
  quests: JSON.parse(JSON.stringify(DEFAULT_QUESTS))
};

function trackQuestProgress(actionType, amount = 1) {
  if (!userState.quests) return 0;
  let updatedCount = 0;
  const allQuests = [...(userState.quests.daily || []), ...(userState.quests.milestones || [])];
  allQuests.forEach(q => {
    if (q.type === actionType && !q.claimed) {
      const prev = q.progress;
      q.progress = Math.min(q.target, (q.progress || 0) + amount);
      if (q.progress !== prev) {
        updatedCount++;
        if (q.progress >= q.target) {
          console.log(`[QUEST COMPLETED] ${q.title} (${q.progress}/${q.target})`);
        }
      }
    }
  });
  return updatedCount;
}

function claimQuestReward(questId) {
  if (!userState.quests) return false;
  const allQuests = [...(userState.quests.daily || []), ...(userState.quests.milestones || [])];
  const q = allQuests.find(item => item.id === questId);
  if (!q) return false;
  if (q.claimed || q.progress < q.target) return false;

  q.claimed = true;
  userState.gold = (userState.gold || 0) + (q.rewardGold || 0);
  console.log(`[CLAIMED] ${q.title} -> +${q.rewardGold} Gold (Total: ${userState.gold})`);
  return true;
}

// Test progression
console.log('--- Initial Gold:', userState.gold);
trackQuestProgress('play_matches', 1);
trackQuestProgress('play_matches', 1);
trackQuestProgress('win_matches', 1);
trackQuestProgress('submit_feedback', 1);

console.log('--- Claiming rewards:');
claimQuestReward('daily_play_2');
claimQuestReward('daily_win_1');
claimQuestReward('daily_feedback');

console.log('--- Final Gold:', userState.gold);
if (userState.gold === 100 + 150 + 200 + 250) {
  console.log('QUEST ENGINE TEST PASSED 100%!');
} else {
  console.error('Gold mismatch!');
  process.exit(1);
}
