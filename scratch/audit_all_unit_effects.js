const fs = require('fs');

const audit = JSON.parse(fs.readFileSync('scratch/all_cards_audit.json', 'utf8'));
const units = audit.filter(c => c.type === 'unit');

const html = fs.readFileSync('index.html', 'utf8');
const battleEngineCode = html.substring(html.indexOf('function executeMoveAction'));

console.log(`Auditing total ${units.length} units in Crownfall...`);

const report = {
  activeAbility1Az: [], // [1⚡] or [1 Azione]
  onAttack: [],
  onDeath: [],
  onTurnStartOrEnd: [],
  onMove: [],
  aurasAndPassives: [],
  implementedInCode: [],
  missingInCode: []
};

units.forEach(c => {
  const name = c.name;
  const desc = (c.desc || '');
  const lowerDesc = desc.toLowerCase();

  const info = { name, faction: c.faction, cost: c.cost, desc };

  // Check categories
  if (desc.includes('[1') || desc.includes('1 Azione') || desc.includes('[1⚡]')) {
    report.activeAbility1Az.push(info);
  }
  if (lowerDesc.includes('quando attacca') || lowerDesc.includes('colpendo') || lowerDesc.includes('colpita') || lowerDesc.includes('sfondamento') || lowerDesc.includes('flanking') || lowerDesc.includes('aggiramento') || lowerDesc.includes('gittata') || lowerDesc.includes('respinge') || lowerDesc.includes('spinge') || lowerDesc.includes('spazza') || lowerDesc.includes('fuoco liquido')) {
    report.onAttack.push(info);
  }
  if (lowerDesc.includes('alla morte') || lowerDesc.includes('se distrutto') || lowerDesc.includes('quando muore') || lowerDesc.includes('se muore') || lowerDesc.includes('caduto')) {
    report.onDeath.push(info);
  }
  if (lowerDesc.includes('a inizio turno') || lowerDesc.includes('a fine turno') || lowerDesc.includes('ogni turno')) {
    report.onTurnStartOrEnd.push(info);
  }
  if (lowerDesc.includes('quando muove') || lowerDesc.includes('atterra') || lowerDesc.includes('slancio') || lowerDesc.includes('balzo')) {
    report.onMove.push(info);
  }
  if (lowerDesc.includes('aura') || lowerDesc.includes('adiacenti') || lowerDesc.includes('presidio') || lowerDesc.includes('armatura')) {
    report.aurasAndPassives.push(info);
  }

  // Check if card name is explicitly mentioned in index.html logic
  if (battleEngineCode.includes(`'${name}'`) || battleEngineCode.includes(`"${name}"`)) {
    report.implementedInCode.push(name);
  } else {
    report.missingInCode.push(info);
  }
});

console.log(`\n--- SUMMARY OF UNIT EFFECTS ---`);
console.log(`Total Units: ${units.length}`);
console.log(`Units with [1⚡] / [1 Azione] active abilities: ${report.activeAbility1Az.length}`);
console.log(`Units with On-Attack / Combat effects: ${report.onAttack.length}`);
console.log(`Units with On-Death triggers: ${report.onDeath.length}`);
console.log(`Units with Turn Start/End effects: ${report.onTurnStartOrEnd.length}`);
console.log(`Units with Move/Placement effects: ${report.onMove.length}`);
console.log(`Units with Auras / Passive protections: ${report.aurasAndPassives.length}`);
console.log(`Units with specific custom code in battle engine: ${report.implementedInCode.length}`);
console.log(`Units without explicit name check in engine: ${report.missingInCode.length}`);

fs.writeFileSync('scratch/unit_effects_audit_report.json', JSON.stringify(report, null, 2), 'utf8');
console.log(`Saved full report to scratch/unit_effects_audit_report.json`);
