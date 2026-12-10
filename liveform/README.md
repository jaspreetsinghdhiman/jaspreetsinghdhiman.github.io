# Liveform Studio

**An interactive experience creation studio.**

Liveform is an early, local-first foundation for a visual authoring environment that aims to connect visual creation, behaviour, motion, testing and publishing in one workflow.

## Current prototype (0.3)

- Canvas with rectangle, ellipse and text elements
- Select, move, resize, duplicate and delete
- Layer list and property inspector
- Undo and redo
- Local browser persistence with migration from the original saved-project format
- Version 2 project JSON export, including project variables
- Live preview with click and hover interactions
- Visual event → condition → action flow cards for each interaction
- Project variables with editable values
- Conditional execution when a variable equals a configured value

## Planned milestones

1. **Editor foundation:** robust document model, selection, transforms, layers, keyboard shortcuts and project persistence.
2. **Behaviour engine:** a full node-canvas editor, typed variables, richer conditions, branching, reusable interactions and event connections.
3. **Motion engine:** timeline, keyframes, easing and state-driven transitions.
4. **Runtime and export:** responsive previews, reusable web components and production export.
5. **Platform:** accounts, cloud projects, collaboration, version history, plugins and publishing.

## Important status

This is an experimental prototype, not a finished Figma/Rive/ProtoPie competitor. The current behaviour graph is a structured visual flow inside the inspector; it is not yet a freeform drag-and-connect node canvas. Variables are local project values, and the current condition operator is equality. A production-grade animation engine, cloud collaboration and hosted publishing are not implemented.

Projects are stored in this browser's local storage. Export a JSON project file regularly while testing.

## Run

Open `index.html` in a modern browser, or visit the GitHub Pages path:

https://jaspreetsinghdhiman.github.io/liveform/

## Hosting notes

GitHub Pages can host the static editor and client-side runtime. Secure accounts, shared cloud projects, real-time collaboration and hosted publishing require a separate backend.
