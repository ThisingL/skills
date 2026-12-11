---
name: html-explainer
description: "Generate standalone explanatory and educational HTML documents using the visual design language of the Crazy OS guide. Use when a user requests an HTML explanation, visual walkthrough, interactive learning document, or educational HTML artifact in this style. Also use for Chinese requests like 「做个 HTML 讲解 / 网页讲解 / 图解 / 可视化教程 / walkthrough」. Standardizes color, typography, spacing, surfaces, diagrams, and UI components without prescribing content, narrative, teaching methodology, or document structure. Desktop Chrome only; no mobile breakpoints and no mobile overflow checks."
metadata:
  version: "1.2.0"
---

# HTML Explainer

Create HTML explanations with the calm, light, modern technical-document aesthetic of the original Crazy OS guide. This skill governs visual presentation, not the substance or style of the explanation.

**Language:** use the user's requested language throughout the generated document, including headings, body text, captions, diagram labels, controls, and page metadata. Preserve technical terminology, original quotations, code identifiers, commands, API names, and file paths where appropriate. Do not accidentally inherit placeholder UI text from the component gallery. Built-in copy and zoom chrome follows `<html lang>` for Chinese and English; for other languages, override its labels with the `data-ui-*` attributes documented in `references/design-system.md`.

## Scope and creative freedom

This skill defines a visual design language, not a teaching methodology, document template, or component whitelist.

- Freely determine the content, narrative, teaching approach, explanation depth, wording, section structure, and examples according to the user's request.
- Choose, combine, modify, or invent visual components and interaction patterns as needed while preserving the established design language.
- Treat the component gallery as a visual vocabulary, not a page template. No demonstrated component, layout, or section is mandatory.
- Use components selectively. Do not introduce cards, callouts, diagrams, animations, or interactive elements merely to showcase the available component library; plain prose should carry the explanation when it is enough.
- Follow the user's explicit requirements, including any requested departures from these visual defaults.

## Visual expressiveness

The design system establishes a consistent visual identity, not a limit on visual imagination.

Let the structure of the content suggest its visual expression. Explore beyond generic boxes and arrows through spatial representations, detailed illustrations, scientific diagrams, visual metaphors, annotations, animations, simulations, and other subject-specific forms.

Choose freely among visual media and techniques, including SVG, HTML/CSS, Canvas, retrieved images, original figures, generated illustrations, and mixed-media compositions. Search for existing high-quality visuals when useful rather than unnecessarily recreating them.

Give illustrations sufficient space to remain legible. Use side-by-side compositions when they improve understanding without compromising the readability of either the text or the figure.

Consult `references/visual-inspiration.md` when additional visual ideas would be useful. Treat existing examples as inspiration, not boundaries.

Preserve factual and structural accuracy. Visual variety should emerge naturally from the content, not from a quota or a desire to showcase techniques. Plain prose remains equally valid when it is the clearest form of explanation.

## Layout coherence

Keep content alignment, spacing, reading width, and visual hierarchy coherent across the document. Carded and open sections may coexist when the difference is intentional and their content baseline stays stable. Do not remove section padding merely to make an open layout; use `.section-open` to drop the visible surface while preserving alignment.

## External visual resources

Feel free to search for and reference existing images, illustrations, diagrams, and figures when they improve the explanation.

Direct image URLs, local files, and embedded resources are all valid. Downloading or embedding images is not required.

Choose relevant, accurate, and usable visuals from any suitable source. Respect usage rights and include source links where practical. Do not fabricate image URLs or source information.

## Workflow

1. Read `assets/style.css` and `assets/interactions.js` as the canonical implementation. Consult `references/design-system.md` for detailed visual guidance and `references/components.html` for component examples when needed.
2. Develop the content and structure according to the user request, without imposing a teaching framework. Preserve the canonical visual baseline and add narrowly scoped styles or behaviors for new components.
3. Save a complete `.html` file at the requested path or an available artifact directory. Embed `style.css` and `interactions.js` directly. Keep the core document usable offline without a build step, CDN, framework, or remote font; external images and links are allowed under **External visual resources**. `interactions.js` creates the progress bar and the lightbox shell automatically when they are omitted; no boilerplate is required beyond the content markup.
4. Check visual consistency, **desktop Chrome 1440×900 (minimum 1280 wide)**, readability, accessibility, valid internal links, and any implemented interactions. **Do not test mobile widths; this design intentionally has no mobile breakpoints.** Check factual claims and source references when relevant. If a browser is available, inspect the page and test its controls; otherwise perform a static check and disclose meaningful limitations. Deliver the actual HTML file or link.

## Visual design (strict defaults)

The supplied `assets/style.css` is canonical for tokens and component styling; `assets/interactions.js` is canonical for shared behavior. The values below are a quick reference; if they disagree, those files win.

