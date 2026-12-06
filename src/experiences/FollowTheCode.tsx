import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PY_VERSION, SOURCE, ast, astDump, bytecode, rawBytes, stages, tokens, type AstNode } from "../content/cpython";
import { Explain, RelatedQuestions, SimplifiedBadge, Sources } from "../components/Explain";

const tokColor: Record<string, string> = {
  NAME: "#438DFF",
  OP: "#6748D7",
  STRING: "#FF4D36",
  NEWLINE: "#41C9A2",
  ENDMARKER: "#171717",
};

export default function FollowTheCode() {
  const [i, setI] = useState(0);
  const stage = stages[i];

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "ArrowRight") setI((x) => Math.min(stages.length - 1, x + 1));
      if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <main className="min-h-screen bg-acid pb-24 pt-24">
      <header className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="label mb-3 flex flex-wrap gap-3 text-ink/70">
          <span className="bg-ink px-1.5 text-acid">Exhibit C</span> One line of Python, six transformations · {PY_VERSION}
        </div>
        <h1 className="display text-[17vw] leading-[0.82] sm:text-[10rem]">
          Follow <span className="font-serif normal-case italic tracking-tight">the</span> code
        </h1>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <code className="-rotate-1 border-[3px] border-ink bg-ink px-5 py-3 font-mono text-2xl text-acid shadow-[8px_8px_0_#FF4D36] sm:text-4xl">
            {SOURCE}
          </code>
          <p className="max-w-md font-serif text-2xl italic leading-tight">
            You press Enter. A fraction of a second later, “Hello World” appears. Here's everything that happened in between.
          </p>
        </div>
      </header>

      {/* Stage rail */}
      <nav className="sticky top-0 z-30 mt-12 border-y-[3px] border-ink bg-acid/95 backdrop-blur" aria-label="Pipeline stages">
        <div className="scrollbar-none mx-auto flex max-w-[1400px] overflow-x-auto px-2 pl-16 pr-28 sm:px-8 sm:pl-48 sm:pr-36">
          {stages.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setI(idx)}
              data-cursor="jump"
              className={`relative flex shrink-0 items-center gap-2 border-r-2 border-ink/20 px-3 py-3 text-left transition sm:px-4 ${idx === i ? "bg-ink text-acid" : idx < i ? "text-ink" : "text-ink/45"}`}
            >
              <span className="font-mono text-xs">{s.n}</span>
              <span className="display whitespace-nowrap text-lg sm:text-xl">{s.title}</span>
              {idx < stages.length - 1 && <span className="ml-1 hidden font-mono text-xs opacity-50 md:inline">→</span>}
            </button>
          ))}
        </div>
      </nav>

      <section className="mx-auto mt-10 grid max-w-[1400px] gap-8 px-4 sm:px-8 lg:grid-cols-[1.45fr_1fr]">
        {/* Visual */}
        <div className="min-h-[460px] border-[3px] border-ink bg-paper shadow-hard">
          <div className="flex items-center justify-between border-b-[3px] border-ink bg-ink px-4 py-2 text-paper">
            <span className="label">
              Stage {stage.n} · {stage.title}
            </span>
            <span className="flex gap-1.5">
              <i className="h-3 w-3 rounded-full bg-coral" />
              <i className="h-3 w-3 rounded-full bg-acid" />
              <i className="h-3 w-3 rounded-full bg-mint" />
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              className="p-4 sm:p-8"
            >
              {stage.id === "source" && <SourceViz />}
              {stage.id === "tokens" && <TokenViz />}
              {stage.id === "parse" && <ParseViz />}
              {stage.id === "ast" && <AstViz />}
              {stage.id === "bytecode" && <BytecodeViz />}
              {stage.id === "execute" && <ExecViz />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Explanation */}
        <div className="flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div key={stage.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1">
              <div className="font-display text-[7rem] leading-[0.8] text-ink/15">{stage.n}</div>
              <h2 className="display -mt-10 text-6xl">{stage.title}</h2>
              <p className="mt-2 font-serif text-3xl italic leading-tight">{stage.kicker}</p>
              <p className="label mt-4 inline-block border-2 border-ink bg-paper px-2 py-1 normal-case tracking-normal">
                <span className="text-coral">where:</span> {stage.where}
              </p>
              <Explain paras={stage.body} className="mt-5 text-[15px]" />
              <div className="mt-5">
                <Sources ids={stage.refs} />
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 grid grid-cols-2 border-[3px] border-ink bg-paper shadow-hard-sm">
            <button onClick={() => setI((x) => Math.max(0, x - 1))} disabled={i === 0} className="display border-r-[3px] border-ink py-4 text-2xl disabled:opacity-30">
              ← Back
            </button>
            <button
              onClick={() => setI((x) => Math.min(stages.length - 1, x + 1))}
              disabled={i === stages.length - 1}
              className="display bg-ink py-4 text-2xl text-acid disabled:opacity-30"
            >
              Next stage →
            </button>
          </div>
          <div className="label mt-2 text-ink/50">tip: ← → arrow keys work too</div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1400px] px-4 sm:px-8">
        <div className="grid gap-8 border-t-[3px] border-ink pt-8 md:grid-cols-2">
          <p className="font-serif text-2xl italic leading-tight">
            Notice what never happened: your Python was never turned into machine code. CPython — a program written in C, which <em>was</em> compiled to
            machine code — read your bytecode and acted on it.
          </p>
          <RelatedQuestions ids={["interp-vs-compiler", "bytecode", "spec-vs-impl", "what-is-c", "how-compiler-works"]} />
        </div>
      </section>
    </main>
  );
}

