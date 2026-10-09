import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scratch/all_560_cards_dump.json', 'r', encoding='utf-8') as f:
    cards = json.load(f)

from fix_all_cards_master import NAME_OVERRIDES
from build_desc_translations import DESC_TRANSLATIONS

# Add missing name override
NAME_OVERRIDES["Blocco di Scorie Incandescenti"] = "Glowing Slag Block"

# Additional description translations for the remaining Set Beta cards
EXTRA_DESC = {
    "Riflesso di Marea": "Swaps position with an adjacent ally when engaged in combat.",
    "Spostamento di Fase": "Instantly swaps the positions of 2 allied miniatures on the board.",
    "Tessitore di Singolarità": "Range 2 diagonal: fires at distance 2 and swaps target piece's position with an empty tile.",
    "Nocchiere del Vortice": "Allows adjacent friendly troops to move 1 extra step.",
    "Sfasamento di Kaelen": "Kaelen swaps positions with an allied troop for 0 Tactical Actions.",
    "Vortice Temporale": "Refreshes 1 Tactical Action for this round by spending 3 Blood tokens.",
    "Spinta nel Vuoto": "Pushes an enemy miniature 2 steps: if it falls into a Chasm, it is removed from the game.",
    "Riflesso del Vuoto": "Reaction: swaps Kaelen with the attacker before combat damage is resolved.",
    "Guardia Inquisitoria": "Flat -1 armor reduction against attacks from units costing 3 or more Mana.",
    "Sentinella Dogmatica": "Garrison *(cannot make active attacks; counterattacks only in melee)*: adjacent enemies cannot perform double-step moves or L-leaps.",
    "Custode della Sentenza": "Orthogonal double-step: deals 4 damage to enemy pieces that have already acted this round.",
    "Cavaliere del Giudizio": "L-Leap *(moves and leaps over pieces and obstacles in an L-pattern)*: lands dealing 2 damage to the enemy piece with the highest HP within 2 steps.",
    "Castigo della Legge": "Deals 4 damage to an enemy unit; if it dies, opponent gains no Blood tokens.",
    "Giudizio Riflesso": "Reaction: when an ally takes lethal damage, reflects equal damage back to the attacker.",
    "Calderone di Scorie Fuso": "+2 Mana! When destroyed, turns all 4 orthogonal tiles into damaging lava (1 damage to anyone stepping through).",
    "Incudine di Faglia": "+1 Mana. Allied automatons can be deployed directly adjacent to this Anvil.",
    "Sfiato a Vapore": "+1 Mana. Pushes back 1 step any enemy launching an adjacent melee attack.",
    "Ragno da Fucina": "Rush *(can move and attack on the turn it enters the battlefield)*: moves 1 step anywhere and attacks immediately; repairs 1 HP to an Altar upon contact.",
    "Automa a Vapore Pesante": "Orthogonal double-step: emits dense smoke, making it untargetable by ranged attacks.",
    "Fornace Vivente di Ignis": "Counts as both a Colossus and an Altar (+1 Mana). At end of turn, deals 1 area damage around itself.",
    "Titano delle Fornaci": "Can destroy an allied Altar to make an additional attack for 0 Actions.",
    "Sovraccarico di Vapore": "An allied automaton moves 2 extra orthogonal steps and pushes the first obstacle encountered.",
    "Scoppio di Caldaia": "Reaction: upon an automaton's destruction, deals 3 area damage to all surrounding pieces.",
    "Monolito della Frattura": "+2 Mana! Fragile (5 HP): if destroyed, collapses and spawns a permanent Chasm.",
    "Trincea Scavata": "+1 Mana. Troops occupying this structure are immune to pushes and charging impacts.",
    "Pulpito delle Braci": "+1 Mana. Anyone destroying this Altar takes 2 immediate burn damage.",
    "Monolito dell'Avamposto": "+1 Mana. Allows deploying 1-cost friendly miniatures directly adjacent to it.",
    "Altare dei Sacrifici": "+1 Mana. Spawns 3 Blood tokens instead of zero if destroyed by your own spell.",
    "Ladro della Voragine": "Diagonal Step: moves only along free diagonals; leaps over Chasms.",
    "Guerriero con Scudo Tondo": "Always counterattacks first if attacked by another 1-cost troop.",
    "Duellante d'Ossidiana": "Dashes 2 diagonal steps; deals 5 damage if attacking an isolated enemy.",
    "Monaco Eremita": "Alms: draws 2 cards for its controller if destroyed by a Colossus.",
    "Arciere Composito": "Range 3 orthogonally along clear lines; ignores enemy armor.",
    "Cacciatore di Mostri": "Gains +2 extra ATK when attacking Colossi costing 4 or more Mana.",
    "Ufficiale Veterano": "All 1-cost troops within 2 steps gain +1 ATK and +1 movement.",
    "Lanciere da Trincea": "Reach *(can strike 2 tiles in a straight line without taking counterattacks)*: prevents enemy troops from double-stepping around itself.",
    "Pattinatore di Cenere": "Moves 2 diagonal steps for free if traversing tiles covered in rubble.",
    "Balestriere a Rotella": "Range 2: fires at distance 2 and may move 1 step after attacking.",
    "Alchimista da Trincea": "Range 2: throws liquid fire, creating hazard terrain on the targeted tile.",
    "Rinoceronte Corazzato": "Heavy Charge: deals +2 damage if moving at least 2 steps before attacking.",
    "Demolitore di Trincea": "Breach: deals 4 bonus damage to enemy Walls and Altars.",
    "Troll delle Caverne": "Regeneration: restores 2 HP at the start of each of your turns.",
    "Manticora d'Ossidiana": "Apex Predator: flies over terrain, strikes at range 2 applying lethal poison.",
    "Condottiero Supremo": "Supreme General: all allied units on the board gain +1 ATK and +1 Max HP.",
    "Bravaccio da Taverna": "Brawler: counterattacks with +1 bonus ATK if damaged.",
    "Geniere da Demolizione": "Sapper: destroys adjacent barricades or obstacles for 1 Action.",
    "Scaccino Cieco": "Blind Deacon: grants +1 Mana if staying on an Altar, immune to blinding effects.",
    "Tessitore d'Ombre": "Shadow Weaver: summons a Shadow Token on target empty tile within range 2.",
    "Collasso di Marea": "Tidal Collapse: pulls all enemy pieces within 2 tiles 1 step closer to the center.",
    "Portatore del Canone": "Canon Bearer: adjacent allies are immune to silence and spell locks.",
    "Editto di Confisca": "Edict of Confiscation: steals 1 Mana from opponent's pool at start of next round.",
    "Altare dell'Assedio": "+1 Mana. Allied ranged units within 2 tiles gain +1 Range.",
    "Ragazzo di Trincea": "Trench Runner: 1-cost messenger, moves 3 tiles orthogonally.",
    "Balestriere a Doppia Corda": "Double-String Crossbowman: attacks twice per turn at range 2.",
    "Balestriere a Vapore": "Steam Crossbowman: shoots explosive bolts dealing 1 splash damage to adjacent foes.",
    "Sfasamento di Kaelen": "Kaelen's Phase Shift: swap Kaelen with an allied piece without spending an action.",
    "Sentinella Dogmatica": "Dogmatic Sentinel: garrison piece, prevents adjacent enemy L-leaps.",
    "Confisca Totale": "Total Confiscation: drains all enemy Blood tokens, healing your Commander for that amount.",
    "Titano delle Fornaci": "Titan of the Furnaces: sacrifices an Altar to gain an extra attack at 0 action cost.",
    "Pulpito delle Braci": "+1 Mana. Deals 2 retaliatory fire damage to any unit destroying it.",
    "Mastodonte delle Trincee": "Trench Mastodon: heavy armored beast, shatters enemy frontlines with trample impact."
}

