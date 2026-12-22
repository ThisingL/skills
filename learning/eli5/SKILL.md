---
name: eli5
description: "Quickly unpack a difficult passage in plain language or give an intuitive first picture of an unfamiliar idea in one standalone HTML page. Use only when the user explicitly invokes ELI5 or explicitly asks to use this skill. Do not activate merely because the user wants an approachable introduction to a topic, or for ordinary explanation, summary, or teaching requests; when uncertain, do not activate this skill."
metadata:
  version: "1.4.1"
---

# ELI5

Help the reader get the gist quickly and get back to what they were doing. Every ELI5 invocation delivers a standalone HTML page. Use the page to make a difficult idea inviting and easy to follow. Match the scope to the question, even when the subject runs deep.

Treat each request as self-contained. Use the current conversation for context, but never require a project, prior lesson, or saved progress. Do not create a learning workspace, plan, or progress log.

## Plan the explanation

Before reading `html-visual-design` or choosing a layout, identify what is hard to grasp and work out a coherent explanation. Keep planning internal. No outline, approval step, or fixed structure is required.

- **For a difficult passage or snippet**, say what it means in everyday language first. Unpack only the phrases, references, or jumps in reasoning that block understanding. Show how they fit together so the reader can go back to the original and follow it.
- **For an unfamiliar concept**, give a quick picture of what it is, why it matters, and the central relationship that makes it work. A familiar situation, a worked example, or a small diagram may be enough.

Respect the reader's intelligence. Use a natural voice and explain essential terms where they appear. Preserve the author's intended point while briefly flagging any error or hidden assumption that would change the takeaway. Leave related topics and deeper derivations for an explicit request.

## Required HTML Foundation

Once the explanation is coherent, locate and read the required `html-visual-design/SKILL.md`. Follow its design and implementation guidelines, consult relevant examples as needed, and use the actual canonical assets.

Put the main idea in the opening lines of the page. Use spacing, type, and illustrations to make it easy to start reading. Show a tricky relationship directly when a picture or interaction saves the reader mental effort. Keep the main point visible without requiring clicks. A few sentences and a well-chosen illustration can be the whole page.

If the required foundation cannot be located or accessed, disclose the limitation. Do not silently substitute an invented visual system or claim that the required foundation was used.

## Delivery

Stop expanding the content once the reader can follow the original passage or picture the core idea. Skip assessments, exercises, and prompts to continue.

Check that the prose and visuals agree and that the original question is answered accurately. Embed the canonical assets in the finished HTML. Link to the page in a brief chat reply.
