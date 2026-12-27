# Manhattan Drive

A browser-based 3D driving game set in a procedural Manhattan-style street grid. It runs directly in the browser on GitHub Pages; no build step or local server is required.

## Play

https://gkgamingisop.github.io/car-game/

The game uses Three.js 0.170.0 modules from jsDelivr, so an internet connection is required. If a recent commit has not appeared yet, wait for GitHub Pages to publish and hard-refresh the page (Ctrl+Shift+R).

## Current version

The current `index.html` is the complete single-file version supplied by the user. It includes:

- Procedural city blocks, sidewalks, asphalt, lane markings and crosswalks.
- A player sports coupe with a third-person chase camera.
- Arcade acceleration, reverse, steering, braking and curb/collision response.
- 40 AI vehicles, including yellow taxis, that follow routes, turn at intersections and slow/queue behind vehicles.
- Golden-hour sky, environment reflections, directional sunlight, fog, shadows and bloom.
- Speed display and a High/Low graphics toggle.
- Keyboard and on-screen touch controls.

This version does not yet include a minimap, menu, sound, or traffic-light logic.

## Controls

| Action | Keyboard | Touch |
|---|---|---|
| Accelerate | W / Up Arrow | ▲ |
| Brake / reverse | S / Down Arrow | ▼ |
| Steer left | A / Left Arrow | ◀ |
| Steer right | D / Right Arrow | ▶ |
| Brake | Space | — |
| Graphics quality | Click the top-right button | Tap the top-right button |

For lower-powered devices, switch Graphics to Low.

## Test

1. Open the Play link above.
2. Wait for the 3D scene and vehicles to load.
3. Use W or Up Arrow to accelerate, A/D or the arrow keys to steer, and Space to brake.
4. Try the on-screen controls or switch Graphics to Low if performance is slow.

## GitHub Pages

The game is stored in `car-game/index.html`. To replace it manually, upload the new `index.html` to that path and commit it to the `main` branch. GitHub Pages should publish from the repository's main branch and root folder.

## Files

- `index.html` — complete game, styles, controls and Three.js scene.
- `src/main.js` and `src/style.css` — previous modular prototype files; they are not loaded by the current single-file version.
- `CREDITS.md` — library and asset notes.
