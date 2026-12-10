# Liveform Studio

**An interactive experience creation studio.**

Liveform is an experimental, local-first foundation for a visual authoring environment that connects visual creation, behaviour, motion, testing and publishing.

## Current prototype (0.4)

- Canvas with rectangle, ellipse and text elements
- Select, move, resize, duplicate and delete
- Layer list and property inspector
- Undo and redo
- Local browser persistence with migration from the original saved-project format
- Version 2 project JSON export, including project variables
- Live preview with click and hover interactions
- Project variables and equality-based conditional execution
- Draggable event, condition and action nodes in a dedicated graph editor
- Connectable node ports, saved node positions and graph connections
- Preview checks the required Event → Condition → Action path before running a graph-backed behaviour

## Important graph-editor limitation

The graph editor currently provides a first working three-node flow (Event, Condition, Action). Node positions and connections are editable, and the preview respects whether the main flow is connected. It is not yet a general-purpose graph system: arbitrary node types, branching, multiple execution paths, typed variables, custom expressions, reusable subgraphs and collaborative editing remain future work.

## Planned milestones

1. **Editor foundation:** stronger document model, selection, transforms, layers, keyboard shortcuts and project persistence.
2. **Behaviour engine:** additional node types, branching, typed variables, richer conditions, reusable interactions and execution debugging.
3. **Motion engine:** timeline, keyframes, easing and state-driven transitions.
4. **Runtime and export:** responsive previews, reusable web components and production export.
5. **Platform:** accounts, cloud projects, collaboration, version history, plugins and publishing.

## Important status

This is a prototype, not a finished Figma/Rive/ProtoPie competitor. A production-grade animation engine, cloud collaboration and hosted publishing are not implemented.

Projects are stored in this browser's local storage. Export a JSON project file regularly while testing.

## Run

Open `index.html` in a modern browser, or visit the GitHub Pages path:

https://jaspreetsinghdhiman.github.io/liveform/

## Hosting notes

GitHub Pages can host the static editor and client-side runtime. Secure accounts, shared cloud projects, real-time collaboration and hosted publishing require a separate backend.