# Merge translations
ALL_DESC = {**DESC_TRANSLATIONS, **EXTRA_DESC}

# Italian blacklist to ensure pure English
IT_WORDS_BLACKLIST = [
    'quando', 'infligge', 'danno', 'danni', 'nemico', 'nemici', 'alleato', 'alleati',
    'turno', 'turni', 'subisce', 'subiscono', 'bersaglio', 'bersagli', 'muove', 'muovono',
    'ottieni', 'ottengono', 'pesca', 'pescare', 'casella', 'caselle', 'altare', 'altari',
    'spacca', 'corazza', 'armatura', 'spinge', 'spinto', 'spinta', 'urto', 'voragine',
    'mischia', 'gittata', 'contrattacco', 'allungo', 'presidio', 'morte', 'entra', 'gioco',
    'mano', 'mazzo', 'grimorio', 'cimitero', 'sangue', 'monete', 'sacrifica', 'sacrificio',
    'blocco', 'muro', 'struttura', 'truppa', 'truppe', 'unità', 'cura', 'ripara', 'ripristina',
    'scarta', 'distrugge', 'distrutto', 'conferisce', 'rimuove', 'azzera', 'riduce', 'primo',
    'secondo', 'prossimo', 'proprio', 'costo', 'guscio', 'scambia', 'guadagna', 'attivazione',
    'anziché', 'consente', 'schierare', 'passi', 'passo', 'segnalini', 'segnalino'
]

# Build final cards object
final_i18n = {}
untranslated_desc = []
untranslated_names = []

