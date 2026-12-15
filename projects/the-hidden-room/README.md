# THE HIDDEN ROOM — Case 001

An experimental browser-based 3D detective investigation prototype.

## Live demo
https://jaspreetsinghdhiman.github.io/projects/the-hidden-room/

## Prototype controls
- WASD / arrow keys: move
- Mouse: look around (desktop pointer lock)
- Click an evidence object: inspect
- Case File: review recovered evidence (saved in browser LocalStorage)
- Case Board: browse fictional suspect profiles and the case timeline
- Evidence board: select two recovered clues and test a connection; the ledger-to-photo 11-minute interval is currently the one implemented connection
- Shift: move faster
- Escape: release mouse control
- Mobile: drag to look; use the on-screen joystick to move; tap evidence to inspect

## Built with
- React 18
- Three.js / WebGL
- Three.js GLTFLoader
- ES modules served from esm.sh
- Browser Web Audio API for interaction sounds
- Local procedural geometry plus externally hosted, self-contained GLB assets

## 3D asset credits and licenses
The following furniture models are served as GLB files from Mint's CDN. Their model pages state CC0 1.0 Universal licensing; the GLBs include embedded textures:
- Black Metal Bookshelf — https://mint.gg/free-3d-models/black-metal-bookshelf
- Executive Leather Office Chair — https://mint.gg/free-3d-models/executive-leather-office-chair
- Metal Filing Cabinet — https://mint.gg/free-3d-models/metal-filing-cabinet

The game does not require a database, backend, account system, or custom server. Model delivery does require an internet connection to the asset CDN and the Three.js module CDN.

## Current scope and limitations
This is an early playable visual prototype, not a finished photorealistic game. The room combines hand-built scene geometry with three textured CC0 furniture models. The current case board includes three fictional persons of interest, a four-event timeline, and a basic clue-connection mechanic. A correct ledger-to-photograph connection confirms the eleven-minute interval; this is a lead, not a final accusation. Further work is still needed on deeper deduction logic, final accusation and reveal flow, character animation, accessibility, and broad device testing. Case content is fictional.
