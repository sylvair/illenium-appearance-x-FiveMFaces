# Illenium-Appearance x FiveMFaces

This package adds FiveMFaces face JSON import and export to **illenium-appearance v5.7.0**. It contains a ready-built web UI. No npm install, build step, or `fxmanifest.lua` edit is needed.

## Install

1. Stop the server or the `illenium-appearance` resource.
2. Back up the resource's `web/dist` directory and `game/nui.lua` file.
3. Copy the **`web` and `game` folders inside this package** into the root of your `illenium-appearance` resource. Allow the folders to merge and overwrite matching files.
4. Start the resource or server again.

Example destination:

```text
resources/[appearance]/illenium-appearance/web/dist/index.html
```

The package includes the three FiveMFaces SVG icons inside the built JavaScript file. Keep `web/dist/index.html`, `web/dist/assets/index.35cee9fd.js`, and `game/nui.lua` together. The Lua file passes the resource's selected locale to the UI.

## Use

Open the character appearance menu. Hover over the FiveMFaces button near the bottom of the side controls, then choose **Import** or **Export**. Import accepts a JSON object with `headBlend` and `faceFeatures`; Export provides the same fields for copying. Save the appearance through the normal appearance menu after importing.

## Compatibility and removal

This build is based on **illenium-appearance v5.7.0**. Replacing files on another version or a customized build may overwrite its changes. To remove this package, restore your backed-up `web/dist` directory and `game/nui.lua` file.