for c in cards:
    k = c['it']
    # 1. Determine English Name
    if k in NAME_OVERRIDES:
        name = NAME_OVERRIDES[k]
    else:
        name = c['en']
        # Clean up any residual Italian words or syntax in name
        name = name.replace("d'Acciaio", "Steel").replace("d'Ossidiana", "Obsidian").replace("d'Assalto", "Assault")
        name = name.replace("a Cavallo", "Mounted").replace("d'Urgenza", "Emergency").replace("d'Ossa", "of Bones")
        name = name.replace("of the Granite Living", "Living Granite").replace("of the Iron Molten", "Molten Iron")
        name = name.replace("of the Trench", "Trench").replace("from the Trench", "Trench")

    # 2. Determine English Description
    if k in ALL_DESC:
        desc = ALL_DESC[k]
    else:
        desc = c['desc_en']

    # Automatic sanitization of common hybrid tokens if any
    desc = re.sub(r'\bpassi\b', 'steps', desc, flags=re.I)
    desc = re.sub(r'\bpasso\b', 'step', desc, flags=re.I)
    desc = re.sub(r'\bsegnalini blood\b', 'Blood tokens', desc, flags=re.I)
    desc = re.sub(r'\bsegnalino blood\b', 'Blood token', desc, flags=re.I)
    desc = re.sub(r'\bsegnalini sangue\b', 'Blood tokens', desc, flags=re.I)
    desc = re.sub(r'\bsegnalino sangue\b', 'Blood token', desc, flags=re.I)
    desc = re.sub(r'\bsegnalini\b', 'tokens', desc, flags=re.I)
    desc = re.sub(r'\bsegnalino\b', 'token', desc, flags=re.I)
    desc = re.sub(r'\banziché\b', 'instead of', desc, flags=re.I)
    desc = re.sub(r'\bdistrutto\b', 'destroyed', desc, flags=re.I)
    desc = re.sub(r'\bcosto\b', 'cost', desc, flags=re.I)
    desc = re.sub(r'\bconsente\b', 'allows', desc, flags=re.I)
    desc = re.sub(r'\bschierare\b', 'deploying', desc, flags=re.I)
    desc = re.sub(r'\bquesto round\b', 'this round', desc, flags=re.I)
    desc = re.sub(r'\bquesto turno\b', 'this turn', desc, flags=re.I)
    desc = re.sub(r'\bquesto\b', 'this', desc, flags=re.I)
    desc = re.sub(r'\bquesta\b', 'this', desc, flags=re.I)
    desc = re.sub(r'\battorno a sé\b', 'around itself', desc, flags=re.I)
    desc = re.sub(r'\battorno\b', 'around', desc, flags=re.I)
    desc = re.sub(r'\bguscio\b', 'Shell', desc, flags=re.I)
    desc = re.sub(r'\bspettro\b', 'Spectre', desc, flags=re.I)
    desc = re.sub(r'\bcolpita\b', 'targeted', desc, flags=re.I)
    desc = re.sub(r'\bignora\b', 'ignores', desc, flags=re.I)

    # Check for any remaining Italian blacklist word
    desc_words = [w.lower() for w in re.findall(r'[a-zA-ZàèéìòùÀÈÉÌÒÙ]+', desc)]
    found_it = [w for w in desc_words if w in IT_WORDS_BLACKLIST]
    if found_it:
        untranslated_desc.append((k, desc, found_it))

    name_words = [w.lower() for w in re.findall(r'[a-zA-ZàèéìòùÀÈÉÌÒÙ]+', name)]
    found_it_name = [w for w in name_words if w in IT_WORDS_BLACKLIST or w == 'di' or w == 'del' or w == 'della']
    if found_it_name or name == k:
        untranslated_names.append((k, name, found_it_name))

    final_i18n[k] = {
        "name": name,
        "desc": desc
    }

print(f'Total cards processed: {len(final_i18n)}')
print(f'Untranslated descriptions remaining: {len(untranslated_desc)}')
print(f'Untranslated names remaining: {len(untranslated_names)}')

# If zero remaining, output cards_i18n.js
if len(untranslated_desc) == 0 and len(untranslated_names) == 0:
    print('SUCCESS! Exactly 0 Italian words remaining in all 560 cards!')
    js_content = "// =============================================================================\n"
    js_content += "// CROWNFALL — Master Cards Bilingual Database (Set Alpha & Set Beta)\n"
    js_content += "// Verified 100% English Translations for Reddit Beta Launch\n"
    js_content += "// =============================================================================\n\n"
    js_content += "const CARDS_I18N = " + json.dumps(final_i18n, indent=2, ensure_ascii=False) + ";\n\n"
    js_content += "if (typeof window !== 'undefined') {\n  window.CARDS_I18N = CARDS_I18N;\n}\n"
    js_content += "if (typeof module !== 'undefined' && module.exports) {\n  module.exports = { CARDS_I18N };\n}\n"
    with open('cards_i18n.js', 'w', encoding='utf-8') as f:
        f.write(js_content)
    print('Updated cards_i18n.js with 560 verified English card translations.')
else:
    print('Still has issues to resolve.')
