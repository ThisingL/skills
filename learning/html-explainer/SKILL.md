---
name: html-explainer
description: "Shared visual expression and HTML implementation skill for explanatory and educational documents. Use when creating or updating HTML explanations, visual walkthroughs, interactive learning artifacts, or classrooms, either directly or as the HTML foundation of another skill. Provides a consistent visual design language, expressive diagrams, visual composition, reusable CSS/JavaScript assets, and HTML delivery guidelines without prescribing explanation depth, teaching methodology, content scope, or publication lifecycle. Desktop Chrome only."
metadata:
  version: "1.4.0"
---

# HTML Explainer

Create clear, expressive, and visually coherent HTML documents using the visual design language of the Crazy OS guide.

This skill is both a standalone HTML explanation skill and a shared visual foundation for other skills.

It governs how knowledge is visually expressed and implemented in HTML: visual hierarchy, composition, diagrams, illustrations, interactions, reusable components, and design assets.

It does not prescribe what knowledge must be covered, how deeply it should be explained, how teaching should proceed, or when content should be published.

**Language:** use the user's requested language throughout the generated document, including headings, body text, captions, diagram labels, controls, and page metadata. Preserve technical terminology, original quotations, code identifiers, commands, API names, and file paths where appropriate. Do not accidentally inherit placeholder UI text from the component gallery. Built-in copy and zoom chrome follows `<html lang>` for Chinese and English; for other languages, override its labels with the `data-ui-*` attributes documented in `references/design-system.md`.

## Usage and ownership

This skill can be used directly or as a shared foundation.

When used directly, determine the content, explanation scope, narrative, and deliverable according to the user's request, then create the requested HTML artifact.

When used by another skill, follow that skill's content scope, explanation strategy, publication boundaries, output paths, and document lifecycle. Apply this skill's visual expression and HTML implementation guidelines within those boundaries.

Do not expand the requested content, turn a partial update into a complete document, introduce a teaching dialogue, or take over the calling skill's workflow merely because this foundation has been loaded.

Creating a new HTML document and incrementally updating an existing HTML document are both supported.

## Scope and creative freedom

This skill defines a visual design language, not a teaching methodology, document template, or component whitelist.

- Determine the content, narrative, explanation depth, and examples according to the user's request when using this skill directly. When another skill supplies these decisions, preserve its intended scope and constraints while retaining creative freedom over visual expression and composition.
- Choose, combine, modify, or invent visual components and interaction patterns as needed while preserving the established design language.
- Treat the component gallery as a visual vocabulary containing reusable UI components and expressive visual examples. Borrow techniques and implementation ideas rather than copying complete compositions. No demonstrated component, visual form, layout, or section is mandatory.
- Use components selectively. Do not introduce cards, callouts, diagrams, animations, or interactive elements merely to showcase the available component library; plain prose should carry the explanation when it is enough.
- Follow the user's explicit requirements, including any requested departures from these visual defaults.

## Visual expressiveness

Treat visual explanation as a first-class part of the document, not merely as decoration around prose.

Actively identify opportunities to make important relationships, structures, mechanisms, and changes visible. Consider what a meaningful illustration or interactive representation could communicate more directly than prose or a generic UI component.

Prefer content-specific visual representations when they offer greater explanatory value. Explore beyond generic boxes and arrows through engineering illustrations, spatial compositions, scientific visualization, visual metaphors, detailed annotations, animations, simulations, and other subject-specific forms.

Choose the visual medium freely. Draw, retrieve, generate, or combine visual resources according to the needs of the content and the available capabilities. Search for existing high-quality visuals when they can communicate an idea more effectively than recreating it.

Give illustrations sufficient space to remain legible. Integrate visuals naturally with surrounding text rather than forcing them into repetitive cards or equal-width columns.

Use the visual examples in `references/components.html` and the ideas in `references/visual-inspiration.md` to expand the range of representations considered. Treat them as inspiration, not boundaries.

Preserve factual and structural accuracy. Visual richness should emerge naturally from the content, not from a quota or a desire to showcase techniques. Plain prose remains equally valid when it is the clearest form of explanation.

Make the structure of knowledge visible. When objects, spatial relationships, data representations, state transitions, control flow, quantitative relationships, or abstract mechanisms are difficult to understand through prose alone, choose a visual representation that directly expresses the underlying relationship.

A diagram is not merely text arranged in boxes. Give important figures enough space, make their objects and relationships recognizable, and connect them clearly to the surrounding explanation. Interactive demonstrations should change meaningful variables, conditions, or states and reveal their consequences.

## Layout coherence

Keep content alignment, spacing, reading width, and visual hierarchy coherent across the document. Carded and open sections may coexist when the difference is intentional and their content baseline stays stable. Do not remove section padding merely to make an open layout; use `.section-open` to drop the visible surface while preserving alignment.

