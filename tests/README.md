# Headless bots (Node, no browser)

Run from the repo root, for example `node tests/run.js index.html`.

- `run.js`: a perfect bot that always pushes. It should escape.
- `run2.js`: a bot that never pushes. It should get caught.
- `human.js <page> <reaction frames> <push share> <seed>`: a sloppier, human-like bot, e.g. `node tests/human.js index.html 10 .7 1`.
- `fast.js <page> <speed> <early press 0|1>`: holds a fixed speed through every jump row and frostling pack, and reports crashes by cause.
- `hunt.js`: like `fast.js`, but steers toward frostlings and strikes them.
- `hz.js <page> <y from> <y to>`: lists the hazards in a stretch of the slope.
- `rails.js`: lists the grind logs.
