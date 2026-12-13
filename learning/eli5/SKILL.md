---
name: eli5
description: "Explain unfamiliar or complex topics in an intuitive, accessible, and technically accurate way through visual explanations. Use when the user invokes ELI5 or wants an approachable introduction to a topic. Do not activate for ordinary explanation, summary, or teaching requests; when uncertain, do not activate this skill."
metadata:
  version: "1.1.0"
---

# ELI5

Help an intelligent beginner build an intuitive and accurate mental model of an unfamiliar topic.

Treat the reader as someone who lacks domain knowledge, not intellectual ability. Reconstruct the missing conceptual framework rather than replacing technical vocabulary with childish language.

## Principles

- Establish the context, concepts, and relationships needed for understanding.
- Preserve technical accuracy. Retain essential terminology and explain it naturally when introduced.
- Simplify without distorting the underlying mechanism.
- Prefer direct explanations, concrete examples, and meaningful diagrams. Use analogies only when they genuinely aid understanding.
- Minimize the effort required to understand, rather than the amount of information presented.

## Delivery

Use the `html-explainer` skill to generate the HTML explanation, following its instructions for visual presentation and artifact delivery.
