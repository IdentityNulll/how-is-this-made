import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { langById, languages, relKinds, relations, type Language, type RelKind, type Relation } from "../content/languages";
import { Explain, RelatedQuestions, Sources } from "../components/Explain";
import { Star } from "../components/Illustrations";

/* ── Layout ──────────────────────────────────────────────── */
const W = 1180;
const H = 620;
const PAD = { l: 70, r: 80, t: 50, b: 70 };
const yearStops: [number, number][] = [
  [1944, 0], [1960, 0.07], [1966, 0.17], [1975, 0.38], [1985, 0.55], [1992, 0.74], [2000, 0.85], [2012, 1],
];
function yearToX(y: number) {
  for (let i = 1; i < yearStops.length; i++) {
    const [y0, p0] = yearStops[i - 1];
    const [y1, p1] = yearStops[i];
    if (y <= y1) return PAD.l + (p0 + ((y - y0) / (y1 - y0)) * (p1 - p0)) * (W - PAD.l - PAD.r);
  }
  return W - PAD.r;
}
const laneY = (l: number) => PAD.t + l * (H - PAD.t - PAD.b);

const fills: Record<string, string> = {
  assembly: "#41C9A2", c: "#438DFF", cpp: "#6748D7", python: "#F3D84B",
  java: "#FF4D36", javascript: "#F3D84B", go: "#41C9A2", rust: "#FF4D36",
};
const whyFor: Record<string, string[]> = {
  assembly: ["assembly", "machine-code", "first-compiler"],
  c: ["how-c", "what-is-c", "bootstrapping"],
  cpp: ["what-is-compiler", "bootstrapping", "syntax-differ"],
  python: ["how-python", "spec-vs-impl", "bytecode"],
  java: ["bytecode", "interp-vs-compiler", "syntax-differ"],
  javascript: ["js-engine", "spec-vs-impl", "interp-vs-compiler"],
  go: ["bootstrapping", "what-is-compiler"],
  rust: ["bootstrapping", "how-compiler-works"],
};

function nodeSize(l: Language) {
  return l.major ? { w: l.name.length * 15 + 34, h: 46 } : { w: l.name.length * 7.4 + 22, h: 26 };
}

/** Follow "implemented in" edges downward: the stack a language stands on. */
function turtles(id: string): { id: string; via?: Relation }[] {
  const out: { id: string; via?: Relation }[] = [{ id }];
  const seen = new Set([id]);
  let cur = id;
  for (;;) {
    const r = relations.find((x) => x.kind === "implements" && x.from === cur);
    if (!r || seen.has(r.to)) break;
    out.push({ id: r.to, via: r });
    seen.add(r.to);
    cur = r.to;
  }
  return out;
}

