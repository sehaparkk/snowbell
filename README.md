# Snowbell

[Watch the village on Christmas Eve](https://sehaparkk.github.io/snowbell/)

[![Snowbell town square with a bonfire, a glowing Christmas tree, the bakery and the inn](snowbell.jpg)](https://sehaparkk.github.io/snowbell/)

Leave the village open and watch the snow settle. Smoke drifts out of the chimneys, someone checks a marshmallow by the fire, and a robin visits the fence. Once in a while a sleigh crosses the sky.

### Things to try

- Use the four corners in the upper right to enter or exit fullscreen on supported browsers.
- Drag through the snow. It piles up along your path and gradually settles. Tap bare snow to scatter a handful.
- Sweep through the air to blow the flakes, smoke and sparks sideways.
- Tap the bonfire to stoke it, the tree to shake its branches or a cottage to change the lights inside.
- Try the camper, cat, snowman, robin and night sky.

The first interaction enables the fire sound. Tap the little wooden radio to play or stop the music. Tap the moon to mute or restore audio.

**Keyboard** · F toggles fullscreen, Space pauses, M toggles music, S mutes all sounds, B stokes the fire, T shakes the tree and 1 or 2 toggles the cottage lights.

### Run locally

Open `index.html` in a browser. Everything runs locally, including the artwork, sound and animation. There is no install or build step. GitHub Pages serves the repository root on `main`.

The `art/` scripts draw the landscape, houses, characters and small animated moments into a low-resolution canvas. `snow.js` models the wind, snow surface and particles. `village.js` stages the scene and handles sound and input.

The original instrumental and fire recording were generated for Snowbell with OpenAI Sound.
