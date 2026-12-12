# MECHSHIFT: LAST PROTOCOL — Alpha 0.6

Browser-based third-person transforming mech combat prototype.

## Play
https://jaspreetsinghdhiman.github.io/mechshift/

## Controls
- **W A S D** — Move / drive
- **F** — Transform between robot and vehicle modes
- **Shift** — Sprint / boost
- **Space** — Jump in robot mode
- **Mouse drag** — Orbit camera
- **Q** — Fire plasma (robot mode only)
- **On-screen buttons** — Transform and fire

## Alpha 0.6 features
- Procedural NOVA CITY skyline, street and day/night lighting cycle
- Separate custom AXION-07 Three.js asset module with articulated shoulder, elbow, hip and knee assemblies
- Layered chest and shoulder armor, cyan reactor, optical array, hydraulic rods, twin rear thrusters, shin and toe plating
- Robot-to-vehicle conversion with articulated limb folding and wheel rotation
- Third-person movement, sprint, jump and camera orbit
- Plasma projectile combat with hit detection
- Hostile sentinel pursuit and return fire
- Armor, energy and enemy integrity HUD
- Enemy respawn loop for repeatable combat testing
- Responsive HUD for desktop and mobile screens

## Current limitations
This remains a browser prototype using a custom articulated Three.js model authored as code. The limbs have conversion pivot groups and animated folding, but the asset is not yet a professionally sculpted Blender model or an exported GLB, and the transformation is not a physically continuous vehicle assembly. Advanced animation, sound, save system, full mission progression and production open-world streaming are still future work. React and Three.js load from esm.sh, so an internet connection is required.

The project is isolated in this folder; portfolio root files are not changed.
