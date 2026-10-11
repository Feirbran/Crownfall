const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');
const isCrlf = content.includes('\r\n');
const eol = isCrlf ? '\r\n' : '\n';

function normalizeEol(str) {
  return str.replace(/\r\n/g, '\n').replace(/\n/g, eol);
}

const targetOldPool = normalizeEol(`    const COMMANDERS_POOL = {
      "Valeria": { faction: "Ferro", glyph: "🛡️", shortName: "VALERIA", hp: 39, att: 3, move: "ortho", rite: "Schianto Sismico", bloodCost: 7, desc: "Aura: Alleati e Altari adiacenti subiscono -1 danno; non scavalcabile da balzi a L. Rito (7🩸, 1⚡, max 1/turno): 2 danni ad area e respinta di 1 casella (+1 danno urto)." },
      "Garek": { faction: "Ferro", glyph: "♞", shortName: "GAREK", hp: 38, att: 3, move: "knight", rite: "Ruggito del Bastione", bloodCost: 7, desc: "Aura: Le truppe nemiche adiacenti non possono muoversi. Rito (7🩸, 1⚡, max 1/turno): Ripara 4 PV a un Altare alleato e gli conferisce 2 ATT di contrattacco." },
      "Malakor": { faction: "Ceneri", glyph: "💀", shortName: "MALAKOR", hp: 38, att: 3, move: "omni", rite: "Vincolo di Carne", bloodCost: 6, desc: "Aura: Ottiene 2 Sangue a perdita; evoca truppe adiacenti anche ai propri Altari. Rito (6🩸, 1⚡, max 1/turno): Riflette il 50% dei danni subiti sul bersaglio per 1 round." },
      "Morbida": { faction: "Ceneri", glyph: "🪱", shortName: "MORBIDA", hp: 34, att: 3, move: "diag", rite: "Masticazione", bloodCost: 7, desc: "Aura: I caduti alleati creano Cimiteri (1 danno ai nemici che transitano). Rito (7🩸, 1⚡, max 1/turno): Consuma un Cimitero per infliggere 3 danni diretti a vista." },
      "Vespera": { faction: "Marea", glyph: "🌌", shortName: "VESPERA", hp: 35, att: 2, move: "diag", rite: "Ritorno di Marea", bloodCost: 7, desc: "Aura: Trascina di 1 casella un nemico entro 3 passi a inizio turno. Rito (7🩸, 1⚡, max 1/turno): Spinge un pezzo fino a 3 caselle in linea retta (+2 danni se urta ostacoli)." },
      "Kaelen": { faction: "Marea", glyph: "🌀", shortName: "KAELEN", hp: 34, att: 2, move: "ortho2", rite: "Faglia Gravitazionale", bloodCost: 7, desc: "Aura: Respinge di 1 chi entra adiacente. Rito (7🩸, 1⚡, max 1/turno): Scambia di posizione due unità qualsiasi entro 4 passi." },
      "Aurelius": { faction: "Silenzio", glyph: "⚖️", shortName: "AURELIUS", hp: 38, att: 3, move: "ortho", rite: "Decima di Ferro", bloodCost: 8, desc: "Aura: Chi muore entro 2 caselle da lui non genera Sangue per nessuno. Rito (8🩸, 1⚡, max 1/turno): Se il nemico attacca paga 1 Mana o subisce 2 danni." },
      "Justiciar Kael": { faction: "Silenzio", glyph: "📜", shortName: "J. KAEL", hp: 36, att: 3, move: "ortho", rite: "Sigillo della Legge", bloodCost: 8, desc: "Aura: L'avversario subisce 1 danno diretto se accumula 3+ Sangue in un turno. Rito (8🩸, 1⚡, max 1/turno): Blocca abilità [1⚡] e Riti nemici per 1 turno." },
      "Vulkan": { faction: "Forgia", glyph: "🌋", shortName: "VULKAN", hp: 36, att: 4, move: "ortho", rite: "Altare Semovente", bloodCost: 7, desc: "Aura: Può sacrificare un Altare adiacente per curarsi 4 PV o dare +2/+2 a un automa. Rito (7🩸, 1⚡, max 1/turno): Anima un Altare in truppa 3/5 che attacca subito." },
      "Ignis": { faction: "Forgia", glyph: "🔥", shortName: "IGNIS", hp: 32, att: 4, move: "ortho", rite: "Eruzione di Scorie", bloodCost: 7, desc: "Aura: Guadagna permanentemente +1 ATT ogni volta che cade un Altare alleato. Rito (7🩸, 1⚡, max 1/turno): Sacrifica un Altare per infliggere 3 danni ad area ortogonale." }
    };`);