## External visual resources

Feel free to search for and reference existing images, illustrations, diagrams, and figures when they improve the explanation.

Direct image URLs, local files, and embedded resources are all valid. Downloading or embedding images is not required.

Choose relevant, accurate, and usable visuals from any suitable source. Respect usage rights and include source links where practical. Do not fabricate image URLs or source information.

## Workflow

### 1. Establish the rendering context

Determine the intended content scope, audience, output location, and whether the task creates a new document or updates an existing one.

When used as a shared foundation, accept these decisions from the calling skill or current task context. Do not restart content planning or impose a separate document-generation workflow.

### 2. Load the canonical foundation

Before creating a new HTML document, or designing substantial new visual content, locate and read the actual design guidance and relevant canonical assets.

- `assets/style.css` is the canonical visual implementation.
- `assets/interactions.js` is the canonical shared interaction implementation.
- `references/design-system.md` defines the visual language and implementation conventions.
- `references/components.html` provides component examples and visual specimens.
- `references/visual-inspiration.md` provides additional visual approaches and inspiration.

Read the design guidance before making important visual decisions. Consult the relevant component examples and visual inspiration when designing diagrams, compositions, simulations, or interactive elements.

A skill name, description, remembered style, or partial preview is not a substitute for the actual required guidance and assets.

Use file-reading and file-manipulation tools to obtain complete canonical assets for embedding. Do not reconstruct them from memory, manually approximate them, or mistake a truncated tool preview for the complete file.

### 3. Design the visual expression

Choose the clearest representation of the intended knowledge while preserving the canonical visual language.

Use prose, diagrams, illustrations, code, formulas, comparisons, annotations, animations, or interactive demonstrations according to their actual explanatory value.

The caller's teaching and narrative decisions remain intact. Do not add unrelated content or reveal answers that have intentionally been withheld.

### 4. Create or update the HTML

For a new document, embed the complete canonical CSS and JavaScript assets into the final HTML.

Use narrowly scoped additional styles and scripts for document-specific diagrams, layouts, simulations, and interactive behavior. Do not duplicate shared navigation, code-copy, image-preview, or reading-progress implementations.

For an existing document, inspect its relevant content, embedded assets, component conventions, and existing interactions before editing.

Preserve compatible embedded assets, stable identifiers, existing links, and working interactions. Update the affected content and local behavior rather than regenerating the entire document.

Do not automatically replace an existing document's embedded design system merely because a newer foundation is installed. Migrate the visual baseline only when explicitly requested or necessary for the current task, after checking compatibility.

Keep the core document usable locally without a build step, CDN, framework, remote font, or installed Skill directory. External images, source references, and deliberately linked local resources remain allowed under the existing resource policy.

### 5. Verify and deliver

For newly created documents, verify that the intended canonical assets were completely embedded, shared behavior is not loaded more than once, and the resulting HTML contains the actual requested content.

For substantial layout changes or interactive additions, inspect readability, alignment, figure legibility, internal links, resource references, and implemented behavior.

When a browser is available, check desktop Chrome at 1440×900, with a minimum supported width of 1280px. Do not introduce mobile breakpoints or mobile-specific testing.

For incremental text-only changes, verify the affected content and links without unnecessarily repeating the entire visual and interaction test suite.

If a required tool, asset, or browser is unavailable, disclose the actual limitation. Do not claim that assets were loaded, embedded, or tested without evidence.

Return the actual HTML path or follow the calling skill's existing delivery convention.

## Visual design (strict defaults)

The supplied `assets/style.css` is canonical for tokens and component styling; `assets/interactions.js` is canonical for shared behavior. The values below are a quick reference; if they disagree, those files win.

