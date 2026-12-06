import type { Reference } from "./types";

/**
 * Bibliography. Prefer primary sources (people who built the thing, official
 * specs and docs). "overview" sources are for orientation only.
 */
const list: Reference[] = [
  // ── Early computing ────────────────────────────────────────────
  { id: "booth-arc", kind: "primary", title: "Coding for A.R.C.", author: "A. D. Booth & K. H. V. Britten (Kathleen Booth)", year: "1947" },
  { id: "manchester-baby", kind: "overview", title: "Manchester Baby", url: "https://en.wikipedia.org/wiki/Manchester_Baby" },
  { id: "lovelace-noteg", kind: "overview", title: "Note G — Ada Lovelace's notes on the Analytical Engine", url: "https://en.wikipedia.org/wiki/Note_G" },
  { id: "eniac-programmers", kind: "overview", title: "ENIAC — programmers", url: "https://en.wikipedia.org/wiki/ENIAC#Programmers" },
  { id: "nobel-1956", kind: "primary", title: "The Nobel Prize in Physics 1956 (Shockley, Bardeen, Brattain)", url: "https://www.nobelprize.org/prizes/physics/1956/summary/" },
  { id: "backus-fortran", kind: "primary", title: "The History of FORTRAN I, II, and III", author: "John Backus", year: "1978 (HOPL I)" },
  { id: "a0-system", kind: "overview", title: "A-0 System (Grace Hopper)", url: "https://en.wikipedia.org/wiki/A-0_System" },
  { id: "autocode", kind: "overview", title: "Autocode (Alick Glennie, Manchester Mark 1)", url: "https://en.wikipedia.org/wiki/Autocode" },

  // ── C family ───────────────────────────────────────────────────
  { id: "ritchie-chist", kind: "primary", title: "The Development of the C Language", author: "Dennis M. Ritchie", year: "1993 (HOPL II)", url: "https://www.bell-labs.com/usr/dmr/www/chist.html" },
  { id: "kr-1978", kind: "primary", title: "The C Programming Language (1st ed.)", author: "Brian Kernighan & Dennis Ritchie", year: "1978" },
  { id: "bcpl", kind: "overview", title: "BCPL", url: "https://en.wikipedia.org/wiki/BCPL" },
  { id: "stroustrup-faq", kind: "primary", title: "Bjarne Stroustrup's FAQ", author: "Bjarne Stroustrup", url: "https://www.stroustrup.com/bs_faq.html" },
  { id: "stroustrup-hopl", kind: "primary", title: "A History of C++: 1979–1991", author: "Bjarne Stroustrup", year: "1993 (HOPL II)" },
  { id: "gcc-cxx", kind: "docs", title: "GCC 4.8 release notes — GCC now built as C++", url: "https://gcc.gnu.org/gcc-4.8/changes.html" },
  { id: "llvm", kind: "docs", title: "The LLVM Compiler Infrastructure", url: "https://llvm.org/" },

  // ── Python ─────────────────────────────────────────────────────
  { id: "py-faq-why", kind: "primary", title: "Python FAQ — Why was Python created in the first place?", author: "Guido van Rossum", url: "https://docs.python.org/3/faq/general.html#why-was-python-created-in-the-first-place" },
  { id: "py-history", kind: "docs", title: "History of the software (Python license page)", url: "https://docs.python.org/3/license.html" },
  { id: "py-alternatives", kind: "docs", title: "Alternative Python implementations", url: "https://www.python.org/download/alternatives/" },
  { id: "py-tokenize", kind: "docs", title: "tokenize — Tokenizer for Python source", url: "https://docs.python.org/3/library/tokenize.html" },
  { id: "py-ast", kind: "docs", title: "ast — Abstract Syntax Trees", url: "https://docs.python.org/3/library/ast.html" },
  { id: "py-dis", kind: "docs", title: "dis — Disassembler for Python bytecode", url: "https://docs.python.org/3/library/dis.html" },
  { id: "pep-617", kind: "primary", title: "PEP 617 — New PEG parser for CPython", url: "https://peps.python.org/pep-0617/" },
  { id: "pep-659", kind: "primary", title: "PEP 659 — Specializing Adaptive Interpreter", url: "https://peps.python.org/pep-0659/" },
  { id: "cpython-compiler-doc", kind: "primary", title: "CPython InternalDocs — Compiler design", url: "https://github.com/python/cpython/blob/main/InternalDocs/compiler.md" },
  { id: "cpython-interp-doc", kind: "primary", title: "CPython InternalDocs — The bytecode interpreter", url: "https://github.com/python/cpython/blob/main/InternalDocs/interpreter.md" },
  { id: "py-langref", kind: "docs", title: "The Python Language Reference", url: "https://docs.python.org/3/reference/index.html" },

  // ── Java / JS ──────────────────────────────────────────────────
  { id: "jls", kind: "docs", title: "The Java Language and Virtual Machine Specifications", url: "https://docs.oracle.com/javase/specs/" },
  { id: "java-whitepaper", kind: "primary", title: "The Java Language Environment (white paper)", author: "James Gosling & Henry McGilton", year: "1996" },
  { id: "openjdk", kind: "docs", title: "OpenJDK — HotSpot Group", url: "https://openjdk.org/groups/hotspot/" },
  { id: "js-20-years", kind: "primary", title: "JavaScript: The First 20 Years", author: "Allen Wirfs-Brock & Brendan Eich", year: "2020 (HOPL IV)", url: "https://dl.acm.org/doi/10.1145/3386327" },
  { id: "ecma262", kind: "docs", title: "ECMA-262 — ECMAScript Language Specification", url: "https://tc39.es/ecma262/" },
  { id: "v8-ignition", kind: "docs", title: "Launching Ignition and TurboFan", author: "V8 team", year: "2017", url: "https://v8.dev/blog/launching-ignition-and-turbofan" },

  // ── Rust / Go ──────────────────────────────────────────────────
  { id: "rust-1", kind: "primary", title: "Announcing Rust 1.0", author: "The Rust Core Team", year: "2015", url: "https://blog.rust-lang.org/2015/05/15/Rust-1.0.html" },
  { id: "rust-influences", kind: "docs", title: "The Rust Reference — Influences", url: "https://doc.rust-lang.org/reference/influences.html" },
  { id: "rust-history", kind: "overview", title: "Rust (programming language) — history", url: "https://en.wikipedia.org/wiki/Rust_(programming_language)#History" },
  { id: "go-faq", kind: "primary", title: "Go FAQ — Origins & design", url: "https://go.dev/doc/faq" },
  { id: "go-1-5", kind: "docs", title: "Go 1.5 release notes — compiler and runtime now written in Go", url: "https://go.dev/doc/go1.5" },

  // ── VS Code / Electron ─────────────────────────────────────────
  { id: "vscode-source-org", kind: "primary", title: "VS Code wiki — Source Code Organization", url: "https://github.com/microsoft/vscode/wiki/Source-Code-Organization" },
  { id: "vscode-ext-host", kind: "docs", title: "VS Code API — Extension Host", url: "https://code.visualstudio.com/api/advanced-topics/extension-host" },
  { id: "vscode-activation", kind: "docs", title: "VS Code API — Activation Events", url: "https://code.visualstudio.com/api/references/activation-events" },
  { id: "vscode-textbuffer", kind: "primary", title: "Text Buffer Reimplementation (piece tree)", author: "Peng Lyu, VS Code team", year: "2018", url: "https://code.visualstudio.com/blogs/2018/03/23/text-buffer-reimplementation" },
  { id: "vscode-syntax", kind: "docs", title: "VS Code API — Syntax Highlight Guide (TextMate grammars)", url: "https://code.visualstudio.com/api/language-extensions/syntax-highlight-guide" },
  { id: "vscode-faq", kind: "docs", title: "VS Code FAQ — VS Code vs. Code - OSS", url: "https://code.visualstudio.com/docs/supporting/faq" },
  { id: "vscode-repo", kind: "primary", title: "microsoft/vscode (Code - OSS) repository", url: "https://github.com/microsoft/vscode" },
  { id: "monaco", kind: "docs", title: "Monaco Editor", url: "https://microsoft.github.io/monaco-editor/" },
  { id: "lsp", kind: "docs", title: "Language Server Protocol", url: "https://microsoft.github.io/language-server-protocol/" },
  { id: "electron-process", kind: "docs", title: "Electron — Process Model", url: "https://www.electronjs.org/docs/latest/tutorial/process-model" },
  { id: "electron-docs", kind: "docs", title: "Electron documentation", url: "https://www.electronjs.org/docs/latest" },
  { id: "chromium-design", kind: "docs", title: "Chromium — Multi-process Architecture", url: "https://www.chromium.org/developers/design-documents/multi-process-architecture/" },
  { id: "node-about", kind: "docs", title: "About Node.js", url: "https://nodejs.org/en/about" },
  { id: "ts-native", kind: "primary", title: "A 10x Faster TypeScript (native port to Go)", author: "Anders Hejlsberg", year: "2025", url: "https://devblogs.microsoft.com/typescript/typescript-native-port/" },
  { id: "ts-home", kind: "docs", title: "TypeScript", url: "https://www.typescriptlang.org/" },
  { id: "xtermjs", kind: "docs", title: "xterm.js", url: "https://xtermjs.org/" },
  { id: "ripgrep", kind: "docs", title: "ripgrep", url: "https://github.com/BurntSushi/ripgrep" },

  // ── Systems ────────────────────────────────────────────────────
  { id: "linux-rust", kind: "docs", title: "Linux kernel documentation — Rust", url: "https://docs.kernel.org/rust/index.html" },
  { id: "linux-announce", kind: "overview", title: "History of Linux", url: "https://en.wikipedia.org/wiki/History_of_Linux" },
  { id: "unix-history", kind: "primary", title: "The Evolution of the Unix Time-sharing System", author: "Dennis M. Ritchie", year: "1979/1984" },
  { id: "rfc791", kind: "primary", title: "RFC 791 — Internet Protocol", year: "1981", url: "https://www.rfc-editor.org/rfc/rfc791" },
  { id: "rfc4271", kind: "primary", title: "RFC 4271 — Border Gateway Protocol 4", year: "2006", url: "https://www.rfc-editor.org/rfc/rfc4271" },
  { id: "backprop-1986", kind: "primary", title: "Learning representations by back-propagating errors", author: "Rumelhart, Hinton & Williams", year: "1986 (Nature)" },
  { id: "shannon-1937", kind: "primary", title: "A Symbolic Analysis of Relay and Switching Circuits", author: "Claude Shannon", year: "1937 thesis / 1938" },
];

export const refs: Record<string, Reference> = Object.fromEntries(list.map((r) => [r.id, r]));

export function getRefs(ids: string[] = []): Reference[] {
  return ids.map((id) => refs[id]).filter(Boolean);
}
