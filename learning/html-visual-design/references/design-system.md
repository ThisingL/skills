# Design reference · Crazy OS visual teaching style

This design system was extracted from the original Crazy OS guide (the reference page is not bundled). The stylesheet is the source of truth. Keep the outer reading surface consistent and choose the components inside it to suit the content.

## Reading first

Inside a section, start with plain paragraphs on white. A shared left edge, a readable line length and a little space between paragraphs usually supply all the structure a passage needs. Use emphasis where the meaning turns. Let the reader continue down the page without decoding a new layout for each thought.

- In the [annotated sentence](annotation.html#reading), the reader can see exactly which words the translation applies to. The explanation carries on immediately below. Ordinary prose works on its own when no mark is needed.
- In the [bridge passage](bridge.html#passage), the sentence gives the loading rule. The illustration lets the reader vary a load and the limit independently. The next paragraph connects that observation to the claim being explained. Preserve this connection when adapting a figure.
- If a paragraph already says what stays the same, a badge for each value and a second summary in a panel make the reader compare three versions of the same claim. Keep the clearest version. Use aligned columns only when readers need to look back and forth between genuinely different values.

### Reading structure

Use one white card per main heading, regardless of page length. Retain the shared border, rounded corners and inset. Leave the optional hero on the cool gray canvas. A [single passage](reading.html#exception) can stand alone in one card without navigation.

With multiple main headings, use sibling sections and a sticky table of contents as in the [math example](math.html). Place both the navigation and the main wrapper directly under `body`. Link to each section's ID in order. Keep subheadings, paragraphs and illustrations together inside the corresponding section.

```html
<nav class="nav" aria-label="目录"><div class="wrap">
  <a href="#slope">斜率</a>
  <a href="#limit">极限</a>
</div></nav>
<main class="wrap">
  <section id="slope"><h2>两点之间有多陡？</h2>…</section>
  <section id="limit"><h2>两点靠近时会怎样？</h2>…</section>
</main>
```

## Palette

| Token | Hex | Purpose |
|---|---|---|
| `--paper` | `#f7f8fa` | Page canvas |
| `--white` | `#fff` | Reading surfaces |
| `--ink` | `#172333` | Main text |
| `--sub` | `#536376` | Secondary text, captions |
| `--faint` | `#7b8a99` | Tertiary text, gallery meta |
| `--line` | `#dce3eb` | Fine borders |
| `--blue` / `--bluebg` | `#235caa` / `#eaf2ff` | Primary concept, current state |
| `--green` / `--greenbg` | `#167764` / `#e6f5ef` | Result, completed state, second entity |
| `--orange` / `--orangebg` | `#aa5a16` / `#fff2df` | Warning, distinction, exceptional path |
| `--violet` / `--violetbg` | `#6d4a9c` / `#f1ebfa` | Auxiliary concept or separate layer |
| `--dark` | `#152438` | Reserved dark surface; the default code panel is light |
| Inline code | `#f9f2f4` / `#c7254e` | Inline code fill / text |
| Hero | `#f7f8fa` (`--paper`) | Light introduction surface; the H1 carries the type gradient |
| Diagram / lab | `#f8fafc` | Neutral diagram surface |

Use the semantic accents as a visual vocabulary rather than a decorative rainbow. For two comparable entities, assign two colors and maintain that mapping across the diagram, text and interaction. Use dark primary text on tinted surfaces; color accents supplement labels, not replace them.

The page chrome allows two decorative color gradients; functional navigation edge masks are not decorative gradients. The 3px reading progress bar fixed at the top (`#8b4fe8` → `#a752bc` → `#c0508f`) is chrome. The hero H1 uses `#3f60dc` → `#674be2` → `#8740d0` → `#a439ae`, clipped to the glyphs with `background-clip: text`; that gradient belongs to the hero title alone and must not appear on other headings, cards, buttons, or body text. Content-driven figures (heatmaps, color spaces, fields, spectra, weights) may use additional colors or gradients when needed to encode data accurately; keep those inside the figure and keep the surrounding page on the canonical palette.

Typography uses `Kalam` then `LXGW WenKai GB Screen` ahead of the system sans stack for prose, so Latin letters and digits take the `Kalam` handwriting face and Chinese takes the `LXGW WenKai GB Screen` face; when either is missing the stack degrades to the system sans with no layout change. The hero H1 uses `--serif` (`"Songti SC", "SimSun", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", Georgia, serif`), and `--mono` (`"Hack", ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace`) stays reserved for code panels, labels, and kickers. Hack is the first choice and falls back to the system monospace stack when it is not installed; do not load a remote font. Inline `code` uses `"Hack", "Droid Sans Fallback", monospace` and stays on one line.

The hero H1 is fixed at 48px/700 with `line-height: 1.24` and `letter-spacing: 0`; it does not follow the global `h1` clamp. It sizes to its own text (`width: max-content`, capped at the wrapper width) so short and long titles both show the full ramp, carries a little bottom padding so the clipped gradient covers descenders, wraps naturally on long titles, and prints as solid `--ink` text instead of transparent glyphs.

## Shared behavior

Reusable behavior lives in `assets/interactions.js` (progress, nav highlight, nav docking, nav auto-scroll, code copy, lightbox); gallery chrome is demo-only and not part of the design system.

The page-chrome nav keeps its links on the page canvas and starts without background or rule, so the introduction area has no stray separator. Once the bar docks at the top it regains its surface and hairline (180ms). Only the `body`-level nav is affected; demo navs inside specimens keep their static styling, and pages without a hero start docked.

The active link follows the section reaching its anchor offset, using its scroll margin and the navigation height. Test a short section between longer ones in both directions. Near the bottom two links may land at the same scroll position. The selected anchor should remain active even when only the URL fragment changes.

When the nav overflows horizontally, the newly active entry is centered at each active-section change so the neighbouring entries stay visible. The bar keeps its manual horizontal scroll between changes and never moves the page vertically; a nav without overflow is left untouched.

The native scrollbar is hidden and each edge fades over 32px only while that side still hides entries, so the cut-off text never ends on a hard edge. Reaching either end removes that side's fade, and a nav without overflow shows neither scrollbar nor fade. Trackpad panning and Shift+wheel still scroll the bar.

While the nav overflows, two borderless chevron buttons sit outside the reading column in the page gutter: transparent background, `--sub` glyphs, `--bluebg` on hover, no shadow. They step the bar by 60% of its width, keep their slot when disabled at either end, never move the page, and disappear entirely when the nav fits. Final HTML must inline both `style.css` and `interactions.js`. The script creates a missing progress bar and, when a zoomable image or `[data-zoom]` element exists, a missing lightbox shell. It also gives cloned SVG definitions unique IDs and rewrites their internal references.

The copy button and auto-created lightbox follow the document language: Chinese labels for `lang="zh"`, English otherwise. For a third language, override them on `<html>` with `data-ui-copy`, `data-ui-copied`, `data-ui-copy-failed`, `data-ui-copy-aria`, `data-ui-preview`, `data-ui-close`, `data-ui-nav-prev`, and `data-ui-nav-next`. Copy failures show the failure label for 1.4 seconds instead of reporting success.

Code panels use header `#eef3f9`, body `#f7f9fc`, border `#dce3eb`, and restrained token colors: keyword `#235caa`, string `#167764`, number `#aa5a16`, comment `#7b8a99`, function `#6d4a9c`. The header carries the filename/language label, the copy button, and three iOS system-color dots (`#ff3b30`, `#ffcc00`, `#34c759`); do not fall back to a bare dark `pre` rectangle. Inline `code`/`tt` use the pink `#f9f2f4` chip with `#c7254e` text and no border; inside `pre` the chip fill, text color, padding, and nowrap reset.

Tokens are produced automatically from `data-lang` or the extension in `data-label` for c/cpp, js/ts, python, shell, go, rust, java, and json. A block whose language is unrecognized, or that already carries hand-written `tok-*` spans, is left exactly as authored; the tokenizer is a visual aid, not a parser, so template and metaprogramming edge cases may be approximated.

## Mathematical notation

Use native MathML for structured expressions in desktop Chrome. It works directly in the HTML. A short symbol can sit in prose. For a display equation use the shared wrapper below. Add `start` for left alignment beside a diagram. Preserve the existing `.formula` style for simple text where appropriate.

```html
<div class="equation">
  <math display="block">
    <mi>m</mi><mo>=</mo>
    <mfrac>
      <mrow class="math-focus"><mi>Δ</mi><mi>y</mi></mrow>
      <mrow><mi>Δ</mi><mi>x</mi></mrow>
    </mfrac>
  </math>
</div>
```

- [Notation](math.html#notation) uses `mi` for identifiers, `mn` for numbers, `mo` for operators and `mtable` for matrices. Group multi-token operands with `mrow`. Keep the parentheses of a short function call inside its own group so they do not stretch to the height of a neighboring fraction.
- [Derivation](math.html#derivation) pairs each transformation with its justification. Keep original domain restrictions visible after simplification. The controls are optional. Static lines work well when readers need to compare adjacent steps.
- [Linked terms](math.html#secant) shares one parameter between geometry, numbers and the caption. Toggle the relevant term with a native button and pair color with labels or line style. Use `document.createElementNS` with the MathML namespace for dynamic tokens. Handle undefined values before division.
- Check normal-size fractions, roots, limits and signs. Keep the entire expression reachable inside its own scroll area. For a long derivation prefer a break at a meaningful equality. Avoid shrinking the entire page, unrendered TeX delimiters, remote typesetters and screenshots of formulas.

## Illustration and diagram conventions

The canonical design language defines the surrounding document, not the geometry or rendering technique of every illustration.

Visuals may use engineering linework, spatial arrangements, scientific graphics, annotated sketches, photographs, original figures, interactive models, or other content-specific representations.

Use geometry, linework, color, and visual emphasis to show what happens to the subject. A connector should express a specific relationship such as a path, dependency or transfer. Avoid turning a list of steps into a row of cards with arrows.

When drawing SVG diagrams, choose a viewBox appropriate to the content. Preserve readable labels, adequate spacing, clear relationships, and unique IDs for definitions and markers. Avoid unnecessary overlaps, ambiguous connections, and arrows crossing text. Typical neutral arrow stroke is `#708198`; use explicit arrowheads where direction matters.

Technical illustrations should preserve factual and structural relationships. Distinguish schematic models and visual metaphors from literal physical representations when necessary.

Use captions and accessible descriptions where appropriate. Inspect illustrations at their actual rendered size, and give complex figures sufficient width.

For a specific technique, find its specimen ID in [visual inspiration](visual-inspiration.md) and inspect just that example in the gallery.

### Figure composition

Let an illustration sit directly in the reading surface when the surrounding space already groups it with the prose. Use a distinct `.diagram` surface when it helps separate the workspace from the text. Keep labels and controls with the objects they describe.

Give figures adequate space according to their complexity. Prefer the full available content width when a large illustration contains substantial structural detail, labels, or annotations. Side-by-side compositions remain valid when both text and visuals retain comfortable reading sizes.

Preserve coherent alignment, spacing, and visual hierarchy with the surrounding document. Content-specific illustrations may introduce their own visual techniques and colors when these serve an explanatory purpose.

### Local layout choices

These examples apply to a figure or a passage. The surrounding document is free to use a different composition.

| When the reader needs to… | Try | Example |
| --- | --- | --- |
| Follow a change without losing their place | Keep the object stable and vary the visible path or state beside it | [Exam papers](reading.html#exception) |
| Compare a possible route with an impossible shortcut | Draw both over the same terrain with distinct line styles | [River crossing](components.html#diagram) |
| Scan a detailed drawing after reading a paragraph | Constrain the prose alone and let the figure use the full content width | [Wide figure](components.html#layout-study) |
| Refer back and forth between a graphic and a short note | Give the graphic the larger column. Align the note with the relevant part of the graphic | [Side note](components.html#layout-study) |
| Find a particular object in a dense view | Place the label at the object or use a leader to an uncluttered margin | [Page detail](components.html#visual-detail) |
| Trace a branch in source code | Keep the explanation beside the code. Drive the highlighted line and note from the same state | [Execution trace](components.html#visual-execution) |

For example, a local rule such as `.wave-study p { max-width: 44em; }` leaves the neighboring SVG free to expand. A grid with `minmax(0, 1.9fr) minmax(0, 1fr)` gives a short note less space than the plot. Adjust these values to the actual text. Look for awkward short final lines, wide gaps between related elements and accidental changes to the left margin. Keep custom spacing local to the passage.

**Check final size.** An SVG with a 960-unit viewBox displayed at 600px scales a 16-unit label to 10px under uniform width scaling. Inspect at normal zoom. For a transformed SVG text element, its font size times `Math.hypot(ctm.c, ctm.d)` using `getScreenCTM()` estimates the on-screen em height in CSS pixels. If labels are hard to read, widen the figure, move a note into HTML or redraw the geometry at the available width. The wave example uses the last approach. Keep zoom for inspecting detail.

**Keep examples portable.** Borrow the matching stylesheet, markup and local script together. Scope selectors and IDs to the new instance, including SVG patterns and markers. Styles needed by a zoomed SVG should also match its clone outside the original container. Move example controls only when the interaction itself serves the content.

### Repeated and draggable figures

The [leaf](components.html#visual-curve) and [binary search](components.html#visual-execution) examples can be reused side by side. Keep each figure's state in its own closure. The gallery section ID is only a link target. Copy the inner example and use a unique anchor for each enclosing section.

```js
document.querySelectorAll('.example:not([data-viz-ready])').forEach(root => {
  root.dataset.vizReady = '';
  const slider = root.querySelector('input');
  const value = root.querySelector('output');
  const draw = () => { value.textContent = slider.value; };
  slider.addEventListener('input', draw);
  draw();
});
```

Run this after the markup is available. In an incremental document, preserve earlier state and initialize any new instances. Each SVG paint server still needs a document-wide unique ID. See [page detail](components.html#visual-detail) for local pattern references.

For direct manipulation, keep the drag target stable while updating the drawing. Capture the pointer, measure displacement in the displayed coordinate system and support arrow keys and reset. In the leaf example the SVG fits its box exactly. For letterboxed or transformed artwork convert pointer coordinates through the inverse screen transform. Keep dragging and zooming on separate targets.

### Retrieved images and original figures

External images may be loaded directly through valid image URLs. Downloading or embedding them is optional.

Give an image enough width to stay legible, keep its native aspect ratio, and avoid cropping that removes labels, legends, or relevant context. A short caption that states what the figure shows is enough; add a source link where practical.

Use semantic `figure`, `img`, and `figcaption` elements with meaningful alternative text. External images should integrate with the canonical layout and remain compatible with the existing image zoom behavior.

```html
<figure>
    <img
        src="DIRECT_IMAGE_URL"
        alt="Description of the visual"
        loading="lazy"
    >

    <figcaption class="small">
        Description of the figure.
        <a href="SOURCE_PAGE_URL">Image source</a>
    </figcaption>
</figure>
```

Use actual image and source URLs. Include concise attribution where practical and respect applicable usage rights. Reuse `.wrap img`, `.caption`, and `.source` where they already exist; no new CSS class is required for this pattern.

## Component lookup

Use these recipes on demand. The presence of a class in the shared stylesheet is no reason to add an element.

| Component | Markup / classes | Usage |
|---|---|---|
| Introduction | `header.hero > .wrap > .eyebrow, h1, p` | Optional introduction on the page canvas: 48px serif gradient H1 with optional eyebrow and short lead; tighter vertical padding than a section |
| Table of contents | `nav.nav > .wrap > a[href="#id"]` | Anchor navigation; the only page chrome. Its surface and rule stay hidden until the bar docks at the top |
| Progress | `#progress` | 3px fixed reading bar, gradient; auto-created if omitted |
| Reading area | `main.wrap > section` | One pure white card per main section, with an `id` for navigation targets |
| Heading | `.kicker`, `h2`, `p.lead` | Optional kicker, heading and lead treatments |
| Comparison | `.grid2` / `.grid3 > .panel` | Align comparable values on the same criteria |
| Tinted card | `.panel.blue` / `.green` / `.orange` / `.violet` | Reserve for a distinction the reader must track |
| Inline labels | `.tags` + `.tag` | Compact status indicators for controls |
| Illustration / diagram | `.diagram`, `figure`, custom compositions | Optional figure surfaces; SVG, images, HTML/CSS, and other suitable media |
| Important distinction | `.callout` / `.callout.warn` | A warning or exception that changes the reader's next action |
| Numbered sequence | `.steps > .item > div` | Steps the reader needs to identify by number |
| Data comparison | `.scroll > table` | Horizontal overflow if needed |
| Code panel | `.code-wrap` + `.code-head` + `pre` | Labeled editor panel: filename, copy, automatic token colors |
| Math | Inline `math` or `.equation > math[display="block"]` | Native notation, local horizontal overflow and optional `.math-focus` on a term |
| Inline code | `code`, `tt` | `#f9f2f4` fill, `#c7254e` text, 3px radius, no border, nowrap; resets inside `pre` |
| Code copy | `.code-wrap` + `.copy-code` | Auto-injected copy button, file:// fallback |
| Image / diagram zoom | `main img`, `[data-zoom]` | Click to open an in-page preview; lightbox shell is auto-created if absent |
| Lab | `.stepper`, `.buttons`, `button.primary`, `.stage`, `.log` | Optional interactive control styling |
| State / output | `.proc`, `.regs`, `.reg`, `.ins.next`, `.terminal[data-empty]` | Optional stateful teaching components; `data-empty` supplies localized empty text |
| Self-test | `details > summary + .answer` | Expandable content |
| References | `.source`, `footer` | Reference/link styling |

## Layout and accessibility

- Keep reading width comfortable (1080px overall; narrower lead text), consistent section spacing, moderate line lengths. The nav bar is the only chrome: no left sidebar, no brand header. Use native semantic headings, links, buttons and details. Use descriptive link text, visible keyboard focus, meaningful labels, and aria-live for dynamic feedback where appropriate.
- Keep motion optional and purposeful. Use no animation merely for decoration. If the example includes autoplay, include a pause control; don't automatically run it on page load.
- Avoid fixed heights for prose and clipping. Preserve horizontal scrolling for code and tables. Use UTF-8. Target desktop Chrome at 1440×900 (minimum 1280); no mobile breakpoints or mobile overflow checks. Add print styling if useful (base CSS includes it).

## Interaction requirements

- Plain content images and diagrams marked `data-zoom` open an in-page preview on click, Enter or Space. Links and nested controls retain their own actions. Tab and Shift+Tab stay inside the preview. Dismiss with the close button, backdrop or Escape to return focus to the trigger. The shared script creates the shell if absent.
- Every code block gets a click-to-copy button (`.copy-code`, auto-injected into `.code-wrap`). Use the Clipboard API with an `execCommand` fallback for `file://`; check the fallback return value and surface failure instead of showing a success state. Keep horizontal scrolling intact.
- The progress bar and lightbox labels should match the document language, not leak Chinese into an English page.
- Motion stays purposeful; autoplay needs a pause control and must not start on page load.

## Quality checklist

- [ ] Canonical visual tokens and stylesheet retained; decorative color gradients are limited to the reading bar and hero H1. Functional navigation masks and content-driven figure treatments are allowed.
- [ ] Visual identity remains consistent across existing and newly created components; no forced lesson outline.
- [ ] Each main `h2` has its own white `main.wrap > section`. For multiple main headings, verify one sticky link per card in the same order. A single white section containing several peer `h2` headings fails this check.
- [ ] With the inner framing stripped away, can the reader still follow the passage? Keep essential figures and their references together.
- [ ] What becomes easier to see, compare or do with each visual element restored? Remove redundant panels, repeated labels and summaries.
- [ ] Visuals use appropriate forms, media, and sufficient space, and are legible without color alone.
- [ ] Facts and source links checked where applicable.
- [ ] Unique IDs, including cloned SVG definitions, matching internal anchors, no remaining placeholders or broken controls.
- [ ] Core document: embedded canonical CSS and JS, usable without essential network dependencies. External visual resources are allowed.
- [ ] Images/diagrams open the modal preview and close via button, backdrop, and Escape; every code block copies successfully, and a failed copy reports failure.
- [ ] Desktop Chrome inspected at 1440×900 and 1280px wide. Check normal-size figures, adjacent text and transitions between surfaces. Exercise interactions, including reset, boundaries and intermediate frames where applicable.
- [ ] User receives the real HTML file and any meaningful limitations.
