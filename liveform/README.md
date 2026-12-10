# Liveform Studio

**An interactive experience creation studio.**

Liveform is an early, local-first foundation for a visual authoring environment that aims to connect visual creation, behaviour, motion, testing and publishing in one workflow.

## Current foundation (0.1)

- Canvas with rectangle, ellipse and text elements
- Select, move, resize, duplicate and delete
- Layer list and property inspector
- Undo and redo
- Local browser persistence
- Project JSON export
- Basic preview

## Planned milestones

1. **Editor foundation:** robust document model, selection, transforms, layers, keyboard shortcuts and project persistence.
2. **Behaviour engine:** triggers, variables, conditions, reusable interactions and a visual graph.
3. **Motion engine:** timeline, keyframes, easing and state-driven transitions.
4. **Runtime and export:** responsive previews, reusable web components and production export.
5. **Platform:** accounts, cloud projects, collaboration, version history, plugins and publishing.

## Important status

This is a prototype foundation, not a finished Figma/Rive/ProtoPie competitor. Behaviour graphs, a production-grade animation engine, cloud collaboration and publishing are not implemented yet.

The current prototype stores projects in the browser's local storage. Export a JSON project file regularly while testing.

## Run

Open index.html in a modern browser, or visit the GitHub Pages path:

https://jaspreetsinghdhiman.github.io/liveform/

## Hosting notes

GitHub Pages can host the static editor and client-side runtime. Secure accounts, shared cloud projects, real-time collaboration and hosted publishing require a separate backend.
