const fs = require('fs');

const script = fs.readFileSync('scratch/simulate_1000_matches.js', 'utf8');
const modified = script.replace(
  'if (fatalErrors.length > 0) fatalErrorsFound++;',
  'if (fatalErrors.length > 0) { console.log("FOUND ERRORS in match:", fatalErrors); process.exit(0); }'
);

eval(modified);
