import type { Paragraph } from "./types";

/**
 * FOLLOW THE CODE — print("Hello World") through CPython.
 *
 * Token, AST and bytecode listings below are real output captured from
 * CPython 3.14.4 using the `tokenize`, `ast` and `dis` modules.
 * Bytecode details change between Python versions; this is noted in the UI.
 */

export const SOURCE = 'print("Hello World")';
export const PY_VERSION = "CPython 3.14";

export interface Token {
  type: string;
  text: string;
  start: number; // column
  end: number;
  explain: string;
}

export const tokens: Token[] = [
  { type: "NAME", text: "print", start: 0, end: 5, explain: "A name. The tokenizer doesn't know or care that it's a built-in function." },
  { type: "OP", text: "(", start: 5, end: 6, explain: "An operator/punctuation token." },
  { type: "STRING", text: '"Hello World"', start: 6, end: 19, explain: "A string literal — quotes included. Its value is worked out later." },
  { type: "OP", text: ")", start: 19, end: 20, explain: "Closing parenthesis." },
  { type: "NEWLINE", text: "\\n", start: 20, end: 21, explain: "End of a logical line of code." },
  { type: "ENDMARKER", text: "", start: 21, end: 21, explain: "End of the file." },
];

export interface AstNode {
  id: string;
  label: string;
  detail?: string;
  children?: AstNode[];
}

export const ast: AstNode = {
  id: "module",
  label: "Module",
  detail: "the whole file",
  children: [
    {
      id: "expr",
      label: "Expr",
      detail: "a statement that is just an expression",
      children: [
        {
          id: "call",
          label: "Call",
          detail: "call something with arguments",
          children: [
            { id: "name", label: "Name", detail: "id='print', ctx=Load()" },
            { id: "const", label: "Constant", detail: "value='Hello World'" },
          ],
        },
      ],
    },
  ],
};

export const astDump = `Module(
  body=[
    Expr(
      value=Call(
        func=Name(id='print', ctx=Load()),
        args=[
          Constant(value='Hello World')]))])`;

export interface Instr {
  offset?: number;
  line?: number;
  op: string;
  arg?: string;
  explain: string;
  /** Effect on the value stack (simplified model). */
  stackAfter: string[];
}

export const bytecode: Instr[] = [
  { line: 0, op: "RESUME", arg: "0", explain: "Housekeeping marker at the start of every code object. Does nothing visible.", stackAfter: [] },
  { line: 1, op: "LOAD_NAME", arg: "0 (print)", explain: "Look up the name “print”: first local names, then global names, then built-ins. Found in built-ins → push the function object.", stackAfter: ["<built-in function print>"] },
  { op: "PUSH_NULL", explain: "Push a placeholder. CALL expects a slot for a “self” value (used for method calls); for a plain function it stays NULL.", stackAfter: ["<built-in function print>", "NULL"] },
  { op: "LOAD_CONST", arg: "0 ('Hello World')", explain: "Push constant #0 from the code object's constant table — the str object 'Hello World'.", stackAfter: ["<built-in function print>", "NULL", "'Hello World'"] },
  { op: "CALL", arg: "1", explain: "Call with 1 argument. Pops the callable, the NULL and the argument; print is a C function inside CPython. It writes text to sys.stdout and returns None, which is pushed.", stackAfter: ["None"] },
  { op: "POP_TOP", explain: "We didn't use print's return value, so discard it.", stackAfter: [] },
  { op: "LOAD_CONST", arg: "1 (None)", explain: "A module returns None when it finishes.", stackAfter: ["None"] },
  { op: "RETURN_VALUE", explain: "Return the top of the stack. The module has finished running.", stackAfter: [] },
];

/** co_code bytes from CPython 3.14.4 (opcode, arg pairs; CALL is followed by cache entries). */
export const rawBytes = "80 00 5d 00 21 00 52 00 34 01 00 00 00 00 00 00 1f 00 52 01 23 00";

export interface Stage {
  id: string;
  n: string;
  title: string;
  kicker: string;
  /** Where in CPython this happens. */
  where: string;
  body: Paragraph[];
  refs: string[];
}

