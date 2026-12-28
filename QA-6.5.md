# Street Driver 6.5 · Street Photo
## Reference-led design
Original AI-generated mockup reviewed before implementation: dark compact camera controls, crop presets, fine rule-of-thirds guides, exposure controls and orange shutter. This is a design reference, not a scene asset. The game exports its own real WebGL frame.

## Implementation
- Enter via Pause → Photo Mode; drag to orbit, adjust zoom and filters, select 16:9 / 4:3 / 1:1, toggle grid and optional location signature.
- Exposure and filter changes are temporary in photo mode. No driving settings or save data are changed.
- Press shutter, then Download, to export a true PNG of the current rendered scene at its existing render resolution, without HUD. No upscaling, forced adaptive resolution or continuous readback.
- A single capture is queued at a time. Old Blob URLs are released when replaced or when leaving photo mode; asynchronous callbacks from a closed mode are discarded.
- Existing photo keyframes and focus are retained; collectible marker graphics are hidden only in photo mode. No driving camera or physics changes.

## Verification
- 67/67 Node test scripts passed on the final candidate, including crop dimensions, one-shot queue, explicit download and stale callback disposal.
- Real Chromium WebGL2 software rendering at a touch-enabled 1280×720 viewport: entered photo mode via pause, selected 1:1, enabled grid and location signature, changed exposure, took and downloaded a valid 648×648 PNG, inspected its clean scene/signature, exited to pause and verified Blob URL cleanup. No page errors or GL errors.
- Physical handset performance and cross-network multiplayer not measured; export resolution is the actual active render size.
