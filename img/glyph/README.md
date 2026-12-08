# App glyphs for the square

Connor, 2026-12-06: "the app icon [has] a transparent background and is in the square with the same
padding as the Mesh logo."

**The spec:** a 512 × 512 PNG on a transparent background. The app's own artwork, with no rounded tile and
no icon background, is scaled so its longer side is **400 px** and centered, leaving about 11% padding,
the same as Mesh's `img/icon-mark.svg`. The image fills the square's inside: `.mark img` / `.sq img`
`{ width:100%; height:100%; object-fit:contain }`. The colors come from the app's own icon file.

| App | File | Made from |
|---|---|---|
| Mesh | mesh.png, mesh.svg | Mesh's own `icon-mark.svg` (the Mesh session) |
| Flux | flux.png, flux.svg | Flux.icon: the drop in its teal→violet gradient, the swirl in #6b1fdb |
| Vibe Check | vibecheck.png, vibecheck.svg | AppIcon.icon smile-check.svg in its coral→violet gradient |
| MiXR | mixr.png (for paper), mixr-dark.png (for ink bands) | Stagehand AppIcon.icon layers, in its light and dark appearance colors |
| Burrow | burrow.png | Nobody, 03 Neutral, from the approved 8-bit sheet (Connor, 2026-12-07: "8-bit is the master, use Neutral"): the 25 × 11 art-pixel map in docs/nobody/nobody-neutral-8bit.txt at 16 px per art pixel, nearest-neighbour, so 400 × 176 centred on 512, transparent. Referenced as burrow.png?v=2. |
| Inlay | inlay.png, inlay.svg (for paper); inlay-dark.png, inlay-dark.svg (for ink bands) | InlayMark, the app icon (InlayTheme.swift): the Patchwork pieces, the lit one in #8bf25a→#a500f7. On paper the unlit pieces carry the tile's plum (#2b1c40→#120d1c) under the icon's white sheen; on ink they are the icon's own translucent white |
| Keyhole | keyhole.png, keyhole.svg | Keyhole.icon: the door in its #377fff→#a500f7 gradient (P3 converted), the keyhole in its plum #38066a. Reads on paper and ink |