export default function FamilyTree() {
  const [params, setParams] = useSearchParams();
  const initial = params.get("lang");
  const [sel, setSel] = useState<string | null>(initial && langById[initial] ? initial : "python");
  const [hover, setHover] = useState<string | null>(null);
  const [kinds, setKinds] = useState<Record<RelKind, boolean>>({ descends: true, influences: true, implements: true, bootstrap: true });
  const [offsets, setOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{ id: string; sx: number; sy: number; ox: number; oy: number; moved: boolean } | null>(null);

  const pos = useCallback(
    (l: Language) => {
      const o = offsets[l.id] ?? { x: 0, y: 0 };
      return { x: yearToX(l.year) + o.x, y: laneY(l.lane) + o.y };
    },
    [offsets],
  );

  const select = (id: string | null) => {
    setSel(id);
    if (id) setParams({ lang: id }, { replace: true });
  };

  const focus = hover ?? sel;
  const visible = relations.filter((r) => kinds[r.kind]);
  const connected = useMemo(() => {
    if (!focus) return null;
    const s = new Set<string>([focus]);
    visible.forEach((r) => {
      if (r.from === focus) s.add(r.to);
      if (r.to === focus) s.add(r.from);
    });
    return s;
  }, [focus, visible]);

  /* drag handling (SVG coordinates) */
  const toSvg = (e: React.PointerEvent) => {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM()!.inverse());
  };
  const onDown = (e: React.PointerEvent, id: string) => {
    const p = toSvg(e);
    const o = offsets[id] ?? { x: 0, y: 0 };
    drag.current = { id, sx: p.x, sy: p.y, ox: o.x, oy: o.y, moved: false };
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const p = toSvg(e);
    const dx = p.x - d.sx,
      dy = p.y - d.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
    if (d.moved) setOffsets((o) => ({ ...o, [d.id]: { x: d.ox + dx, y: d.oy + dy } }));
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved) select(d.id);
  };

  const lang = sel ? langById[sel] : null;
  const chain = sel ? turtles(sel) : [];

  return (
    <main className="ruled min-h-screen bg-paper pb-24 pt-24">
      {/* Header */}
      <header className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="label mb-3 flex gap-3 text-ink/60">
          <span className="bg-coral px-1.5 text-ink">Exhibit A</span> Programming language genealogy, 1947 → today
        </div>
        <h1 className="display text-[18vw] leading-[0.82] sm:text-[10rem]">
          The family <span className="relative inline-block text-coral">tree<Star className="absolute -right-10 -top-6 h-12 w-12 rotate-12" /></span>
        </h1>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <p className="max-w-xl font-serif text-3xl italic leading-tight">
            “If Python runs on C, what does C run on?” — the answer depends on which kind of <em className="text-violet">related</em> you mean.
          </p>
          <p className="max-w-md self-end text-sm leading-relaxed text-ink/75">
            Languages are related in four different ways, and mixing them up causes most of the confusion. Toggle each kind, click a language to read its file,
            and drag nodes around if the web gets tangled.
          </p>
        </div>
      </header>

      {/* Legend / filters */}
      <div className="mx-auto mt-10 flex max-w-[1400px] flex-wrap gap-3 px-4 sm:px-8">
        {(Object.keys(relKinds) as RelKind[]).map((k) => {
          const info = relKinds[k];
          const on = kinds[k];
          return (
            <button
              key={k}
              onClick={() => setKinds((s) => ({ ...s, [k]: !s[k] }))}
              aria-pressed={on}
              data-cursor={on ? "hide" : "show"}
              className={`group flex items-center gap-3 border-2 border-ink px-3 py-2 text-left transition ${on ? "bg-paper shadow-hard-sm" : "bg-transparent opacity-40"}`}
            >
              <svg width="44" height="12" aria-hidden>
                <line x1="2" y1="6" x2="42" y2="6" stroke={info.color} strokeWidth="4" strokeDasharray={info.dash} strokeLinecap="round" />
              </svg>
              <span>
                <span className="block text-sm font-bold leading-tight">{info.label}</span>
                <span className="block max-w-[15rem] text-[11px] leading-tight text-ink/60">{info.blurb}</span>
              </span>
            </button>
          );
        })}
        {Object.keys(offsets).length > 0 && (
          <button onClick={() => setOffsets({})} className="label self-center underline underline-offset-4">
            reset layout
          </button>
        )}
      </div>

      {/* Chart */}
      <div className="mx-auto mt-6 max-w-[1400px] px-2 sm:px-8">
        <div className="scrollbar-none overflow-x-auto border-[3px] border-ink bg-paper shadow-hard">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className="block min-w-[980px] touch-none select-none"
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerLeave={() => {
              drag.current = null;
            }}
            role="img"
            aria-label="Interactive family tree of programming languages"
          >
            <defs>
              {(Object.keys(relKinds) as RelKind[]).map((k) => (
                <marker key={k} id={`arrow-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 Z" fill={relKinds[k].color} />
                </marker>
              ))}
              <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="#171717" opacity=".18" />
              </pattern>
            </defs>
            <rect width={W} height={H} fill="url(#dots)" />

            {/* decades */}
            {[1960, 1970, 1980, 1990, 2000, 2010].map((y) => (
              <g key={y}>
                <line x1={yearToX(y)} x2={yearToX(y)} y1={PAD.t - 30} y2={H - PAD.b + 10} stroke="#171717" strokeOpacity=".12" strokeDasharray="4 6" />
                <text x={yearToX(y)} y={H - 30} textAnchor="middle" fontFamily="Anton" fontSize="22" fill="#171717" opacity=".75">
                  {y}s
                </text>
              </g>
            ))}
            <text x={PAD.l - 40} y={H - 30} fontFamily="JetBrains Mono" fontSize="10" fill="#171717" opacity=".5">
              TIME →
            </text>
            <text x={W - 20} y={H - 50} textAnchor="end" fontFamily="JetBrains Mono" fontSize="9" fill="#171717" opacity=".45">
              (time axis is stretched where history is crowded)
            </text>

            {/* edges */}
            {visible.map((r, i) => {
              const a = langById[r.from];
              const b = langById[r.to];
              const p1 = pos(a);
              const p2 = pos(b);
              const info = relKinds[r.kind];
              const lit = focus && (r.from === focus || r.to === focus);
              const dim = focus && !lit;
              let d: string;
              if (r.kind === "implements" || r.kind === "bootstrap") {
                const mx = (p1.x + p2.x) / 2;
                const my = (p1.y + p2.y) / 2;
                const dx = p2.x - p1.x,
                  dy = p2.y - p1.y;
                const len = Math.hypot(dx, dy) || 1;
                const bend = r.kind === "implements" ? 0.28 : -0.28;
                d = `M${p1.x} ${p1.y} Q${mx - (dy / len) * len * bend} ${my + (dx / len) * len * bend} ${p2.x} ${p2.y}`;
              } else {
                const mx = (p1.x + p2.x) / 2;
                d = `M${p1.x} ${p1.y} C${mx} ${p1.y} ${mx} ${p2.y} ${p2.x} ${p2.y}`;
              }
              return (
                <g key={`${r.from}-${r.to}-${r.kind}`} opacity={dim ? 0.1 : 1} style={{ transition: "opacity .25s" }}>
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={info.color}
                    strokeWidth={lit ? 5 : 3}
                    strokeDasharray={info.dash}
                    strokeLinecap="round"
                    markerEnd={`url(#arrow-${r.kind})`}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.6 + i * 0.03 }}
                  />
                </g>
              );
            })}

            {/* nodes */}
            {languages.map((l) => {
              const p = pos(l);
              const { w, h } = nodeSize(l);
              const isSel = sel === l.id;
              const dim = connected && !connected.has(l.id);
              const fill = l.major ? fills[l.id] : "#F5F0E7";
              return (
                <g
                  key={l.id}
                  transform={`translate(${p.x} ${p.y})`}
                  onPointerDown={(e) => onDown(e, l.id)}
                  onPointerEnter={() => setHover(l.id)}
                  onPointerLeave={() => setHover(null)}
                  style={{ opacity: dim ? 0.25 : 1, transition: "opacity .25s" }}
                  data-cursor={l.major ? "open" : "peek"}
                  role="button"
                  tabIndex={0}
                  aria-label={`${l.name}, ${l.yearLabel}`}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && select(l.id)}
                >
                  <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 + (l.year - 1944) * 0.006 }}>
                    {isSel && <rect x={-w / 2 - 8} y={-h / 2 - 8} width={w + 16} height={h + 16} rx={(h + 16) / 2} fill="none" stroke="#171717" strokeWidth="2" strokeDasharray="4 4" />}
                    <rect x={-w / 2 + 4} y={-h / 2 + 4} width={w} height={h} rx={h / 2} fill="#171717" />
                    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke="#171717" strokeWidth={l.major ? 3 : 2} />
                    <text
                      textAnchor="middle"
                      y={l.major ? 9 : 4}
                      fontFamily={l.major ? "Anton" : "JetBrains Mono"}
                      fontWeight={l.major ? 400 : 700}
                      fontSize={l.major ? 25 : 11}
                      fill={fill === "#6748D7" ? "#F5F0E7" : "#171717"}
                    >
                      {l.major ? l.name.toUpperCase() : l.name}
                    </text>
                    <text textAnchor="middle" y={-h / 2 - 7} fontFamily="JetBrains Mono" fontSize="10" fill="#171717" opacity=".6">
                      {l.yearLabel}
                    </text>
                  </motion.g>
                </g>
              );
            })}

            {/* hover tooltip */}
            {hover && !drag.current && (() => {
              const l = langById[hover];
              const p = pos(l);
              const tw = 250;
              const x = Math.min(Math.max(p.x - tw / 2, 8), W - tw - 8);
              const y = p.y + (l.lane > 0.6 ? -110 : 34);
              return (
                <g pointerEvents="none">
                  <foreignObject x={x} y={y} width={tw} height={80}>
                    <div className="border-2 border-ink bg-ink p-2 text-[11px] leading-snug text-paper">
                      <div className="font-mono text-[9px] uppercase tracking-widest text-acid">{l.creators}</div>
                      {l.tagline}
                    </div>
                  </foreignObject>
                </g>
              );
            })()}
          </svg>
        </div>
        <div className="label mt-2 flex justify-between px-1 text-ink/50">
          <span>click = open file · drag = rearrange</span>
          <span className="sm:hidden">← scroll →</span>
        </div>
      </div>

      {/* Turtles-all-the-way-down chain */}
      {lang && (
        <section className="mx-auto mt-14 max-w-[1400px] px-4 sm:px-8">
          <div className="label mb-3 text-ink/60">What does {lang.name} stand on? — follow the “implemented in” line</div>
          <div className="flex flex-wrap items-center gap-2">
            {chain.map((c, i) => (
              <motion.div key={c.id + i} className="flex items-center gap-2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }}>
                {c.via && (
                  <span className="max-w-[14rem] text-[11px] leading-tight text-ink/70">
                    <span className="font-mono text-mint">——▶</span> {c.via.note}
                  </span>
                )}
                <button onClick={() => select(c.id)} className="display border-2 border-ink px-3 py-1 text-2xl shadow-hard-sm" style={{ background: fills[c.id] ?? "#F5F0E7" }}>
                  {langById[c.id].name}
                </button>
              </motion.div>
            ))}
            <motion.span className="flex items-center gap-2 text-[11px] text-ink/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: chain.length * 0.15 }}>
              <span className="font-mono text-mint">——▶</span>
              {(() => {
                const last = langById[chain[chain.length - 1].id];
                if (last.id === "cpp") return "C++ compilers are written in C++ — they compile themselves (self-hosting). Their output:";
                if (last.selfHosted) return `${last.name}'s compiler is written in ${last.name} itself (self-hosting). Its output:`;
                return "…and all of it is translated, in the end, into";
              })()}
              <span className="display bg-ink px-3 py-1 text-2xl text-acid">machine code</span>
            </motion.span>
          </div>
        </section>
      )}

      {/* Dossier */}
      <AnimatePresence mode="wait">
        {lang && <Dossier key={lang.id} lang={lang} onPick={select} />}
      </AnimatePresence>
    </main>
  );
}

