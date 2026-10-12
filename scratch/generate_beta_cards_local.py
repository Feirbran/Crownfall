import os
import json
import sys
import time
import torch

STATUS_FILE = "scratch/beta_generation_status.json"

def load_status():
    if os.path.exists(STATUS_FILE):
        try:
            with open(STATUS_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return {}
    return {}

def save_status(status):
    with open(STATUS_FILE, "w", encoding="utf-8") as f:
        json.dump(status, f, indent=2, ensure_ascii=False)

def main():
    print("=== Crownfall Local AI Art Generator (RTX 4060) — SET BETA (290 Carte) ===")
    if not torch.cuda.is_available():
        print("Error: CUDA not available!")
        sys.exit(1)
        
    print(f"Device: {torch.cuda.get_device_name(0)}")

    from diffusers import AutoPipelineForText2Image

    model_id = "stabilityai/sdxl-turbo"
    print(f"Loading pipeline '{model_id}' on CUDA (fp16)...")
    pipe = AutoPipelineForText2Image.from_pretrained(
        model_id,
        torch_dtype=torch.float16,
        variant="fp16"
    )
    pipe.to("cuda")
    pipe.set_progress_bar_config(disable=True)

    manifest_path = "scratch/beta_prompts_manifest.json"
    with open(manifest_path, "r", encoding="utf-8") as f:
        manifest = json.load(f)

    os.makedirs("assets/cards", exist_ok=True)
    status = load_status()

    # CLI args: [Faction] [Limit] [--force]
    target_faction = None
    limit = None
    force = False

    args = sys.argv[1:]
    for arg in args:
        lower = arg.lower()
        if lower in ["ferro", "ceneri", "forgia", "marea", "silenzio", "neutral"]:
            target_faction = arg.capitalize()
        elif lower == "--force":
            force = True
        elif arg.isdigit():
            limit = int(arg)

    cards_to_generate = []
    for card_name, data in manifest.items():
        if target_faction and data.get("faction") != target_faction:
            continue
        fname = data.get("filename")
        if not fname:
            continue
        out_path = os.path.join("assets", "cards", fname)
        if not force and status.get(fname) and os.path.exists(out_path):
            continue
        cards_to_generate.append((card_name, data))

    if limit:
        cards_to_generate = cards_to_generate[:limit]

    print(f"Target Faction: {target_faction or 'ALL'}")
    print(f"Force overwrite: {force}")
    print(f"Cards to generate in this run: {len(cards_to_generate)} / {len(manifest)} (already completed: {len(status)})")

    if not cards_to_generate:
        print("All target Beta cards are already generated!")
        return

    start_time = time.time()
    for idx, (card_name, data) in enumerate(cards_to_generate):
        fname = data["filename"]
        prompt = data.get("prompt", "")
        out_path = os.path.join("assets", "cards", fname)

        t0 = time.time()
        with torch.inference_mode():
            image = pipe(
                prompt=prompt,
                num_inference_steps=1,
                guidance_scale=0.0,
                height=512,
                width=512
            ).images[0]
            
        image.save(out_path, quality=90)
        dt = time.time() - t0
        
        status[fname] = {
            "card_name": card_name,
            "faction": data.get("faction"),
            "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
        }
        save_status(status)
        completed_count = len(status)
        print(f"[{completed_count}/290] ({idx+1}/{len(cards_to_generate)}) '{card_name}' ({data.get('faction')}) -> {fname} ({dt:.2f}s)", flush=True)

    total_time = time.time() - start_time
    avg = total_time / len(cards_to_generate)
    print(f"\nCompleted run in {total_time:.1f}s (average: {avg:.2f}s per card).")
    print(f"Total Beta cards generated: {len(status)} / {len(manifest)}")

if __name__ == "__main__":
    main()
