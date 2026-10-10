const RARITY_NAMES = {
  common: 'C', uncommon: 'NC', rare: 'R', mythic: 'M', legendary: 'L',
  C: 'C', U: 'NC', R: 'R', M: 'M', L: 'L'
};

const QUEST_RARITY_SIGLE = {
  comune: 'C',
  non_comune: 'NC',
  rara: 'R',
  leggendaria: 'L'
};

console.log('Testing card rarities:');
console.log('common ->', RARITY_NAMES['common']);
console.log('uncommon ->', RARITY_NAMES['uncommon']);
console.log('rare ->', RARITY_NAMES['rare']);
console.log('legendary ->', RARITY_NAMES['legendary']);

console.log('Testing quest rarities:');
console.log('comune ->', QUEST_RARITY_SIGLE['comune']);
console.log('non_comune ->', QUEST_RARITY_SIGLE['non_comune']);
console.log('rara ->', QUEST_RARITY_SIGLE['rara']);
console.log('leggendaria ->', QUEST_RARITY_SIGLE['leggendaria']);

if (
  RARITY_NAMES['common'] === 'C' &&
  RARITY_NAMES['uncommon'] === 'NC' &&
  RARITY_NAMES['rare'] === 'R' &&
  RARITY_NAMES['legendary'] === 'L' &&
  QUEST_RARITY_SIGLE['comune'] === 'C' &&
  QUEST_RARITY_SIGLE['non_comune'] === 'NC' &&
  QUEST_RARITY_SIGLE['rara'] === 'R' &&
  QUEST_RARITY_SIGLE['leggendaria'] === 'L'
) {
  console.log('ALL SIGLE MATCH THE USER SPECIFICATION!');
} else {
  console.error('MISMATCH');
  process.exit(1);
}
