# Street Driver 6.6 · Belvedere
## New 3D landmark
Generated and inspected a high-quality Mediterranean lookout concept before implementation. At about 300 m on the existing Amalfi course, the sea-facing roadside landmark now has a grounded retaining structure, warm stone pavers, iron parapet, espresso kiosk with legible BELVEDERE sign, terracotta roof, striped awning, shutter, pergola with fabric shade, benches, potted flowers, trailing bougainvillea and cypresses. All are actual tile-local meshes, not a pasted concept image. The landmark sits beyond the existing guardrail; it is a scenic point, not an additional drivable lane or parking mechanic.

The landmark is composed into the existing tile draw, with 3,786 triangles at the detailed reference site, no new draw pass or asset downloads. It is deterministic across origin rebases, and the geometry remains outside every road-width variant. The existing Amalfi layout and other maps, control schemes, camera, online and driving physics remain unchanged. Street Photo 6.5 is retained.

## Verification
- 68/68 Node test scripts on the final build, including deterministic landmark geometry, all six road-width modes, boundary/foundation checks, World Tour, startup and photo mode.
- Three actual Chromium WebGL2 renders of Amalfi approach and photo camera at 270, 295 and 308 m inspected; no GL or JavaScript errors.
- These are browser-game meshes, not the photoreal concept itself. No handset FPS or thermal claims.
