# Street Driver 6.8 — Living roads
The nine supplied references inspired regional details and particles within the actual WebGL2 world.

## Environmental effects
- Deterministic world-space particles: Tokyo petals and steam, drifting foliage and pollen in green places, low forest mist, desert windblown dust, coastal mist and snow powder when the weather allows. Camera-facing foliage uses shaped translucent meshes with animated motion, not a HUD overlay. Batched birds replace the old per-leaf/per-bird draw calls on landscape roads.
- Vehicle speed and visual road moisture drive bounded rear tyre spray, ice powder and sand dust for nearby cars. Snow mist is visible independently of liquid water. No physics RNG or simulation state is changed.
- Subtle shoreline foam follows the sampled coastal ground/water and the same bounded highway transform. No terrain or water geometry is animated.
- All new particle work is capped by the existing particle quality and performance levels, fades at world-cell boundaries and tunnel cover, uses the existing FX/glow batches, and turns off with the particle switch. Existing screen heat shimmer is reduced to avoid the distracting wavy-road effect.
## Actual scenery
- Regional guide signs and caution symbols are actual roadside mesh text and hardware; no misleading invented distances. They stay beyond the rail, avoiding tunnels and bridges. Snow banks, anchored jungle vines, and a grounded striped lighthouse on the existing Miami seafront add detail. The lighthouse lamp scatters a rotating beam only in suitable lighting when beams are enabled; no new track or driving obligation.
- Tokyo storefront bitmap bands now have their own non-overlapping space in the sign atlas, fixing Russian route labels accidentally overwriting Japanese shop textures.
- 6.7's sky, foliage, reflections and Street Photo remain. Physics, camera, online, account/progress, audio, road geometry and manual weather settings remain unchanged.
## Testing
- 70 Node scripts, including deterministic regional effects, particle-off/compact/covered gates, finite and bounded batches, unchanged RNG and driving state, route sign clearance, source atlas and offshore coordinate checks.
- Browser QA inspects genuine WebGL renders and two visual times, not concept pictures. No physical OnePlus FPS or battery measurements.
