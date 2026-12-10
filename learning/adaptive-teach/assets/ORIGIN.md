# Visual assets provenance

The following files are byte-for-byte copies of the html-explainer assets supplied by the user for v1.4, re-synchronized with the current html-explainer baseline (light hero on the page canvas, 48px serif gradient H1, no tags in the hero recipe, nav surface shown only when docked, overflowing nav centers the active entry with a hidden scrollbar, edge fades and chevron step buttons, Kalam-first prose stack). They retain their original Crazy OS design identity and are bundled locally so adaptive-teach has no runtime dependency on another skill.

| File (relative to skill root) | SHA-256 |
| --- | --- |
| `assets/style.css` | `f9a0ea8aba3a24af2f6b52705f7a445706666536954dff54b44f73bc60dcee14` |
| `assets/interactions.js` | `972b05be575ecaa88108a87f6ef4baa13e8386e3aa46868747a07cb1e81a56ea` |
| `references/design-system.md` | `8b95e1c34615d7f509e9d60846ab943f99dd2e600eff8e4a02d656eda3f776b3` |
| `references/components.html` | `4dd5ddb95fb90c1417cca99a1ec53b90a892aa2f4d8ddef077b8810c2c151cf7` |

`assets/classroom.css` is an adaptive-teach-specific, additive extension, not a modification to the upstream stylesheet. Synchronize upstream assets intentionally when updating the design system.
