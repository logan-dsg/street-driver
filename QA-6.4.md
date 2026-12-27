# Street Driver 6.4 — Reference visual pass

## Visual scope
This release follows the five visual reference sheets supplied by the game owner. It is an incremental in-engine implementation rather than a photorealistic remake. The game scene is real, interactive WebGL; reference artwork is limited to labelled route-selection thumbnails. Six use the provided concepts and eight use genuine present-build in-game frames; all three image assets lazy-load.

* Varzob: taller supported cable-stayed bridge, tapered portal, stay anchors; corrugated guardrails, reflectors, layered rock and cliff geometry; mixed poplar/broadleaf/riverbank vegetation; stone and timber roadside café and terrace.
* Additional existing regional scenery: Dushanbe architecture, Autobahn fields and turbines, alpine rocks, desert talus and jungle undergrowth.
* Materials: breakup of wet asphalt reflections, procedural fine mineral surface, concrete and galvanised steel; subdued brake glow, cabin silhouettes through VAZ rear glass.
* Light: 24-bit light-space depth texture with geometry and alpha-tested foliage; bounded light ray integration and surface shadow filtering. This is a directional visibility/volumetric approximation, **not** general path tracing.
* Interface: charcoal and orange menu, garage information, route gallery with fourteen destinations together, gauge and pedal visuals, overlay visibility fix. Existing input actions and car selection/purchases remain.
* Existing physics, save schema, online directory/auth and audio core unchanged.

## Verification
66 Node test scripts passed on the integrated preview, including legacy handling, collisions, save migration, route/seam checks, multiplayer simulation, controls, rendering and the new reference checks.
A real Chromium WebGL 2 software-rendered session at 1280 × 720 passed home, garage, mode selection, World Tour selection/start, playing and pause; a matching Varzob post-rain scene and café approach rendered with gl.getError() = 0. Sixteen additional real WebGL captures were checked across eight other route IDs; eight selected frames form the 124 KB WebP atlas. Device performance and multi-device live multiplayer were not measured.
