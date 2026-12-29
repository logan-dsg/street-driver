# Street Driver 6.11
PASS — 73 Node test scripts, including test-radiance.cjs.
PASS — replay of seven frames with Mesa GLES 3 across four presets, without browser HUD. Tokyo, Miami, forest, rain, Alps, cockpit and Arizona.
Two seeded 600-frame runs per build using a mock graphics API. Median CPU time per frame across eight warm blocks of 120 was 7.66 ms in 6.10 and 7.74 ms in 6.11. One additional draw per frame in this scene. Final post-GC heap about 27.04 vs 27.12 MB. No GPU timing inferred.
NOT TESTED — physical phones, sustained thermal load, live two-account multiplayer.
Sun shafts use depth sampling. Bloom uses selective highlight extraction. Headlight occlusion is approximate.
