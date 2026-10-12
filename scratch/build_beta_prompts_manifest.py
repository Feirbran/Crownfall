import json
import re
import unicodedata

def slugify(text):
    text = unicodedata.normalize('NFKD', text).encode('ascii', 'ignore').decode('utf-8')
    text = re.sub(r'[^\w\s-]', '', text).strip().lower()
    return re.sub(r'[-\s]+', '_', text)

with open('cards_beta.js', 'r', encoding='utf-8') as f:
    text = f.read()

cards = {}
for line in text.splitlines():
    m = re.match(r'^\s*"([^"]+)":\s*\{\s*(.*)', line)
    if m:
        name = m.group(1)
        rest = m.group(2)
        faction_m = re.search(r'faction:\s*"([^"]+)"', rest)
        type_m = re.search(r'type:\s*"([^"]+)"', rest)
        slot_m = re.search(r'slot:\s*"([^"]+)"', rest)
        rarity_m = re.search(r'rarity:\s*"([^"]+)"', rest)
        desc_m = re.search(r'desc:\s*"([^"]+)"', rest)
        flavor_m = re.search(r'flavor:\s*"([^"]+)"', rest)
        glyph_m = re.search(r'glyph:\s*"([^"]+)"', rest)
        
        cards[name] = {
            "name": name,
            "faction": faction_m.group(1) if faction_m else "Neutral",
            "type": type_m.group(1) if type_m else "unit",
            "slot": slot_m.group(1) if slot_m else "TACTIC",
            "rarity": rarity_m.group(1) if rarity_m else "C",
            "desc": desc_m.group(1) if desc_m else "",
            "flavor": flavor_m.group(1) if flavor_m else "",
            "glyph": glyph_m.group(1) if glyph_m else ""
        }

