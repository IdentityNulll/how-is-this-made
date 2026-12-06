# How Is This Even Made?

An interactive museum of how technology is actually made: programming languages, compilers, editors and the machines underneath.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build into dist/
```

## Design direction

**Identity: an issue of a retro-science magazine that turned into a museum.**

- **Type.** Anton (condensed display, oversized and sometimes outlined or rotated), Instrument Serif italic for the editorial "voice", Space Grotesk for body text, and JetBrains Mono for technical labels and annotations.
- **Colour.** Each exhibit gets its own world instead of a uniform theme: the Family Tree is warm ruled paper with a coral accent, Under the Hood is a violet blueprint grid, Follow the Code is acid yellow, and the Why Chain is an ink night sky with mint accents. Hard offset shadows, paper grain and halftone keep them part of one brand.
- **Illustration.** Hand-built SVG specimens (CRT, transistor, punched card, floppy, chip, cog) with thick ink outlines and flat palette fills. Each one has a "fig." annotation.

**Landing composition.** An asymmetric headline, a draggable collage of specimens, and a rotating "source → tokens → … → electrons" orbit. Below it:

- a tilted marquee of questions that link into the Why Chain
- a working logic-gate toy ("Start at the bottom")
- the exhibits as overlapping, tilted poster slabs, each with a small animated preview
- a pinned scroll story that descends the 10 layers of computing (a preview of *From Zero to Software*)
- a "fact pledge" colophon

**Interaction architecture**

| Layer | Tool |
|---|---|
| Intro choreography, scroll pinning/scrub, exploded-view tween | GSAP (+ ScrollTrigger, matchMedia for reduced motion) |
| Component state transitions, drag, layout and presence animations | Framer Motion |
| Knowledge-graph physics (orbit re-layout around the focused question) | d3-force, rendered as custom SVG |
| Family tree, process map, AST, gate | hand-written SVG |
| Route transitions | three-slab curtain carrying the exhibit name |
| Cursor | custom ring that labels what a click will do (`data-cursor="…"`) |

## Structure

```
src/
  content/          ← ALL educational content, as typed data (no JSX)
    languages.ts      languages + typed relations (descends / influences / implements / bootstrap)
    vscode.ts         VS Code parts + the "follow a keystroke" steps
    cpython.ts        real tokenize / ast / dis output for print("Hello World") (CPython 3.14)
    graph.ts          Why Chain questions, answers and links
    layers.ts         the 10 layers of computing
    references.ts     bibliography (primary / docs / overview)
    exhibits.ts       exhibit registry (routes, colours)
  components/       reusable: Explain, SimplifiedBadge, Sources, RelatedQuestions,
                    Cursor, Nav, Curtain, LogicGate, Illustrations
  experiences/      Landing, FamilyTree, UnderTheHood, FollowTheCode, WhyChain
```

### Adding content

- **A new Why question:** add a `WhyNode` to `graph.ts` with `links` to existing ids. Edges are derived automatically. Link to it from anywhere with `<RelatedQuestions ids={[...]}/>`.
- **A new language:** add it to `languages` (with `year` and `lane` for layout) and add its `relations`. Use the relation kind that is actually true.
- **A source:** add it to `references.ts` and cite it by id in a `refs` array.
- **A simplified teaching model:** set `simplified: true` on the paragraph. The ◐ badge is rendered automatically.

## Accuracy rules used

1. A language is not its implementation: the site says "CPython is written mostly in C", never "Python is written in C".
2. Relationship kinds are kept separate: lineage, influence, "implemented in today", and "first built with".
3. Simplifications are badged (for example, CPython's PEG parser builds the AST directly, but the walkthrough shows parsing and the AST as two steps).
4. Contested "firsts" (first compiler, first assembly language) show the contenders rather than picking one.
5. Code artefacts are real output: the token, AST and bytecode listings came from CPython 3.14.4. Bytecode changes between Python versions, and the UI says so.

Please check facts against the cited sources before publishing; history pages (especially the Wikipedia overviews) can change.

## What's next

- **From Zero to Software** as a full exhibit. The landing descent and its data (`layers.ts`) are the seed for it.
- **Wait, But Why?** as its own page. Today the question collection lives at the bottom of the Why Chain.
- More software teardowns for Under the Hood (a browser, Git, a game engine).
