# CLANKER: Step-by-Step Development Plan

**Companion to:** `CLANKER_Game_Development_Guide.md`
**Audience:** First-time game developer building a web-based game
**Status:** Draft for review

---

## 1. Honest Review of the Design Guide

The design document (`CLANKER_Game_Development_Guide.md`) is genuinely strong as a **creative vision**. It has a clear identity, a memorable protagonist, coherent systems, and well-structured branching content. As a **first-project production target**, however, it is very large. Reading it as a build spec, here is the candid assessment.

### What's great
- **Clear pillars:** modular android customization, stealth-vs-loud tactics, and a reactive faction/reputation system. These three pillars are the heart of the game and should drive every early decision.
- **Strong systemic glue:** crafting feeds equipment, equipment changes tactics, tactics change reputation, reputation changes the world. That loop is satisfying and worth protecting.
- **Content is already outlined:** factions, missions, and endings are documented, so you are not designing in a vacuum later.

### The risks (and they are big for a first game)
- **Open world + top-down RPG + 5 branching campaigns** is, realistically, a multi-year effort for an experienced team. Built solo as a first project, the full scope is not achievable in a reasonable timeframe.
- **Mirrored modular equipment with stat interactions** (energy multipliers, weight, acoustic profiles) is a deep systems-design problem. It is fun, but it needs careful data modeling.
- **Dynamic faction AI** that reacts to crossfire, witnesses, public perception, and police response is advanced AI/simulation work.
- **A persistent "permanent 0 lock" reputation rule** and the **automatic genocide trigger** create global state dependencies that are easy to get wrong and hard to test late.

### Recommendation
Do **not** try to build the whole guide at once. Build it in **vertical slices** — small, fully-playable chunks that each prove one pillar. The plan below front-loads a tiny playable prototype, then layers systems one at a time. Treat the design guide as the "north star" and this document as the "how we actually get there."

---

## 2. Technology Choice

### Recommendation: **Phaser 3** — yes, it's a good fit. ✅

Your instinct is correct. Phaser is well-suited to a 2D top-down game like CLANKER.

| Option | Verdict for CLANKER | Notes |
| :--- | :--- | :--- |
| **Phaser 3** | **Recommended** | Mature 2D engine, huge community, great docs, built-in physics (Arcade), tilemap support, runs in any browser. Ideal for top-down. |
| PixiJS | Possible, more work | A renderer, not a full game engine. You'd build physics/input/scene systems yourself. More control, more effort. |
| Godot (web export) | Strong alternative | A full editor with scenes, nodes, and a visual workflow. Exports to web. Better tooling than Phaser, but a new engine + language (GDScript) to learn. Worth a look if you prefer an editor over code. |
| Unity (WebGL) | Overkill / heavy | Powerful but heavy web builds, steeper setup, more than you need for 2D top-down on the web. |

**Decision:** Start with **Phaser 3 + TypeScript + Vite**. TypeScript catches mistakes early (very helpful for a beginner managing complex item/faction data), and Vite gives an instant dev server with hot reload.

> If at any point the lack of a visual editor frustrates you, **Godot** is the recommended pivot. But don't switch mid-slice — finish a slice first.

### Suggested toolchain
- **Language:** TypeScript
- **Bundler/dev server:** Vite
- **Engine:** Phaser 3
- **Version control:** Git (you already have a repo)
- **Editor:** VS Code
- **Art (placeholder):** simple colored rectangles first, then free top-down asset packs (e.g., Kenney.nl) before any custom art

---

## 3. Guiding Principles

1. **Playable over complete.** Every milestone ends with something you can run and click around in.
2. **Placeholder art always.** Colored boxes now. Pretty art is the *last* 20%, not the first.
3. **Data-driven design.** Items, recipes, factions, and missions live in data files (JSON/TS), not hardcoded in logic. This is the single most important technical decision for this game.
4. **One pillar at a time.** Don't start factions until movement+combat feel good. Don't start missions until factions exist.
5. **Cut scope ruthlessly.** The full guide is the dream. Ship the prototype first.

---

## 4. The Phased Roadmap

Each phase produces a runnable build. Do them in order. Don't skip ahead.

### Phase 0 — Foundations & "Hello, Clanker" (Setup)
**Goal:** A blank Phaser game running in the browser with a moving box.

- [ ] Install Node.js (LTS) and confirm `node -v` works.
- [ ] Scaffold a Vite + Phaser + TypeScript project.
- [ ] Get a single scene rendering a colored background.
- [ ] Add a player rectangle that moves with **WASD**.
- [ ] Add a camera that follows the player.
- [ ] Commit to Git.

**Done when:** You can run `npm run dev`, open the browser, and walk a box around with WASD.

---

### Phase 1 — Vertical Slice: "Walk, Shoot, Salvage" (Core Loop Prototype)
**Goal:** Prove the moment-to-moment fun. No factions, no story yet.

- [ ] Tilemap-based test level (a few rooms / streets) using Kenney top-down tiles.
- [ ] Collision with walls.
- [ ] One enemy type that chases the player (simple AI: move toward player).
- [ ] A single weapon (one Mounted Firearm): left-click to fire a projectile.
- [ ] Enemy health + death; player health + death/respawn.
- [ ] Salvageable scrap objects that drop a raw material on destruction.
- [ ] A simple on-screen HUD: health, energy, current material counts.

**Done when:** You can fight an enemy, destroy a car for scrap, and feel a basic loop. **This is your first real milestone — get feedback here.**

---

### Phase 2 — Modular Chassis & Crafting (Pillar 1)
**Goal:** The customization identity of CLANKER.