export const stages: Stage[] = [
  {
    id: "source",
    n: "01",
    title: "Source code",
    kicker: "It's just text.",
    where: "Your file: a sequence of characters, saved as UTF-8 bytes.",
    body: [
      { text: "To the computer, your program begins as nothing more than characters: p, r, i, n, t, (, \" … Nothing knows yet that “print” is a function." },
      { text: "When you run `python hello.py`, the python program — CPython — reads these bytes and decodes them as text (UTF-8 by default)." },
    ],
    refs: ["py-langref"],
  },
  {
    id: "tokens",
    n: "02",
    title: "Tokenization",
    kicker: "Chop the text into words.",
    where: "CPython's tokenizer (Parser/lexer/ in the C source).",
    body: [
      { text: "The tokenizer scans left to right and groups characters into tokens — the smallest meaningful pieces: names, operators, strings, numbers, newlines and indentation." },
      { text: "These are the real tokens; you can see them yourself with `python -m tokenize hello.py`." },
    ],
    refs: ["py-tokenize"],
  },
  {
    id: "parse",
    n: "03",
    title: "Parsing",
    kicker: "Check the grammar. Find the structure.",
    where: "The PEG parser, generated from Grammar/python.gram (since Python 3.9).",
    body: [
      { text: "The parser reads the stream of tokens and tries to match it against Python's grammar rules — like checking a sentence's grammar. NAME followed by ( … ) matches the rule for a call." },
      { text: "If nothing matches — say you forgot the closing parenthesis — this is where you get a SyntaxError, before a single line of your program has run." },
      { text: "Simplification: in CPython 3.9+ the parser builds the AST (next stage) directly while it matches rules. We show parsing and the AST as two steps to make the idea clearer.", simplified: true },
    ],
    refs: ["pep-617"],
  },
  {
    id: "ast",
    n: "04",
    title: "Abstract syntax tree",
    kicker: "The meaning, without the punctuation.",
    where: "AST node objects defined in Parser/Python.asdl.",
    body: [
      { text: "The AST is a tree describing what the code means. The parentheses and quotes are gone; what's left is: a module, containing an expression statement, which is a call of the name “print” with one constant argument." },
      { text: "“Abstract” because it drops details that don't affect meaning. Inspect it with `ast.dump(ast.parse(...))` — this is the real output." },
    ],
    refs: ["py-ast", "cpython-compiler-doc"],
  },
  {
    id: "bytecode",
    n: "05",
    title: "Compile to bytecode",
    kicker: "Turn the tree into simple instructions.",
    where: "Python/compile.c, Python/codegen.c, Python/flowgraph.c and friends.",
    body: [
      { text: "The compiler walks the AST and emits bytecode: compact instructions for CPython's own virtual machine — not for your physical CPU. The result is packed into a code object along with a table of constants and names." },
      { text: "Yes — Python is compiled! Just not to machine code. For imported modules, CPython caches this bytecode in __pycache__/*.pyc files so it can skip steps 2–5 next time." },
      { text: "This listing comes from `dis.dis()`. Bytecode is an implementation detail and changes between versions; another Python version may show slightly different instructions.", simplified: false },
    ],
    refs: ["py-dis", "cpython-compiler-doc"],
  },
  {
    id: "execute",
    n: "06",
    title: "Execute in the VM",
    kicker: "A loop, written in C, runs each instruction.",
    where: "The evaluation loop in Python/ceval.c (instructions defined in Python/bytecodes.c).",
    body: [
      { text: "The Python virtual machine is a big loop in C: fetch the next instruction, run the C code for it, repeat. It's a stack machine — instructions push values onto a stack and pop them off." },
      { text: "When CALL runs print, CPython calls a function written in C that writes the text to sys.stdout. That eventually becomes a write system call to the operating system, which hands the text to your terminal." },
      { text: "Since 3.11, CPython also rewrites hot instructions into specialised faster versions as it runs (PEP 659). Newer versions add an experimental JIT compiler. The core idea above is unchanged.", simplified: false },
    ],
    refs: ["cpython-interp-doc", "pep-659"],
  },
];
