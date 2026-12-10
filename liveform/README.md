# Liveform Studio

**An interactive experience creation studio.**

Liveform is an experimental, local-first foundation for a visual authoring environment that connects visual creation, behaviour, motion, testing and publishing.

## Current prototype (0.5)

- Canvas with rectangle, ellipse and text elements
- Select, move, resize, duplicate and delete
- Layer list and property inspector
- Undo and redo
- Local browser persistence with migration from the original saved-project format
- Version 2 project JSON export, including project variables
- Live preview with click and hover interactions
- Project variables and equality-based conditional execution
- Dedicated node canvas with draggable Event, Condition and Action nodes
- Add multiple Action and Condition nodes to a behaviour graph
- Condition nodes expose separate True and False output ports
- Connectable ports, saved node positions and graph connections
- Double-click an Action node to configure its action type and value
- Preview traverses connected graph paths and executes reachable Action nodes; a Condition selects the True or False branch

## Current limitations

This is an early graph engine, not a general-purpose visual programming language. Conditions currently use the behaviour's single equality check against a project variable. Action nodes support the prototype actions: change colour, change text, toggle visibility and move. There is no typed variable system, expression editor, nested logic, graph validation UI, execution debugger, reusable subgraphs or collaborative editing yet.

## Planned milestones

1. **Editor foundation:** stronger document model, selection, transforms, layers, keyboard shortcuts and project persistence.
2. **Behaviour engine:** richer conditions, typed variables, graph validation, execution debugging and reusable interactions.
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