- Page `#f7f8fa`, white reading surfaces, primary text `#172333`, secondary text `#536376`, fine borders `#dce3eb`, light code panel `#f7f9fc`. The hero shares the page canvas (`--paper`) rather than sitting on a dark band: a 48px/700 Chinese serif H1 carries the gradient `#3f60dc → #674be2 → #8740d0 → #a439ae`. Apply that gradient only to the hero H1 — never to other headings, cards, controls, or body text — and keep the solid-ink fallback for print. Retain the canonical CSS variables.
- Semantic accents: blue `#235caa` / `#eaf2ff`, green `#167764` / `#e6f5ef`, orange `#aa5a16` / `#fff2df`, violet `#6d4a9c` / `#f1ebfa`. Use them consistently to communicate distinctions; do not rely on color alone.
- Use the `Kalam` + `LXGW WenKai GB Screen` stack for prose, 16px/1.8 body: Latin letters and digits take the `Kalam` handwriting face, Chinese takes `LXGW WenKai GB Screen` (WenKai GB Screen), both when installed; machines without either fall back to the system stack with no layout break. The hero H1 alone uses the serif stack `--serif` (`Songti SC`, `SimSun`, `STSong`, `Noto Serif CJK SC`, `Source Han Serif SC`, `Georgia`, serif) and does not follow the global `h1` clamp. At desktop widths the `h2` clamp resolves to 34px; keep it rather than adding new breakpoints. Default wrapper max-width 1080px with 24px horizontal padding; white section surfaces with 18px radius, thin border, 26px gap, 38px padding at desktop. Inner cards use 12px radius and 18px padding. Maintain generous whitespace and hierarchy.
- Use the light hero treatment when a hero fits: eyebrow, gradient serif H1, and short lead on the page canvas, with tighter vertical padding than a section. For multi-section documents, the sticky light navigation is the default chrome; its surface and rule appear only once it docks, so the introduction keeps a clean edge, and when it overflows it centers the active entry. Use as many short entries as the document needs, keep labels short, and let the nav scroll horizontally if necessary. **No left sidebar, no second header, and no brand bar — the nav bar is the only chrome above the content.** Section kickers, numbered labels, tags, lead paragraphs, and multi-column comparisons are available visual patterns, not required document structure. Adapt layouts to the material, including wider or asymmetric components where useful. Do not add mobile-specific reflow.
- **Reading progress:** a 3px fixed bar at the very top, gradient `#8b4fe8 0%, #a752bc 55%, #c0508f 100%`. It and the hero H1 gradient are the only decorative color gradients in the page chrome; functional navigation edge masks are allowed. No shadow, no glow, no animation beyond width following scroll. `interactions.js` creates the bar if the page omits `#progress`.
- Avoid decorative gradients (except the reading bar and the hero H1), glassmorphism, neon, heavy shadows, ornamental blobs, decorative animation, arbitrary decorative accent colors, excessive empty space, and visual clutter.
- Visual restrictions apply to page chrome and decorative styling. A content-driven figure (heatmap, color space, field, spectrum, weights) may use additional colors or gradients when needed to encode the data accurately; keep those choices inside the figure and keep the surrounding page on the canonical palette.
- When using visuals, preserve readable labels, clear relationships, sufficient spacing, and factual accuracy. Choose the medium according to the content rather than a fixed medium preference. Figures may have their own visual treatment while the surrounding document preserves the canonical design language. Prevent overlap, clipping, and illegibly small details. Give complex figures sufficient width; use horizontal scrolling when genuinely needed. Do not add mobile-specific figure breakpoints.
- When using code, use the labeled editor panel (`.code-wrap`), not a bare dark rectangle: a slim header with three iOS-style red/yellow/green dots, a filename/language label, and the copy button, followed by a light code surface (`#f7f9fc`) with dark monospaced text and restrained token colors. Languages are tokenized automatically from `data-lang` or the extension in `data-label` (c/cpp, js/ts, python, shell, go, rust, java, json), coloring keywords, strings, numbers, comments, and calls; unknown languages and hand-written `tok-*` spans stay untouched. Inline `code` and `tt` use a `#f9f2f4` fill, `#c7254e` text, 3px radius, `Hack`/`Droid Sans Fallback` monospace, and no border or wrapping; that chip treatment resets inside `pre`. Escape HTML-sensitive characters and preserve horizontal scrolling. Use subtle row rules for tables and the supplied callout, card, button, and control styles when appropriate.
- **Images and diagrams:** content images (`main img`) and diagrams marked `data-zoom` open an in-page modal preview on click or Enter. Close it with the close button, a backdrop click, or Escape; return focus to the trigger. `interactions.js` creates the lightbox shell if it is absent and renames internal SVG IDs in the clone, so the page only needs the image or `data-zoom` element. Do not add an external lightbox library.
- **Code copy:** every `pre` gets a click-to-copy button automatically (`.code-wrap` + `.copy-code`). Use the Clipboard API with an `execCommand` fallback so it also works from `file://`; verify the fallback result and show a failure state when copying fails. Keep horizontal scrolling inside the code block.

## Assets

- `assets/style.css`: canonical visual baseline extracted from the original Crazy OS guide, with the reading progress bar added. Embed it in the final HTML.
- `assets/interactions.js`: reusable progress, navigation, code-copy, and lightbox behaviors, including auto-created progress/lightbox shells and clone-safe SVG IDs. Embed it in the final HTML.
- `references/components.html`: a visual vocabulary gallery containing canonical UI components and concrete knowledge-visualization specimens, linked to the canonical CSS/JS. Inspect relevant specimens for substantive illustrations; borrow techniques and implementation ideas, not fixed templates. Its page chrome and ordering are demo-only.
- `references/design-system.md`: visual tokens, component recipes, page chrome, and presentation quality checks.
- `references/visual-inspiration.md`: companion inspiration guide for visual forms, illustration styles, media choices, retrieved visuals, and exemplary explanatory works. Consult for substantive visual explanations as described in Workflow.
