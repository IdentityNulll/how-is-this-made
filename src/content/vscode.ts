import type { Accent, Paragraph } from "./types";

/**
 * WHAT'S UNDER THE HOOD? — Visual Studio Code
 *
 * Key distinction we keep explicit:
 *  - The EDITOR (Monaco: text model, rendering, tokenising) is a web component that
 *    can run in any browser (it powers vscode.dev).
 *  - The DESKTOP APP is that editor + the workbench UI packaged inside Electron,
 *    which gives it Chromium (to draw) and Node.js (to touch your files).
 */

export type Layer = "source" | "app" | "runtime" | "os";

export interface Part {
  id: string;
  name: string;
  layer: Layer;
  accent: Accent;
  label: string; // tiny mono label
  oneLiner: string;
  body: Paragraph[];
  writtenIn: string;
  born?: string;
  related: string[];
  why?: string; // id of a WHY-chain node
  refs: string[];
}

export const vscodeIntro = {
  released: "Announced 29 April 2015 at Microsoft Build; open-sourced (MIT) in November 2015; 1.0 in April 2016.",
  people: "Built by Microsoft, with much of the core team in Zürich (including Erich Gamma).",
  ossNote:
    "The source lives in the open “Code - OSS” repository. “Visual Studio Code” is Microsoft's build of it, adding branding, the Marketplace and telemetry under a product licence.",
  refs: ["vscode-repo", "vscode-faq"],
};

