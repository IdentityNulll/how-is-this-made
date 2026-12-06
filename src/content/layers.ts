/** FROM ZERO TO SOFTWARE — the stack of abstractions, top to bottom. */
export interface StackLayer {
  n: number;
  name: string;
  line: string;
  example: string;
  why?: string;
}

export const stackLayers: StackLayer[] = [
  { n: 10, name: "Applications", line: "Programs people use, built from everything below.", example: "VS Code, a browser, a game", why: "vscode" },
  { n: 9, name: "Operating system", line: "Shares the hardware between programs; offers files, windows, networking.", example: "Linux, Windows, macOS", why: "os" },
  { n: 8, name: "Programming languages", line: "Precise notations humans write and machines can translate.", example: "Python, Rust, TypeScript", why: "spec-vs-impl" },
  { n: 7, name: "Compilers & interpreters", line: "Programs that translate or run other programs.", example: "CPython, GCC, rustc", why: "what-is-compiler" },
  { n: 6, name: "Assembly language", line: "Readable names for single machine instructions.", example: "mov eax, 1", why: "assembly" },
  { n: 5, name: "Machine instructions", line: "Bit patterns a specific CPU decodes and executes.", example: "0x48 0x89 0xE5", why: "machine-code" },
  { n: 4, name: "Binary", line: "Everything — numbers, text, instructions — as 0s and 1s.", example: "01001000 = 'H'", why: "binary" },
  { n: 3, name: "Logic gates", line: "Transistors wired so outputs follow AND / OR / NOT rules.", example: "1 AND 0 → 0", why: "logic-gates" },
  { n: 2, name: "Transistors", line: "Microscopic switches controlled by electricity. Billions per chip.", example: "on / off", why: "transistor" },
  { n: 1, name: "Electricity & silicon", line: "Voltages moving through carefully patterned silicon.", example: "high voltage → 1, low → 0", why: "binary" },
];
