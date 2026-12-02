# Font licensing — REQUIRED before going live

| File | Family | Foundry / owner | Status |
|---|---|---|---|
| `fonts/unity-regular.ttf` | UnityRegular | The Coca-Cola Company (proprietary, "© 2017 The Coca-Cola Company. All Rights Reserved.") | self-hosted as captured from secure.ethicspoint.com — embedding licence NOT confirmed |
| `fonts/unity-bold.ttf` | UnityBold | The Coca-Cola Company (proprietary) | self-hosted as captured — embedding licence NOT confirmed |

The source site serves these files from its own origin. Confirm with the brand owner that the webfont
embedding licence covers the AEM Edge Delivery origin (`*.aem.page`, `*.aem.live`, production host).

**Remove path** if the licence cannot be confirmed: delete both `.ttf` files and the two `@font-face`
rules in `styles/fonts.css`. Every stack names a metric-adjusted `unity-fallback` face (Arial) next,
declared in `styles/styles.css`, so text keeps its line boxes.
