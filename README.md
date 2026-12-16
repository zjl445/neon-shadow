# NEON SHADOW — Stealth Game

![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)
![rank](https://make.fun/badge/best-stealth-game-20261216-1200/zjl445/neon-shadow/rank.svg)
![reward](https://make.fun/badge/best-stealth-game-20261216-1200/zjl445/neon-shadow/reward.svg)

Entry for [make.fun — Make the best stealth game](https://make.fun/bounty/best-stealth-game-20261216-1200).

A complete, original top-down stealth game in a **single self-contained
`game/index.html`** (inline CSS/JS, zero external assets — no images, fonts,
libraries, or network requests). Bright, colorful vaults; guards with raycast
vision cones; cover, cameras, lasers, gadgets, and an exit to reach unseen.

**To play:** open `game/index.html` in any modern desktop browser. No server,
build step, or install needed — it plays fully offline from its own file.

## The job

Five guarded vaults with locked doors and gadgets. In each one: grab the
glowing **cash pile 💰** (plus optional **+150 bonus cash** piles), then reach
the **EXIT** door. Getting spotted (detection meter fills) or grabbed by a
guard restarts the level. Clear all five vaults for the win screen.

## Controls

| Input | Action |
|---|---|
| **WASD / Arrow keys** | Move |
| **Shift** (hold) | Run — fast, but a big red noise ring gives you away |
| **C** | Toggle sneak / crouch — slow, nearly silent, guards see you from less far |
| **Q** | Throw a decoy 🔊 — guards investigate the noise (start with 1, pickups +2) |
| **P / Esc** | Pause |
| **R** | Restart level |
| **M** | Minimap on/off |
| **Enter** | Start / next level |
| **Touch** | Drag on the canvas for a virtual joystick; SNEAK / RUN / DECOY / PAUSE buttons appear on touch devices |

## How the stealth works

- **Vision cones** are raycast against the walls, so cones visibly stop at
  corners — if the bright cone doesn't touch you, the guard can't see you.
- **Detection meter** (top HUD) fills faster the closer you are, slower when
  sneaking, faster when running. At ~42% the guard gives chase; at 100%
  (or on contact) you're caught — so a near miss is recoverable.
- **Noise:** running broadcasts a large radius, walking a small one, sneaking
  only a tiny one. Guards who hear you investigate the spot ("?"), look
  around, then return to patrol. Sound is muffled through walls.
- **Security cameras 📷** sweep rotating blue cones (slower detection than
  guards); **laser tripwires** blink on/off — touching one spikes detection
  and draws guards, but sneaking (C) crawls safely under. **Crates** are solid
  cover that blocks sight and movement.
- **Guard AI:** patrol waypoints with scanning pauses → stare → chase →
  investigate last-known position → return to patrol.
- **Scoring:** 1000 per vault + time bonus + stealth bonus (based on your
  peak detection) − 100 per time caught. Timer runs across the whole heist.

## Levels

1. **Vault I — The Lobby:** 3 guards, 1 camera, 1 laser. Learn the ropes.
2. **Vault II — The Archives:** 4 guards, longer vision, faster patrols.
3. **Vault III — The Core:** 5 guards, longer vision, faster patrols.
4. **Vault IV — Laser Gallery:** 6 guards, horizontal maze, keycard + locked door.
5. **Vault V — The Black Vault:** 6 guards, 3 cameras, densest maze, fastest patrols.

## Gadgets (pickups, +50 pts each)

- 🔊 **Decoy** — press Q to throw; beeps for ~3s and lures nearby
  non-chasing guards to investigate. Inventory carries across levels.
- 👻 **Cloak** — 6 seconds invisible (running is still loud).
- 👢 **Speed boots** — +35% move speed for 12 seconds.
- 🛡 **Shield** — blocks one capture, then grants 1.8s of cloak to escape.
- 🗝 **Keycard** — walk up to a red-hatched locked door to open it
  (shortcut; every level is also beatable without it).
- HUD shows your inventory and active effect timers; items appear on the minimap.

## Extras

- Bright, readable art drawn entirely in code: colorful floors and walls,
  glowing vision cones, particles, noise rings, screen shake, danger
  vignette, and a live minimap (top-right).
- WebAudio sound effects (pickup, alarm, caught, win, footsteps) synthesized
  in code, starting only after your first click/keypress — no autoplay noise.
- Menu, pause, level-complete and win screens; responsive canvas that scales
  to phone or desktop.

## Originality

NEON SHADOW is an original game: its own name, vault layouts, art, sounds,
and code, written for this entry. No commercial game's names, characters,
art, music, or levels are used, and no third-party library or asset is
vendored into `game/` — everything is drawn and synthesized in code.

## Repository layout (make.fun entry)

- `main.ts` — Node 22 hand-in program: copies `game/` and `screenshots/` to
  the output directory (`/output`, or `MAKEFUN_OUTPUT_DIR` locally) and
  writes `dossier.json` with `buildDossier`.
- `vendor/makefun-game.ts` — the make.fun kit library, copied unchanged.
- `game/index.html` — the playable game (static, offline).
- `screenshots/` — 3 real renders of the game running in a browser.
- `LICENSE` — MIT.

Local check: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
(Node 22.18+; TypeScript runs as-is, nothing to install.)

## Verification

- JS extracted and checked with `node --check` (syntax OK).
- Logic unit tests run under Node against the game's exported helpers:
  angle wrap-around, line-of-sight blocked/clear cases, raycast distances,
  circle collision + wall sliding.
- Every level verified: player/cash/exit/guard waypoints not inside walls,
  guard patrol segments collision-free, and BFS reachability
  player → cash → exit on all 5 levels (also with doors locked), every item
  reachable.
- `game/index.html` contains no `http://`/`https://` references and loads
  nothing over the network.
