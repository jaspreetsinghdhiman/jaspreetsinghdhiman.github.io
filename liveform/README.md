# Liveform Studio

**An interactive experience creation studio.**

Liveform is an experimental, local-first foundation for a visual authoring environment that connects visual creation, behaviour, motion, testing and publishing.

## Current prototype (0.7)

- Canvas with rectangle, ellipse and text elements
- Select, move, resize, duplicate and delete
- Layer list and property inspector
- Undo and redo
- Local browser persistence and versioned JSON project export (v4)
- Project variables and equality-based conditional execution
- Dedicated node canvas with draggable Event, Condition and Action nodes
- Multiple Action and Condition nodes, True/False condition output ports
- Graph preview traversal and a **Test flow** diagnostic showing visited nodes and reachable actions
- Motion timeline with X, Y and opacity tracks
- Capture keyframes at the current playhead position
- Scrub the timeline ruler and interpolate values between keyframes
- Play and pause the local timeline animation
- Easing curves per keyframe segment: linear, ease-in, ease-out and ease-in-out
- Rotation and scale animation tracks alongside X, Y and opacity
- One-click Fade in, Slide up, Pop and Spin animation presets
- Timeline keyframes, project variables and graph data are included in local project persistence and JSON export

## Current limitations

This is an early prototype, not a production animation or visual programming system. Timeline keyframes animate X, Y, opacity, rotation and scale with linear/ease-in/ease-out/ease-in-out interpolation. Presets are simple two-keyframe starters; there are no nested timelines, audio sync or animation export yet. Behaviour conditions currently use one equality check against a project variable. Graph diagnostics are a local reachability test, not a full runtime debugger with breakpoints or variable inspection. The editor has no cloud collaboration or publishing backend.

## Planned milestones

1. **Editor foundation:** stronger document model, selection, transforms, layers, keyboard shortcuts and project persistence.
2. **Behaviour engine:** richer conditions, typed variables, graph validation, breakpoints, execution tracing and reusable interactions.
3. **Motion engine:** timeline clips, responsive animation preview and animation export.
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
