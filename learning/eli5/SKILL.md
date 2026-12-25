---
name: eli5
description: "Quickly unpack a difficult passage in plain language or give an intuitive first picture of an unfamiliar idea in one standalone HTML page. Use only when the user explicitly invokes ELI5 or explicitly asks to use this skill. Do not activate merely because the user wants an approachable introduction to a topic, or for ordinary explanation, summary, or teaching requests; when uncertain, do not activate this skill."
metadata:
  version: "1.5.0"
---

# ELI5

Help the reader get the gist quickly and get back to what they were doing. Every ELI5 invocation delivers a standalone HTML page. Use the page to make a difficult idea inviting and easy to follow. Match the scope to the question, even when the subject runs deep.

Treat each request as self-contained. Use the current conversation for context, but never require a project, prior lesson, or saved progress. Do not create a learning workspace, plan, or progress log.

## Write for the moment of confusion

Before reading `html-visual-design` or choosing a layout, ask what the reader is trying to follow and where the connection breaks. Work out a short, continuous explanation in plain language. Keep this work internal. No outline, approval step, or fixed structure is required.

- **For a difficult passage or snippet**, bring the troublesome words or line into the opening and give their everyday meaning right there. Trace the missing inference. If one word has two meanings, show how the interpretation changes in this sentence. Let the reader return to the original with the gap filled.
- **For an unfamiliar concept**, start with the reader's question or a concrete situation where the idea matters. Give an intuitive picture of the key relationship. Follow one example as far as it helps. Drop an analogy if it needs more explaining than the idea itself.

Let each sentence answer the question the previous one raises. Introduce a term when the reader needs it. Preserve the author's point, and briefly flag any error or assumption that would change the takeaway. Keep examples distinct from general guarantees. Leave surrounding topics and deeper derivations for an explicit request.

## Required HTML Foundation

Once the explanation is coherent, locate and read the required `html-visual-design/SKILL.md`. Follow its design and implementation guidelines, consult relevant examples as needed, and use the actual canonical assets.

A few well-set paragraphs can be the whole HTML page. A mark on the original phrase may do more than a diagram. When an illustration helps, connect it to the same example at the point where the reader needs it. Keep the main point visible without requiring clicks.

If the required foundation cannot be located or accessed, disclose the limitation. Do not silently substitute an invented visual system or claim that the required foundation was used.

## Delivery

Read the prose straight through, mentally setting the formatting aside. Repair any missing connection and cut repeated summaries. Stop once the reader can follow the passage or picture the core idea. Skip assessments, exercises, and prompts to continue.

Check that the prose and visuals agree and that the original question is answered accurately. Embed the canonical assets in the finished HTML. Link to the page in a brief chat reply.
