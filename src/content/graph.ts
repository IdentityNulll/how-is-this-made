import type { Paragraph } from "./types";

/**
 * THE INFINITE WHY CHAIN — a small curated knowledge graph.
 * Nodes are questions; edges are "to understand this, you'll want…" links.
 * `links` are directional in meaning but the graph is shown undirected.
 */

export type Realm = "hardware" | "languages" | "tools" | "systems" | "history";

export const realms: Record<Realm, { label: string; color: string; ink: string }> = {
  hardware: { label: "Hardware", color: "#41C9A2", ink: "#171717" },
  languages: { label: "Languages", color: "#FF4D36", ink: "#171717" },
  tools: { label: "Tools", color: "#6748D7", ink: "#F5F0E7" },
  systems: { label: "Systems", color: "#438DFF", ink: "#171717" },
  history: { label: "History", color: "#F3D84B", ink: "#171717" },
};

export interface WhyNode {
  id: string;
  q: string;
  short: string; // node label
  realm: Realm;
  answer: Paragraph[];
  links: string[];
  /** Deep link into a full exhibit. */
  exhibit?: { to: string; label: string };
  refs: string[];
}

export const whyNodes: WhyNode[] = [
  {
    id: "how-python",
    q: "How was Python created?",
    short: "Python",
    realm: "languages",
    answer: [
      { text: "Guido van Rossum started Python as a hobby project in December 1989 at CWI in Amsterdam, building on lessons from the ABC teaching language. Version 0.9.0 appeared in February 1991." },
      { text: "He wrote the interpreter in C. That program grew into CPython — the Python most people run. So “Python is made in C” really means “the main program that runs Python is written in C”." },
    ],
    links: ["what-is-c", "spec-vs-impl", "interp-vs-compiler", "bytecode"],
    exhibit: { to: "/follow-the-code", label: "Watch CPython run a line" },
    refs: ["py-faq-why", "py-history"],
  },
  {
    id: "what-is-c",
    q: "What is C?",
    short: "C",
    realm: "languages",
    answer: [
      { text: "C is a small programming language that sits close to the hardware: you work directly with memory addresses (pointers) and data sizes. It compiles to efficient machine code." },
      { text: "Because it's simple and fast, C became the language of operating systems, compilers and interpreters. Linux, CPython and many embedded systems are written in it." },
    ],
    links: ["how-c", "what-is-compiler", "os", "machine-code"],
    exhibit: { to: "/family-tree?lang=c", label: "C in the family tree" },
    refs: ["ritchie-chist", "kr-1978"],
  },
  {
    id: "how-c",
    q: "How was C created?",
    short: "C's origin",
    realm: "history",
    answer: [
      { text: "C grew out of a chain: CPL (1963) → BCPL (1967) → B (c. 1969) → C (1972). Dennis Ritchie created C at Bell Labs by adding data types to Ken Thompson's B, so it could make good use of the PDP-11." },
      { text: "The C compiler was bootstrapped: it evolved from the B compiler, with each version compiling the next. In 1973 Unix was rewritten largely in C." },
    ],
    links: ["bootstrapping", "assembly", "os", "first-compiler"],
    exhibit: { to: "/family-tree?lang=c", label: "See the lineage" },
    refs: ["ritchie-chist", "unix-history"],
  },
  {
    id: "what-is-compiler",
    q: "What is a compiler?",
    short: "Compiler",
    realm: "tools",
    answer: [
      { text: "A compiler is a program that translates code from one language into another — usually from a human-friendly language into machine code a processor can run, or into bytecode for a virtual machine." },
      { text: "It is just a program. That means someone had to write it — in some language — which leads to a chicken-and-egg puzzle." },
    ],
    links: ["how-compiler-works", "first-compiler", "bootstrapping", "interp-vs-compiler", "machine-code"],
    refs: ["backus-fortran"],
  },
  {
    id: "how-compiler-works",
    q: "How does a compiler work?",
    short: "Inside a compiler",
    realm: "tools",
    answer: [
      { text: "Most compilers work in stages: split the text into tokens (lexing), check the grammar and build a tree (parsing), check meaning such as types, transform and optimise an intermediate form, then generate output code." },
      { text: "Modern compilers often split into a front end (understands the language) and a back end (understands the processor). LLVM is a shared back end used by Clang, Rust, Swift and others.", simplified: true },
    ],
    links: ["what-is-compiler", "bytecode", "machine-code", "syntax-differ"],
    exhibit: { to: "/follow-the-code", label: "Step through the stages" },
    refs: ["llvm", "cpython-compiler-doc"],
  },
  {
    id: "first-compiler",
    q: "How was the first compiler created?",
    short: "First compiler",
    realm: "history",
    answer: [
      { text: "With no compilers yet, the first ones had to be written in assembly or raw machine code. Alick Glennie's Autocode (1952, Manchester Mark 1) and Grace Hopper's A-0 system (1951–52, UNIVAC I) are early contenders for the “first compiler” title, depending on how you define it." },
      { text: "IBM's FORTRAN compiler (1957), led by John Backus, was the first widely used optimising compiler. It proved compiled code could be nearly as fast as hand-written assembly." },
    ],
    links: ["assembly", "bootstrapping", "first-program"],
    refs: ["autocode", "a0-system", "backus-fortran"],
  },
  {
    id: "bootstrapping",
    q: "How can a compiler compile itself?",
    short: "Bootstrapping",
    realm: "tools",
    answer: [
      { text: "Write a small, simple compiler for language X in some existing language. Use it to compile a better compiler written in X. Now X can compile X — it's “self-hosting”." },
      { text: "Rust did this in 2011 (its first compiler was OCaml). Go did it in 2015 (its first was C). C itself evolved out of the B compiler this way." },
    ],
    links: ["what-is-compiler", "how-c", "first-compiler"],
    exhibit: { to: "/family-tree", label: "Bootstrap lines in the tree" },
    refs: ["go-1-5", "rust-history", "ritchie-chist"],
  },
  {
    id: "machine-code",
    q: "What is machine code?",
    short: "Machine code",
    realm: "hardware",
    answer: [
      { text: "Machine code is the only thing a processor actually executes: instructions encoded as binary numbers. A pattern of bits means something like “add these two registers” or “jump to this address”." },
      { text: "Each processor family (x86, ARM, RISC-V) has its own instruction set, which is why a program compiled for one won't run on another." },
    ],
    links: ["assembly", "binary", "logic-gates", "english"],
    refs: ["manchester-baby"],
  },
  {
    id: "assembly",
    q: "What is assembly language?",
    short: "Assembly",
    realm: "languages",
    answer: [
      { text: "Assembly gives each machine instruction a readable name, like MOV or ADD, instead of a number. A program called an assembler converts it to machine code, roughly one line → one instruction." },
      { text: "Kathleen Booth's 1947 work on the ARC is often credited as the first assembly language." },
    ],
    links: ["machine-code", "first-compiler", "hardware-talk"],
    exhibit: { to: "/family-tree?lang=assembly", label: "Assembly in the tree" },
    refs: ["booth-arc"],
  },
  {
    id: "binary",
    q: "Why do computers use binary?",
    short: "Binary",
    realm: "hardware",
    answer: [
      { text: "Electronics is far more reliable at telling two states apart — roughly “voltage high” vs “voltage low” — than ten. Noise can blur a signal slightly without changing which side it's on." },
      { text: "With just two symbols, 0 and 1, you can represent any number, letter or instruction by using enough of them." },
    ],
    links: ["transistor", "logic-gates", "machine-code"],
    refs: ["shannon-1937"],
  },
  {
    id: "transistor",
    q: "What is a transistor?",
    short: "Transistor",
    realm: "hardware",
    answer: [
      { text: "A transistor is a tiny electrically controlled switch: a small voltage on one terminal lets current flow (or not) between two others. No moving parts." },
      { text: "The first one was demonstrated at Bell Labs in December 1947 by John Bardeen and Walter Brattain, with William Shockley's group; the three shared the 1956 Nobel Prize in Physics. Modern chips contain billions." },
    ],
    links: ["logic-gates", "binary"],
    refs: ["nobel-1956"],
  },
  {
    id: "logic-gates",
    q: "How do switches turn into logic?",
    short: "Logic gates",
    realm: "hardware",
    answer: [
      { text: "Wire a few transistors together and the output depends on the inputs in a fixed way: AND (both on), OR (either on), NOT (flip). These are logic gates." },
      { text: "Claude Shannon showed in 1937 that switching circuits can carry out Boolean logic. Combine gates and you get circuits that add numbers, store bits and decode instructions — a processor." },
    ],
    links: ["transistor", "binary", "machine-code"],
    exhibit: { to: "/", label: "Play with a gate on the cover" },
    refs: ["shannon-1937"],
  },
  {
    id: "interp-vs-compiler",
    q: "Interpreter vs compiler — what's the difference?",
    short: "Interpreter?",
    realm: "tools",
    answer: [
      { text: "A compiler translates the whole program ahead of time into another form. An interpreter is a program that reads code and carries it out directly." },
      { text: "Real systems mix both: CPython compiles your code to bytecode, then interprets the bytecode. Java and JavaScript engines interpret first, then compile hot code to machine code while running (JIT)." },
    ],
    links: ["bytecode", "what-is-compiler", "js-engine", "spec-vs-impl"],
    refs: ["py-dis", "v8-ignition"],
  },
  {
    id: "bytecode",
    q: "What is bytecode?",
    short: "Bytecode",
    realm: "tools",
    answer: [
      { text: "Bytecode is a set of simple instructions designed for a virtual machine — a program that pretends to be a processor — rather than for real hardware." },
      { text: "That makes it portable: the same Java .class file runs on any computer with a JVM. CPython's bytecode is internal and changes between versions." },
    ],
    links: ["interp-vs-compiler", "machine-code", "how-python"],
    exhibit: { to: "/follow-the-code", label: "See real Python bytecode" },
    refs: ["py-dis", "jls"],
  },
  {
    id: "spec-vs-impl",
    q: "Is a language the same as the program that runs it?",
    short: "Spec vs impl",
    realm: "languages",
    answer: [
      { text: "No. A language is a set of rules — often written down as a specification (the ECMAScript standard, the ISO C standard, the Python Language Reference)." },
      { text: "An implementation is a program that follows those rules. Python has CPython (C), PyPy (RPython) and Jython (Java). JavaScript has V8, SpiderMonkey and JavaScriptCore." },
    ],
    links: ["how-python", "js-engine", "bytecode"],
    exhibit: { to: "/family-tree", label: "Implementation lines in the tree" },
    refs: ["py-alternatives", "ecma262"],
  },
  {
    id: "english",
    q: "Why can't computers understand English directly?",
    short: "Why not English?",
    realm: "languages",
    answer: [
      { text: "Processors only execute exact machine instructions. English is ambiguous — “I saw her duck” has two meanings — while a program must mean exactly one thing every time." },
      { text: "Programming languages are precise, unambiguous notations that can be translated mechanically. AI language models can now turn English into code, but the code still has to be precise to run." },
    ],
    links: ["syntax-differ", "machine-code", "ai-learn"],
    refs: [],
  },
  {
    id: "syntax-differ",
    q: "Why do programming languages have different syntax?",
    short: "Why syntax?",
    realm: "languages",
    answer: [
      { text: "Syntax reflects history and goals. Java and JavaScript use C-style braces so C programmers felt at home; Python uses indentation, inherited from ABC, because it was designed for readability." },
      { text: "Under the surface, a parser turns any syntax into a tree. Different syntax, similar trees." },
    ],
    links: ["how-compiler-works", "how-python", "english"],
    exhibit: { to: "/family-tree", label: "Trace the influences" },
    refs: ["py-faq-why", "js-20-years"],
  },
  {
    id: "os",
    q: "What is an operating system — and how is one made?",
    short: "Operating system",
    realm: "systems",
    answer: [
      { text: "An operating system is the program that manages the hardware and shares it between other programs: memory, processor time, files, devices. Apps ask it for things via system calls." },
      { text: "OS kernels are mostly written in C, plus a little assembly for the parts that must touch the CPU directly. Linux (started by Linus Torvalds in 1991) is C; since 2022 it also accepts some Rust." },
    ],
    links: ["hardware-talk", "what-is-c", "click-button"],
    refs: ["unix-history", "linux-announce", "linux-rust"],
  },
  {
    id: "hardware-talk",
    q: "How do programming languages talk to hardware?",
    short: "Talking to hardware",
    realm: "systems",
    answer: [
      { text: "Mostly, they don't — directly. Your program asks the operating system (a system call), the OS asks a device driver, and the driver reads and writes special memory addresses or ports wired to the device." },
      { text: "Only the kernel and drivers usually touch hardware directly, and they're written in languages like C, Rust and assembly that can address exact memory locations." },
    ],
    links: ["os", "assembly", "machine-code"],
    refs: [],
  },
  {
    id: "click-button",
    q: "What happens when you click a button?",
    short: "A click",
    realm: "systems",
    answer: [
      { text: "The mouse reports movement and a press; a driver and the OS turn that into an event and deliver it to the window under the pointer. The app's UI framework finds which button sits at those coordinates and runs its click handler." },
      { text: "In a web or Electron app, the browser engine does that “hit testing” and calls your JavaScript event listener. The handler changes some state, and the screen is redrawn.", simplified: true },
    ],
    links: ["os", "electron", "js-engine"],
    exhibit: { to: "/under-the-hood", label: "Follow a keystroke in VS Code" },
    refs: [],
  },
  {
    id: "internet",
    q: "How does the internet know where to send information?",
    short: "Internet routing",
    realm: "systems",
    answer: [
      { text: "Data is chopped into packets, each labelled with a destination IP address. Every router along the way looks at that address and forwards the packet one hop closer, using its routing table." },
      { text: "Between the big networks that make up the internet, routers swap reachability information with BGP, so each network learns which neighbour leads where." },
    ],
    links: ["click-button", "binary"],
    refs: ["rfc791", "rfc4271"],
  },
  {
    id: "js-engine",
    q: "How does JavaScript run in a browser?",
    short: "JS engines",
    realm: "tools",
    answer: [
      { text: "Browsers contain a JavaScript engine — V8 in Chrome, SpiderMonkey in Firefox, JavaScriptCore in Safari — written mainly in C++." },
      { text: "V8, for example, parses your code, compiles it to bytecode for its Ignition interpreter, and recompiles frequently-run functions to optimised machine code with TurboFan." },
    ],
    links: ["interp-vs-compiler", "spec-vs-impl", "electron"],
    exhibit: { to: "/family-tree?lang=javascript", label: "JavaScript's story" },
    refs: ["v8-ignition", "ecma262"],
  },
  {
    id: "electron",
    q: "What is Electron?",
    short: "Electron",
    realm: "tools",
    answer: [
      { text: "Electron is a framework that combines Chromium (to draw interfaces with HTML and CSS) with Node.js (to access files and the system), so web technology can build desktop apps." },
      { text: "It started at GitHub in 2013 as Atom Shell. VS Code, Slack and Discord are built on it." },
    ],
    links: ["vscode", "js-engine", "click-button"],
    exhibit: { to: "/under-the-hood", label: "Open VS Code's anatomy" },
    refs: ["electron-docs"],
  },
  {
    id: "vscode",
    q: "How was VS Code built?",
    short: "VS Code",
    realm: "tools",
    answer: [
      { text: "VS Code is written in TypeScript. Its editor core grew from a browser-based editor (now also published as Monaco), its desktop shell is Electron, and its extensions run in a separate process." },
      { text: "Language smarts usually come from separate language servers speaking the Language Server Protocol." },
    ],
    links: ["electron", "what-is-compiler", "js-engine"],
    exhibit: { to: "/under-the-hood", label: "Take it apart" },
    refs: ["vscode-repo", "vscode-source-org", "lsp"],
  },
  {
    id: "first-program",
    q: "How did the first programmers write the first programs?",
    short: "First programs",
    realm: "history",
    answer: [
      { text: "Ada Lovelace's 1843 Note G described a step-by-step method for Babbage's Analytical Engine to compute Bernoulli numbers — often called the first published computer program, for a machine that was never built." },
      { text: "ENIAC (1945) was programmed by setting switches and plugging cables, work done by its first programmers including Kathleen McNulty, Jean Jennings, Betty Snyder, Marlyn Wescoff, Frances Bilas and Ruth Lichterman. On 21 June 1948 the Manchester Baby ran the first program stored in electronic memory." },
    ],
    links: ["machine-code", "assembly", "first-compiler"],
    refs: ["lovelace-noteg", "eniac-programmers", "manchester-baby"],
  },
  {
    id: "ai-learn",
    q: "How does AI actually learn?",
    short: "AI learning",
    realm: "tools",
    answer: [
      { text: "A neural network is a big mathematical function with millions or billions of adjustable numbers called weights. Training shows it examples, measures how wrong its output is, and nudges every weight slightly in the direction that reduces the error." },
      { text: "The technique for computing those nudges efficiently is backpropagation, popularised in 1986. Repeat it over enormous amounts of data on specialised hardware, and useful behaviour emerges.", simplified: true },
    ],
    links: ["english", "binary"],
    refs: ["backprop-1986"],
  },
];

export const whyById = Object.fromEntries(whyNodes.map((n) => [n.id, n])) as Record<string, WhyNode>;

export const whyEdges: [string, string][] = (() => {
  const seen = new Set<string>();
  const out: [string, string][] = [];
  for (const n of whyNodes) {
    for (const l of n.links) {
      if (!whyById[l]) continue;
      const k = [n.id, l].sort().join("|");
      if (seen.has(k)) continue;
      seen.add(k);
      out.push([n.id, l]);
    }
  }
  return out;
})();

/** Neighbours in either direction. */
export function neighbours(id: string): string[] {
  const s = new Set<string>();
  for (const [a, b] of whyEdges) {
    if (a === id) s.add(b);
    if (b === id) s.add(a);
  }
  return [...s];
}

/** The landing page ticker. */
export const tickerQuestions = [
  "how-python", "first-compiler", "english", "click-button", "internet",
  "hardware-talk", "syntax-differ", "bootstrapping", "transistor", "ai-learn",
];
