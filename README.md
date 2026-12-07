# Warung Senja — Misteri Halaman Resep yang Hilang

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/nusacreativenetwork/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/nusacreativenetwork/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A complete original point-and-click adventure game, built for the
[best point and click game bounty](https://make.fun/c/best-point-and-click-game-20261206-2000)
on make.fun. Plain HTML5 canvas 2D, no libraries, no network — all art and
sound drawn and synthesised in code.

## The story

Halaman resep Sambal Senja milik nenek dicuri dari warung Rani, sehari sebelum
lomba masak Pasar Senja. Bantu Rani menemukannya kembali sebelum fajar:
bertanya pada Pak Darso — penjual sate yang ingat apa saja yang pernah ia
lakukan untukmu — menerangi gang belakang dengan lentera, membuka dapur tua
yang terkunci, dan berunding dengan Si Oren, kucing oranye yang menjadikan
halaman resep itu sarangnya.

## How to play

- **Klik tanah** — Rani berjalan ke sana.
- **Klik orang & benda** — Rani berjalan mendekat, lalu berinteraksi.
- **Klik benda di tas, lalu klik sesuatu** — memakai benda itu di sana.
- **Klik / Spasi** — melanjutkan dialog. **H** — nama tempat. **M** — suara.
  **1–9** — memilih benda di tas. **Esc** — menyimpan benda.

Three painted scenes (warung, gang, dapur tua), a five-step story puzzle
chain, an NPC who remembers what you did, and a real ending.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

## Layout

- `game/index.html` — the page; `game/src/main.js` — boot + loop
- `game/src/scenes.js` — the three places and their hotspots
- `game/src/dialogue.js` — the words (NPCs remember via `state.js` flags)
- `game/src/puzzles.js` — what happens when Rani acts
- `game/src/inventory.js` — the things Rani carries
- `game/src/render.js` — the painted scenes and interface
- `game/src/character.js` — Rani, Pak Darso and Si Oren, drawn in code
- `game/src/input.js` — mouse, keyboard and the answering cursor
- `game/src/audio.js` — procedural WebAudio sounds
- `game/src/shots.js` — staged states for the maker's screenshots
- `game/src/config.js` — constants and the deterministic random source
- `game/src/state.js` — the single game-state object

## License

MIT — see [LICENSE](LICENSE).
