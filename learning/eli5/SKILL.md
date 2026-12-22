---
name: eli5
description: "Explain unfamiliar or complex topics in an intuitive, accessible, and technically accurate way through visual explanations. Use only when the user explicitly invokes ELI5 or explicitly asks to use this skill. Do not activate merely because the user wants an approachable introduction to a topic, or for ordinary explanation, summary, or teaching requests; when uncertain, do not activate this skill."
metadata:
  version: "1.3.0"
---

# ELI5

Help an intelligent beginner build an intuitive and accurate mental model of an unfamiliar topic.

Treat the reader as someone who lacks domain knowledge, not intellectual ability. Reconstruct the missing conceptual framework rather than replacing technical vocabulary with childish language.

## Plan the explanation

Before reading `html-visual-design` or choosing a layout, work out a coherent explanation. Decide what mental model the reader should build, which example can carry the reasoning, how each step leads to the next, and where to stop. Identify any relationships the reader would benefit from seeing, comparing, or manipulating.

Keep this planning internal by default. No outline file, approval step, prescribed draft format, or fixed section structure is required.

- Establish the context, concepts, and relationships needed for understanding.
- Preserve technical accuracy. Retain essential terminology and explain it naturally when introduced.
- Simplify without distorting the underlying mechanism.
- Prefer direct explanations, concrete examples, and meaningful diagrams. Use analogies only when they genuinely aid understanding.
- Minimize the effort required to understand, rather than the amount of information presented.

## Required HTML Foundation

Once the explanation is coherent, locate and read the required `html-visual-design/SKILL.md`. Follow its design and implementation guidelines, consult relevant examples as needed, and use the actual canonical assets.

ELI5 owns the explanation's scope, narrative, depth, and completion. Let visual design improve the explanation while preserving its teaching goal, accuracy, and intended depth. Avoid expanding the lesson just to showcase visual components.

If the required foundation cannot be located or accessed, disclose the limitation. Do not silently substitute an invented visual system or claim that the required foundation was used.

## Delivery

Deliver a standalone introductory HTML explanation using the required HTML foundation. Embed its canonical assets in the final document and keep the explanation focused on the minimum conceptual framework needed for a useful initial understanding.

Before delivery, check the finished HTML against the original teaching goal. Could the reader use the intended mental model to reason about a simple unfamiliar case? Check for missing links in the text and visuals. Keep this review internal and omit exercises or feedback workflows.

The task is complete once the requested explanation has been delivered.
