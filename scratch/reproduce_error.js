const fs = require('fs');
let simCode = fs.readFileSync('scratch/simulate_1000_matches.js', 'utf8');
simCode = simCode.replace("TOTAL_MATCHES = 1000;", "TOTAL_MATCHES = 100;");
simCode = simCode.replace("fatalErrors.push('Rite error: ' + e.message);", "console.error('RITE ERROR CAUGHT:', e.message, 'COMM:', comm.id, 'PLAYER:', role); fatalErrors.push('Rite error: ' + e.message);");

eval(simCode);
