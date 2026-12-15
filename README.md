# makefun-spot-diff-20261215-v1

![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)
![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zikri167/makefun-spot-diff-20261215-v1/rank.svg)
![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Zikri167/makefun-spot-diff-20261215-v1/reward.svg)

Entry for the make.fun bounty [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## Twin Harbor — Spot the Difference

Two pictures. One of them is lying. Hunt every change between the twins
across three hand-drawn procedural scenes: a dawn harbor with a lighthouse
and sailboats, a lantern-lit night market, and a leafy glasshouse.
Found changes get a numbered pink ring on both pictures, the counter
always shows how many remain, and the clock keeps the pressure on.

## How to play

- Click a change in either picture to mark it.
- Or aim the reticle with the arrow keys / WASD and press Enter or Space.
  Tab switches the reticle between the two pictures.
- H asks for a hint (pulsing ring, −50 points, 20 s cooldown).
- P pauses, M mutes, 1 / 2 / 3 jump between scenes.
- A wrong click costs 5 seconds and breaks your streak. Streaks pay
  bonus points, and leftover time banks 2 points per second.

## Run it

Serve the game folder with any static server, or use the bundled one:

    node serve.ts

then open http://localhost:8080 in a desktop browser. The game is fully
offline: no network requests, no external assets — all art is drawn in
code and all sound is WebAudio synth.

To rebuild the hand-in output (game/, screenshots/, dossier.json):

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

## Layout

- `main.ts` — hand-in program (Node 22, standard library only)
- `vendor/makefun-game.ts` — make.fun kit library, unchanged
- `game/` — the static game (index.html + src modules, one job each:
  art helpers, three scene painters, audio synth, game state/HUD)
- `screenshots/` — real renders of the game, cover first
- `serve.ts`, `shots.json` — local play and screenshot recipes