/* ─────────── 01 Source ─────────── */
function SourceViz() {
  const [h, setH] = useState<number | null>(null);
  const chars = [...SOURCE];
  const bytes = new TextEncoder().encode(SOURCE + "\n");
  return (
    <div>
      <div className="label mb-3 text-ink/60">hello.py — hover the characters</div>
      <div className="flex flex-wrap gap-1">
        {chars.map((c, idx) => (
          <motion.div
            key={idx}
            onMouseEnter={() => setH(idx)}
            onMouseLeave={() => setH(null)}
            initial={{ y: -30, opacity: 0, rotate: -10 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ delay: idx * 0.03 }}
            className={`grid h-14 w-10 place-items-center border-2 border-ink font-mono text-2xl font-bold transition-colors sm:h-16 sm:w-11 ${h === idx ? "bg-coral text-paper" : "bg-paper"}`}
          >
            {c === " " ? "·" : c}
          </motion.div>
        ))}
        <div className="grid h-14 w-10 place-items-center border-2 border-dashed border-ink/50 font-mono text-sm text-ink/50 sm:h-16 sm:w-11">\n</div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="border-2 border-ink p-3 font-mono text-sm">
          {h === null ? (
            <span className="text-ink/50">Character {"{?}"} · code point · UTF-8 byte</span>
          ) : (
            <>
              <div>
                char <b>{JSON.stringify(chars[h])}</b> at column {h}
              </div>
              <div>
                code point <b>U+{chars[h].codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}</b>
              </div>
              <div>
                UTF-8 byte <b>0x{bytes[h].toString(16)}</b> = <b>{bytes[h].toString(2).padStart(8, "0")}</b>
              </div>
            </>
          )}
        </div>
        <div className="border-2 border-ink bg-ink p-3 font-mono text-[12px] leading-relaxed text-mint">
          <div className="label mb-1 text-paper/50">what's on disk (hex)</div>
          {[...bytes].map((b, idx) => (
            <span key={idx} className={idx === h ? "bg-coral text-paper" : ""}>
              {b.toString(16).padStart(2, "0")}{" "}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-6 text-sm text-ink/70">21 bytes. No “functions”, no “strings” — just numbers that happen to be letters.</p>
    </div>
  );
}

/* ─────────── 02 Tokens ─────────── */
function TokenViz() {
  const [h, setH] = useState<number>(2);
  const t = tokens[h];
  return (
    <div>
      <div className="label mb-3 text-ink/60">source, with token boundaries</div>
      <div className="relative inline-flex font-mono text-2xl font-bold sm:text-4xl">
        {tokens.slice(0, 5).map((tk, idx) => (
          <span
            key={idx}
            onMouseEnter={() => setH(idx)}
            className="relative px-0.5 transition"
            style={{ borderBottom: `6px solid ${tokColor[tk.type]}`, background: h === idx ? `${tokColor[tk.type]}33` : "transparent" }}
          >
            {tk.type === "NEWLINE" ? <span className="text-base text-ink/40">↵</span> : tk.text}
          </span>
        ))}
      </div>
      <div className="label mb-2 mt-8 text-ink/60">token stream — hover one</div>
      <div className="flex flex-wrap gap-2">
        {tokens.map((tk, idx) => (
          <motion.button
            key={idx}
            onMouseEnter={() => setH(idx)}
            onFocus={() => setH(idx)}
            initial={{ scale: 0, rotate: 20 }}
            animate={{ scale: 1, rotate: h === idx ? -3 : 0, y: h === idx ? -6 : 0 }}
            transition={{ type: "spring", delay: idx * 0.07 }}
            className="border-2 border-ink text-left shadow-hard-sm"
          >
            <span className="block px-2 py-0.5 font-mono text-[10px] font-bold" style={{ background: tokColor[tk.type], color: tk.type === "OP" || tk.type === "ENDMARKER" ? "#F5F0E7" : "#171717" }}>
              {tk.type}
            </span>
            <span className="block bg-paper px-2 py-1 font-mono text-sm">{tk.text === "" ? "''" : tk.text}</span>
            <span className="block bg-paper px-2 pb-1 font-mono text-[10px] text-ink/50">
              col {tk.start}–{tk.end}
            </span>
          </motion.button>
        ))}
      </div>
      <div className="mt-6 border-l-4 pl-3 text-sm" style={{ borderColor: tokColor[t.type] }}>
        <b className="font-mono">{t.type}</b> — {t.explain}
      </div>
      <pre className="mt-6 overflow-x-auto border-2 border-ink bg-ink p-3 font-mono text-[11px] leading-relaxed text-paper/80">
        {`$ python -m tokenize hello.py
1,0-1,5:   NAME       'print'
1,5-1,6:   OP         '('
1,6-1,19:  STRING     '"Hello World"'
1,19-1,20: OP         ')'
1,20-1,21: NEWLINE    '\\n'
2,0-2,0:   ENDMARKER  ''`}
      </pre>
    </div>
  );
}

/* ─────────── 03 Parse ─────────── */
const rules = [
  { rule: "file       → statements ENDMARKER", covers: [0, 5] },
  { rule: "statement  → expression NEWLINE", covers: [0, 4] },
  { rule: "primary    → primary '(' arguments ')'", covers: [0, 3] },
  { rule: "primary    → NAME", covers: [0, 0] },
  { rule: "arguments  → expression", covers: [2, 2] },
  { rule: "atom       → STRING", covers: [2, 2] },
];
function ParseViz() {
  const [k, setK] = useState(0);
  const [broken, setBroken] = useState(false);
  useEffect(() => {
    if (broken) return;
    const t = setInterval(() => setK((x) => (x + 1) % (rules.length + 1)), 1300);
    return () => clearInterval(t);
  }, [broken]);
  const active = k < rules.length ? rules[rules.length - 1 - k] : null;
  const toks = broken ? tokens.filter((_, idx) => idx !== 3) : tokens;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <span className="label text-ink/60">grammar rules matching tokens</span>
        <button onClick={() => setBroken((b) => !b)} className={`label border-2 border-ink px-2 py-1 ${broken ? "bg-coral text-paper" : "bg-paper"}`} data-cursor="break">
          {broken ? "✓ fix the code" : "✗ delete the “)”"}
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {toks.map((tk) => {
          const realIdx = tokens.indexOf(tk);
          const lit = !broken && active && realIdx >= active.covers[0] && realIdx <= active.covers[1];
          return (
            <motion.span
              key={realIdx}
              layout
              animate={{ y: lit ? -8 : 0, backgroundColor: lit ? "#F3D84B" : "#F5F0E7" }}
              className="border-2 border-ink px-2 py-1 font-mono text-sm"
            >
              <span className="mr-1 text-[9px] font-bold opacity-50">{tk.type}</span>
              {tk.text || "∅"}
            </motion.span>
          );
        })}
      </div>

      {broken ? (
        <motion.pre initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-8 overflow-x-auto border-[3px] border-coral bg-ink p-4 font-mono text-[13px] leading-relaxed text-paper">
          {`  File "hello.py", line 1
    print("Hello World"
         ^
SyntaxError: '(' was never closed`}
          <div className="mt-3 font-sans text-sm text-acid">No rule matches, so the parser stops. Nothing has run yet — not even line 1.</div>
        </motion.pre>
      ) : (
        <div className="mt-8 space-y-1.5 font-mono text-[13px] sm:text-sm">
          {rules.map((r, idx) => {
            const on = active === r;
            const done = k >= rules.length || idx > rules.indexOf(active!);
            return (
              <motion.div
                key={r.rule}
                animate={{ x: on ? 12 : 0 }}
                className={`border-2 px-3 py-1.5 transition-colors ${on ? "border-ink bg-ink text-acid" : done ? "border-ink/30 bg-mint/30" : "border-ink/20 text-ink/50"}`}
              >
                {r.rule} {(on || done) && <span className="float-right">✓</span>}
              </motion.div>
            );
          })}
        </div>
      )}
      <div className="mt-6">
        <SimplifiedBadge label="simplified grammar" />
        <span className="text-sm text-ink/70">
          The real Grammar/python.gram has dozens of rules between “statement” and “NAME” (assignment, comparison, sum, term, power…). Matching works
          bottom-up through them the same way.
        </span>
      </div>
    </div>
  );
}

/* ─────────── 04 AST ─────────── */
function layoutTree(n: AstNode, depth = 0, x0 = 0, x1 = 1, out: { n: AstNode; x: number; y: number; px?: number; py?: number }[] = [], parent?: { x: number; y: number }) {
  const x = (x0 + x1) / 2;
  const y = depth;
  out.push({ n, x, y, px: parent?.x, py: parent?.y });
  const kids = n.children ?? [];
  kids.forEach((c, i) => {
    const w = (x1 - x0) / kids.length;
    layoutTree(c, depth + 1, x0 + i * w, x0 + (i + 1) * w, out, { x, y });
  });
  return out;
}
function AstViz({ highlight }: { highlight?: string | null }) {
  const [h, setH] = useState<string | null>(null);
  const nodes = layoutTree(ast);
  const W = 560,
    H = 330;
  const sx = (x: number) => 40 + x * (W - 80);
  const sy = (y: number) => 36 + y * 82;
  const hl = highlight ?? h;
  const fills: Record<string, string> = { Module: "#171717", Expr: "#6748D7", Call: "#FF4D36", Name: "#438DFF", Constant: "#41C9A2" };
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        {nodes.map(({ n, x, y, px, py }, i) =>
          px !== undefined ? (
            <motion.path
              key={"e" + n.id}
              d={`M${sx(px)} ${sy(py!)} C${sx(px)} ${sy(py!) + 40} ${sx(x)} ${sy(y) - 40} ${sx(x)} ${sy(y)}`}
              stroke="#171717"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
            />
          ) : null,
        )}
        {nodes.map(({ n, x, y }, i) => {
          const w = n.label.length * 13 + 30;
          const on = hl === n.id;
          return (
            <motion.g
              key={n.id}
              initial={{ scale: 0 }}
              animate={{ scale: on ? 1.12 : 1 }}
              transition={{ type: "spring", delay: highlight !== undefined ? 0 : i * 0.2 }}
              style={{ x: sx(x), y: sy(y) }}
              onMouseEnter={() => setH(n.id)}
              onMouseLeave={() => setH(null)}
            >
              <rect x={-w / 2 + 4} y={-17} width={w} height={38} fill="#171717" />
              <rect x={-w / 2} y={-21} width={w} height={38} fill={fills[n.label]} stroke={on ? "#F3D84B" : "#171717"} strokeWidth="3" />
              <text textAnchor="middle" y="6" fontFamily="Anton" fontSize="20" fill={n.label === "Name" || n.label === "Constant" ? "#171717" : "#F5F0E7"}>
                {n.label}
              </text>
              {n.detail && (n.label === "Name" || n.label === "Constant") && (
                <text textAnchor="middle" y="42" fontFamily="JetBrains Mono" fontSize="11" fontWeight="700" fill="#171717">
                  {n.detail}
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>
      {highlight === undefined && (
        <>
          <div className="mt-2 h-6 text-sm text-ink/70">{h ? `${nodes.find((x) => x.n.id === h)?.n.label}: ${nodes.find((x) => x.n.id === h)?.n.detail}` : "Hover a node."}</div>
          <pre className="mt-3 overflow-x-auto border-2 border-ink bg-ink p-3 font-mono text-[12px] leading-relaxed text-mint">
            <span className="text-paper/50">{">>> print(ast.dump(ast.parse(src), indent=2))\n"}</span>
            {astDump}
          </pre>
        </>
      )}
    </div>
  );
}

/* ─────────── 05 Bytecode ─────────── */
const instrToAst = ["module", "name", "call", "const", "call", "expr", "module", "module"];
function BytecodeViz() {
  const [h, setH] = useState<number | null>(1);
  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
      <div>
        <div className="label mb-2 text-ink/60">$ python -m dis hello.py — hover a line</div>
        <div className="border-2 border-ink bg-ink font-mono text-[13px] text-paper">
          {bytecode.map((ins, idx) => (
            <motion.div
              key={idx}
              onMouseEnter={() => setH(idx)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06 }}
              className={`grid grid-cols-[1.5rem_8.5rem_1fr] gap-2 px-3 py-1.5 ${h === idx ? "bg-acid text-ink" : ""}`}
            >
              <span className="opacity-50">{ins.line ?? ""}</span>
              <span className="font-bold">{ins.op}</span>
              <span className="truncate opacity-80">{ins.arg ?? ""}</span>
            </motion.div>
          ))}
        </div>
        <div className="mt-3 border-2 border-ink p-3 text-sm">{h !== null ? bytecode[h].explain : "Hover an instruction."}</div>
        <div className="mt-3 font-mono text-[11px] text-ink/60">
          <span className="label block text-ink/50">raw co_code bytes</span>
          {rawBytes}
        </div>
      </div>
      <div>
        <div className="label mb-2 text-ink/60">which part of the tree it came from</div>
        <AstViz highlight={h === null ? null : instrToAst[h]} />
        <p className="mt-2 text-xs text-ink/60">
          Code object constants: <code className="font-mono">('Hello World', None)</code> · names: <code className="font-mono">('print',)</code>
        </p>
      </div>
    </div>
  );
}

/* ─────────── 06 Execute ─────────── */
function ExecViz() {
  const [pc, setPc] = useState(-1);
  const [auto, setAuto] = useState(true);
  const stack = pc >= 0 ? bytecode[pc].stackAfter : [];
  const printed = pc >= 4;
  const ins = pc >= 0 ? bytecode[pc] : null;

  useEffect(() => {
    if (!auto) return;
    if (pc >= bytecode.length - 1) {
      setAuto(false);
      return;
    }
    const t = setTimeout(() => setPc((p) => p + 1), pc < 0 ? 600 : 1500);
    return () => clearTimeout(t);
  }, [auto, pc]);

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_auto]">
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="label text-ink/60">evaluation loop (ceval.c)</span>
          <span className="flex gap-1">
            <button className="label border-2 border-ink bg-paper px-2 py-0.5" onClick={() => { setAuto(false); setPc((p) => Math.max(-1, p - 1)); }}>◀ step</button>
            <button className="label border-2 border-ink bg-ink px-2 py-0.5 text-acid" onClick={() => { if (pc >= bytecode.length - 1) setPc(-1); setAuto((a) => !a); }}>
              {auto ? "❚❚" : "▶ run"}
            </button>
            <button className="label border-2 border-ink bg-paper px-2 py-0.5" onClick={() => { setAuto(false); setPc((p) => Math.min(bytecode.length - 1, p + 1)); }}>step ▶</button>
          </span>
        </div>
        <div className="border-2 border-ink font-mono text-[13px]">
          {bytecode.map((b, idx) => (
            <div key={idx} className={`flex items-center gap-2 px-2 py-1 transition-colors ${idx === pc ? "bg-coral text-paper" : idx < pc ? "text-ink/40" : ""}`}>
              <span className="w-4">{idx === pc ? "▶" : ""}</span>
              <span className="font-bold">{b.op}</span>
              <span className="truncate opacity-70">{b.arg}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 min-h-[5.5rem] border-2 border-ink p-3 text-sm">{ins ? ins.explain : "Press run, or step through one instruction at a time."}</div>
        {pc === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 flex gap-1 font-mono text-[11px]">
            {["locals", "globals", "builtins ✓"].map((s, i) => (
              <motion.span key={s} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.25 }} className={`border-2 border-ink px-2 py-1 ${i === 2 ? "bg-mint" : "bg-paper line-through opacity-60"}`}>
                {s}
              </motion.span>
            ))}
          </motion.div>
        )}
        {/* terminal */}
        <div className="mt-4 border-2 border-ink bg-ink p-3 font-mono text-sm text-mint">
          <div className="label mb-1 text-paper/40">sys.stdout → terminal</div>
          <span className="text-paper/50">$ python hello.py</span>
          <AnimatePresence>
            {printed && (
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="text-lg text-acid">
                Hello World
              </motion.div>
            )}
          </AnimatePresence>
          {pc >= bytecode.length - 1 && <div className="text-paper/50">$ <span className="animate-blink">▌</span></div>}
        </div>
      </div>

      {/* value stack */}
      <div className="w-full md:w-52">
        <div className="label mb-2 text-ink/60">value stack</div>
        <div className="relative flex h-[280px] flex-col-reverse gap-1.5 border-x-[3px] border-b-[3px] border-ink bg-paper-2 p-2">
          <AnimatePresence>
            {stack.map((v, idx) => (
              <motion.div
                key={v + idx}
                layout
                initial={{ y: -120, opacity: 0, rotate: -6 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ x: 80, opacity: 0, rotate: 10 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`border-2 border-ink px-2 py-2 font-mono text-[11px] font-bold shadow-hard-sm ${v === "NULL" ? "bg-paper text-ink/50" : v === "None" ? "bg-violet text-paper" : v.startsWith("<") ? "bg-blue" : "bg-acid"}`}
              >
                {v}
              </motion.div>
            ))}
          </AnimatePresence>
          {stack.length === 0 && <div className="absolute inset-0 grid place-items-center font-mono text-xs text-ink/40">(empty)</div>}
        </div>
        <div className="label mt-1 text-center text-[9px] text-ink/50">pushes land on top ↑</div>
      </div>
    </div>
  );
}