# Generatore di prompt dettagliati basati su nome, tipo, fazione e lore
def build_prompt(card):
    name = card["name"]
    faction = card["faction"]
    ctype = card["type"]
    desc = card["desc"]
    flavor = card["flavor"]
    
    # Keyword mapping per elementi visivi chiave
    keywords = {
        # Ferro
        "granito": "ancient carved granite stone architecture",
        "ossidiana": "black volcanic obsidian stone with sharp reflective facets",
        "arpioni": "heavy iron barbed harpoons and iron winch chains",
        "piastre": "thick riveted iron armor plating and steel reinforcements",
        "redotta": "fortified bastion stone redoubt with war banners",
        "picconiere": "rugged trench warrior soldier with heavy mining war-pick",
        "magma": "dripping glowing molten rock and volcanic heat cracks",
        "scudiero": "disciplined heavy infantry squire carrying a massive tower shield",
        "geniere": "combat engineer sapper with siege charges and trench tools",
        "balestriere": "veteran crossbowman aiming heavy steel arbalest crossbow",
        "sentinella": "armored stalwart sentry guard holding iron barricade line",
        "spezzatore": "armored knight crusader breaking enemy shield line",
        "picchiere": "veteran pikeman with long steel-tipped halberd spear",
        "martellatore": "giant brute warrior swinging two-handed heavy war hammer",
        "custode": "ancient armored guardian warden of broken chasms",
        "veterano": "battle-scarred grim soldier in battered black iron armor",
        "alabardiere": "stoic heavy halberdier in gothic full plate armor",
        "golia": "colossal monolithic stone colossus titan looming over castle ruins",
        "ariete": "massive iron-headed cataclysmic siege ram battering castle gates",
        "balista": "enormous fortification siege ballista launching spiked bolts",
        "carro": "ironclad siege war wagon rolling through trench mud",
        "mastodonte": "armored ironclad war mastodon behemoth with siege towers",
        
        # Ceneri
        "spettro": "ethereal shadowy wraith with glowing purple soul eyes and tattered shroud",
        "cenere": "swirling black ash clouds and cursed burning cinders",
        "ossa": "dark ritual bone altar decorated with ancient skulls",
        "sangue": "crimson occult blood runes and dark sacrificial circle",
        "necromante": "grim dark necromancer in midnight robes channeling dark sorcery",
        "abominio": "grotesque stitched necrotic abomination beast bursting from grave",
        "cripta": "ancient underground gothic tomb crypt with stone sarcophagi",
        "miasma": "toxic greenish-violet necrotic mist enveloping desolate graveyard",
        
        # Forgia
        "forgia": "raging dwarf-master volcanic forge with rivers of liquid bronze",
        "fiamma": "roaring primordial crimson flames illuminating dark caverns",
        "drago": "drake beast breathing scorching hellfire across battlefield",
        "incudine": "colossal obsidian anvil struck by volcanic hammer with flying sparks",
        "colosso": "burning metal colossus automaton glowing with internal furnace heat",
        "furia": "berserker warrior with dual flaming blades charging through sparks",
        
        # Marea
        "abisso": "dark oceanic abyss with swirling turquoise whirlpool and sea leviathans",
        "marea": "crashing tempestuous ocean waves breaking against dark jagged reef rocks",
        "sirena": "eerie abyssal siren priestess with luminous aquatic coral halo",
        "kraken": "giant primordial tentacled kraken rising from storm-tossed ocean",
        "tempesta": "raging sea storm with jagged blue lightning striking the waves",
        "profondo": "bioluminescent deep-sea monstrosity with glowing tendrils",
        
        # Silenzio
        "silenzio": "pristine white marble sanctuary bathed in cold celestial moonlight",
        "inquisitore": "blindfolded high inquisitor in silver plate armor holding executioner blade",
        "specchio": "floating enchanted silver mirror reflecting cosmic star nebulas",
        "arcano": "sacred platinum cathedral altar inscribed with glowing golden scripture",
        "giudice": "stern celestial judge wrapped in pristine robes wielding crystal scales",
        
        # Generici
        "altare": "monumental sacred stone altar radiating eldritch power",
        "monolito": "towering mysterious primordial monolith obelisk with glowing runes",
        "muro": "impenetrabile defensive stone wall rampart",
        "torre": "towering gothic defense fortress tower piercing gloomy clouds",
        "faglia": "deep tectonic chasm crack splitting the earth with inner glow"
    }

    faction_themes = {
        "Ferro": "dark fantasy iron and black obsidian fortress, grim trenches, heavy steel, grey stormy skies, dark fantasy battlefield",
        "Ceneri": "dark gothic graveyard, swirling black ash and violet necrotic mists, cursed tombs, grimdark necromancy",
        "Forgia": "volcanic subterranean forge, flowing liquid molten bronze, raining sparks, intense crimson and golden firelight",
        "Marea": "stormy deep ocean sea, bioluminescent turquoise energy, dark tidal abyssal depths, sea spray and lightning",
        "Silenzio": "sacred lunar marble cathedral, celestial platinum and pure silver light, cold ethereal radiance, solemn divine order",
        "Neutral": "ancient ruined chessboard plains of Veridia, shattered stone obelisks, twilight cosmic sky with gold and purple nebulae"
    }

    env = faction_themes.get(faction, faction_themes["Neutral"])
    
    # Rilevamento elementi visivi nel nome o descrizione
    matched_elements = []
    lname = name.lower()
    ldesc = desc.lower()
    
    for k, v in keywords.items():
        if k in lname or k in ldesc:
            matched_elements.append(v)
            if len(matched_elements) >= 3:
                break
                
    if not matched_elements:
        if ctype == "unit":
            matched_elements.append(f"grimdark warrior miniature of {name}")
        elif ctype == "altar":
            matched_elements.append(f"sacred tactical monolith monument altar of {name}")
        elif ctype == "spell":
            matched_elements.append(f"powerful eldritch spell manifestation of {name}")
        else:
            matched_elements.append(f"magical reaction tactical shield of {name}")

    subject = ", ".join(matched_elements)
    
    prompt = (
        f"masterwork dark fantasy oil painting of {name}, {subject}, "
        f"{env}, dramatic atmospheric volumetric cinematic lighting, "
        f"hyperdetailed, grimdark fantasy art, epic composition, highly detailed masterpiece"
    )
    return prompt

manifest = {}
for name, c in cards.items():
    slug = slugify(name)
    fname = f"beta_{slug}.jpg"
    p = build_prompt(c)
    manifest[name] = {
        "card_name": name,
        "filename": fname,
        "faction": c["faction"],
        "type": c["type"],
        "slot": c["slot"],
        "rarity": c["rarity"],
        "desc": c["desc"],
        "flavor": c["flavor"],
        "prompt": p
    }

with open("scratch/beta_prompts_manifest.json", "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2, ensure_ascii=False)

print(f"Generated manifest with {len(manifest)} cards saved to scratch/beta_prompts_manifest.json")
# Esempio
sample_key = list(manifest.keys())[0]
print(f"Sample '{sample_key}':")
print(json.dumps(manifest[sample_key], indent=2, ensure_ascii=False))
