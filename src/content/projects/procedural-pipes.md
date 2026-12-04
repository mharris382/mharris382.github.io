---
title: "Procedural Pipes"
summary: "An Unreal Engine tool for building spline-driven pipe systems, combining artist-facing controls with extensible PCG workflows."
role: "Solo Developer"
dates: "2025 - Current"
status: "Published on Fab"
teamContext: "Solo Developer"
technologies:
  - Unreal Engine
  - PCG Framework
  - C++
projectType: "major"
featured: true
order: 1
links:
  product: 'https://fab.com/s/45f23458e745'
  documentation: 'https://better-faster-tech.gitbook.io/procedural-architect/procedural-pipes/pipes-quick-start'
  source: 'https://github.com/mharris382/ProceduralPipes'
  demo: null
draft: false
thumbnail: "/media/procedural-pipes/thumbnail.jpg"
thumbnailAlt: "Wall covered in pipes using Procedural Pipes"
hero: "/media/procedural-pipes/hero.jpg"
heroAlt: "Wide shot of the procedural pipe generator in-editor"
---

## My contribution

- **Core systems:** My work centered on turning repetitive environment assembly into a reusable tool rather than a one-off procedural effect. I implemented spline-driven generation with configurable pipe parts and explicit mesh-connection conventions.
- **Editor workflow:** I exposed pipe scale, shared and per-part materials, and parallel-array controls so artists could shape routes and adjust their appearance directly in the editor.
- **Extensibility:** I connected the default workflow to grammar-based straight segments and optional Pre-Spawn, Spawn, and Post-Spawn hooks for more specialized PCG behavior.


## Problem and Constraints

Procedural Pipes serves level designers who need spline-driven iteration, environment artists seeking controlled variation without manual placement, and technical artists who need deeper PCG customization. Those needs are stated in the published product description; they are not presented here as findings from interviews or a measured comparison with a previous workflow.

The central requirement was to make pipe routes editable through familiar Unreal spline controls while keeping mesh selection, scale, and materials configurable. Advanced behavior needed to remain optional, so using the default tool would not require learning PCG. The most concrete constraints were asset compatibility and pattern fit: custom meshes must follow alignment and socket conventions, and grammar patterns must fit the available straight segment. These constraints define where flexibility requires deliberate setup.


## Solution Overview

**Author a spline → choose pipe parts → adjust and inspect.**

Start by drawing a route with Unreal's standard spline controls. Choose the straight and corner pieces that define its appearance, then adjust thickness and materials. Inspect the generated connections, move a spline point, and review how the route updates. For parallel runs, set the number of copies, their spacing, and offset direction. Begin with the default setup; use patterned segments or custom procedural behavior only when the layout calls for them.

[Detailed usage on GitBook](https://better-faster-tech.gitbook.io/procedural-architect/procedural-pipes/pipes-basics)


## Technical Decisions
<!-- [Explain the requirement, the approach you chose, your rationale, and the tradeoffs — 100–150 words.] -->

### Separating asset configuration from pipe generation

The tool needed to support different pipe kits without tying the generation workflow to the included meshes. I used configurable parts with per-part scale and material settings, alongside explicit conventions for mesh alignment and connections. Straight meshes align along X; corner meshes provide named AttachIn and AttachOut sockets with documented orientations.

This approach separates what the pipe looks like from how its route is assembled. Artists can adapt a visual style through configuration rather than changing the generator. The tradeoff is preparation work: interchangeable does not mean arbitrary. Incorrect socket placement or orientation can cause misaligned or reversed connections. A predictable asset contract makes that limitation explicit, but its usefulness depends on clear setup guidance and correctly authored inputs.

### Providing extension points through override graphs

The default workflow needed to stay approachable while allowing technical artists to customize generation without modifying the plugin. I exposed Pre-Spawn, Spawn, and Post-Spawn graph hooks, with shared spawning behavior that can also be overridden for individual parts.

These stages give different kinds of changes an appropriate entry point: alter data before spawning, replace placement behavior, or add secondary details afterward. This keeps advanced customization optional and gives users a more focused starting point than changing the entire pipeline. The tradeoff is another interface to understand. Users must know which data is available at each stage and how their override interacts with the default behavior. Templates and examples help explain that contract, but do not eliminate the need to understand PCG.

### Balancing grammar variation with segment fit

Straight runs needed more variation than repeating a single mesh, while the spline still needed to define the overall route. I used PCG Grammar for straight segments, with the default straight pipe as the basic pattern and additional parts available for more complex sequences.

This lets users describe structured repetition instead of relying only on unconstrained variation. The limitation is geometric: a grammar that cannot fit the available length leaves that segment unspawned. The documented approach is to provide fallback grammars, giving the system alternative patterns when the preferred one does not fit. That makes variation more adaptable, but shifts some responsibility to the pattern author. Users must consider shorter runs as well as the ideal case; a valid grammar alone does not guarantee complete output.


## Validation and Outcomes
<!-- [Describe how the tool was validated and what measurable or observable outcomes resulted — 100–150 words.] -->

Procedural Pipes is publicly released on Fab, with example meshes, materials, demo levels, graph templates, and override examples. Those deliverables make the workflow inspectable beyond a finished render: a prospective user can examine the default setup and the paths for extending it. The documented examples cover per-instance coloring, secondary details, and grammar-based straight segments.

That is evidence of shipped scope, not a substitute for measured usability or performance results. No verified before-and-after timing study, adoption figure, or large-world benchmark is presented here. The clearest supported outcome is a released tool that combines direct spline editing with configurable assets and advanced extension points. A stronger next validation step would compare representative manual and tool-assisted tasks, including time spent correcting errors.


## Reflection
<!-- [Add reflection on what worked well, what you would do differently, and known limitations — 60–100 words.] -->

The central lesson is that procedural power and artist control do not have to be opposing goals. A useful default workflow can coexist with deeper customization when the boundary between them is explicit. The remaining opportunity is to make constraints easier to diagnose: mesh alignment, socket setup, and grammar fit all affect whether output matches intent. My next priorities would be clearer feedback around those cases and repeatable workflow benchmarks, so future improvements can be evaluated against evidence rather than feature count.