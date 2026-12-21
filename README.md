[![make.fun bounty](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/yongkangz531-hash/sunfall-tomb-escape/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/yongkangz531-hash/sunfall-tomb-escape/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600)

# ☀ SUNFALL TOMB — spin the giant sun-disc before the sand buries you alive: 6 chambers, 18 chained puzzles, 2 endings

You wake inside a sealed sun-tomb. Sand is already pouring through the cracked dome, the bronze door has **3 locks**, and the only way out is through **6 chambers** — Sun Gate, Scarab Vault, Flooded Cistern, Mirror Observatory, Ember Forge, Eclipse Sanctum — each with its own visible, animated danger: rising sand, waking stone beetles, rising water, fading starlight, rising magma, and a total eclipse.

## What's inside

- **6 single-frame chambers**, each built around one huge readable prop: a giant sun-disc, an emerald scarab keypad door, a turning waterwheel, a planet dial, a beating forge heart, an eclipse dial.
- **18 chained puzzles** (clue → tool → unlock): brass scarab → crank → torch → keypad code **724** (carved in plain sight in Chamber 1) → ankh key → valve → gear → waterwheel → lens-key → mirrors → planet dial **314** → ember → bellows → sun key + moon key → eclipse dial **731**.
- **Keypad and dial locks**, an **inventory** of 17 found items, an auto-recording **clue journal**, and a **chamber map / progress wall** (18 puzzle pips always on screen).
- **12:00 countdown, score, 1–3 stars, hint system (−150 points)**, pause/restart, localStorage save, WebAudio synth sound effects (no audio files).
- **2 endings**: escape into daylight, or the secret Dawn Keeper ending if you carry the gem, prism and dawn seal out fast (3:00+ left, at most 2 hints).
- Fully offline: plain HTML/CSS/JS, canvas-rendered, no network, no CDN, no build step.

## How to play

The game starts **in Chamber 1, already in danger** — no menu. The red objective banner always names your exact next action; the correct hotspot pulses red/white. Your first click (the glowing sun-disc) immediately pays off: sand slows, a brass scarab drops into your inventory, and a clue lands in your journal. Codes are hidden in plain sight — check the carved numbers and the star map before brute-forcing a dial.

## Controls

- **Mouse / touch**: click labelled hotspots, inventory, and panel buttons.
- **M** chamber map · **J** clue journal · **H** hint (−150) · **P / Space** pause · **1–6** walk to an unlocked chamber · **Esc** close panel.

## Run it

Open `game/index.html` in any browser, or serve the folder statically. Screenshot states used for the entry images are real game states: `game/index.html?shot=cover|map|inventory|puzzle`.

Source layout: `game/src/rooms.js` (6 chambers), `puzzles.js` (18-step chain + hints), `inventory.js`, `clue-journal.js` (journal + map), `endings.js`, `audio.js` (WebAudio synth), `render.js` (canvas scenes), `main.js` (state machine, timer, panels, save).
