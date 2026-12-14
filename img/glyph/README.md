# App glyphs for the square

Connor, 2026-12-06: "the app icon [has] a transparent background and is in the square with the same
padding as the Mesh logo."

**The spec:** a 512 × 512 PNG on a transparent background. The app's own artwork, with no rounded tile and
no icon background, is scaled so its longer side is **400 px** and centered, leaving about 11% padding,
the same as Mesh's `img/icon-mark.svg`. The image fills the square's inside: `.mark img` / `.sq img`
`{ width:100%; height:100%; object-fit:contain }`. The colors come from the app's own icon file.

**The family icons (2026-12-10):** Mesh, Flux, Inlay, Vibe Check and Keyhole are made by `node scripts/make-site-glyphs.mjs`
from docs/icons/<app>/glyph-gradient-*.svg (each glyph in its icon's gradient since 2026-12-14; `-dark`, the violet lifted, for ink bands; it copies them to site/ and
industries-site/). Rerun it after any icon change and bump the pages' `?v=`. Nowhere's is made from SHAPES.nowhere; MiXR
keeps its own icon.
Each app's own site (its ux-con repo is the source) carries the paper copy in its poster square, under its old file
name so no page changed: mesh, inlay and vibecheck `img/icon-mark.svg`, flux `img/icon-frame.png`, keyhole
`img/glyph/keyhole.png`, plus Keyhole's home-screen tile `img/icon-180.png` (AppIcon 512 at 180). Their tab icons stay
the hollow square. Put new copies there with the contents API after any icon change; run Keyhole's leak-check first.

| App | File | Made from |
|---|---|---|
| Mesh | mesh.png, mesh.svg (paper); mesh-dark.png, mesh-dark.svg (ink) | docs/icons/mesh/glyph-gradient-light.svg (paper) and -dark.svg (ink): the glyph in its icon's gradient (2026-12-14) |
| Flux | flux.png, flux.svg (paper); flux-dark.png, flux-dark.svg (ink) | docs/icons/flux/glyph-gradient-light.svg (paper) and -dark.svg (ink): the glyph in its icon's gradient (2026-12-14) |
| Vibe Check | vibecheck.png, vibecheck.svg (paper); vibecheck-dark.png, vibecheck-dark.svg (ink) | docs/icons/vibe/glyph-gradient-light.svg (paper) and -dark.svg (ink): the glyph in its icon's gradient (2026-12-14) |
| MiXR | mixr.png (for paper), mixr-dark.png (for ink bands) | Stagehand AppIcon.icon layers, in its light and dark appearance colors |
| Nowhere | nowhere.png, nowhere.svg (for paper); nowhere-dark.png, nowhere-dark.svg (for ink bands) | Burrow renamed (2026-12-09). Nowhere.icon's glyph, Connor's "Flat 32": a smooth ladder leaning into a pixel hole 32 pixels across, in ink (#161614) or paper (#f5f3eb), from SHAPES.nowhere in docs/icons/make-icons.html. Burrow's Nobody glyph (burrow.png) is retired. |
| Inlay | inlay.png, inlay.svg (paper); inlay-dark.png, inlay-dark.svg (ink) | docs/icons/inlay/glyph-gradient-light.svg (paper) and -dark.svg (ink): the glyph in its icon's gradient (2026-12-14) |
| Keyhole | keyhole.png, keyhole.svg (paper); keyhole-dark.png, keyhole-dark.svg (ink) | docs/icons/keyhole/glyph-gradient-light.svg (paper) and -dark.svg (ink): the glyph in its icon's gradient (2026-12-14) |
