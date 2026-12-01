# Illenium-Appearance x FiveMFaces

A ready-to-install face JSON import and export add-on for **illenium-appearance v5.7.0**.

The FiveMFaces button appears near the bottom of the appearance menu controls. Hover over it to open **Import** and **Export**. The feature transfers `headBlend` and `faceFeatures` while leaving the rest of the character appearance unchanged.

## Features

- Import face settings from JSON with field and value validation.
- Export the current face settings as JSON and copy them from the UI.
- Uses the supplied FiveMFaces SVG icons and fits the existing appearance menu.
- Ships with a built UI, so server owners do not need Node.js or a build step.

## Installation

1. Stop the server or the `illenium-appearance` resource.
2. Back up `illenium-appearance/web/dist`.
3. Copy the **`web` folder from this package** into the root of your `illenium-appearance` resource. Merge the folders and overwrite `web/dist/index.html`.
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

## Compatibility

This package is built from **illenium-appearance v5.7.0**. Replacing the UI on another version or a customized build may overwrite its existing UI changes. Restore your backup of `web/dist` to remove this add-on.

## Package contents

- `web/dist/index.html` and `web/dist/assets/index.29f94f02.js` — the ready-built UI; the FiveMFaces icons are embedded in the JavaScript file.
- `INSTALL.md` — detailed installation instructions.

The package contains the built UI. It does **not** include the editable React/TypeScript source files.
