import os

def update_file(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    # Detect newline
    crlf = "\r\n" in content
    nl = "\r\n" if crlf else "\n"

    # 1. CSS
    css_target = (
        f"    .cf-relic-art-bevel, .mtg-art-inner-bevel {{{nl}"
        f"      position: absolute;{nl}"
        f"      inset: 0;{nl}"
        f"      box-shadow: inset 0 0 12px rgba(0,0,0,0.9), inset 0 0 0 1px rgba(255,255,255,0.08);{nl}"
        f"      pointer-events: none;{nl}"
        f"      z-index: 2;{nl}"
        f"    }}"
    )

    css_addition = (
        f"{nl}"
        f"    /* Alpha Art Placeholder Watermark & Badge */{nl}"
        f"    .cf-art-placeholder-watermark {{{nl}"
        f"      position: absolute;{nl}"
        f"      top: 50%;{nl}"
        f"      left: 50%;{nl}"
        f"      transform: translate(-50%, -50%) rotate(-16deg);{nl}"
        f"      font-family: 'Cinzel', serif, sans-serif;{nl}"
        f"      font-size: 0.72rem;{nl}"
        f"      font-weight: 900;{nl}"
        f"      letter-spacing: 2.4px;{nl}"
        f"      color: rgba(255, 255, 255, 0.22);{nl}"
        f"      text-shadow: 0 0 6px rgba(0, 0, 0, 0.9), 0 1px 2px rgba(0, 0, 0, 0.95);{nl}"
        f"      pointer-events: none;{nl}"
        f"      z-index: 2;{nl}"
        f"      white-space: nowrap;{nl}"
        f"      text-transform: uppercase;{nl}"
        f"      border-top: 1px dashed rgba(255, 255, 255, 0.22);{nl}"
        f"      border-bottom: 1px dashed rgba(255, 255, 255, 0.22);{nl}"
        f"      padding: 1px 12px;{nl}"
        f"      user-select: none;{nl}"
        f"    }}{nl}"
        f"    .cf-art-placeholder-badge {{{nl}"
        f"      position: absolute;{nl}"
        f"      bottom: 4px;{nl}"
        f"      right: 5px;{nl}"
        f"      background: rgba(14, 18, 28, 0.86);{nl}"
        f"      backdrop-filter: blur(4px);{nl}"
        f"      -webkit-backdrop-filter: blur(4px);{nl}"
        f"      color: #ffbe76;{nl}"
        f"      border: 1px solid rgba(255, 190, 118, 0.45);{nl}"
        f"      font-family: 'Cinzel', serif, sans-serif;{nl}"
        f"      font-size: 0.48rem;{nl}"
        f"      font-weight: 800;{nl}"
        f"      letter-spacing: 0.6px;{nl}"
        f"      padding: 1px 5px;{nl}"
        f"      border-radius: 3px;{nl}"
        f"      text-transform: uppercase;{nl}"
        f"      pointer-events: none;{nl}"
        f"      z-index: 3;{nl}"
        f"      display: flex;{nl}"
        f"      align-items: center;{nl}"
        f"      gap: 3.5px;{nl}"
        f"      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.7);{nl}"
        f"      user-select: none;{nl}"
        f"    }}{nl}"
        f"    .cf-art-placeholder-badge .ph-dot {{{nl}"
        f"      width: 4px;{nl}"
        f"      height: 4px;{nl}"
        f"      border-radius: 50%;{nl}"
        f"      background: #ff7675;{nl}"
        f"      display: inline-block;{nl}"
        f"      box-shadow: 0 0 4px #ff7675;{nl}"
        f"    }}{nl}"
        f"    .hand-thumb-ph-tag {{{nl}"
        f"      position: absolute;{nl}"
        f"      bottom: 1px;{nl}"
        f"      right: 2px;{nl}"
        f"      font-size: 0.42rem;{nl}"
        f"      background: rgba(0, 0, 0, 0.85);{nl}"
        f"      color: #ffbe76;{nl}"
        f"      padding: 0 3px;{nl}"
        f"      border-radius: 2px;{nl}"
        f"      line-height: 1.1;{nl}"
        f"      font-weight: 800;{nl}"
        f"      pointer-events: none;{nl}"
        f"      border: 0.5px solid rgba(255, 190, 118, 0.4);{nl}"
        f"    }}"
    )

    assert css_target in content, f"CSS Target not found in {file_path}"
    content = content.replace(css_target, css_target + css_addition)

    # 2. HTML in renderCardArtHtml
    art_target = (
        f"            <div class=\"cf-relic-art-bevel mtg-art-inner-bevel\"></div>{nl}"
        f"            ${{extraOverlay}}{nl}"
        f"          </div>"
    )
    art_replacement = (
        f"            <div class=\"cf-relic-art-bevel mtg-art-inner-bevel\"></div>{nl}"
        f"            <div class=\"cf-art-placeholder-watermark\">PLACEHOLDER</div>{nl}"
        f"            <div class=\"cf-art-placeholder-badge\"><span class=\"ph-dot\"></span>ALPHA PLACEHOLDER</div>{nl}"
        f"            ${{extraOverlay}}{nl}"
        f"          </div>"
    )
    assert art_target in content, f"Art Target not found in {file_path}"
    content = content.replace(art_target, art_replacement)

    # 3. Hand thumbnail
    hand_target = (
        f"        const artThumbHtml = artUrl{nl}"
        f"          ? `<div class=\"hand-card-art-thumb\"><img src=\"${{artUrl}}\" alt=\"\" loading=\"lazy\" /></div>`"
    )
    hand_replacement = (
        f"        const artThumbHtml = artUrl{nl}"
        f"          ? `<div class=\"hand-card-art-thumb\" style=\"position:relative;\"><img src=\"${{artUrl}}\" alt=\"\" loading=\"lazy\" /><span class=\"hand-thumb-ph-tag\">PH</span></div>`"
    )
    assert hand_target in content, f"Hand Target not found in {file_path}"
    content = content.replace(hand_target, hand_replacement)

    with open(file_path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Successfully updated {file_path}")

if __name__ == "__main__":
    update_file("index.html")
    update_file("crownfall.html")
    print("All files updated successfully!")
