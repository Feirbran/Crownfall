// Unit test for Admin Account Access Control & History Inspection
const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
const jsCode = html.substring(scriptStart + '<script>'.length, scriptEnd);

const domMock = {
  document: {
    querySelector: () => ({
      classList: { add: () => {}, remove: () => {}, contains: () => false },
      style: {},
      appendChild: () => {},
      innerHTML: '',
      textContent: '',
      dataset: {}
    }),
    querySelectorAll: () => [],
    getElementById: (id) => ({
      style: {},
      innerHTML: '',
      textContent: '',
      dataset: {},
      appendChild: () => {},
      value: '',
      classList: { add: () => {}, remove: () => {}, contains: () => false }
    }),
    createElement: () => ({
      classList: { add: () => {}, remove: () => {}, contains: () => false },
      appendChild: () => {},
      innerHTML: '',
      textContent: '',
      style: {},
      dataset: {}
    })
  },
  window: { addEventListener: () => {}, location: { hash: '' } },
  location: { hash: '' },
  addEventListener: () => {},
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  localStorage: {
    _data: {},
    getItem(k) { return this._data[k] || null; },
    setItem(k, v) { this._data[k] = String(v); },
    removeItem(k) { delete this._data[k]; },
    key(i) { return Object.keys(this._data)[i] || null; },
    get length() { return Object.keys(this._data).length; }
  },
  setTimeout: (fn) => fn(),
  console: console
};
domMock.window = domMock;
domMock.global = domMock;

const context = vm.createContext(domMock);

let codeA = fs.readFileSync('cards_alpha.js', 'utf8').replace('const CARDS_ALPHA =', 'var CARDS_ALPHA =');
let codeB = fs.readFileSync('cards_beta.js', 'utf8').replace('const CARDS_BETA =', 'var CARDS_BETA =');
vm.runInContext(codeA, context);
vm.runInContext(codeB, context);
vm.runInContext(jsCode, context);

console.log('--- TESTING ADMIN SYSTEM & ACCESS CONTROL ---');

const results = vm.runInContext(`
  (() => {
    // 1. Regular user test:
    currentUser = { id: 'usr_normal', email: 'player@example.com', username: 'NormalPlayer' };
    localStorage.removeItem('crownfall_admin_auth');
    localStorage.removeItem('crownfall_admin_roles_map');
    const isNormalAdmin = isCurrentAccountAdmin();

    // 2. Admin user test by email / username (Super Admin):
    currentUser = { id: 'usr_admin', email: 'federiconavarra93@gmail.com', username: 'Feirbran' };
    const isAdminByRole = isCurrentAccountAdmin();

    // 3. Admin user test by passcode:
    currentUser = { id: 'usr_normal', email: 'player@example.com', username: 'NormalPlayer' };
    localStorage.setItem('crownfall_admin_auth', 'true');
    const isAdminByPasscode = isCurrentAccountAdmin();

    // 4. Test multi-user loading in Admin dashboard:
    adminUsersMap.clear();
    userState = {
      gold: 500,
      matchesPlayed: 10,
      matchesWon: 8,
      matchesLost: 2,
      matchHistory: [
        { id: 'm1', isWinner: true, turnCount: 3, actionsPerTurn: [2, 2, 1], cardsPlayed: { totalCount: 2, summary: { 'Fante': 2 } }, logs: ['log1'] }
      ]
    };

    // Simulate another player in local storage
    localStorage.setItem('crownfall_user_state_usr_opponent', JSON.stringify({
      gold: 150,
      matchesPlayed: 5,
      matchesWon: 2,
      matchesLost: 3,
      matchHistory: [
        { id: 'm2', isWinner: false, turnCount: 4, actionsPerTurn: [2, 1, 2, 2], cardsPlayed: { totalCount: 1, summary: { 'Balestriere': 1 } }, logs: ['opp_log1', 'opp_log2'] }
      ]
    }));

    loadAllUsersForAdmin();

    const loadedUsersCount = adminUsersMap.size;
    const hasCurrent = adminUsersMap.has('usr_normal');
    const hasOpponent = adminUsersMap.has('usr_opponent');

    // Test selection of opponent by Admin:
    onAdminSelectUser('usr_opponent');
    const inspected = adminUsersMap.get('usr_opponent');

    // 5. Test Granting and Revoking Admin Role to other users:
    const initialOpponentAdmin = inspected.isAdmin; // should be false
    toggleUserAdminRole('usr_opponent');
    const opponentAfterPromote = adminUsersMap.get('usr_opponent').isAdmin; // should be true

    // Check that opponent is now recognized as admin
    const opponentAsCurrent = { id: 'usr_opponent', email: 'opp@example.com', username: 'Opponent' };
    const oldUser = currentUser;
    currentUser = opponentAsCurrent;
    localStorage.removeItem('crownfall_admin_auth');
    const isOpponentRecognizedAdmin = isCurrentAccountAdmin(); // should be true
    currentUser = oldUser;

    // Now revoke
    toggleUserAdminRole('usr_opponent');
    const opponentAfterRevoke = adminUsersMap.get('usr_opponent').isAdmin; // should be false

    return {
      isNormalAdmin,
      isAdminByRole,
      isAdminByPasscode,
      loadedUsersCount,
      hasCurrent,
      hasOpponent,
      inspectedMatches: inspected?.matchesPlayed,
      inspectedWon: inspected?.matchesWon,
      initialOpponentAdmin,
      opponentAfterPromote,
      isOpponentRecognizedAdmin,
      opponentAfterRevoke
    };
  })()
`, context);

console.log('isNormalAdmin:', results.isNormalAdmin, '(expected false)');
console.log('isAdminByRole (Feirbran / federiconavarra93@gmail.com):', results.isAdminByRole, '(expected true)');
console.log('isAdminByPasscode:', results.isAdminByPasscode, '(expected true)');
console.log('loadedUsersCount:', results.loadedUsersCount, '(expected >= 2)');
console.log('hasCurrent:', results.hasCurrent, '(expected true)');
console.log('hasOpponent:', results.hasOpponent, '(expected true)');
console.log('inspectedMatches:', results.inspectedMatches, '(expected 5)');
console.log('inspectedWon:', results.inspectedWon, '(expected 2)');
console.log('initialOpponentAdmin:', results.initialOpponentAdmin, '(expected false)');
console.log('opponentAfterPromote:', results.opponentAfterPromote, '(expected true)');
console.log('isOpponentRecognizedAdmin:', results.isOpponentRecognizedAdmin, '(expected true)');
console.log('opponentAfterRevoke:', results.opponentAfterRevoke, '(expected false)');

if (
  results.isNormalAdmin === false &&
  results.isAdminByRole === true &&
  results.isAdminByPasscode === true &&
  results.loadedUsersCount >= 2 &&
  results.hasCurrent === true &&
  results.hasOpponent === true &&
  results.inspectedMatches === 5 &&
  results.inspectedWon === 2 &&
  results.initialOpponentAdmin === false &&
  results.opponentAfterPromote === true &&
  results.isOpponentRecognizedAdmin === true &&
  results.opponentAfterRevoke === false
) {
  console.log('🎉 ALL ADMIN SYSTEM ACCESS, PROMOTION & INSPECTION CHECKS PASSED 100%!');
} else {
  console.error('❌ ADMIN SYSTEM TEST FAILED!');
  process.exit(1);
}