export const parts: Part[] = [
  {
    id: "typescript",
    name: "TypeScript",
    layer: "source",
    accent: "blue",
    label: "LANG / 2012",
    oneLiner: "The language VS Code is written in.",
    body: [
      { text: "Almost all of VS Code's own source code is TypeScript: JavaScript plus optional static types, created at Microsoft (led by Anders Hejlsberg) and released in 2012." },
      { text: "Computers and browsers don't run TypeScript directly. A compiler checks the types and then outputs plain JavaScript, which is what actually runs inside VS Code." },
      { text: "Twist: the TypeScript compiler was itself written in TypeScript. In 2025 Microsoft announced a native port of the compiler to Go for TypeScript 7, for speed — the language stays the same, the implementation changes." },
    ],
    writtenIn: "TypeScript (compiler: TypeScript → Go native port)",
    born: "2012",
    related: ["workbench", "monaco", "exthost"],
    why: "spec-vs-impl",
    refs: ["ts-home", "ts-native", "vscode-repo"],
  },
  {
    id: "workbench",
    name: "Workbench",
    layer: "app",
    accent: "coral",
    label: "UI SHELL",
    oneLiner: "Everything around the text: sidebar, tabs, panels, status bar.",
    body: [
      { text: "The workbench is the application's user interface. It is built with ordinary web technology — DOM elements, CSS and TypeScript — and runs in an Electron renderer process (one per window)." },
      { text: "VS Code's source is organised in layers that may only depend downward: base (utilities) → platform (services) → editor (Monaco) → workbench. Each layer is further split by where code may run: common, browser, node, electron-main." },
      { text: "That discipline is why most of the workbench can also run in a normal browser tab as vscode.dev, with no Electron at all." },
    ],
    writtenIn: "TypeScript, HTML, CSS",
    related: ["monaco", "renderer", "typescript"],
    refs: ["vscode-source-org"],
  },
  {
    id: "monaco",
    name: "Editor core (Monaco)",
    layer: "app",
    accent: "yellow",
    label: "THE EDITOR",
    oneLiner: "The text-editing engine itself — model, view, cursors, colours.",
    body: [
      { text: "The editor started life as a browser-based code editor at Microsoft before VS Code existed, and is also published on its own as the Monaco Editor." },
      { text: "Model: your file is stored in a piece tree — a structure that records edits as pieces pointing into the original text and appended buffers, so inserting into a huge file doesn't copy the whole thing." },
      { text: "View: only the lines you can actually see are turned into DOM elements. Scroll, and lines are recycled. That is how a 100,000-line file stays smooth." },
      { text: "Colours: syntax highlighting comes from TextMate grammars — sets of regular expressions that split each line into scoped tokens, which the theme then colours." },
    ],
    writtenIn: "TypeScript",
    related: ["workbench", "langserver"],
    why: "how-compiler-works",
    refs: ["monaco", "vscode-textbuffer", "vscode-syntax"],
  },
  {
    id: "exthost",
    name: "Extension Host",
    layer: "app",
    accent: "mint",
    label: "SEPARATE PROCESS",
    oneLiner: "A separate process where every extension runs — away from the UI.",
    body: [
      { text: "Extensions do not run inside the window that draws the editor. They run in a separate process — the extension host — and talk to the UI through a message-passing API." },
      { text: "Why? A slow or crashing extension can't freeze your typing. The UI stays responsive even if an extension spins for seconds." },
      { text: "On the desktop the extension host is a Node.js process. On vscode.dev, a web extension host runs in a browser Web Worker instead." },
    ],
    writtenIn: "TypeScript, running on Node.js (or a Web Worker)",
    related: ["extensions", "node", "langserver"],
    refs: ["vscode-ext-host"],
  },
  {
    id: "extensions",
    name: "Extensions",
    layer: "app",
    accent: "violet",
    label: "PLUG-INS",
    oneLiner: "Packages of JavaScript that add languages, themes, debuggers, tools.",
    body: [
      { text: "An extension is a folder with a package.json manifest and JavaScript code. The manifest declares contribution points (commands, settings, languages, themes) and activation events." },
      { text: "Activation events keep startup fast: an extension's code is only loaded when needed — for example when you open a Python file or run one of its commands." },
      { text: "Many features that feel built-in, like Git integration, Markdown preview and TypeScript/JavaScript language features, are themselves extensions bundled with VS Code." },
    ],
    writtenIn: "JavaScript / TypeScript (sometimes plus WebAssembly or native binaries)",
    related: ["exthost", "langserver"],
    refs: ["vscode-activation", "vscode-ext-host"],
  },
  {
    id: "langserver",
    name: "Language servers",
    layer: "app",
    accent: "blue",
    label: "LSP",
    oneLiner: "Separate programs that understand a language and answer questions about your code.",
    body: [
      { text: "Autocomplete, go-to-definition and red squiggles need deep knowledge of a language. Instead of each editor reimplementing that, a language server does the analysis in its own process." },
      { text: "Editors and servers talk using the Language Server Protocol (LSP), a JSON-RPC protocol that Microsoft published in 2016. Messages look like “textDocument/didChange” or “textDocument/completion”." },
      { text: "Because it's a shared protocol, the same server (for example rust-analyzer or gopls) works in VS Code, Neovim, Emacs and others. Servers can be written in any language. (VS Code's built-in TypeScript support uses TypeScript's own tsserver protocol rather than LSP.)" },
    ],
    writtenIn: "Any language — rust-analyzer is Rust, gopls is Go",
    born: "LSP: 2016",
    related: ["exthost", "extensions", "monaco"],
    why: "how-compiler-works",
    refs: ["lsp"],
  },
  {
    id: "renderer",
    name: "Renderer process",
    layer: "runtime",
    accent: "coral",
    label: "PROCESS",
    oneLiner: "One per window. Draws the workbench using Chromium.",
    body: [
      { text: "In Electron, each window is a renderer process: essentially a Chromium browser tab that shows your app's HTML and runs its JavaScript." },
      { text: "VS Code runs its renderers sandboxed, so they don't get direct file-system access. When the UI needs a file, it asks other processes over IPC (inter-process communication)." },
    ],
    writtenIn: "Process provided by Electron/Chromium",
    related: ["chromium", "main", "workbench"],
    refs: ["electron-process", "vscode-source-org"],
  },
  {
    id: "main",
    name: "Main process",
    layer: "runtime",
    accent: "ink",
    label: "PROCESS",
    oneLiner: "The app's entry point: opens windows, menus and manages the lifecycle.",
    body: [
      { text: "Every Electron app has exactly one main process. It runs in a Node.js environment, creates windows (renderers), and handles native OS things like menus, dialogs and updates." },
      { text: "VS Code also starts extra helper processes — for the extension host, file watching, the integrated terminal and searching." },
    ],
    writtenIn: "TypeScript (compiled to JS), running on Electron's Node.js",
    related: ["node", "renderer", "exthost", "helpers"],
    refs: ["electron-process"],
  },
  {
    id: "helpers",
    name: "Helper tools",
    layer: "runtime",
    accent: "mint",
    label: "BORROWED PARTS",
    oneLiner: "Specialised tools VS Code bundles instead of reinventing.",
    body: [
      { text: "Search across files uses ripgrep, a very fast command-line search tool written in Rust. VS Code runs it as a child process and streams the results into the UI." },
      { text: "The integrated terminal is drawn with xterm.js (a terminal emulator for the web), connected to a real shell through node-pty." },
    ],
    writtenIn: "ripgrep: Rust · xterm.js: TypeScript · node-pty: C++ / TypeScript",
    related: ["main"],
    refs: ["ripgrep", "xtermjs"],
  },
  {
    id: "electron",
    name: "Electron",
    layer: "runtime",
    accent: "violet",
    label: "FRAMEWORK / 2013",
    oneLiner: "Chromium + Node.js glued together, so web code can be a desktop app.",
    body: [
      { text: "Electron began at GitHub in 2013 as “Atom Shell”, built for the Atom editor, and was renamed Electron in 2015. Slack, Discord and VS Code are built on it." },
      { text: "It bundles two big pieces: Chromium to draw the interface, and Node.js to give JavaScript access to files, processes and the network — things a normal web page isn't allowed to do." },
      { text: "Each VS Code release ships with a specific Electron version inside it; you're running a private copy of Chromium and Node.js." },
    ],
    writtenIn: "C++ (core), TypeScript/JavaScript (APIs)",
    born: "2013",
    related: ["chromium", "node", "main", "renderer"],
    why: "electron",
    refs: ["electron-docs", "electron-process"],
  },
  {
    id: "chromium",
    name: "Chromium",
    layer: "runtime",
    accent: "yellow",
    label: "BROWSER ENGINE",
    oneLiner: "The open-source browser behind Chrome. Draws pixels from HTML & CSS.",
    body: [
      { text: "Chromium includes Blink (turns HTML and CSS into a layout and then pixels) and V8 (runs JavaScript). In VS Code, it is what paints every button, tab and line of code you see." },
      { text: "Chromium uses multiple processes for safety and stability — the same idea VS Code inherits for its windows." },
    ],
    writtenIn: "C++ (mostly)",
    related: ["electron", "renderer", "node"],
    why: "js-engine",
    refs: ["chromium-design"],
  },
  {
    id: "node",
    name: "Node.js",
    layer: "runtime",
    accent: "mint",
    label: "JS RUNTIME / 2009",
    oneLiner: "Runs JavaScript outside a browser — with access to your files.",
    body: [
      { text: "Node.js, created by Ryan Dahl in 2009, takes Chrome's V8 JavaScript engine and adds APIs for files, processes and networking, with an event loop (libuv) for non-blocking I/O." },
      { text: "In VS Code, Node.js powers the main process and the extension host — anything that needs to read your project, spawn a compiler or start a language server." },
    ],
    writtenIn: "C++ and JavaScript",
    born: "2009",
    related: ["electron", "exthost", "main"],
    why: "js-engine",
    refs: ["node-about"],
  },
  {
    id: "os",
    name: "Your operating system",
    layer: "os",
    accent: "ink",
    label: "WINDOWS / MACOS / LINUX",
    oneLiner: "Provides windows, files, processes, the keyboard — everything physical.",
    body: [
      { text: "Electron runs on top of Windows, macOS or Linux. When VS Code saves a file, the request ends up as a system call into the operating system kernel, which talks to the disk driver." },
    ],
    writtenIn: "Mostly C (plus assembly and, increasingly, Rust)",
    related: ["electron"],
    why: "os",
    refs: ["linux-rust"],
  },
];