function Dossier({ lang, onPick }: { lang: Language; onPick: (id: string) => void }) {
  const groups: { title: string; items: { other: string; r: Relation }[] }[] = [
    { title: "Descends from", items: relations.filter((r) => r.kind === "descends" && r.to === lang.id).map((r) => ({ other: r.from, r })) },
    { title: "Led directly to", items: relations.filter((r) => r.kind === "descends" && r.from === lang.id).map((r) => ({ other: r.to, r })) },
    { title: "Borrowed ideas from", items: relations.filter((r) => r.kind === "influences" && r.to === lang.id).map((r) => ({ other: r.from, r })) },
    { title: "Lent ideas to", items: relations.filter((r) => r.kind === "influences" && r.from === lang.id).map((r) => ({ other: r.to, r })) },
    { title: "Main implementation written in", items: relations.filter((r) => r.kind === "implements" && r.from === lang.id).map((r) => ({ other: r.to, r })) },
    { title: `Programs written in ${lang.name} run…`, items: relations.filter((r) => r.kind === "implements" && r.to === lang.id).map((r) => ({ other: r.from, r })) },
    { title: "First built with", items: relations.filter((r) => r.kind === "bootstrap" && r.from === lang.id).map((r) => ({ other: r.to, r })) },
    { title: "Helped bootstrap", items: relations.filter((r) => r.kind === "bootstrap" && r.to === lang.id).map((r) => ({ other: r.from, r })) },
  ].filter((g) => g.items.length);

  const bg = lang.major ? fills[lang.id] : "#EBE3D3";
  const darkBg = bg === "#6748D7";

  return (
    <motion.article
      initial={{ opacity: 0, y: 60, rotate: 1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      className="mx-auto mt-14 max-w-[1400px] px-4 sm:px-8"
    >
      <div className="border-[3px] border-ink bg-paper shadow-hard">
        {/* title band */}
        <div className="grain relative flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-ink p-6 sm:p-10" style={{ background: bg, color: darkBg ? "#F5F0E7" : "#171717" }}>
          <div>
            <div className="label opacity-70">File: {lang.id}.lang — {lang.major ? "major exhibit" : "ancestor / context"}</div>
            <h2 className="display mt-2 text-[16vw] sm:text-[8rem]">{lang.name}</h2>
            <p className="mt-2 max-w-2xl font-serif text-2xl italic leading-tight sm:text-3xl">{lang.tagline}</p>
          </div>
          <div className="flex rotate-3 flex-col items-center border-[3px] border-current px-4 py-2">
            <span className="label">Born</span>
            <span className="display text-5xl">{lang.yearLabel}</span>
          </div>
        </div>

        <div className="grid gap-px bg-ink lg:grid-cols-3">
          <Cell title="Who & where">
            <p className="text-lg font-bold leading-tight">{lang.creators}</p>
            <p className="mt-1 text-sm text-ink/70">{lang.place}</p>
            {lang.selfHosted && (
              <p className="label mt-4 inline-block bg-ink px-2 py-1 text-acid">Self-hosting · {lang.selfHosted}</p>
            )}
          </Cell>
          <Cell title="Origins" className="lg:col-span-2">
            {lang.origins ? <Explain paras={lang.origins} /> : <p className="leading-relaxed">{lang.tagline}</p>}
          </Cell>

          {lang.spec && (
            <Cell title="The language ≠ the program that runs it" className="lg:col-span-2">
              <p className="mb-4 leading-relaxed">
                <span className="label mr-2 bg-violet px-1.5 py-0.5 text-paper">Spec</span>
                {lang.spec}
              </p>
              {lang.implementations && (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[480px] border-collapse text-sm">
                    <thead>
                      <tr className="label text-left text-ink/60">
                        <th className="border-b-2 border-ink py-1.5 pr-3 font-normal">Implementation</th>
                        <th className="border-b-2 border-ink py-1.5 pr-3 font-normal">Written in</th>
                        <th className="border-b-2 border-ink py-1.5 font-normal">Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lang.implementations.map((im) => (
                        <tr key={im.name} className="border-b border-ink/20 align-top">
                          <td className="py-2 pr-3 font-bold">{im.name}</td>
                          <td className="py-2 pr-3 font-mono text-[13px]">
                            <span className="bg-mint/40 px-1">{im.writtenIn}</span>
                          </td>
                          <td className="py-2 text-ink/75">{im.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Cell>
          )}
          {lang.context && (
            <Cell title="Context" className={lang.spec ? "" : "lg:col-span-3"}>
              <Explain paras={lang.context} />
              {lang.fact && <p className="mt-4 border-l-4 border-coral pl-3 font-serif text-xl italic leading-snug">{lang.fact}</p>}
            </Cell>
          )}

          <Cell title="Relationships" className="lg:col-span-2">
            {groups.length ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {groups.map((g) => (
                  <div key={g.title}>
                    <div className="label mb-2 text-ink/60">{g.title}</div>
                    <ul className="space-y-2">
                      {g.items.map(({ other, r }) => (
                        <li key={other + r.kind} className="flex items-start gap-2">
                          <svg width="26" height="10" className="mt-1.5 shrink-0" aria-hidden>
                            <line x1="1" y1="5" x2="25" y2="5" stroke={relKinds[r.kind].color} strokeWidth="4" strokeDasharray={relKinds[r.kind].dash} />
                          </svg>
                          <span className="text-sm leading-snug">
                            <button onClick={() => onPick(other)} className="font-bold underline decoration-2 underline-offset-2 hover:text-coral">
                              {langById[other].name}
                            </button>{" "}
                            — <span className="text-ink/75">{r.note}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink/60">No relationships shown with the current filters.</p>
            )}
          </Cell>
          <Cell title="Keep pulling the thread">
            <RelatedQuestions ids={whyFor[lang.id] ?? ["what-is-compiler", "spec-vs-impl"]} title="Wait, but…" />
            <div className="mt-6">
              <Sources ids={lang.refs} />
            </div>
          </Cell>
        </div>
      </div>
    </motion.article>
  );
}

function Cell({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`bg-paper p-6 sm:p-8 ${className}`}>
      <h3 className="label mb-4 flex items-center gap-2 text-coral">
        <span className="inline-block h-2 w-2 bg-coral" />
        {title}
      </h3>
      {children}
    </section>
  );
}
