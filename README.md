# NEON SHADOW

[![make.fun bounty](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/zjl445/neon-shadow/rank.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/zjl445/neon-shadow/reward.svg)](https://make.fun/bounty/best-stealth-game-20261216-1200)

Entry for the make.fun bounty
[Make the best stealth game](https://make.fun/bounty/best-stealth-game-20261216-1200).

## The game

NEON SHADOW is a bright, colorful top-down stealth game in a single
self-contained HTML file. You are an orange ninja thief raiding five
emerald vaults. Slip past blue-uniform guards and their yellow vision
cones, dodge rotating security cameras and blinking red laser
tripwires, hide behind crates, steal the glowing core, grab extra
cash if you dare, and reach EXIT unseen.

### Features

- 5 hand-built levels: Vault I to Vault V - The Black Vault
- Guards with ray-clipped vision cones, patrol / investigate /
  chase AI, and ? / ! alert badges
- Rotating security cameras with blue cones that raise the alarm
- Blinking laser tripwires - sneak (C) to duck underneath
- Items: decoy noisemaker (Q), invisibility cloak, speed boots,
  one-hit shield, and a keycard for orange locked doors
- Extra cash piles, score, timer, detection meter and minimap
- Screen shake, particles, floating score text and confetti bursts
- Keyboard and touch controls (virtual joystick + buttons)
- Tiny WebAudio sound effects, zero external assets, works offline

### Controls

| Key | Action |
| --- | --- |
| WASD / Arrow keys | Move |
| Shift | Run (fast but loud) |
| C | Sneak (quiet, ducks under lasers) |
| Q | Throw decoy |
| R | Restart level |
| Enter | Start / continue |

## Run it

Open `game/index.html` in any desktop or mobile browser, or serve
the folder with any static HTTP server:

```sh
npx serve game
```

No build step and no network requests: every script, style and
sound is inside the single HTML file.

## Hand-in

`main.ts` at the repository root is the make.fun hand-in program.
It copies `game/` and `screenshots/` to `/output` (or
`$MAKEFUN_OUTPUT_DIR` outside the grader) and writes
`dossier.json` using `buildDossier` from `vendor/makefun-game.ts`,
the unchanged library copy from the competition kit.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node 22.18 or later.

## Screenshots

Real renders of the game live in `screenshots/`; the first by name
is the cover image.

## License

MIT - see [LICENSE](LICENSE).
