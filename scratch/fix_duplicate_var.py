for filename in ["index.html", "crownfall.html"]:
    with open(filename, "r", encoding="utf-8") as f:
        content = f.read()

    target = "          const cardFaction = (card.faction || 'neutral').toLowerCase();\n          const fIconsGrid = { ferro: '🛡️', ceneri: '💀', forgia: '🌋', marea: '🌊', silenzio: '⚖️', neutral: '⚔️' };\n          const fNamesGrid = isEn ? { ferro: 'Iron', ceneri: 'Ashes', forgia: 'Forge', marea: 'Tide', silenzio: 'Silence', neutral: 'Neutral' } : { ferro: 'Ferro', ceneri: 'Ceneri', forgia: 'Forgia', marea: 'Marea', silenzio: 'Silenzio', neutral: 'Neutrale' };\n          const fBadgeGrid = `<span class=\"cf-card-faction-badge faction-${cardFaction}\">${fIconsGrid[cardFaction] || '⚔️'} ${fNamesGrid[cardFaction] || cardFaction}</span>`;\n          cardEl.className = `cf-relic-card mtg-card faction-${cardFaction} rarity-${r} ${isUnlocked ? '' : 'locked'}`;"
    
    replacement = "          const cardFactionLower = (card.faction || 'neutral').toLowerCase();\n          const fIconsGrid = { ferro: '🛡️', ceneri: '💀', forgia: '🌋', marea: '🌊', silenzio: '⚖️', neutral: '⚔️' };\n          const fNamesGrid = isEn ? { ferro: 'Iron', ceneri: 'Ashes', forgia: 'Forge', marea: 'Tide', silenzio: 'Silence', neutral: 'Neutral' } : { ferro: 'Ferro', ceneri: 'Ceneri', forgia: 'Forgia', marea: 'Marea', silenzio: 'Silenzio', neutral: 'Neutrale' };\n          const fBadgeGrid = `<span class=\"cf-card-faction-badge faction-${cardFactionLower}\">${fIconsGrid[cardFactionLower] || '⚔️'} ${fNamesGrid[cardFactionLower] || cardFactionLower}</span>`;\n          cardEl.className = `cf-relic-card mtg-card faction-${cardFactionLower} rarity-${r} ${isUnlocked ? '' : 'locked'}`;"

    # Also handle CRLF
    target_crlf = target.replace("\n", "\r\n")
    replacement_crlf = replacement.replace("\n", "\r\n")

    if target_crlf in content:
        content = content.replace(target_crlf, replacement_crlf)
    elif target in content:
        content = content.replace(target, replacement)
    else:
        raise ValueError(f"Target not found in {filename}")

    with open(filename, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Fixed {filename}")

print("Done fixing duplicate var!")
