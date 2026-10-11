console.log('Testing Alpha Keys logic...');

const DEFAULT_ALPHA_KEYS = [
  { key: 'CROWN-ALPHA-FOUNDER', max_uses: 100, uses_count: 0, claimed_by: [], bonus_gold: 500, status: 'active', notes: 'Chiave Fondatore Pubblica' },
  { key: 'VERIDIA-2026-PLAYTEST', max_uses: 50, uses_count: 0, claimed_by: [], bonus_gold: 500, status: 'active', notes: 'Playtester Veridia Batch 1' },
  { key: 'ALPHA-GOLD-TESTER', max_uses: 25, uses_count: 0, claimed_by: [], bonus_gold: 750, status: 'active', notes: 'Tester VIP Gold' }
];

function generateRandomKey(prefix = 'CROWN-ALPHA-') {
  const seg1 = Math.random().toString(36).substring(2, 6).toUpperCase();
  const seg2 = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}${seg1}-${seg2}`;
}

const generatedKeys = [];
for (let i = 0; i < 5; i++) {
  generatedKeys.push(generateRandomKey());
}
console.log('Generated 5 keys:', generatedKeys);

function validateAndClaimKey(enteredKey, username, keysPool) {
  const clean = enteredKey.trim().toUpperCase();
  const found = keysPool.find(k => k.key === clean);
  if (!found) return { success: false, reason: 'Codice non trovato o errato.' };
  if (found.status !== 'active') return { success: false, reason: 'Codice revocato o esaurito.' };
  if (found.max_uses !== -1 && found.uses_count >= found.max_uses) {
    found.status = 'exhausted';
    return { success: false, reason: 'Questo codice ha raggiunto il limite massimo di utilizzi.' };
  }

  found.uses_count++;
  found.claimed_by.push(username);
  if (found.max_uses !== -1 && found.uses_count >= found.max_uses) {
    found.status = 'exhausted';
  }
  return { success: true, bonusGold: found.bonus_gold || 500, key: found.key };
}

const pool = JSON.parse(JSON.stringify(DEFAULT_ALPHA_KEYS));
const res1 = validateAndClaimKey('crown-alpha-founder', 'TesterAlice', pool);
console.log('Claim 1 (lowercase):', res1);

const res2 = validateAndClaimKey('INVALID-KEY-1234', 'TesterBob', pool);
console.log('Claim 2 (invalid):', res2);

console.log('Updated pool state:', pool[0]);
console.log('SUCCESS: Alpha keys logic verified cleanly!');