- Page `#f7f8fa`, white reading surfaces, primary text `#172333`, secondary text `#536376`, fine borders `#dce3eb`, light code panel `#f7f9fc`. The hero shares the page canvas (`--paper`) rather than sitting on a dark band: a 48px/700 Chinese serif H1 carries the gradient `#3f60dc → #674be2 → #8740d0 → #a439ae`. Apply that gradient only to the hero H1 — never to other headings, cards, controls, or body text — and keep the solid-ink fallback for print. Retain the canonical CSS variables.
- Semantic accents: blue `#235caa` / `#eaf2ff`, green `#167764` / `#e6f5ef`, orange `#aa5a16` / `#fff2df`, violet `#6d4a9c` / `#f1ebfa`. Use them consistently to communicate distinctions; do not rely on color alone.
- Use the `Kalam`-first sans stack for prose, 16px/1.8 body: Latin letters and digits take the handwriting face when it is installed, while Chinese falls through to the platform CJK sans; machines without `Kalam` fall back to the system stack with no layout break. The hero H1 alone uses the serif stack `--serif` (`Songti SC`, `SimSun`, `STSong`, `Noto Serif CJK SC`, `Source Han Serif SC`, `Georgia`, serif) and does not follow the global `h1` clamp. At desktop widths the `h2` clamp resolves to 34px; keep it rather than adding new breakpoints. Default wrapper max-width 1080px with 24px horizontal padding; white section surfaces with 18px radius, thin border, 26px gap, 38px padding at desktop. Inner cards use 12px radius and 18px padding. Maintain generous whitespace and hierarchy.
- Use the light hero treatment when a hero fits: eyebrow, gradient serif H1, and short lead on the page canvas, with tighter vertical padding than a section. For multi-section documents, the sticky light navigation is the default chrome; its surface and rule appear only once it docks, so the introduction keeps a clean edge, and when it overflows it centers the active entry. Use as many short entries as the document needs, keep labels short, and let the nav scroll horizontally if necessary. **No left sidebar, no second header, and no brand bar — the nav bar is the only chrome above the content.** Section kickers, numbered labels, tags, lead paragraphs, and multi-column comparisons are available visual patterns, not required document structure. Adapt layouts to the material, including wider or asymmetric components where useful. Do not add mobile-specific reflow.
- **Reading progress:** a 3px fixed bar at the very top, gradient `#8b4fe8 0%, #a752bc 55%, #c0508f 100%`. It and the hero H1 gradient are the only gradients in the document. No shadow, no glow, no animation beyond width following scroll. `interactions.js` creates the bar if the page omits `#progress`.
- Avoid decorative gradients (except the reading bar and the hero H1), glassmorphism, neon, heavy shadows, ornamental blobs, decorative animation, arbitrary decorative accent colors, excessive empty space, and visual clutter.
- Visual restrictions apply to page chrome and decorative styling. A content-driven figure (heatmap, color space, field, spectrum, weights) may use additional colors or gradients when needed to encode the data accurately; keep those choices inside the figure and keep the surrounding page on the canonical palette.
- When using diagrams, use a calm palette, readable labels, clear lines/arrows, sufficient spacing, and accessible descriptions. Prefer inline SVG or HTML/CSS where suitable; retrieved figures and other visual forms are allowed. Prevent overlap and clipping; put a very detailed wide diagram in a horizontally scrollable container rather than shrinking it. Do not add mobile-specific figure breakpoints.
- When using code, use the labeled editor panel (`.code-wrap`), not a bare dark rectangle: a slim header with three iOS-style red/yellow/green dots, a filename/language label, and the copy button, followed by a light code surface (`#f7f9fc`) with dark monospaced text and restrained token colors. Languages are tokenized automatically from `data-lang` or the extension in `data-label` (c/cpp, js/ts, python, shell, go, rust, java, json), coloring keywords, strings, numbers, comments, and calls; unknown languages and hand-written `tok-*` spans stay untouched. Inline `code` and `tt` use a `#f9f2f4` fill, `#c7254e` text, 3px radius, `Hack`/`Droid Sans Fallback` monospace, and no border or wrapping; that chip treatment resets inside `pre`. Escape HTML-sensitive characters and preserve horizontal scrolling. Use subtle row rules for tables and the supplied callout, card, button, and control styles when appropriate.
- **Images and diagrams:** content images (`main img`) and diagrams marked `data-zoom` open an in-page modal preview on click or Enter. Close it with the close button, a backdrop click, or Escape; return focus to the trigger. `interactions.js` creates the lightbox shell if it is absent and renames internal SVG IDs in the clone, so the page only needs the image or `data-zoom` element. Do not add an external lightbox library.
- **Code copy:** every `pre` gets a click-to-copy button automatically (`.code-wrap` + `.copy-code`). Use the Clipboard API with an `execCommand` fallback so it also works from `file://`; verify the fallback result and show a failure state when copying fails. Keep horizontal scrolling inside the code block.

## Assets

- `assets/style.css`: canonical visual baseline extracted from the original Crazy OS guide, with the reading progress bar added. Embed it in the final HTML.
- `assets/interactions.js`: reusable progress, navigation, code-copy, and lightbox behaviors, including auto-created progress/lightbox shells and clone-safe SVG IDs. Embed it in the final HTML.
- `references/components.html`: a gallery of isolated components, linked to the canonical CSS/JS. Each specimen is optional; its page chrome and ordering are demo-only, not a page outline.
- `references/design-system.md`: visual tokens, component recipes, page chrome, and presentation quality checks.
- `references/visual-inspiration.md`: Optional inspiration for visual forms, illustration styles, media choices, and exemplary explanatory works. Read when useful; not a required step for every document.