const targetNewPool = normalizeEol(`    const COMMANDERS_POOL = {
      "Valeria": { faction: "Ferro", glyph: "🛡️", shortName: "VALERIA", hp: 36, att: 3, move: "ortho", rite: "Schianto Sismico", bloodCost: 7, desc: "Aura: Alleati e Altari adiacenti subiscono -1 danno; non scavalcabile da balzi a L. Rito (7🩸, 1⚡, max 1/turno): 2 danni ad area e respinta di 1 casella (+1 danno urto)." },
      "Garek": { faction: "Ferro", glyph: "♞", shortName: "GAREK", hp: 41, att: 3, move: "knight", rite: "Ruggito del Bastione", bloodCost: 6, desc: "Aura: Le truppe nemiche adiacenti non possono muoversi. Rito (6🩸, 1⚡, max 1/turno): Ripara 4 PV a un Altare alleato e gli conferisce 2 ATT di contrattacco." },
      "Malakor": { faction: "Ceneri", glyph: "💀", shortName: "MALAKOR", hp: 39, att: 3, move: "omni", rite: "Vincolo di Carne", bloodCost: 5, desc: "Aura: Ottiene 2 Sangue a perdita; evoca truppe adiacenti anche ai propri Altari. Rito (5🩸, 1⚡, max 1/turno): Riflette il 50% dei danni subiti sul bersaglio per 1 round." },
      "Morbida": { faction: "Ceneri", glyph: "🪱", shortName: "MORBIDA", hp: 39, att: 3, move: "diag", rite: "Masticazione", bloodCost: 5, desc: "Aura: I caduti alleati creano Cimiteri (1 danno ai nemici che transitano). Rito (5🩸, 1⚡, max 1/turno): Consuma un Cimitero per infliggere 3 danni diretti a vista." },
      "Vespera": { faction: "Marea", glyph: "🌌", shortName: "VESPERA", hp: 34, att: 3, move: "diag", rite: "Ritorno di Marea", bloodCost: 7, desc: "Aura: Trascina di 1 casella un nemico entro 3 passi a inizio turno. Rito (7🩸, 1⚡, max 1/turno): Spinge un pezzo fino a 3 caselle in linea retta (+2 danni se urta ostacoli)." },
      "Kaelen": { faction: "Marea", glyph: "🌀", shortName: "KAELEN", hp: 35, att: 3, move: "ortho2", rite: "Faglia Gravitazionale", bloodCost: 6, desc: "Aura: Respinge di 1 chi entra adiacente. Rito (6🩸, 1⚡, max 1/turno): Scambia di posizione due unità qualsiasi entro 4 passi." },
      "Aurelius": { faction: "Silenzio", glyph: "⚖️", shortName: "AURELIUS", hp: 40, att: 3, move: "ortho", rite: "Decima di Ferro", bloodCost: 6, desc: "Aura: Chi muore entro 2 caselle da lui non genera Sangue per nessuno. Rito (6🩸, 1⚡, max 1/turno): Se il nemico attacca paga 1 Mana o subisce 2 danni." },
      "Justiciar Kael": { faction: "Silenzio", glyph: "📜", shortName: "J. KAEL", hp: 39, att: 3, move: "ortho", rite: "Sigillo della Legge", bloodCost: 6, desc: "Aura: L'avversario subisce 1 danno diretto se accumula 3+ Sangue in un turno. Rito (6🩸, 1⚡, max 1/turno): Blocca abilità [1⚡] e Riti nemici per 1 turno." },
      "Vulkan": { faction: "Forgia", glyph: "🌋", shortName: "VULKAN", hp: 39, att: 3, move: "ortho", rite: "Altare Semovente", bloodCost: 6, desc: "Aura: Può sacrificare un Altare adiacente per curarsi 4 PV o dare +2/+2 a un automa. Rito (6🩸, 1⚡, max 1/turno): Anima un Altare in truppa 3/5 che attacca subito." },
      "Ignis": { faction: "Forgia", glyph: "🔥", shortName: "IGNIS", hp: 33, att: 3, move: "ortho", rite: "Eruzione di Scorie", bloodCost: 8, desc: "Aura: Guadagna permanentemente +1 ATT ogni volta che cade un Altare alleato. Rito (8🩸, 1⚡, max 1/turno): Sacrifica un Altare per infliggere 3 danni ad area ortogonale." }
    };`);

if (!content.includes(targetOldPool)) {
  console.error("Target old COMMANDERS_POOL was not found!");
  process.exit(1);
}

content = content.replace(targetOldPool, targetNewPool);
fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');

console.log("SUCCESS: COMMANDERS_POOL harmonized and cloned to crownfall.html!");
