# Illenium-Appearance x FiveMFaces

This package adds FiveMFaces face JSON import and export to **illenium-appearance v5.7.0**. It contains a ready-built web UI. No npm install, build step, or `fxmanifest.lua` edit is needed.

## Install

1. Stop the server or the `illenium-appearance` resource.
2. Back up the resource's `web/dist` directory.
3. Copy the **`web` folder inside this package** into the root of your `illenium-appearance` resource. Allow the files to merge and overwrite `web/dist/index.html`.
4. Start the resource or server again.

Example destination:

```text
resources/[appearance]/illenium-appearance/web/dist/index.html
```

The package includes the three FiveMFaces SVG icons inside the built JavaScript file. Keep `web/dist/index.html` and `web/dist/assets/index.29f94f02.js` together.

## Use

Open the character appearance menu. Hover over the FiveMFaces button near the bottom of the side controls, then choose **Import** or **Export**. Import accepts a JSON object with `headBlend` and `faceFeatures`; Export provides the same fields for copying. Save the appearance through the normal appearance menu after importing.

## Compatibility and removal

This build is based on **illenium-appearance v5.7.0**. Replacing the web UI on another version or a customized build may overwrite its UI changes. To remove this package, restore your backed-up `web/dist` directory.
