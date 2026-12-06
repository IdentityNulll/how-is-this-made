import type { Paragraph } from "./types";

/**
 * THE FAMILY TREE
 *
 * Relationship kinds are deliberately separate, because they are different facts:
 *  - descends   : the language was created by directly evolving / extending another
 *                 (e.g. B → C, C → C++).
 *  - influences : the designers borrowed specific ideas (syntax, features, philosophy).
 *  - implements : the *main implementation today* is written in that language
 *                 (a fact about a program, not about the language design).
 *  - bootstrap  : the *first* compiler/interpreter was written in that language,
 *                 before the project moved elsewhere (or "compiled to" it).
 */

export type RelKind = "descends" | "influences" | "implements" | "bootstrap";

export const relKinds: Record<RelKind, { label: string; blurb: string; color: string; dash?: string }> = {
  descends: {
    label: "Direct descendant",
    blurb: "Built by evolving or extending an earlier language.",
    color: "#FF4D36",
  },
  influences: {
    label: "Influence",
    blurb: "Borrowed specific ideas — syntax, features, philosophy.",
    color: "#6748D7",
    dash: "2 7",
  },
  implements: {
    label: "Implemented in (today)",
    blurb: "The main implementation program is written in this language.",
    color: "#41C9A2",
    dash: "10 6",
  },
  bootstrap: {
    label: "First built with",
    blurb: "The very first compiler / interpreter was written in (or translated to) this language.",
    color: "#438DFF",
    dash: "1 5 8 5",
  },
};

export interface Implementation {
  name: string;
  writtenIn: string;
  note: string;
}

export interface Language {
  id: string;
  name: string;
  year: number;
  yearLabel: string;
  /** Major languages get full stories; ancestors are smaller context nodes. */
  major: boolean;
  /** Layout: 0..1 vertical lane position. */
  lane: number;
  creators: string;
  place: string;
  tagline: string;
  origins?: Paragraph[];
  context?: Paragraph[];
  /** Language (the rules) vs implementation (programs that run it). */
  spec?: string;
  implementations?: Implementation[];
  selfHosted?: string;
  fact?: string;
  refs: string[];
}

export interface Relation {
  from: string;
  to: string;
  kind: RelKind;
  note: string;
}

