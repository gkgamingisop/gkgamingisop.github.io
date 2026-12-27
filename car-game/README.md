# Manhattan Drive

A browser-based, static-file-only 3D driving game set in a small procedural Manhattan-style street grid. It is designed for GitHub Pages and uses Three.js JavaScript modules without a build step.

## Play

After GitHub Pages publishes the latest commit, open:

https://gkgamingisop.github.io/car-game/

If the page is blank immediately after a new commit, wait for the Pages deployment to finish and refresh. The game loads Three.js 0.160.0 from jsDelivr, so the browser needs an internet connection.

## Stage progress

- [x] **Stage 1 — Road, car, camera and controls:** procedural street grid, original generic coupe, arcade driving, chase/hood camera, speedometer, keyboard controls and phone touch buttons.
- [ ] **Stage 2 — City blocks and buildings:** Midtown-style buildings, lit windows, sidewalks, crosswalks, traffic lights, lamps and trees.
- [ ] **Stage 3 — Traffic:** yellow taxis and other lane-following traffic that stops at red lights, keeps distance and turns at intersections.
- [ ] **Stage 4 — Lighting and visual effects:** golden-hour lighting, HDRI reflections, improved PBR materials, fog, soft shadows and optional wet-road reflections/bloom.
- [ ] **Stage 5 — Menu, minimap and sound:** minimap, settings/menu polish and sound.

## Stage 1 controls

| Action | Keyboard | Phone / tablet |
|---|---|---|
| Accelerate | W / Up Arrow | GO |
| Brake / reverse | S / Down Arrow | BRAKE |
| Steer left | A / Left Arrow | Left button |
| Steer right | D / Right Arrow | Right button |
| Handbrake | Space | — |
| Toggle camera | C or on-screen button | On-screen button |

Use **GRAPHICS: LOW** on a weaker laptop or phone. High mode enables shadow maps and a higher render resolution.

## Test Stage 1

1. Open the Play URL above.
2. Press **START DRIVING**.
3. Hold W or Up Arrow to accelerate; use A/D or the arrow keys to steer.
4. Press C or the camera button to switch between chase and hood views.
5. Try the touch buttons on a phone, or use the graphics button to switch to Low mode.

The current stage is a driving foundation, not the finished game. Buildings, traffic, traffic-light logic, minimap, sound and advanced visual effects are scheduled for later stages.

## GitHub Pages upload

The project is already in the repository under car-game/. To update it manually:

1. Open the repository and enter the car-game folder.
2. Upload or replace the files while keeping the same folder structure, especially src/main.js and src/style.css.
3. Commit the changes to the main branch.
4. Open **Settings → Pages** and confirm that publishing is enabled from the main branch and the repository root.
5. After the deployment finishes, refresh the Play URL.

No Node.js install, bundler or server is required.

## Files

- index.html — browser entry point and pinned Three.js import map.
- src/main.js — scene, street grid, car, input, physics and camera.
- src/style.css — HUD, intro screen and touch controls.
- CREDITS.md — asset and library attribution.
