import { AnimatePresence, motion } from "framer-motion";
import { forceCollide, forceLink, forceManyBody, forceRadial, forceSimulation, type Simulation, type SimulationNodeDatum } from "d3-force";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { neighbours, realms, whyById, whyEdges, whyNodes, type Realm, type WhyNode } from "../content/graph";
import { Explain, Sources } from "../components/Explain";

interface SimNode extends SimulationNodeDatum {
  id: string;
}
interface SimLink {
  source: SimNode | string;
  target: SimNode | string;
}

const W = 1000;
const H = 820;
const CX = W / 2;
const CY = H / 2;
const R_NEAR = 200;
const R_FAR = 360;

export default function WhyChain() {
  const [params, setParams] = useSearchParams();
  const start = params.get("q");
  const [focus, setFocus] = useState<string>(start && whyById[start] ? start : "how-python");
  const [trail, setTrail] = useState<string[]>([start && whyById[start] ? start : "how-python"]);
  const [hover, setHover] = useState<string | null>(null);
  const [, setTick] = useState(0);
  const [showList, setShowList] = useState(false);

  const nodesRef = useRef<SimNode[]>(
    whyNodes.map((n, i) => ({ id: n.id, x: CX + Math.cos(i) * 300, y: CY + Math.sin(i) * 300 })),
  );
  const simRef = useRef<Simulation<SimNode, SimLink> | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{ node: SimNode; moved: boolean; sx: number; sy: number } | null>(null);

  const near = useMemo(() => new Set(neighbours(focus)), [focus]);

  /* Build simulation once */
  useEffect(() => {
    const links: SimLink[] = whyEdges.map(([a, b]) => ({ source: a, target: b }));
    const sim = forceSimulation<SimNode>(nodesRef.current)
      .force("link", forceLink<SimNode, SimLink>(links).id((d) => d.id).strength(0.02).distance(160))
      .force("charge", forceManyBody().strength(-260))
      .force("collide", forceCollide<SimNode>(54))
      .alphaDecay(0.03)
      .on("tick", () => setTick((t) => t + 1));
    simRef.current = sim;
    return () => {
      sim.stop();
    };
  }, []);

  /* Re-orbit around the focused question */
  useEffect(() => {
    const sim = simRef.current;
    if (!sim) return;
    nodesRef.current.forEach((n) => {
      if (n.id === focus) {
        n.fx = CX;
        n.fy = CY;
      } else {
        n.fx = null;
        n.fy = null;
      }
    });
    sim.force(
      "radial",
      forceRadial<SimNode>((d) => (d.id === focus ? 0 : near.has(d.id) ? R_NEAR : R_FAR), CX, CY).strength((d) => (near.has(d.id) ? 0.9 : 0.5)),
    );
    sim.alpha(0.9).restart();
  }, [focus, near]);

  const go = (id: string, fromTrailIndex?: number) => {
    if (!whyById[id]) return;
    setFocus(id);
    setParams({ q: id }, { replace: true });
    setTrail((t) => {
      if (fromTrailIndex !== undefined) return t.slice(0, fromTrailIndex + 1);
      if (t[t.length - 1] === id) return t;
      return [...t, id];
    });
  };

  /* Dragging */
  const toSvg = (e: React.PointerEvent) => {
    const pt = svgRef.current!.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(svgRef.current!.getScreenCTM()!.inverse());
  };
  const onDown = (e: React.PointerEvent, n: SimNode) => {
    const p = toSvg(e);
    dragRef.current = { node: n, moved: false, sx: p.x, sy: p.y };
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const p = toSvg(e);
    if (!d.moved && Math.hypot(p.x - d.sx, p.y - d.sy) < 8) return;
    d.moved = true;
    d.node.fx = p.x;
    d.node.fy = p.y;
    simRef.current?.alphaTarget(0.3).restart();
  };
  const onUp = () => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    simRef.current?.alphaTarget(0);
    if (d.node.id !== focus) {
      d.node.fx = null;
      d.node.fy = null;
    } else {
      d.node.fx = CX;
      d.node.fy = CY;
    }
    if (!d.moved) go(d.node.id);
  };

  const byId = Object.fromEntries(nodesRef.current.map((n) => [n.id, n]));
  const node = whyById[focus];
  const lit = hover ?? null;

  return (
    <main className="relative min-h-screen overflow-hidden bg-ink pb-16 pt-20 text-paper">
      {/* Header strip */}
      <header className="relative z-10 mx-auto flex max-w-[1500px] flex-wrap items-end justify-between gap-4 px-4 sm:px-8">
        <div>
          <div className="label mb-2 flex gap-3 text-paper/60">
            <span className="bg-mint px-1.5 text-ink">Exhibit ∞</span> A knowledge graph of curious questions
          </div>
          <h1 className="display text-[16vw] leading-[0.82] sm:text-[8rem]">
            The <span className="text-mint">why</span> chain
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          {(Object.keys(realms) as Realm[]).map((r) => (
            <span key={r} className="label flex items-center gap-1.5">
              <i className="inline-block h-3 w-3 rounded-full border border-paper" style={{ background: realms[r].color }} />
              {realms[r].label}
            </span>
          ))}
        </div>
      </header>

      {/* Trail */}
      <div className="relative z-10 mx-auto mt-6 max-w-[1500px] px-4 sm:px-8">
        <div className="scrollbar-none flex items-center gap-2 overflow-x-auto border-y-2 border-paper/20 py-2">
          <span className="label shrink-0 text-acid">{trail.length} why{trail.length > 1 ? "s" : ""} deep →</span>
          {trail.map((id, i) => (
            <span key={id + i} className="flex shrink-0 items-center gap-2">
              <button
                onClick={() => go(id, i)}
                className={`whitespace-nowrap border px-2 py-0.5 text-xs transition ${i === trail.length - 1 ? "border-mint bg-mint text-ink" : "border-paper/40 text-paper/80 hover:border-paper"}`}
              >
                {whyById[id].short}
              </button>
              {i < trail.length - 1 && <span className="text-paper/40">→</span>}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1500px] gap-4 px-2 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Graph */}
        <div className="relative">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className="block w-full touch-none select-none"
            onPointerMove={onMove}
            onPointerUp={onUp}
            role="img"
            aria-label={`Knowledge graph centred on: ${node.q}`}
          >
            <defs>
              <radialGradient id="glow">
                <stop offset="0%" stopColor="#41C9A2" stopOpacity=".35" />
                <stop offset="100%" stopColor="#41C9A2" stopOpacity="0" />
              </radialGradient>
              <pattern id="stars" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="5" cy="7" r="1" fill="#F5F0E7" opacity=".25" />
                <circle cx="27" cy="31" r=".7" fill="#F5F0E7" opacity=".2" />
              </pattern>
            </defs>
            <rect width={W} height={H} fill="url(#stars)" />
            <circle cx={CX} cy={CY} r="240" fill="url(#glow)" />
            {/* orbit rings */}
            <circle cx={CX} cy={CY} r={R_NEAR} fill="none" stroke="#F5F0E7" strokeOpacity=".22" strokeDasharray="2 8" />
            <circle cx={CX} cy={CY} r={R_FAR} fill="none" stroke="#F5F0E7" strokeOpacity=".12" strokeDasharray="2 12" />
            <text x={CX + R_NEAR * 0.72} y={CY - R_NEAR * 0.72} fontFamily="JetBrains Mono" fontSize="11" fill="#F5F0E7" opacity=".4" transform={`rotate(45 ${CX + R_NEAR * 0.72} ${CY - R_NEAR * 0.72})`}>
              NEXT WHYS
            </text>
            <text x={CX + R_FAR * 0.72} y={CY - R_FAR * 0.72} fontFamily="JetBrains Mono" fontSize="11" fill="#F5F0E7" opacity=".3" transform={`rotate(45 ${CX + R_FAR * 0.72} ${CY - R_FAR * 0.72})`}>
              FURTHER AWAY
            </text>

            {/* edges */}
            {whyEdges.map(([a, b]) => {
              const A = byId[a],
                B = byId[b];
              if (A.x == null || B.x == null) return null;
              const onFocus = a === focus || b === focus;
              const onHover = lit && (a === lit || b === lit);
              const mx = (A.x + B.x) / 2 + (B.y! - A.y!) * 0.15;
              const my = (A.y! + B.y!) / 2 - (B.x - A.x) * 0.15;
              return (
                <path
                  key={a + b}
                  d={`M${A.x} ${A.y} Q${mx} ${my} ${B.x} ${B.y}`}
                  fill="none"
                  stroke={onFocus ? "#41C9A2" : onHover ? "#F3D84B" : "#F5F0E7"}
                  strokeOpacity={onFocus || onHover ? 0.9 : 0.12}
                  strokeWidth={onFocus ? 2.5 : 1.5}
                  strokeDasharray={onFocus ? "6 6" : undefined}
                >
                  {onFocus && <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.9s" repeatCount="indefinite" />}
                </path>
              );
            })}

            {/* nodes */}
            {nodesRef.current.map((n) => {
              const w = whyById[n.id];
              const isFocus = n.id === focus;
              const isNear = near.has(n.id);
              const r = isFocus ? 56 : isNear ? 30 : 16;
              const realm = realms[w.realm];
              const visited = trail.includes(n.id);
              return (
                <g
                  key={n.id}
                  transform={`translate(${n.x ?? 0} ${n.y ?? 0})`}
                  onPointerDown={(e) => onDown(e, n)}
                  onPointerEnter={() => setHover(n.id)}
                  onPointerLeave={() => setHover(null)}
                  data-cursor={isFocus ? "drag" : "why?"}
                  role="button"
                  tabIndex={0}
                  aria-label={w.q}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && go(n.id)}
                  style={{ cursor: "pointer" }}
                >
                  <circle r={r + 6} fill="none" stroke={realm.color} strokeOpacity={hover === n.id ? 0.8 : 0} strokeWidth="2" strokeDasharray="3 4" style={{ transition: "stroke-opacity .2s" }} />
                  <circle r={r} fill={isFocus || isNear ? realm.color : "#171717"} stroke={realm.color} strokeWidth={isFocus ? 4 : 2.5} style={{ transition: "r .5s cubic-bezier(.2,.8,.2,1)" }} />
                  {visited && !isFocus && <circle r="4" cx={r * 0.7} cy={-r * 0.7} fill="#F3D84B" />}
                  <text
                    textAnchor="middle"
                    y={isFocus ? 18 : isNear ? 10 : 5}
                    fontFamily="Anton"
                    fontSize={isFocus ? 54 : isNear ? 28 : 14}
                    fill={isFocus || isNear ? realm.ink : realm.color}
                    pointerEvents="none"
                  >
                    ?
                  </text>
                  <text
                    textAnchor="middle"
                    y={r + (isFocus ? 26 : 18)}
                    fontFamily={isFocus || isNear ? "Anton" : "JetBrains Mono"}
                    fontSize={isFocus ? 24 : isNear ? 17 : 11}
                    fill="#F5F0E7"
                    opacity={isFocus || isNear || hover === n.id ? 1 : 0.55}
                    pointerEvents="none"
                    style={{ textTransform: isFocus || isNear ? "uppercase" : "none" }}
                  >
                    {w.short}
                  </text>
                </g>
              );
            })}
          </svg>
          {hover && hover !== focus && (
            <div className="pointer-events-none absolute left-3 top-3 max-w-xs border-2 border-paper bg-ink px-3 py-2 text-sm">
              <span className="label block text-[9px]" style={{ color: realms[whyById[hover].realm].color }}>
                {realms[whyById[hover].realm].label}
              </span>
              {whyById[hover].q}
            </div>
          )}
          <div className="label px-2 text-paper/40">click a question to pull it into the centre · drag to tug the web · yellow dot = visited</div>
        </div>

        {/* Answer card */}
        <div className="lg:pt-8">
          <AnimatePresence mode="wait">
            <AnswerCard key={node.id} node={node} onGo={(id) => go(id)} trail={trail} />
          </AnimatePresence>
        </div>
      </div>

      {/* WAIT, BUT WHY? — the collection */}
      <section className="relative z-10 mx-auto mt-16 max-w-[1500px] px-4 sm:px-8">
        <button onClick={() => setShowList((s) => !s)} className="group flex w-full items-end justify-between border-t-2 border-paper/30 pt-4 text-left" aria-expanded={showList}>
          <span className="display text-5xl sm:text-7xl">
            Wait, but <span className="text-acid">why?</span>
          </span>
          <span className="label pb-2 text-paper/60">{showList ? "hide" : "show"} all {whyNodes.length} questions {showList ? "↑" : "↓"}</span>
        </button>
        <AnimatePresence>
          {showList && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-5">
                {(Object.keys(realms) as Realm[]).map((r) => (
                  <div key={r}>
                    <div className="label mb-3 border-b-2 pb-1" style={{ color: realms[r].color, borderColor: realms[r].color }}>
                      {realms[r].label}
                    </div>
                    <ul className="space-y-2">
                      {whyNodes
                        .filter((n) => n.realm === r)
                        .map((n) => (
                          <li key={n.id}>
                            <button
                              onClick={() => {
                                go(n.id);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="text-left font-serif text-xl italic leading-tight text-paper/85 hover:text-paper"
                            >
                              {n.q}
                            </button>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}

function AnswerCard({ node, onGo, trail }: { node: WhyNode; onGo: (id: string) => void; trail: string[] }) {
  const realm = realms[node.realm];
  const next = neighbours(node.id);
  const unvisited = next.filter((n) => !trail.includes(n));
  return (
    <motion.article
      initial={{ opacity: 0, y: 40, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: -0.6 }}
      exit={{ opacity: 0, y: -30, rotate: -3 }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
      className="relative border-[3px] border-paper bg-paper text-ink shadow-[10px_10px_0_#41C9A2]"
    >
      <div className="absolute -top-4 right-6 rotate-3 border-2 border-ink px-2 py-0.5" style={{ background: realm.color, color: realm.ink }}>
        <span className="label text-[10px] font-bold">{realm.label}</span>
      </div>
      <div className="ruled p-6 sm:p-8">
        <h2 className="display text-4xl leading-[0.95] sm:text-5xl">{node.q}</h2>
        <Explain paras={node.answer} className="mt-5 text-[15px]" />
        {node.exhibit && (
          <Link to={node.exhibit.to} data-cursor="go" className="mt-6 inline-flex items-center gap-2 border-2 border-ink bg-ink px-3 py-2 font-bold text-paper transition hover:bg-coral">
            ⤷ {node.exhibit.label}
          </Link>
        )}
        <div className="mt-6">
          <Sources ids={node.refs} />
        </div>
      </div>
      <div className="border-t-[3px] border-ink bg-ink p-5 text-paper sm:p-6">
        <div className="label mb-3 text-mint">…which raises the question{next.length > 1 ? "s" : ""}</div>
        <ul className="space-y-1.5">
          {next.map((id, i) => (
            <motion.li key={id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06 }}>
              <button onClick={() => onGo(id)} data-cursor="why?" className="group flex w-full items-center gap-3 text-left">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full font-display text-sm" style={{ background: realms[whyById[id].realm].color, color: realms[whyById[id].realm].ink }}>
                  ?
                </span>
                <span className={`font-serif text-xl italic leading-tight transition group-hover:translate-x-1 group-hover:text-acid ${trail.includes(id) ? "text-paper/45" : ""}`}>
                  {whyById[id].q}
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
        {unvisited.length === 0 && <p className="label mt-3 text-acid">You've visited all of these. Pick any node in the web to keep going.</p>}
      </div>
    </motion.article>
  );
}
