---
name: html-visual-design
description: "Create or update explanatory HTML documents, visual walkthroughs, interactive learning artifacts and classrooms. Use directly or as the shared HTML foundation for another skill. Supplies the Crazy OS design language, visual examples, reusable CSS and JavaScript, and standalone delivery for desktop Chrome."
metadata:
  version: "1.9.0"
---

# HTML Visual Design

Make the explanation inviting to read. Start with a continuous article. A well-set passage can be a complete HTML document. Add visual detail where it lets the reader see something that takes effort to reconstruct from words.

## Ownership

When another skill supplies the scope, narrative, depth, publication boundary, output path or update policy, keep those decisions. Preserve deliberately withheld answers. A request for a new illustration or an addition to a classroom stays within that scope.

When invoked directly, use the user's brief to decide what to explain and deliver. Respect explicit requests to depart from the visual defaults. There is no required page outline, teaching sequence, component list or illustration count.

Use the requested language for headings, body, metadata, captions, diagram labels, controls and feedback. Keep technical names, quotations, code and paths intact. Set `<html lang>` correctly. Shared controls support Chinese and English. For other languages, use the `data-ui-*` overrides in the design guide.

## Reading surface

On new pages, follow the main headings, even for a brief explanation in a single HTML file. The white card groups a whole section. Set paragraphs and figures directly on it.

- Give each main heading (`h2`) its own pure white (`#fff`) `main.wrap > section` with a unique `id`. Keep these sections siblings. Keep subordinate headings (`h3`), prose and figures inside their parent card.
- For two or more sections, place a sticky `nav.nav` immediately before `main` as a direct child of `body`. Give each section one short link in reading order. Preserve the shared scroll and overflow behavior.
- A single passage with zero or one main heading can use one card without navigation. Keep the canvas and optional hero cool gray (`#f7f8fa`). Omit sidebars, brand bars and second headers.

## Visual principles

- **Keep a recognizable reading environment.** Use the supplied cool gray canvas, white reading surfaces, Kalam and LXGW WenKai GB Screen prose with system fallbacks, restrained borders, semantic accents and light code panels. Reserve decorative gradients for the serif hero title and reading progress. Avoid ornamental effects, heavy shadows, glass, neon and decorative motion.
- **Keep one reading path.** Align paragraphs on a common edge. Use comfortable line lengths, spacing and type to group ideas. Keep a sentence together. Avoid nested cards, a colored panel per step, and strips of badges repeating the text. Use a separate surface for a distinct task such as inspecting code or comparing values side by side.
- **Show the relationship.** Mark an ambiguous word in place. Draw the actual objects, geometry or change behind an example. Place the figure where the reader needs it and give it room beyond the prose width when useful. Let readers act on the object itself when practical. Avoid sequences of labeled boxes joined by arrows, including those drawn in SVG.
- **Keep the representation honest.** Show meaningful changes in response to controls. Keep labels, geometry, numbers and explanations in sync. Identify illustrative data, simplifications and changes of scale where readers could mistake them for measurements. Use additional colors or gradients inside a figure when they encode information. Provide cues beyond color.

Choose the medium that best shows the relationship. Draw, generate, retrieve or combine visuals as useful. Search for existing material when it would show the subject better. Direct image URLs, embedded resources and local files are allowed. Check relevance and usage rights, preserve important labels and include a source link where practical. Never invent a URL or attribution.

## Choose a reading example

For a new document or substantial visual work, start with the reading guidance in the [design guide](references/design-system.md). Inspect the closest complete example for composition. For a small edit, follow the existing document.

| Need | Where to look |
| --- | --- |
| A phrase or passage | [Annotated sentence](references/annotation.html#reading) · a single mark and continuous prose |
| A concrete example with a changing condition | [Bridge load limit](references/bridge.html#passage) · adjust the cargo or the sign in the scene |
| An action changes the path taken | [Exam papers](references/reading.html#exception) · act on the illustrated objects |
| A formula, geometric relationship or derivation | [Math examples](references/math.html#secant) · link notation to geometry |

For other relationships, consult [visual inspiration](references/visual-inspiration.md). Look up a [gallery specimen](references/components.html) by ID only when you need a specific technique. Borrow its local markup, styles and behavior. Leave the gallery frames, labels and layout behind.

## Implementation

**New document.** Obtain the complete canonical [CSS](assets/style.css) and [JavaScript](assets/interactions.js) with file tools and embed each exactly once in the final HTML. Use the caller's embedding helper if it already does this. A remembered style or truncated preview cannot substitute for the files. The assets govern exact values and behavior if a reference differs.

- Keep the core page usable locally without a build, framework, CDN, remote font or installed skill directory. External images, source links and intentional local references remain allowed.
- Scope styles, state and controls to each figure. When a visual repeats, initialize each instance once and keep SVG IDs unique across the document. Let the shared script handle progress, navigation, code highlighting, copy and preview.
- Supply escaped code in `<pre data-label="example.js"><code>…</code></pre>`. The script builds the light editor panel, labels and copy button. Use a filename or `data-lang` for highlighting. Keep horizontal overflow inside the panel.
- For structured formulas use native MathML. Keep long expressions inside `.equation`. Check notation, domain restrictions and any link between terms and figures. Read only the relevant math specimen.
- Content images in `main` support preview automatically. For a zoomable diagram, put `data-zoom` on the graphic or its non-interactive wrapper and provide an accessible name. Keep live controls outside the preview trigger.
- Use native controls and semantic headings, visible focus, meaningful labels and accessible descriptions. Make motion purposeful and user-controlled. Keep the information available without animation.

**Existing document.** Inspect its embedded assets, links, identifiers, component conventions and working interactions first. Modify the requested region and its local behavior. Preserve compatible assets, existing anchors and unrelated content. Migrate an older visual baseline only when explicitly requested or required for this task, after checking compatibility.

## Verification and delivery

- For new pages, verify that the requested content is present, both shared assets are complete and shared behavior runs once. Check internal links and resource references.
- Check the white background of each new section. Starting from the main headings, verify that each has its own card. For two or more, check that the sticky links reach those cards in order.
- Read a passage without its visual framing. Can you follow it continuously? Restore each highlight, panel or figure and ask what becomes easier to see, compare or do. Remove repeated summaries and decoration. Keep essential diagrams close to the sentences that use them.
- For new pages and significant visual changes, inspect the rendered result in desktop Chrome when available at 1440×900 and 1280px wide. Check hierarchy, alignment, whitespace and legibility at normal zoom. Fix clipped labels, crossings, accidental overflow or details that only become readable in the lightbox. Desktop only. Omit mobile breakpoints and mobile testing.
- Exercise the interactions used, including relevant boundary states, reset, keyboard operation, zoom dismissal and code copy. Check the result against the mechanism. If a figure repeats, operate the second copy and check that the first stays independent unless intentionally linked.
- For a small text-only edit, check the affected text and links. Report any missing tools, assets or unverified behavior accurately. Deliver the actual HTML path or follow the caller's delivery convention.
