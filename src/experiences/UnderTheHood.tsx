import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { keystroke, partById, parts, vscodeIntro, type Layer, type Part } from "../content/vscode";
import { Explain, RelatedQuestions, SimplifiedBadge, Sources } from "../components/Explain";
import { accentHex, accentInk } from "../lib/accent";

const layerInfo: Record<Layer, { n: string; title: string; caption: string; bg: string }> = {
  source: { n: "L4", title: "Source code", caption: "What the VS Code team actually writes", bg: "#438DFF" },
  app: { n: "L3", title: "The application", caption: "VS Code's own parts — editor, UI, extension system", bg: "#F3D84B" },
  runtime: { n: "L2", title: "Runtime · Electron", caption: "Borrowed machinery that lets web code be a desktop app", bg: "#FF4D36" },
  os: { n: "L1", title: "Operating system", caption: "The ground everything stands on", bg: "#41C9A2" },
};
const order: Layer[] = ["source", "app", "runtime", "os"];

export default function UnderTheHood() {
  const [sel, setSel] = useState<string>("electron");
  const [exploded, setExploded] = useState(true);
  const stack = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const slabs = stack.current?.querySelectorAll<HTMLElement>(".slab");
    if (!slabs) return;
    const ctx = gsap.context(() => {
      slabs.forEach((s, i) => {
        gsap.to(s, {
          marginTop: i === 0 ? 0 : exploded ? 46 : -64,
          rotate: exploded ? (i % 2 ? 0.8 : -0.8) : 0,
          x: exploded ? (i % 2 ? 14 : -14) : 0,
          duration: 0.8,
          ease: "power3.inOut",
          delay: (exploded ? i : order.length - i) * 0.05,
        });
      });
      gsap.to(stack.current!.querySelectorAll(".connector"), { opacity: exploded ? 1 : 0, duration: 0.4 });
    }, stack);
    return () => ctx.kill();
  }, [exploded]);

  const part = partById[sel];

  return (
    <main className="blueprint min-h-screen pb-24 pt-24 text-paper">
      {/* Header */}
      <header className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="label mb-3 flex flex-wrap gap-3 text-paper/70">
          <span className="bg-acid px-1.5 text-ink">Exhibit B</span> Anatomy of a code editor · Visual Studio Code
        </div>
        <h1 className="display text-[18vw] leading-[0.82] sm:text-[10rem]">
          Under the <span className="stroke-text [--stroke:#F3D84B] [--stroke-w:3px]">hood</span>
        </h1>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <p className="max-w-2xl font-serif text-3xl italic leading-tight">
            A code editor that is secretly a web page, wearing a browser, wearing a desktop app. Let's take it apart.
          </p>
          <ul className="grid gap-3 font-mono text-[12px] leading-snug sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <li className="border-l-2 border-acid pl-3"><span className="text-acid">WHEN · </span>{vscodeIntro.released}</li>
            <li className="border-l-2 border-mint pl-3"><span className="text-mint">WHO · </span>{vscodeIntro.people}</li>
            <li className="border-l-2 border-coral pl-3"><span className="text-coral">OPEN? · </span>{vscodeIntro.ossNote}</li>
          </ul>
        </div>
      </header>

      {/* Anatomy */}
      <section id="anatomy" className="mx-auto mt-14 grid max-w-[1400px] scroll-mt-20 gap-8 px-4 sm:px-8 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="label text-paper/70">fig. B1 — exploded view · click any part</div>
            <button
              onClick={() => setExploded((e) => !e)}
              data-cursor={exploded ? "squash" : "explode"}
              className="display border-2 border-ink bg-acid px-4 py-2 text-xl text-ink shadow-hard-sm transition hover:-translate-y-0.5"
            >
              {exploded ? "⇣ Assemble" : "⇡ Explode"}
            </button>
          </div>

          <div ref={stack} className="relative pb-6">
            {order.map((layer, i) => {
              const info = layerInfo[layer];
              const items = parts.filter((p) => p.layer === layer);
              return (
                <div key={layer} className="slab relative" style={{ zIndex: 10 - i }}>
                  {i > 0 && (
                    <div className="connector pointer-events-none absolute -top-11 left-10 flex h-11 items-center gap-2">
                      <span className="h-full w-0.5 bg-paper/60" />
                      <span className="label text-[10px] text-paper/70">{i === 1 ? "is compiled into" : i === 2 ? "runs inside" : "runs on"} ↑</span>
                    </div>
                  )}
                  <div className="relative border-[3px] border-ink shadow-[0_10px_0_0_#171717]" style={{ background: info.bg, color: "#171717" }}>
                    <div className="flex items-baseline justify-between gap-3 border-b-[3px] border-ink px-4 py-2">
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-bold">{info.n}</span>
                        <span className="display text-2xl sm:text-3xl">{info.title}</span>
                      </span>
                      <span className="hidden text-right text-xs sm:block">{info.caption}</span>
                    </div>
                    <div className={`grid gap-2 p-3 ${layer === "app" || layer === "runtime" ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1"}`}>
                      {items.map((p) => (
                        <PartChip key={p.id} p={p} active={sel === p.id} related={partById[sel]?.related.includes(p.id)} onClick={() => setSel(p.id)} />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 border-2 border-dashed border-paper/50 p-4 text-sm leading-relaxed text-paper/85">
            <span className="label mb-1 block text-acid">The key distinction</span>
            The <b>editor</b> (Monaco: text model, rendering, colours) and the <b>workbench UI</b> are web code. <b>Electron</b> is the desktop wrapper that
            supplies Chromium to draw them and Node.js to reach your files. Proof: vscode.dev runs the same editor in an ordinary browser tab, with no
            Electron at all.
          </div>
        </div>

        {/* Spec sheet */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <AnimatePresence mode="wait">
            <SpecSheet key={part.id} part={part} onPick={setSel} />
          </AnimatePresence>
        </div>
      </section>

      <Keystroke
        onPick={(id) => {
          setSel(id);
          document.getElementById("anatomy")?.scrollIntoView({ behavior: "smooth" });
        }}
      />
    </main>
  );
}

function PartChip({ p, active, related, onClick }: { p: Part; active: boolean; related?: boolean; onClick: () => void }) {
  return (
    <motion.button
      layout
      onClick={onClick}
      data-cursor="inspect"
      whileHover={{ y: -3, rotate: -1 }}
      whileTap={{ scale: 0.96 }}
      className={`group relative border-2 border-ink p-3 text-left transition-colors ${active ? "bg-ink text-paper" : "bg-paper text-ink"}`}
      style={{ boxShadow: active ? `4px 4px 0 ${accentHex[p.accent]}` : related ? "4px 4px 0 #171717" : "none" }}
    >
      <span className="label block text-[9px] opacity-60">{p.label}</span>
      <span className="mt-0.5 block font-bold leading-tight">{p.name}</span>
      <span className={`mt-1 block text-[11px] leading-snug ${active ? "text-paper/70" : "text-ink/60"} hidden sm:block`}>{p.oneLiner}</span>
      {related && !active && <span className="label absolute right-1.5 top-1.5 text-[8px] text-coral">linked</span>}
    </motion.button>
  );
}

function SpecSheet({ part, onPick }: { part: Part; onPick: (id: string) => void }) {
  const bg = accentHex[part.accent];
  const fg = accentInk[part.accent];
  return (
    <motion.article
      initial={{ opacity: 0, x: 40, rotate: 2 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -20, rotate: -1 }}
      transition={{ type: "spring", stiffness: 160, damping: 20 }}
      className="border-[3px] border-ink bg-paper text-ink shadow-[10px_10px_0_#171717]"
    >
      <div className="grain relative border-b-[3px] border-ink p-5" style={{ background: bg, color: fg }}>
        <div className="label flex justify-between opacity-80">
          <span>Spec sheet</span>
          <span>{part.label}</span>
        </div>
        <h2 className="display mt-2 text-5xl sm:text-6xl">{part.name}</h2>
        <p className="mt-1 font-serif text-xl italic leading-tight">{part.oneLiner}</p>
      </div>
      <div className="max-h-none space-y-5 p-5 lg:max-h-[56vh] lg:overflow-y-auto">
        <Explain paras={part.body} className="text-[15px]" />
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-y-2 border-ink py-3 font-mono text-[12px]">
          <dt className="text-ink/50">WRITTEN IN</dt>
          <dd>{part.writtenIn}</dd>
          {part.born && (
            <>
              <dt className="text-ink/50">SINCE</dt>
              <dd>{part.born}</dd>
            </>
          )}
        </dl>
        {part.related.length > 0 && (
          <div>
            <div className="label mb-2 text-ink/60">Connected parts</div>
            <div className="flex flex-wrap gap-2">
              {part.related.map((r) => (
                <button key={r} onClick={() => onPick(r)} className="border-2 border-ink px-2 py-1 text-sm font-bold hover:bg-ink hover:text-paper">
                  {partById[r].name} →
                </button>
              ))}
            </div>
          </div>
        )}
        {part.why && <RelatedQuestions ids={[part.why, "vscode"].filter((x, i, a) => a.indexOf(x) === i)} />}
        <Sources ids={part.refs} />
      </div>
    </motion.article>
  );
}

/* ───────────────── Follow a keystroke ───────────────── */

const boxes: Record<string, { x: number; y: number; w: number; h: number; title: string; sub: string; color: string }> = {
  os: { x: 30, y: 330, w: 230, h: 76, title: "Operating system", sub: "keyboard → key event", color: "#41C9A2" },
  renderer: { x: 30, y: 70, w: 230, h: 76, title: "Renderer process", sub: "hidden <textarea> catches input", color: "#FF4D36" },
  monaco: { x: 330, y: 70, w: 250, h: 76, title: "Editor core", sub: "piece tree · tokeniser", color: "#F3D84B" },
  workbench: { x: 330, y: 230, w: 250, h: 76, title: "View (DOM)", sub: "repaint visible line only", color: "#F5F0E7" },
  exthost: { x: 660, y: 70, w: 290, h: 76, title: "Extension host", sub: "Node.js process · extensions", color: "#41C9A2" },
  langserver: { x: 660, y: 300, w: 290, h: 76, title: "Language server", sub: "separate process · any language", color: "#438DFF" },
};
const wires: [string, string, string][] = [
  ["os", "renderer", "event"],
  ["renderer", "monaco", ""],
  ["monaco", "workbench", ""],
  ["monaco", "exthost", "IPC"],
  ["exthost", "langserver", "LSP · JSON-RPC"],
];
const center = (id: string) => ({ x: boxes[id].x + boxes[id].w / 2, y: boxes[id].y + boxes[id].h / 2 });

function Keystroke({ onPick }: { onPick: (id: string) => void }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const s = keystroke[step];
  const c = center(s.at);

  useEffect(() => {
    if (!playing) return;
    if (step >= keystroke.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStep((x) => x + 1), 2200);
    return () => clearTimeout(t);
  }, [playing, step]);

  return (
    <section className="mx-auto mt-28 max-w-[1400px] px-4 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="display text-[14vw] leading-[0.85] sm:text-[7rem]">
          Follow <span className="text-acid">one</span>
          <br />
          keystroke
        </h2>
        <p className="max-w-md font-serif text-2xl italic leading-tight text-paper/85">
          You type “(”. Before the closing bracket appears, your keypress has crossed several processes.
        </p>
      </div>
      <div className="mt-3">
        <SimplifiedBadge /> <span className="text-sm text-paper/70">The real path has more steps (batching, scheduling, debouncing); the order and the boundaries are accurate.</span>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="scrollbar-none overflow-x-auto border-[3px] border-ink bg-ink/80 p-2">
          <svg viewBox="0 0 980 430" className="block min-w-[720px]">
            {/* process boundaries */}
            <rect x="14" y="40" width="590" height="282" fill="none" stroke="#F3D84B" strokeDasharray="6 6" strokeWidth="2" rx="10" />
            <text x="24" y="32" fontFamily="JetBrains Mono" fontSize="12" fill="#F3D84B">ELECTRON WINDOW · Chromium renderer</text>
            <rect x="646" y="40" width="318" height="122" fill="none" stroke="#41C9A2" strokeDasharray="6 6" strokeWidth="2" rx="10" />
            <text x="656" y="32" fontFamily="JetBrains Mono" fontSize="12" fill="#41C9A2">SEPARATE PROCESS</text>
            <rect x="646" y="272" width="318" height="122" fill="none" stroke="#438DFF" strokeDasharray="6 6" strokeWidth="2" rx="10" />
            <text x="656" y="264" fontFamily="JetBrains Mono" fontSize="12" fill="#438DFF">ANOTHER PROCESS</text>

            {wires.map(([a, b, label]) => {
              const p = center(a),
                q = center(b);
              const lit = keystroke.slice(0, step + 1).some((k) => k.at === b) && keystroke.slice(0, step + 1).some((k) => k.at === a);
              return (
                <g key={a + b}>
                  <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={lit ? "#F3D84B" : "#F5F0E7"} strokeOpacity={lit ? 1 : 0.25} strokeWidth={lit ? 4 : 2} strokeDasharray={lit ? "0" : "4 6"} />
                  {label && (
                    <text x={(p.x + q.x) / 2 + 8} y={(p.y + q.y) / 2 - 8} fontFamily="JetBrains Mono" fontSize="11" fill="#F5F0E7" opacity=".8">
                      {label}
                    </text>
                  )}
                </g>
              );
            })}

            {Object.entries(boxes).map(([id, b]) => {
              const here = s.at === id;
              return (
                <g key={id} onClick={() => onPick(id)} style={{ cursor: "pointer" }} data-cursor="spec">
                  <rect x={b.x + 5} y={b.y + 5} width={b.w} height={b.h} fill="#171717" />
                  <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={b.color} stroke="#171717" strokeWidth="3" />
                  {here && <rect x={b.x - 6} y={b.y - 6} width={b.w + 12} height={b.h + 12} fill="none" stroke="#F5F0E7" strokeWidth="2" strokeDasharray="3 4" />}
                  <text x={b.x + 14} y={b.y + 32} fontFamily="Anton" fontSize="22" fill="#171717">
                    {b.title.toUpperCase()}
                  </text>
                  <text x={b.x + 14} y={b.y + 56} fontFamily="JetBrains Mono" fontSize="11" fill="#171717" opacity=".75">
                    {b.sub}
                  </text>
                </g>
              );
            })}

            {/* the packet */}
            <motion.g animate={{ x: c.x + 70, y: c.y - 34 }} transition={{ type: "spring", stiffness: 70, damping: 14 }}>
              <circle r="22" fill="#171717" stroke="#F3D84B" strokeWidth="3" />
              <circle r="30" fill="none" stroke="#F3D84B" strokeOpacity=".5">
                <animate attributeName="r" from="22" to="40" dur="1.2s" repeatCount="indefinite" />
                <animate attributeName="stroke-opacity" from=".7" to="0" dur="1.2s" repeatCount="indefinite" />
              </circle>
              <text y="9" textAnchor="middle" fontFamily="JetBrains Mono" fontWeight="800" fontSize="24" fill="#F3D84B">
                (
              </text>
            </motion.g>
          </svg>
        </div>

        <div className="flex flex-col border-[3px] border-ink bg-paper text-ink shadow-[10px_10px_0_#171717]">
          <div className="flex items-center justify-between border-b-[3px] border-ink bg-acid px-4 py-2">
            <span className="label font-bold">
              Step {step + 1} / {keystroke.length}
            </span>
            <span className="label">at: {partById[s.at]?.name}</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex-1 p-5">
              <h3 className="display text-4xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed">{s.text}</p>
              {s.code && <code className="mt-4 block border-2 border-ink bg-ink px-3 py-2 font-mono text-[13px] text-mint">{s.code}</code>}
            </motion.div>
          </AnimatePresence>
          <div className="flex gap-1 px-5 pb-3">
            {keystroke.map((_, i) => (
              <button key={i} onClick={() => setStep(i)} aria-label={`Go to step ${i + 1}`} className={`h-2 flex-1 border border-ink ${i <= step ? "bg-coral" : "bg-transparent"}`} />
            ))}
          </div>
          <div className="grid grid-cols-3 border-t-[3px] border-ink">
            <button onClick={() => setStep((x) => Math.max(0, x - 1))} disabled={step === 0} className="display border-r-[3px] border-ink py-3 text-xl disabled:opacity-30">
              ← Back
            </button>
            <button
              onClick={() => {
                if (step >= keystroke.length - 1) setStep(0);
                setPlaying((p) => !p);
              }}
              className="display border-r-[3px] border-ink bg-ink py-3 text-xl text-acid"
            >
              {playing ? "❚❚ Pause" : "▶ Play"}
            </button>
            <button onClick={() => setStep((x) => Math.min(keystroke.length - 1, x + 1))} disabled={step === keystroke.length - 1} className="display py-3 text-xl disabled:opacity-30">
              Next →
            </button>
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <Sources ids={["vscode-textbuffer", "vscode-syntax", "vscode-ext-host", "lsp", "electron-process"]} tone="paper" />
      </div>
      <div className="mt-10">
        <RelatedQuestions ids={["click-button", "electron", "js-engine", "spec-vs-impl"]} tone="paper" title="Keep digging" />
      </div>
    </section>
  );
}