- [ ] Define the **slot framework** as data: Shoulders, Chest, Upper Arms, Forearms, Hands, Legs.
- [ ] Define **items as data** (id, slot, stats: weight, armor, noise, energy cost/multiplier, etc.).
- [ ] Implement **equip/unequip**, including the **mirrored lateral-limb rule** (equipping one side mirrors automatically).
- [ ] Implement **derived stats**: total weight → movement penalty; total noise → detection profile; energy reserves/regen from batteries/solar.
- [ ] Build the **Home Base** scene with the three terminals:
  - Recycling Matrix (salvage → raw materials)
  - 3D-Printer (materials → items, using recipe data)
  - (Central Intelligence Computer — stub for now)
- [ ] Implement a few starter recipes (Steel plates, one Mounted Firearm, Speedy Servos).
- [ ] Make at least 2 equipment choices visibly change gameplay (e.g., Speedy Servos = faster; heavy Tungsten = slower + louder).

**Done when:** You can salvage scrap, walk to Home Base, recycle it, print a part, equip it, and feel the difference.

---

### Phase 3 — Stealth, Energy & Day/Night (Pillar 2)
**Goal:** The "loud vs. quiet" tactical layer.

- [ ] **Energy system**: actions (dash, lazer, chainsaw) consume energy; solar/battery affect regen.
- [ ] **Noise/detection model**: enemies have vision/hearing; loud movement or gunfire alerts them.
- [ ] **Alert states** for enemies: idle → suspicious → alerted.
- [ ] A couple of stealth tools: **Lockpicks** (open doors quietly), **Dart Launcher** (non-lethal takedown), **Antenna** (highlight hostiles/cameras).
- [ ] **Day/Night cycle** on the 5-min loop, changing enemy/civilian density and visibility.
- [ ] **Resting at Home Base** to repair and set wake hour.

**Done when:** You can clear a small outpost two ways — loud (guns) or quiet (lockpick + darts) — and night feels different from day.

---

### Phase 4 — Factions & Reputation (Pillar 3)
**Goal:** A world that reacts to you.

- [ ] Define factions as data: Public, Police, Mafia, Ping Lords, NPNO.
- [ ] Implement the **0–100 reputation ledger** with persistent state.
- [ ] Implement reputation changes from actions (kills, thefts, completing/blocking activities).
- [ ] Implement the **permanent-0 lock** rule (carefully — write tests for this).
- [ ] Spawn faction NPCs with friendly/neutral/hostile behavior driven by reputation.
- [ ] **Central Intelligence Computer**: list and accept contracts (data-driven mission stubs).
- [ ] Implement the **Systemic Genocide Trigger** check (all meters at 0 → switch state). Stub the consequences for now.

**Done when:** Your actions visibly move reputation bars, and a faction can flip hostile based on what you did.

---

### Phase 5 — Missions & One Full Branch (Content)
**Goal:** Prove the campaign structure with ONE branch end-to-end.

- [ ] Build a **mission framework**: objectives, triggers, completion, rewards, reputation effects — all data-driven.
- [ ] Implement **Act I, Missions 1–4** (Neutral Calibration + The Crossroads).
- [ ] Pick **ONE** branch to fully build first. **Recommended: Branch C (Independent / Ghost Route)** — it's the most self-contained (focused war on NPNO, fewer cross-faction dependencies).
- [ ] Implement that branch's missions C1–C7.
- [ ] Implement its ending.

**Done when:** You can play a full path from a new save to one ending. **This is your first "complete game" milestone**, even if small.

---

### Phase 6 — Content Expansion & Polish
**Goal:** Add remaining branches and make it feel good. Only after Phase 5 ships.

- [ ] Add the other branches one at a time (A Police, B Mafia, D Pacifist), reusing the mission framework.
- [ ] Implement the Apocalypse/Genocide sequence (Branch E) via the trigger.
- [ ] Vehicles (driving, theft mini-challenge, chassis-compatibility blocking).
- [ ] Audio: SFX + music, plus the acoustic/noise feedback.
- [ ] UI polish: menus, inventory screens, save/load.
- [ ] Replace placeholder art with final art.
- [ ] Performance pass for the open world (chunked loading, culling).

**Done when:** It's the game in the guide. This phase is open-ended — expect it to be the longest.

---

## 5. Suggested Project Structure

```
clanker/
├─ docs/                      # design guide + this plan
├─ src/
│  ├─ main.ts                 # Phaser game bootstrap
│  ├─ scenes/                 # BootScene, WorldScene, HomeBaseScene, UIScene
│  ├─ entities/              # Player, Enemy, Projectile, Salvageable
│  ├─ systems/               # movement, combat, stealth, energy, reputation, crafting, daynight
│  ├─ data/                   # items.json, recipes.json, factions.json, missions/
│  └─ ui/                     # HUD, terminals, menus
├─ assets/                    # sprites, tiles, audio (placeholders first)
├─ index.html
├─ package.json
└─ tsconfig.json
```

The `data/` folder is intentionally central — CLANKER lives or dies on clean, editable data for items, recipes, factions, and missions.

---

## 6. The Single Biggest Piece of Advice

**Scope down to a vertical slice and ship Phase 1 before anything else.** Most first games fail not from bad code but from trying to build the whole vision at once and burning out. If you complete Phases 0–2, you'll already have something genuinely fun and uniquely "CLANKER," and you'll have learned enough to make smart calls on the rest.

---

## 7. Immediate Next Steps (this week)

1. Confirm the tech choice: **Phaser 3 + TypeScript + Vite** (or raise concerns).
2. Approve the **vertical-slice-first** strategy.
3. Let me scaffold **Phase 0** so you have a moving box in the browser today.
4. Decide which branch to build first in Phase 5 (recommendation: **Branch C**).

> Tell me which of these you'd like to start with, and I'll set it up.
