---
name: html-visual-design
description: "Create or update explanatory HTML documents, visual walkthroughs, interactive learning artifacts and classrooms. Use directly or as the shared HTML foundation for another skill. Supplies the Crazy OS design language, visual examples, reusable CSS and JavaScript, and standalone delivery for desktop Chrome."
metadata:
  version: "1.8.1"
---

# HTML Visual Design

Make knowledge visible in HTML while keeping a consistent visual identity across subjects. Let the material guide the composition, from a paragraph with one annotation to an interactive scientific figure.

## Ownership

When another skill supplies the scope, narrative, depth, publication boundary, output path or update policy, keep those decisions. Preserve deliberately withheld answers. A request for a new illustration or an addition to a classroom stays within that scope.

When invoked directly, use the user's brief to decide what to explain and deliver. Respect explicit requests to depart from the visual defaults. There is no required page outline, teaching sequence, component list or illustration count.

Use the requested language for headings, body, metadata, captions, diagram labels, controls and feedback. Keep technical names, quotations, code and paths intact. Set `<html lang>` correctly. Shared controls support Chinese and English. For other languages, use the `data-ui-*` overrides in the design guide.

## Visual principles

- **Keep a recognizable reading environment.** Use the supplied cool gray canvas, white reading surfaces, Kalam and LXGW WenKai GB Screen prose with system fallbacks, restrained borders, semantic accents and light code panels. Reserve decorative gradients for the serif hero title and reading progress. Avoid ornamental effects, heavy shadows, glass, neon and decorative motion.
- **Keep the page quiet.** A hero is optional. For multiple sections, the sticky horizontal navigation is the default and the only page chrome above the content. Keep labels short. Omit sidebars, brand bars and second headers. Preserve the built-in scroll and overflow behavior.
- **Design for continuous reading.** Favor the feel of an illustrated article. Keep related prose, figures and controls close so the reader can follow one idea without repeatedly switching between panels, tables and callouts. Let prose stand alone when it does the job.
- **Let relationships shape the figure.** Draw the object, geometry, dependency or change the reader needs to see. Avoid generic rows of labeled boxes joined by arrows. For a detour, show which step gets skipped. For an interaction, let the reader act on the object itself when practical.
- **Keep the reading surface consistent.** On new pages, wrap each main content section in one pure white (`#fff`) card using `main.wrap > section`. A short explanation can fit in a single card. Keep the page canvas and optional hero cool gray (`#f7f8fa`).
- **Compose freely inside each card.** Align prose and illustrations, use comfortable line lengths, and give detailed figures the width their labels need. Group related content with spacing and typography. Use inner panels only when they help explain something.
- **Keep the representation honest.** Show meaningful changes in response to controls. Keep labels, geometry, numbers and explanations in sync. Identify illustrative data, simplifications and changes of scale where readers could mistake them for measurements. Use additional colors or gradients inside a figure when they encode information. Provide cues beyond color.

Choose the medium that best shows the relationship. Draw, generate, retrieve or combine visuals as useful. Search for existing material when it would show the subject better. Direct image URLs, embedded resources and local files are allowed. Check relevance and usage rights, preserve important labels and include a source link where practical. Never invent a URL or attribution.

## Resources

For a new document or substantial visual work, read the actual [design guide](references/design-system.md) and inspect the relevant implementation before making visual decisions. For a small edit, inspect the affected content and its existing conventions.

| Need | Where to look |
| --- | --- |
| Visual identity, component markup, language overrides and checks | [Design system](references/design-system.md) |
| A complete passage with an interactive illustration | [Reading example](references/reading.html#exception) |
| Available representations, techniques and worked examples | [Visual inspiration](references/visual-inspiration.md) |
| Runnable UI, figure and interaction examples | [Component gallery](references/components.html) |
| Native MathML, linked terms and stepwise derivations, when needed | [Math examples](references/math.html) |
| Exact visual defaults and shared behavior | [Stylesheet](assets/style.css) and [interaction script](assets/interactions.js) |

For substantive figures or interactions, use the inspiration guide and inspect relevant gallery specimens. Search the gallery source for the specimen ID and its associated styles and script. Read only the useful examples. The gallery's frames, headings, order and demo labels belong to the gallery. Adapt the technique to the current subject.

## Implementation

**New document.** Obtain the complete canonical CSS and JavaScript from the asset files with file tools and embed each exactly once in the final HTML. Use the caller's embedding helper if it already does this. A remembered style or truncated preview cannot substitute for the files. The assets govern exact values and behavior if a reference differs.

- Keep the core page usable locally without a build, framework, CDN, remote font or installed skill directory. External images, source links and intentional local references remain allowed.
- Scope styles, state and controls to each figure. When a visual repeats, initialize each instance once and keep SVG IDs unique across the document. Let the shared script handle progress, navigation, code highlighting, copy and preview.
- Supply escaped code in `<pre data-label="example.js"><code>…</code></pre>`. The script builds the light editor panel, labels and copy button. Use a filename or `data-lang` for highlighting. Keep horizontal overflow inside the panel.
- For structured formulas use native MathML. Keep long expressions inside `.equation`. Check notation, domain restrictions and any link between terms and figures. Read only the relevant math specimen.
- Content images in `main` support preview automatically. For a zoomable diagram, put `data-zoom` on the graphic or its non-interactive wrapper and provide an accessible name. Keep live controls outside the preview trigger.
- Use native controls and semantic headings, visible focus, meaningful labels and accessible descriptions. Make motion purposeful and user-controlled. Keep the information available without animation.

**Existing document.** Inspect its embedded assets, links, identifiers, component conventions and working interactions first. Modify the requested region and its local behavior. Preserve compatible assets, existing anchors and unrelated content. Migrate an older visual baseline only when explicitly requested or required for this task, after checking compatibility.

## Verification and delivery

- For new pages, verify that the requested content is present, both shared assets are complete and shared behavior runs once. Check internal links and resource references.
- Check that every main section on a new page has a white background. Read a passage in context. Can the reader follow the idea from the prose into the illustration and back? Simplify competing highlights and remove components that merely repeat the prose.
- For new pages and significant visual changes, inspect the rendered result in desktop Chrome when available at 1440×900 and 1280px wide. Check hierarchy, alignment, whitespace and legibility at normal zoom. Fix clipped labels, crossings, accidental overflow or details that only become readable in the lightbox. Desktop only. Omit mobile breakpoints and mobile testing.
- Exercise the interactions used, including relevant boundary states, reset, keyboard operation, zoom dismissal and code copy. Check the result against the mechanism. If a figure repeats, operate the second copy and check that the first stays independent unless intentionally linked.
- For a small text-only edit, check the affected text and links. Report any missing tools, assets or unverified behavior accurately. Deliver the actual HTML path or follow the caller's delivery convention.