export const languages: Language[] = [
  // ── Ancestors & context nodes ──────────────────────────────────────────
  {
    id: "machine",
    name: "Machine code",
    year: 1945,
    yearLabel: "1940s",
    major: false,
    lane: 0.92,
    creators: "Every CPU designer",
    place: "Inside the processor",
    tagline: "Numbers that a specific processor decodes directly into actions.",
    refs: ["manchester-baby"],
  },
  {
    id: "cpl",
    name: "CPL",
    year: 1963,
    yearLabel: "1963",
    major: false,
    lane: 0.47,
    creators: "Christopher Strachey and colleagues",
    place: "Cambridge & University of London",
    tagline: "An ambitious ALGOL-inspired language — large and hard to implement fully.",
    refs: ["bcpl"],
  },
  {
    id: "bcpl",
    name: "BCPL",
    year: 1967,
    yearLabel: "1967",
    major: false,
    lane: 0.47,
    creators: "Martin Richards",
    place: "Cambridge (written while visiting MIT)",
    tagline: "A stripped-down CPL. Small, portable, typeless.",
    refs: ["bcpl", "ritchie-chist"],
  },
  {
    id: "b",
    name: "B",
    year: 1969,
    yearLabel: "c. 1969",
    major: false,
    lane: 0.47,
    creators: "Ken Thompson (with Dennis Ritchie)",
    place: "Bell Labs",
    tagline: "BCPL squeezed down to fit a tiny PDP-7. Still typeless.",
    refs: ["ritchie-chist"],
  },
  {
    id: "simula",
    name: "Simula",
    year: 1967,
    yearLabel: "1967",
    major: false,
    lane: 0.2,
    creators: "Ole-Johan Dahl & Kristen Nygaard",
    place: "Norwegian Computing Center, Oslo",
    tagline: "Introduced classes and objects — for simulations.",
    refs: ["stroustrup-faq"],
  },
  {
    id: "smalltalk",
    name: "Smalltalk",
    year: 1972,
    yearLabel: "1972",
    major: false,
    lane: 0.08,
    creators: "Alan Kay, Dan Ingalls, Adele Goldberg et al.",
    place: "Xerox PARC",
    tagline: "Everything is an object; ran on a virtual machine with garbage collection.",
    refs: ["java-whitepaper"],
  },
  {
    id: "ml",
    name: "ML / OCaml",
    year: 1973,
    yearLabel: "1973 / 1996",
    major: false,
    lane: 0.8,
    creators: "Robin Milner (ML); INRIA team (OCaml)",
    place: "Edinburgh; INRIA, France",
    tagline: "Type inference, algebraic data types and pattern matching.",
    refs: ["rust-influences"],
  },
  {
    id: "scheme",
    name: "Scheme",
    year: 1975,
    yearLabel: "1975",
    major: false,
    lane: 0.28,
    creators: "Guy L. Steele & Gerald Jay Sussman",
    place: "MIT",
    tagline: "A minimal Lisp with first-class functions and closures.",
    refs: ["js-20-years"],
  },
  {
    id: "csp",
    name: "CSP → Newsqueak",
    year: 1978,
    yearLabel: "1978 →",
    major: false,
    lane: 0.66,
    creators: "Tony Hoare (CSP); Rob Pike (Newsqueak, Limbo)",
    place: "Oxford; Bell Labs",
    tagline: "Processes that talk by sending messages over channels.",
    refs: ["go-faq"],
  },
  {
    id: "self",
    name: "Self",
    year: 1987,
    yearLabel: "1987",
    major: false,
    lane: 0.08,
    creators: "David Ungar & Randall Smith",
    place: "Xerox PARC → Stanford → Sun",
    tagline: "Objects without classes: new objects are copied from prototypes.",
    refs: ["js-20-years"],
  },
  {
    id: "abc",
    name: "ABC",
    year: 1987,
    yearLabel: "1980s",
    major: false,
    lane: 0.52,
    creators: "Leo Geurts, Lambert Meertens, Steven Pemberton",
    place: "CWI, Amsterdam",
    tagline: "A teaching language with indentation-based structure.",
    refs: ["py-faq-why"],
  },
  {
    id: "oberon",
    name: "Pascal / Modula / Oberon",
    year: 1987,
    yearLabel: "1970–87",
    major: false,
    lane: 0.78,
    creators: "Niklaus Wirth and colleagues",
    place: "ETH Zürich",
    tagline: "Clean declarations, modules and packages. (Modula-3 was a related language from DEC & Olivetti.)",
    refs: ["go-faq"],
  },
  {
    id: "haskell",
    name: "Haskell",
    year: 1990,
    yearLabel: "1990",
    major: false,
    lane: 0.92,
    creators: "A committee of researchers",
    place: "International",
    tagline: "Pure functional language: type classes, lazy evaluation, comprehensions.",
    refs: ["rust-influences"],
  },

  // ── The eight exhibits ─────────────────────────────────────────────────
  {
    id: "assembly",
    name: "Assembly",
    year: 1947,
    yearLabel: "1947 →",
    major: true,
    lane: 0.72,
    creators: "Kathleen Booth is often credited with the first; David Wheeler's EDSAC “Initial Orders” (1949) followed",
    place: "Birkbeck (London); Cambridge",
    tagline: "Human-readable names for raw machine instructions.",
    origins: [
      {
        text: "Early stored-program machines were programmed in raw numbers. Writing `0110 1011…` by hand is slow and error-prone, so programmers started writing short names (mnemonics) such as ADD or JUMP, and let a program — an assembler — turn those names into the numbers.",
      },
      {
        text: "Kathleen Booth's 1947 “contracted notation” for the ARC computer is frequently cited as the first assembly language. On Cambridge's EDSAC (1949), David Wheeler's “Initial Orders” translated mnemonic instructions as the program was loaded.",
      },
    ],
    context: [
      {
        text: "Important: “Assembly” is not one language. Every processor family has its own instruction set, so x86 assembly, ARM assembly and RISC-V assembly are different languages. Usually, one line of assembly ≈ one machine instruction.",
      },
    ],
    spec: "Each assembly language mirrors one instruction-set architecture (ISA), documented by the chip designer (Intel, Arm, RISC-V International…).",
    implementations: [
      { name: "The first assemblers", writtenIn: "machine code", note: "Written by hand, directly as numbers — nothing else existed yet." },
      { name: "GNU as, NASM", writtenIn: "C", note: "Modern assemblers are ordinary programs, usually written in C." },
    ],
    fact: "Compilers for C, Rust and Go often produce assembly (or machine code directly) as one of their last steps.",
    refs: ["booth-arc", "manchester-baby"],
  },
  {
    id: "c",
    name: "C",
    year: 1972,
    yearLabel: "1972",
    major: true,
    lane: 0.5,
    creators: "Dennis Ritchie (building on Ken Thompson's B)",
    place: "Bell Labs, New Jersey",
    tagline: "A small language close to the machine — built to write Unix.",
    origins: [
      {
        text: "Ken Thompson created B (c. 1969) by stripping down BCPL so it fit the tiny PDP-7 used for early Unix. B had no types: everything was a machine “word”.",
      },
      {
        text: "When Unix moved to the PDP-11, which works with bytes and words of different sizes, Ritchie added types (char, int, pointers, structs). B became “New B”, then C, between 1971 and 1973.",
      },
      {
        text: "In 1973 the Unix kernel was largely rewritten in C — one of the first operating systems written mostly in a high-level language.",
      },
    ],
    context: [
      {
        text: "How do you write a C compiler before C exists? Ritchie's compiler grew out of the B compiler step by step: each version was used to compile the next, slightly more C-like version. This is called bootstrapping.",
      },
    ],
    spec: "C is defined by an ISO standard (C89/C90, C99, C11, C17, C23). Before that, the 1978 K&R book served as the de-facto definition.",
    implementations: [
      { name: "Ritchie's original compiler", writtenIn: "C (evolved from B)", note: "Bootstrapped: each version compiled the next." },
      { name: "GCC", writtenIn: "C++ (mostly)", note: "GCC switched to building as C++ around 2012–13 (GCC 4.8)." },
      { name: "Clang / LLVM", writtenIn: "C++", note: "Front end (Clang) + optimiser and code generator (LLVM)." },
    ],
    fact: "Today's most popular C compilers are themselves written mostly in C++ — a descendant compiling its ancestor.",
    refs: ["ritchie-chist", "kr-1978", "unix-history", "gcc-cxx", "llvm"],
  },
  {
    id: "cpp",
    name: "C++",
    year: 1983,
    yearLabel: "1979 / 1983",
    major: true,
    lane: 0.36,
    creators: "Bjarne Stroustrup",
    place: "Bell Labs",
    tagline: "C plus Simula-style classes — abstraction without giving up speed.",
    origins: [
      {
        text: "Stroustrup had used Simula's classes for his PhD work and loved how they organised large programs, but Simula was too slow. In 1979 he began “C with Classes”: C's speed plus Simula's organisation.",
      },
      {
        text: "It was renamed C++ in 1983 (`++` is C's increment operator). The first commercial release and the book “The C++ Programming Language” followed in 1985.",
      },
    ],
    context: [
      {
        text: "The first C++ compiler, Cfront, did not produce machine code. It translated C++ into C, and then an ordinary C compiler finished the job. That let C++ run anywhere C already ran.",
      },
    ],
    spec: "Standardised by ISO: C++98, C++03, C++11, C++14, C++17, C++20, C++23.",
    implementations: [
      { name: "Cfront (1983)", writtenIn: "C with Classes / C++", note: "Translated C++ source into C source." },
      { name: "GCC, Clang, MSVC", writtenIn: "C++", note: "Modern compilers produce machine code directly." },
    ],
    refs: ["stroustrup-faq", "stroustrup-hopl"],
  },
  {
    id: "python",
    name: "Python",
    year: 1991,
    yearLabel: "1991",
    major: true,
    lane: 0.6,
    creators: "Guido van Rossum",
    place: "CWI, Amsterdam",
    tagline: "Readable code first. Started as a hobby project over Christmas 1989.",
    origins: [
      {
        text: "Van Rossum had worked on ABC, a teaching language at CWI. He liked its readability but found it hard to extend. In December 1989 he started a new interpreter as a hobby project; version 0.9.0 was published in February 1991.",
      },
      {
        text: "He also needed a language for system administration on the Amoeba distributed operating system — something between shell scripts and C.",
      },
    ],
    context: [
      {
        text: "“Python is written in C” is a shortcut. Python is a language — a set of rules in the Language Reference. CPython is the most widely used program that runs those rules, and CPython is written mainly in C (plus a large standard library written in Python).",
      },
    ],
    spec: "The Python Language Reference defines the language. CPython is the reference implementation, so in practice its behaviour fills gaps.",
    implementations: [
      { name: "CPython", writtenIn: "C (+ Python)", note: "The standard implementation from python.org." },
      { name: "PyPy", writtenIn: "RPython", note: "A restricted subset of Python; uses a JIT compiler." },
      { name: "Jython", writtenIn: "Java", note: "Runs Python on the Java Virtual Machine." },
      { name: "IronPython", writtenIn: "C#", note: "Runs Python on .NET." },
      { name: "MicroPython", writtenIn: "C", note: "Python for microcontrollers." },
    ],
    fact: "The name comes from Monty Python's Flying Circus, not the snake.",
    refs: ["py-faq-why", "py-history", "py-alternatives", "py-langref"],
  },
  {
    id: "java",
    name: "Java",
    year: 1995,
    yearLabel: "1995",
    major: true,
    lane: 0.24,
    creators: "James Gosling and the Green team",
    place: "Sun Microsystems",
    tagline: "Write once, run anywhere — by compiling to a virtual machine.",
    origins: [
      {
        text: "In 1991 Sun's “Green” project began a language for consumer devices, first called Oak. The web exploded instead, and the renamed Java launched publicly in 1995.",
      },
      {
        text: "Its syntax deliberately looks like C and C++ so programmers would feel at home, but it removed manual memory management and added garbage collection — ideas with roots in Smalltalk and Lisp.",
      },
    ],
    context: [
      {
        text: "Java source is compiled to bytecode for the Java Virtual Machine (JVM). The JVM then interprets it and compiles hot parts to machine code while the program runs (JIT compilation).",
      },
    ],
    spec: "The Java Language Specification and the JVM Specification are separate documents — the language and the virtual machine are different things. Kotlin and Scala also run on the JVM.",
    implementations: [
      { name: "javac", writtenIn: "Java", note: "The compiler that turns .java into .class bytecode." },
      { name: "HotSpot JVM", writtenIn: "C++", note: "The main JVM in OpenJDK; interprets and JIT-compiles." },
      { name: "Early Oak compiler", writtenIn: "C", note: "Sun's first compiler was written in C before javac moved to Java." },
    ],
    refs: ["java-whitepaper", "jls", "openjdk"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    year: 1995,
    yearLabel: "1995",
    major: true,
    lane: 0.1,
    creators: "Brendan Eich",
    place: "Netscape",
    tagline: "Prototyped in about ten days to make web pages interactive.",
    origins: [
      {
        text: "In May 1995 Netscape hired Brendan Eich to add a scripting language to its browser. He built the first prototype — then called Mocha — in roughly ten days. It was renamed LiveScript, then JavaScript in December 1995.",
      },
      {
        text: "Netscape wanted it to “look like Java”, so the syntax resembles Java. Underneath, its ideas came from Scheme (functions as values) and Self (prototype-based objects).",
      },
    ],
    context: [
      {
        text: "Despite the name, JavaScript is not derived from Java. The name was largely a marketing decision.",
      },
    ],
    spec: "Standardised as ECMAScript (ECMA-262, first edition 1997). “JavaScript” is the common name for implementations of that standard.",
    implementations: [
      { name: "Mocha / SpiderMonkey", writtenIn: "C → C++ (+ some Rust)", note: "Eich's original engine, still in Firefox." },
      { name: "V8", writtenIn: "C++", note: "Chrome and Node.js (2008)." },
      { name: "JavaScriptCore", writtenIn: "C++", note: "Safari / WebKit." },
    ],
    refs: ["js-20-years", "ecma262", "v8-ignition"],
  },
  {
    id: "go",
    name: "Go",
    year: 2009,
    yearLabel: "2009",
    major: true,
    lane: 0.56,
    creators: "Robert Griesemer, Rob Pike, Ken Thompson",
    place: "Google",
    tagline: "Simple, fast-compiling, built for networked servers and big teams.",
    origins: [
      {
        text: "Designed from 2007 by three Google engineers frustrated with slow builds and complexity in large C++ codebases. Announced publicly in November 2009; Go 1.0 shipped in March 2012.",
      },
      {
        text: "In the Go team's words: mostly in the C family for basic syntax, with significant input from the Pascal/Modula/Oberon family, and concurrency ideas from languages inspired by Tony Hoare's CSP.",
      },
    ],
    context: [
      {
        text: "Ken Thompson — co-creator of Unix and B — is one of Go's designers, so the line from B to C to Go runs through the same person.",
      },
    ],
    spec: "The Go Programming Language Specification defines the language. The main toolchain is “gc”; gccgo is a second, independent compiler.",
    implementations: [
      { name: "gc (before 1.5)", writtenIn: "C", note: "The original compiler and runtime were written in C." },
      { name: "gc (1.5, 2015 →)", writtenIn: "Go", note: "Machine-translated from C to Go: now self-hosted." },
      { name: "gccgo", writtenIn: "C++", note: "A Go front end for GCC." },
    ],
    selfHosted: "Since Go 1.5 (2015).",
    refs: ["go-faq", "go-1-5"],
  },
  {
    id: "rust",
    name: "Rust",
    year: 2010,
    yearLabel: "2006 / 2015",
    major: true,
    lane: 0.74,
    creators: "Graydon Hoare, then Mozilla and the Rust community",
    place: "Personal project → Mozilla Research",
    tagline: "Memory safety without a garbage collector.",
    origins: [
      {
        text: "Graydon Hoare began Rust as a personal project in 2006. Mozilla began sponsoring it in 2009 and announced it in 2010. Rust 1.0 — the first stable release — arrived on 15 May 2015.",
      },
      {
        text: "Its core idea, the ownership and borrowing system, lets the compiler prove that memory is used safely, catching whole classes of bugs before the program runs.",
      },
    ],
    context: [
      {
        text: "Rust's first compiler was written in OCaml. In 2011 the new compiler, written in Rust, compiled itself for the first time — Rust became self-hosting.",
      },
    ],
    spec: "Rust is described by The Rust Reference, with a formal specification effort under way in the Rust project. rustc is the main implementation; gccrs is an independent one in progress.",
    implementations: [
      { name: "Original compiler", writtenIn: "OCaml", note: "Used to bootstrap the language." },
      { name: "rustc", writtenIn: "Rust", note: "Self-hosted since 2011." },
      { name: "LLVM back end", writtenIn: "C++", note: "rustc hands optimisation and machine-code generation to LLVM by default." },
    ],
    selfHosted: "Since 2011.",
    refs: ["rust-1", "rust-influences", "rust-history"],
  },
];

export const relations: Relation[] = [
  // lineage
  { from: "machine", to: "assembly", kind: "descends", note: "Assembly is a readable notation for one processor's machine code." },
  { from: "cpl", to: "bcpl", kind: "descends", note: "BCPL = “Basic CPL”, a simplified CPL." },
  { from: "bcpl", to: "b", kind: "descends", note: "Thompson pared BCPL down to fit the PDP-7." },
  { from: "b", to: "c", kind: "descends", note: "B → New B → C, adding types for the PDP-11." },
  { from: "c", to: "cpp", kind: "descends", note: "C++ began as “C with Classes” and stays largely compatible with C." },

  // influences
  { from: "simula", to: "cpp", kind: "influences", note: "Classes and object-oriented design." },
  { from: "smalltalk", to: "java", kind: "influences", note: "Virtual machine, garbage collection, everything-is-an-object thinking." },
  { from: "c", to: "java", kind: "influences", note: "Curly-brace syntax, operators, statements." },
  { from: "cpp", to: "java", kind: "influences", note: "Class syntax — while deliberately removing pointers and manual memory management." },
  { from: "scheme", to: "javascript", kind: "influences", note: "Functions as first-class values; closures." },
  { from: "self", to: "javascript", kind: "influences", note: "Prototype-based objects instead of classes." },
  { from: "java", to: "javascript", kind: "influences", note: "Surface syntax and the name — a Netscape requirement." },
  { from: "abc", to: "python", kind: "influences", note: "Readability, indentation for structure; van Rossum worked on ABC." },
  { from: "oberon", to: "python", kind: "influences", note: "Python's classes mix ideas from C++ and Modula-3 (per the Python tutorial)." },
  { from: "c", to: "python", kind: "influences", note: "Many operators and conventions familiar to C programmers." },
  { from: "haskell", to: "python", kind: "influences", note: "List comprehensions." },
  { from: "c", to: "go", kind: "influences", note: "Basic syntax and spirit." },
  { from: "oberon", to: "go", kind: "influences", note: "Declarations and packages." },
  { from: "csp", to: "go", kind: "influences", note: "Goroutines and channels for concurrency." },
  { from: "ml", to: "rust", kind: "influences", note: "Algebraic data types, pattern matching, type inference." },
  { from: "cpp", to: "rust", kind: "influences", note: "RAII, references, zero-cost abstractions." },
  { from: "haskell", to: "rust", kind: "influences", note: "Type classes → traits." },

  // implementation (today)
  { from: "python", to: "c", kind: "implements", note: "CPython, the standard implementation, is written mainly in C." },
  { from: "java", to: "cpp", kind: "implements", note: "The HotSpot JVM is written in C++ (javac itself is Java)." },
  { from: "javascript", to: "cpp", kind: "implements", note: "V8, SpiderMonkey and JavaScriptCore are written mainly in C++." },
  { from: "c", to: "cpp", kind: "implements", note: "GCC and Clang, the main C compilers, are written mostly in C++." },
  { from: "assembly", to: "c", kind: "implements", note: "Modern assemblers (GNU as, NASM) are written in C." },

  // bootstrap (first versions)
  { from: "rust", to: "ml", kind: "bootstrap", note: "The first Rust compiler was written in OCaml." },
  { from: "go", to: "c", kind: "bootstrap", note: "Go's compiler was written in C until Go 1.5." },
  { from: "cpp", to: "c", kind: "bootstrap", note: "Cfront translated C++ into C." },
  { from: "javascript", to: "c", kind: "bootstrap", note: "Eich's original Mocha engine was written in C." },
  { from: "java", to: "c", kind: "bootstrap", note: "Sun's first Oak/Java compiler was written in C." },
  { from: "assembly", to: "machine", kind: "bootstrap", note: "The first assemblers had to be written directly in machine code." },
];

export const majorIds = languages.filter((l) => l.major).map((l) => l.id);
export const langById = Object.fromEntries(languages.map((l) => [l.id, l])) as Record<string, Language>;
