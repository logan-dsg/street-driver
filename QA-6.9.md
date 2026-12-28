# Street Driver 6.9 — Reference Roads

Scope: user-provided nine-scene visual reference. The game remains a real 3D WebGL2 scene with existing route IDs, save data, UI and driving/online logic.

## Visual changes
- Original generated material sheet: padded 1024² WebP atlas (16 cells) on the existing granite sampler. Road aggregate, stratified stone, snowy ground, leaf litter, forest floor, grass, architecture, carved mosaic, retaining wall, bark and coastal limestone. Explicit distance LOD; no extra texture unit or separate material draw pass. A separate 75 KB transparent botanical strip (tropical broadleaf, dry meadow grass, roses) shares the existing alpha-tested foliage atlas.
- Dushanbe: textured classical façade bays, physically modelled cornices/pilasters, dome and mosaic iwan, flower bed, ornate lamps, skyline mountains, lower visible roadside barrier.
- Tokyo: warm, textured office interiors, supported side expressway, orange tower, green gantry signs, cherry trees and restrained roadside trim, retaining illuminated shop signs and Ferris wheel farther down the route.
- Miami lighthouse approach: open natural shoreline with palm groups, rock formations; preserve reserved train viaduct.
- Nearby tropical vines/canopy, grounded thicker forest trunks and snowy evergreens; alpine retaining wall and mountain silhouette.
- Arizona: finer irregular canyon geometry and stratified diffuse material.
- Autobahn: open farmland, grounded wood fence, grass textures and weather station, no generic city overpass.
- Existing 14 destinations, individual weather/time settings, particles, reflections, vehicle selection and controls preserved. Not a ray-traced renderer or a photographic replica.

## Validation
- Source-level tests: existing suite plus test-reference69.cjs. New test exercises finite geometry, clearance, bounded mesh size, deterministic RNG state and atlas size.
- A local Chromium WebGL2 QA harness renders each scene with the actual game entry point, textures, shaders and car. Physical handset performance remains unverified.
- Canyon basin now uses a lower open shoulder, distant plateau, irregular cliff relief and distinct sandstone towers; continuous tile boundaries and driveable deck retained.
- Dushanbe iwan and façade end walls have actual decorative textures, with face offsets to prevent depth fighting.