export const partById = Object.fromEntries(parts.map((p) => [p.id, p])) as Record<string, Part>;

/** "Follow a keystroke" — simplified model; flagged as such in the UI. */
export interface KeyStep {
  at: string; // part id where the action happens
  title: string;
  text: string;
  code?: string;
}

export const keystroke: KeyStep[] = [
  { at: "os", title: "A key goes down", text: "The keyboard sends a signal; the operating system turns it into a key event and delivers it to the focused window — Chromium, inside Electron." },
  { at: "renderer", title: "The renderer catches it", text: "Monaco keeps a hidden <textarea> focused to receive text input (this also makes accents and IME input work). The keypress becomes a “type” command.", code: "type { text: \"(\" }" },
  { at: "monaco", title: "The model changes", text: "The text model inserts the character into its piece tree, records it for undo, and announces a change event. Auto-closing adds the “)” too." },
  { at: "monaco", title: "Re-colour the line", text: "The changed line is re-tokenised with the language's TextMate grammar. Tokens get scopes like “punctuation.paren” that the theme maps to colours." },
  { at: "workbench", title: "Repaint only what changed", text: "The view updates the DOM for just that visible line and moves the cursor. Chromium paints the new pixels." },
  { at: "exthost", title: "Tell the extensions", text: "The change is sent over IPC to the extension host. Extensions listening for document changes are notified.", code: "onDidChangeTextDocument(e)" },
  { at: "langserver", title: "Tell the language server", text: "A language-client extension forwards the edit to the language server using LSP — a JSON message over a pipe.", code: "{ \"method\": \"textDocument/didChange\", … }" },
  { at: "langserver", title: "Answers come back", text: "The server re-analyses and replies — for example with diagnostics. They travel back the same way and appear as squiggles under your code.", code: "textDocument/publishDiagnostics" },
];
