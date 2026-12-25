# Visual Inspiration

A companion guide for exploring expressive visual explanations.

Start from the relationship a reader needs to see. If a sentence is clear on its own, keep it in the flow of the article. A mark beside a difficult phrase can be the only illustration on a page.

Borrow techniques and explanatory ideas while preserving the canonical design language of HTML Visual Design. Neither the gallery nor this guide defines an exhaustive catalog or mandatory workflow.

## Find an example by relationship

Use the links to view a specimen. In the HTML source, search for its fragment ID without the `#`. The `SPECIMEN` comments identify the markup, local styles or script. Some examples keep a short script next to the markup. Read the matching parts together and adapt the relevant technique.

| What should become visible? | Runnable example | Technique to borrow |
| --- | --- | --- |
| Where does the interpretation change? | [One sentence](annotation.html#reading) | Attach a short gloss to the exact words in context |
| Does one successful case guarantee every case? | [Truck at a bridge](bridge.html#passage) | Keep the truck in place and change either the cargo or the weight limit |
| Which action changes the outcome? | [Two exam papers](reading.html#exception) | Turn the illustrated objects into controls and trace the skipped step beside them |
| Why does a route take a detour? | [Crossing a river](components.html#diagram) | Draw the obstacle and compare two paths on the same map |
| Which parts fit together? | [Disk assembly](components.html#visual-engineering) | Cutaway, depth cues and leader lines |
| Where does a block start and end? | [Cache line](components.html#visual-spatial) | Axonometric blocks and aligned boundaries |
| How do two parameters affect a result? | [Rotational delay](components.html#visual-scientific) | One calculation drives an angle, a length and a readout |
| How do two paths differ? | [Read trajectories](components.html#visual-sketch) | Trace the paths in the same coordinate system |
| What corresponds to the real object? | [Photo and guide](components.html#visual-mixed) | Pair a photograph with an independent annotated drawing |
| What persists after an action? | [Cache access](components.html#visual-interactive) | Show the changed state and the preceding action together |
| What stays fixed across scales? | [Page and byte](components.html#visual-detail) | Magnify one region and track its coordinates in two spaces |
| Why does a formula hold? | [Staircase proof](components.html#visual-math) | Preserve the count as a shape rotates and recombines |
| Which distance does each term measure? | [Secant slope](math.html#secant) | Select the numerator or denominator to trace the corresponding interval |
| Which algebraic change needs justification? | [Difference quotient](math.html#derivation) | Highlight the affected terms and keep the condition for cancellation visible |
| How are expressions grouped? | [Math notation](math.html#notation) | Keep indices, matrix rows and the scope of a radical explicit |
| How are weights distributed? | [Attention matrix](components.html#visual-matrix) | Select a row to see the same values as weighted links |
| Why did the next step change? | [Binary search](components.html#visual-execution) | Tie a reversible snapshot to the active code line and its consequence |
| How does moving one point reshape a whole object? | [Bézier leaf](components.html#visual-curve) | Drag a control point directly, then hide the illustration to inspect the construction |
| How much space does the graphic need? | [One wave, two layouts](components.html#layout-study) | Change the plot width while keeping labels at reading size |

For basic HTML patterns use Part I of the [gallery](components.html#type), including [code](components.html#code), [diagram zoom](components.html#diagram) and [controls](components.html#motion). The [design guide](design-system.md) covers markup and shared behaviors.

## 1. Dimensions of visual expression

Visual expression can be considered from several independent perspectives.

| Dimension | Question | Examples |
| --- | --- | --- |
| Visual form | What relationships should become visible? | Spatial structures, sequences, state changes, geometric relationships, data distributions |
| Visual style | How should the illustration look and feel? | Engineering linework, scientific illustration, isometric drawings, whiteboard sketches, conceptual illustration |
| Visual medium and source | How should the visual be created or obtained? | SVG, HTML/CSS, Canvas, photographs, retrieved figures, generated illustrations, mixed media |

These perspectives are independent and may be combined freely. They are not exhaustive categories or mandatory design steps.

## Finding visual opportunities

Look for relationships that are hard to appreciate through prose alone: internal structures, spatial arrangements, changing states, parallel processes, transformations, and mathematical relationships. Ask what the reader should be able to see, compare, trace, or manipulate that is not immediately apparent from text.

For a process, look for the part that changes the outcome. A short sequence may read best as a sentence. If a step can be skipped, a state persists, or two paths diverge, make that distinction visible in the drawing.

## 2. Illustration approaches

### Engineering illustration

See [Engineering illustration](components.html#visual-engineering) for a concrete specimen.

Reveal the structure and relationships of a system through spatial composition, containment, cutaway views, exploded views, axonometric drawings, detail views, and annotation lines.

Engineering illustrations can be useful for hardware, computer architecture, memory systems, networking, and other systems with meaningful internal structure.

A system does not always need to be represented as a collection of labeled boxes. Its internal organization may itself become the illustration.

### Scientific visualization

See [Scientific visualization](components.html#visual-scientific) for a concrete specimen.

Make mathematical, geometric, computational, or quantitative relationships visible.

Possible approaches include geometric constructions, coordinate systems, curves, fields, matrices, layered structures, and parameter-driven models.

Prioritize accurate relationships over decorative complexity. When appropriate, allow the reader to manipulate parameters and observe the consequences.

### Whiteboard-style illustration

See [Annotated sketch](components.html#visual-sketch) for a concrete specimen.

Use informal linework, brackets, circles, arrows, annotations, and selective emphasis to communicate reasoning naturally.

This approach can be useful when developing intuition, tracing an algorithm, explaining a misconception, or highlighting a particular detail.

Use sketch-like visual treatment where it helps communication; do not sacrifice legibility or precision.

### Isometric and spatial illustration

See [Spatial illustration](components.html#visual-spatial) for a concrete specimen.

Use spatial depth, layers, perspective, or axonometric projection to communicate containment, hierarchy, arrangement, and relative position.

These techniques can make abstract structures more tangible, even when the represented objects are conceptual rather than physical.

Avoid implying physical dimensions, scale, or geometry that the underlying system does not actually possess.

### Conceptual illustration

Use visual metaphors and carefully chosen imagery to communicate abstract ideas or establish an initial mental model.

Conceptual illustrations may be drawn programmatically, retrieved, or generated using image tools.

Distinguish analogy from literal system structure. Decorative imagery should not introduce misleading technical claims.

### Mixed-media illustration

See [Retrieved visuals and mixed media](components.html#visual-mixed) for a concrete specimen.

Combine complementary visual sources, such as photographs, original figures, vector drawings, callouts, annotations, and magnified details.

A real hardware photograph may establish physical context, while a simplified vector illustration explains the corresponding logical structure.

Existing visuals need not be recreated when the original communicates the relevant information better.

## 3. Interactive visual models

Match the gesture to the relationship. In [cache access](components.html#visual-interactive), clicking an address makes one discrete request. In the [Bézier leaf](components.html#visual-curve), dragging changes the geometry while a separate slider samples a position along that curve. The two controls answer different questions.

Possible techniques include reversible step-by-step execution, parameter sliders, animated transitions, selectable elements, linked views, and interactive geometric constructions.

Use the simplest suitable implementation. SVG, HTML/CSS, Canvas, or other available technologies may be appropriate depending on the content.

Interactions should reveal meaningful relationships, not merely add motion or decoration.

## 4. Retrieved visual resources

Consider searching for existing visuals when they can provide authenticity, accuracy, or explanatory value that is difficult to reproduce.

Useful places to look include official technical documentation and architecture diagrams, original research papers and their figures, openly licensed image collections such as Wikimedia Commons, hardware photographs and software screenshots, technical blogs and personal sites, and community write-ups. Any suitable source is worth considering when the visual explains the content well.

Use direct image URLs when appropriate. Local files and embedded resources are also valid options.

Respect usage rights and include a source link where practical; a short attribution is enough. Do not invent visual assets or source information, and check that a referenced visual actually shows what the explanation claims.

Generated illustrations may also be used when suitable tools are available, particularly for conceptual imagery. Precise technical relationships, numerical values, mathematical structures, and execution states require appropriate verification.

## 5. Local composition

In [the exam paper passage](reading.html#exception), the column widens for the drawing. Select the second paper, then the missing one. The objects and labels stay in place while the execution path changes. The paragraph below explains the consequence. Borrow the connection between the picture and the prose wherever useful.

Try switching the [wave layout](components.html#layout-study) while watching the peak labels. A wide view makes the distance between peaks easy to scan. A short note alongside can keep the explanation close. The time scale changes on screen, while the labeled values and type size stay stable.

For [page detail](components.html#visual-detail), the selected row and column carry the position directly on the figure. For [binary search](components.html#visual-execution), a changing explanation sits next to the code and outside the copyable text. Both place annotations near the thing they explain. Adapt the proximity and visual weight to the content.

## 6. Exemplary works

The following works are useful references for visual techniques and explanatory design. They are not alternative page themes.

### Bartosz Ciechanowski

- [Mechanical Watch](https://ciechanow.ski/mechanical-watch/)
- [Curves and Surfaces](https://ciechanow.ski/curves-and-surfaces/)
- [Website](https://ciechanow.ski/)

Study spatial relationships, engineering illustrations, geometric precision, interactive models, and the integration of figures with prose.

### Distill

- [Attention and Augmented Recurrent Neural Networks](https://distill.pub/2016/augmented-rnns/)
- [Feature Visualization](https://distill.pub/2017/feature-visualization/)
- [Website](https://distill.pub/)

Study scientific visualization, mathematical intuition, explanatory diagrams, and the use of visuals as part of an argument.

### Red Blob Games

- [Introduction to A*](https://www.redblobgames.com/pathfinding/a-star/introduction.html)
- [Hexagonal Grids](https://www.redblobgames.com/grids/hexagons/)
- [Website](https://www.redblobgames.com/)

Study interactive algorithms, state visualization, parameter exploration, and progressive explanation.

### Jay Alammar

- [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/)
- [Website](https://jalammar.github.io/)

Study the representation of abstract computational structures, tensors, model architectures, and data transformations.

### Excalidraw

- [Website](https://excalidraw.com/)

Study informal linework, visual annotations, whiteboard-like compositions, and selective emphasis.

## 7. Closing principle

Visual richness comes from the meaningful representation of knowledge, not from the number of illustrations or the complexity of their implementation.

Use existing techniques when they work. Invent new ones when the content calls for them. Combine media freely, preserve accuracy, and maintain the visual coherence of the document.
