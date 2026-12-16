# Visual assets provenance

The following files are byte-for-byte copies of the html-explainer assets supplied by the user for v1.4, re-synchronized with the html-explainer 1.3.2 baseline. They retain their original Crazy OS design identity. **v1.11 pending cleanup:** html-explainer now owns the canonical sources; these local copies are no longer referenced by the teaching docs or by `scripts/embed_assets.py`. They are retained only as a compatibility fallback until real new-session, classroom creation, and incremental-update checks pass.

| File (relative to skill root) | SHA-256 |
| --- | --- |
| `assets/style.css` | `2ac8308db484fed3d86a603b174feac24bd4498e8127bc7f5be6ad13b13d5534` |
| `assets/interactions.js` | `e6f5d2e43f7ca5d47b47c10f79d40e2e836b6f907f13ac1eeb404537b8b64766` |
| `references/design-system.md` | `d1adf8f7fcbcbee8e6d750ae7ef6e17280d46a944e89b16ee2f1ff33963aa02a` |
| `references/components.html` | `f6496174a07a707285dea576547369ed43dd14826b75050a82e36ce61909bc30` |
| `references/visual-inspiration.md` | `22d16b5072c367c15018025fba413867672afe04b8805f76ff78c97623770a60` |

`assets/classroom.css` is an adaptive-teach-specific, additive extension, not a modification to the upstream stylesheet. It remains the canonical classroom extension. Do not update the legacy copies above; read the canonical public assets from the html-explainer directory passed via `--foundation-dir`.
