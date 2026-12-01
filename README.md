# Illenium-Appearance x FiveMFaces

A ready-to-install face JSON import and export add-on for **illenium-appearance v5.7.0**.

The FiveMFaces button appears near the bottom of the appearance menu controls. Hover over it to open **Import** and **Export**. The feature transfers `headBlend` and `faceFeatures` while leaving the rest of the character appearance unchanged.

## Features

- Import face settings from JSON with field and value validation.
- Export the current face settings as JSON and copy them from the UI.
- Localized import and export UI using the resource's selected locale, with English fallback.
- Uses the supplied FiveMFaces SVG icons and fits the existing appearance menu.
- Ships with a built UI, so server owners do not need Node.js or a build step.

## Installation

1. Stop the server or the `illenium-appearance` resource.
2. Back up `illenium-appearance/web/dist` and `illenium-appearance/game/nui.lua`.
3. Copy the **`web` and `game` folders from this package** into the root of your `illenium-appearance` resource. Merge the folders and overwrite matching files.
4. Restart the resource or server.

For more detail, see [INSTALL.md](INSTALL.md).

## JSON format

```json
{
  "headBlend": {
    "shapeFirst": 3,
    "shapeSecond": 7,
    "shapeThird": 0,
    "skinFirst": 2,
    "skinSecond": 5,
    "skinThird": 0,
    "shapeMix": 0.5,
    "skinMix": 0.5,
    "thirdMix": 0
  },
  "faceFeatures": {
    "noseWidth": -0.3,
    "nosePeakHigh": 0,
    "nosePeakSize": 0,
    "noseBoneHigh": 0,
    "nosePeakLowering": 0,
    "noseBoneTwist": 0,
    "eyeBrownHigh": 0,
    "eyeBrownForward": 0,
    "cheeksBoneHigh": 0,
    "cheeksBoneWidth": 0,
    "cheeksWidth": 0,
    "eyesOpening": 0,
    "lipsThickness": 0,
    "jawBoneWidth": -0.2,
    "jawBoneBackSize": 0,
    "chinBoneLowering": 0,
    "chinBoneLenght": 0,
    "chinBoneSize": 0,
    "chinHole": 0,
    "neckThickness": 0
  }
}
```

After importing, save the appearance through the normal menu.

The add-on follows `illenium-appearance:locale`. It includes text for Arabic, Bulgarian, Czech, Dutch, English, French, German, Hungarian, Indonesian, Italian, Portuguese (Brazil), Romanian, Spanish (Spain), and Turkish. Any other locale falls back to English for the FiveMFaces controls.

## Compatibility

This package is built from **illenium-appearance v5.7.0**. Replacing files on another version or a customized build may overwrite its changes. Restore your backup of `web/dist` and `game/nui.lua` to remove this add-on.

## Package contents

- `web/dist/index.html` and `web/dist/assets/index.35cee9fd.js` — the ready-built UI; the FiveMFaces icons are embedded in the JavaScript file.
- `game/nui.lua` — passes the resource's selected locale to the UI.
- `INSTALL.md` — detailed installation instructions.
- `source/web` — editable React/TypeScript source and build configuration. This folder is for developers; it is not copied into the game resource during installation.

To rebuild the UI, run `npm install` and `npm run build-game` inside `source/web`, then copy the generated `source/web/dist` files into the package's `web/dist` folder.

## License

FiveMFaces contributions in this release use the [FiveMFaces Add-On License](LICENSE): use and redistribution are permitted, including on monetized servers, but selling the add-on or including it in a paid resource or bundle requires written permission. Previously published MIT-licensed copies retain their original MIT permissions. The original illenium-appearance copyright and license notice is preserved in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
