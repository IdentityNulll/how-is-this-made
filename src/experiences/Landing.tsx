import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CRT, Chip, Cog, Floppy, PunchCard, Squiggle, Star, Transistor } from "../components/Illustrations";
import { LogicGate } from "../components/LogicGate";
import { exhibits } from "../content/exhibits";
import { stackLayers } from "../content/layers";
import { tickerQuestions, whyById } from "../content/graph";

gsap.registerPlugin(ScrollTrigger);

export default function Landing() {
  return (
    <main>
      <Hero />
      <Ticker />
      <GateSection />
      <ExhibitFloor />
      <Descent />
      <Colophon />
    </main>
  );
}

/* ───────────────────────────── HERO ───────────────────────────── */

const specimens = [
  { C: CRT, cls: "w-[150px] sm:w-[210px]", pos: "right-[3%] bottom-[2%] sm:bottom-auto sm:top-[14%]", rot: 6, fig: "fig. 01 — the terminal", note: "Screens like this showed text only. Many programmers' first view of code." },
  { C: Transistor, cls: "w-[70px] sm:w-[92px]", pos: "left-[6%] bottom-[5%] sm:bottom-auto sm:left-[52%] sm:top-[9%]", rot: -12, fig: "fig. 02 — transistor", note: "First demonstrated at Bell Labs, December 1947." },
  { C: PunchCard, cls: "w-[170px] sm:w-[240px]", pos: "left-[44%] bottom-[3%] max-sm:!hidden", rot: -7, fig: "fig. 03 — punched card", note: "Programs were once stored as holes in cardboard — one line per card." },
  { C: Floppy, cls: "w-[86px] sm:w-[110px]", pos: "left-[34%] bottom-[3%] sm:left-auto sm:right-[22%] sm:bottom-[9%]", rot: 14, fig: "fig. 04 — floppy disk", note: "Magnetic storage you could post in an envelope." },
  { C: Chip, cls: "w-[80px] sm:w-[104px]", pos: "right-[36%] top-[40%]", rot: -4, fig: "fig. 05 — integrated circuit", note: "Billions of transistors on one piece of silicon today." },
  { C: Cog, cls: "w-[60px] sm:w-[76px]", pos: "right-[4%] top-[47%]", rot: 0, fig: "fig. 06 — a compiler (allegedly)", note: "Every tool is a machine someone built with older tools." },
];

function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    // Motion only for people who haven't asked for reduced motion; otherwise everything is simply visible.
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hw", { y: 80, opacity: 0, rotate: 4, duration: 1.1, ease: "expo.out", stagger: 0.07, delay: 0.75 });
      gsap.from(".hfade", { opacity: 0, y: 20, duration: 0.8, stagger: 0.1, delay: 1.3 });
      gsap.from(".spec", { scale: 0, rotate: -40, duration: 0.9, ease: "back.out(1.8)", stagger: 0.08, delay: 1.1 });
      gsap.utils.toArray<HTMLElement>(".floaty").forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 14 : -14, rotate: i % 2 ? 3 : -3, duration: 2.6 + i * 0.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
      gsap.to(".hero-orbit", { rotate: 360, duration: 60, ease: "none", repeat: -1 });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="grain relative min-h-[100svh] overflow-hidden bg-paper pb-56 pt-20 sm:pb-10 sm:pt-24">
      {/* masthead */}
      <div className="hfade relative z-10 mx-3 flex items-center justify-between border-y-2 border-ink py-1.5 sm:mx-8">
        <span className="label">Vol. 01 — The Origins Issue</span>
        <span className="label hidden md:inline">An interactive museum of how technology is made</span>
        <span className="label">Est. 1947 →</span>
      </div>

      {/* rotating orbit decoration */}
      <svg className="hero-orbit pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] opacity-60" viewBox="0 0 600 600" aria-hidden>
        <defs>
          <path id="orbit" d="M300 300 m-250 0 a250 250 0 1 1 500 0 a250 250 0 1 1 -500 0" />
        </defs>
        <circle cx="300" cy="300" r="250" fill="none" stroke="#171717" strokeDasharray="2 10" />
        <text fontFamily="JetBrains Mono" fontSize="15" letterSpacing="6" fill="#171717">
          <textPath href="#orbit">
            SOURCE → TOKENS → TREE → BYTECODE → MACHINE CODE → ELECTRONS → SOURCE → TOKENS → TREE → BYTECODE →
          </textPath>
        </text>
      </svg>

      {/* specimens (draggable) */}
      <div className="absolute inset-0 z-20">
        {specimens.map(({ C, cls, pos, rot, fig, note }, i) => (
          <motion.div
            key={i}
            drag
            dragMomentum
            dragElastic={0.2}
            whileDrag={{ scale: 1.12, zIndex: 50 }}
            whileHover={{ scale: 1.06 }}
            className={`spec group absolute ${pos} ${i > 3 ? "hidden sm:block" : ""}`}
            data-cursor="drag"
          >
            <div className="floaty" style={{ rotate: `${rot}deg` }}>
              <C className={`${cls} drop-shadow-[6px_6px_0_rgba(23,23,23,0.9)]`} />
            </div>
            <div className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 w-48 -translate-x-1/2 scale-90 border-2 border-ink bg-paper p-2 opacity-0 shadow-hard-sm transition group-hover:scale-100 group-hover:opacity-100">
              <div className="label text-[9px] text-coral">{fig}</div>
              <div className="mt-1 text-xs leading-snug">{note}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* headline */}
      <h1 className="pointer-events-none relative z-10 mt-6 px-3 sm:mt-10 sm:px-8" aria-label="Everything has a beginning. Everything has a reason.">
        <span className="block">
          <span className="hw display block text-[19vw] sm:text-[15.5vw]">Everything</span>
        </span>
        <span className="flex flex-wrap items-end gap-x-4">
          <span className="hw display mb-[1.5vw] inline-block -rotate-3 bg-coral px-3 py-1 text-[9vw] text-paper sm:text-[6vw]">has a</span>
          <span className="hw display stroke-text inline-block text-[19vw] [--stroke-w:2px] sm:text-[15.5vw] sm:[--stroke-w:3px]">Beginning.</span>
        </span>
        <span className="mt-2 flex flex-wrap items-end justify-end gap-x-3 pr-1 text-violet">
          <span className="hw display inline-block text-[11vw] sm:text-[8vw]">Everything has a</span>
          <span className="hw display relative inline-block text-[11vw] sm:text-[8vw]">
            <span className="absolute inset-x-[-0.1em] bottom-[0.06em] top-[0.18em] -z-10 -skew-x-6 bg-acid" />
            Reason.
          </span>
        </span>
      </h1>

      {/* supporting text */}
      <div className="relative z-30 mt-6 grid gap-6 px-3 sm:mt-10 sm:px-8 md:grid-cols-[1fr_1fr]">
        <p className="hfade max-w-xl font-serif text-[1.9rem] italic leading-[1.05] sm:text-[2.6rem]">
          Ever wondered how the things you use every day were <span className="relative whitespace-nowrap">actually made<Squiggle className="absolute -bottom-2 left-0 h-3 w-full" /></span>? Let's go
          deeper.
        </p>
        <div className="hfade flex flex-col items-start gap-3 md:items-end md:justify-end">
          <a href="#gate" data-cursor="dive" className="group inline-flex items-center gap-3 border-2 border-ink bg-ink px-5 py-3 text-paper shadow-[6px_6px_0_#FF4D36] transition hover:-translate-y-1">
            <span className="display text-2xl">Go deeper</span>
            <span className="inline-block transition group-hover:translate-y-1">↓</span>
          </a>
          <span className="label text-ink/60">← psst: the objects are draggable</span>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── TICKER ───────────────────────────── */

function Ticker() {
  const items = tickerQuestions.map((id) => whyById[id]).filter(Boolean);
  const row = [...items, ...items];
  return (
    <div className="relative z-10 -my-3 -rotate-[1.2deg] overflow-hidden border-y-2 border-ink bg-acid py-3">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {row.map((n, i) => (
          <Link key={i} to={`/why?q=${n.id}`} data-cursor="why?" className="flex items-center gap-3 whitespace-nowrap font-display text-2xl uppercase hover:text-coral sm:text-3xl">
            <Star className="h-6 w-6" fill={i % 2 ? "#FF4D36" : "#6748D7"} />
            {n.q}
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────────── GATE ───────────────────────────── */

function GateSection() {
  return (
    <section id="gate" className="relative overflow-hidden bg-ink px-4 py-24 text-paper sm:px-10">
      <div className="mx-auto max-w-[1300px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-[13vw] text-paper sm:text-[7rem]">
            Start at the <span className="text-acid">bottom.</span>
          </h2>
          <p className="max-w-sm font-serif text-2xl italic leading-tight text-paper/80">
            Before languages, before apps — a switch that is either on or off. Try being one.
          </p>
        </div>
        <LogicGate />
      </div>
      <div className="label absolute bottom-4 right-6 text-paper/40">Layer 03 of 10 — logic gates</div>
    </section>
  );
}

/* ───────────────────────────── EXHIBITS ───────────────────────────── */

function ExhibitFloor() {
  return (
    <section className="relative bg-paper px-3 py-24 sm:px-8">
      <div className="mx-auto mb-14 flex max-w-[1400px] flex-wrap items-end justify-between gap-4">
        <h2 className="display text-[15vw] sm:text-[9rem]">
          The <span className="font-serif normal-case italic tracking-normal">exhibits</span>
        </h2>
        <p className="label max-w-xs text-ink/60">Four rooms. Pick a question you've always been too embarrassed to ask.</p>
      </div>
      <div className="mx-auto max-w-[1400px] space-y-[-1.5rem]">
        {exhibits.map((e, i) => (
          <motion.div
            key={e.id}
            initial={{ opacity: 0, y: 80, rotate: i % 2 ? 3 : -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.2 : -1.2 }}
            whileHover={{ rotate: 0, y: -10, zIndex: 20 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            className={`relative ${i % 2 ? "sm:ml-[8%]" : "sm:mr-[8%]"}`}
          >
            <Link
              to={e.path}
              data-cursor="enter"
              className="grain group relative grid gap-6 overflow-hidden border-[3px] border-ink p-6 pb-10 shadow-hard sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-10 sm:pb-14"
              style={{ background: e.bg, color: e.fg }}
            >
              <span className="display text-[22vw] leading-[0.75] opacity-90 sm:text-[11rem]">{e.n}</span>
              <span>
                <span className="label block opacity-70">Exhibit {e.n}</span>
                <span className="display mt-1 block text-5xl sm:text-7xl">{e.title}</span>
                <span className="mt-3 block font-serif text-2xl italic leading-tight sm:text-3xl">{e.question}</span>
                <span className="mt-3 block max-w-lg text-sm opacity-80">{e.blurb}</span>
              </span>
              <span className="hidden h-36 w-56 sm:block">
                <Preview id={e.id} fg={e.fg} />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/** Little animated diagrams that hint at what's inside each exhibit. */
function Preview({ id, fg }: { id: string; fg: string }) {
  if (id === "family-tree") {
    const pts = [
      [20, 110], [70, 90], [110, 60], [150, 95], [200, 40], [190, 120], [120, 20],
    ];
    const links = [[0, 1], [1, 2], [2, 3], [2, 6], [3, 4], [3, 5]];
    return (
      <svg viewBox="0 0 220 140" className="h-full w-full">
        {links.map(([a, b], i) => (
          <motion.line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={fg} strokeWidth="3"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ delay: i * 0.15, duration: 0.6 }} />
        ))}
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 2 ? 11 : 7} fill={i === 2 ? "#F3D84B" : "#F5F0E7"} stroke={fg} strokeWidth="3" />
        ))}
      </svg>
    );
  }
  if (id === "under-the-hood") {
    return (
      <div className="relative h-full w-full [perspective:600px]">
        {["#F3D84B", "#FF4D36", "#41C9A2", "#F5F0E7"].map((c, i) => (
          <div
            key={i}
            className="absolute left-6 right-6 h-10 border-2 border-ink transition-all duration-500 group-hover:translate-y-[var(--ty)]"
            style={{ background: c, top: 40 + i * 14, transform: "rotateX(55deg) rotateZ(-30deg)", ["--ty" as string]: `${(i - 1.5) * 18}px` }}
          />
        ))}
      </div>
    );
  }
  if (id === "follow-the-code") {
    const toks = ["NAME", "OP", "STRING", "OP"];
    return (
      <div className="flex h-full flex-col justify-center gap-2 font-mono text-xs font-bold">
        <div className="border-2 border-ink bg-paper px-2 py-1">print("Hello World")</div>
        <div className="flex gap-1">
          {toks.map((t, i) => (
            <motion.span key={i} className="border-2 border-ink bg-coral px-1.5 py-0.5" initial={{ y: -20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.12 }}>
              {t}
            </motion.span>
          ))}
        </div>
        <div className="border-2 border-ink bg-ink px-2 py-1 text-acid">LOAD_NAME · CALL 1</div>
      </div>
    );
  }
  return (
    <svg viewBox="0 0 220 140" className="h-full w-full">
      {Array.from({ length: 9 }).map((_, i) => {
        const a = (i / 9) * Math.PI * 2;
        const x = 110 + Math.cos(a) * 80;
        const y = 70 + Math.sin(a) * 52;
        return (
          <g key={i}>
            <line x1="110" y1="70" x2={x} y2={y} stroke={fg} strokeWidth="2" strokeDasharray="3 4" />
            <motion.circle cx={x} cy={y} r="9" fill="#F5F0E7" stroke={fg} strokeWidth="3" animate={{ r: [8, 11, 8] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }} />
          </g>
        );
      })}
      <circle cx="110" cy="70" r="20" fill="#171717" />
      <text x="110" y="79" textAnchor="middle" fontFamily="Anton" fontSize="24" fill="#41C9A2">?</text>
    </svg>
  );
}

/* ───────────────────────────── DESCENT (scroll story) ───────────────────────────── */

function Descent() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => setActive(Math.min(stackLayers.length - 1, Math.floor(self.progress * stackLayers.length))),
      });
      gsap.to(".depth-fill", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true },
      });
    }, root);
    // Web fonts change the height of everything above this section; re-measure once they're in,
    // otherwise the active layer drifts away from the scroll position.
    let alive = true;
    document.fonts?.ready.then(() => alive && ScrollTrigger.refresh());
    return () => {
      alive = false;
      ctx.revert();
    };
  }, []);

  const layer = stackLayers[active];
  const t = active / (stackLayers.length - 1);
  const bg = `color-mix(in oklab, #438DFF ${Math.round((1 - t) * 100)}%, #171717)`;

  return (
    <section ref={root} className="relative" style={{ height: `${stackLayers.length * 55}vh` }}>
      <div className="sticky top-0 flex h-[100svh] overflow-hidden text-paper transition-colors duration-500" style={{ background: bg }}>
        {/* depth gauge */}
        <div className="relative ml-3 mr-4 flex w-10 shrink-0 flex-col items-center py-24 sm:ml-8">
          <span className="label mb-2 text-[9px]">UP</span>
          <div className="relative w-1.5 flex-1 bg-paper/20">
            <div className="depth-fill absolute inset-0 origin-top scale-y-0 bg-acid" />
          </div>
          <span className="label mt-2 text-[9px]">DOWN</span>
        </div>

        <div className="relative flex flex-1 flex-col justify-center pr-4 sm:pr-10">
          <div className="label mb-6 text-paper/60">From zero to software — scroll down the stack · {active + 1} / {stackLayers.length}</div>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_380px]">
            {/* titles: active one big, neighbours small ghosts above and below */}
            <div className="relative h-[34svh] min-h-[240px] lg:h-[46svh]">
              {stackLayers.map((l, i) => {
                const d = i - active;
                const far = Math.abs(d) > 2;
                const y = d === 0 ? 0 : d > 0 ? 70 + d * 44 : -30 + d * 44;
                return (
                  <motion.div
                    key={l.n}
                    className="absolute left-0 right-0 top-1/2"
                    initial={false}
                    animate={{ y, opacity: d === 0 ? 1 : far ? 0 : 0.45 - Math.abs(d) * 0.12, scale: d === 0 ? 1 : 0.34 }}
                    transition={{ type: "spring", stiffness: 140, damping: 22 }}
                    style={{ originX: 0, originY: 0 }}
                    aria-hidden={d !== 0}
                  >
                    <div className="flex -translate-y-1/2 items-baseline gap-4 whitespace-nowrap">
                      <span className="font-mono text-sm text-acid">{String(l.n).padStart(2, "0")}</span>
                      <span className="display text-[clamp(2.4rem,6vw,5.5rem)]">{l.name}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <motion.div key={layer.n} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="border-l-2 border-paper/40 pl-6">
              <p className="font-serif text-2xl italic leading-tight sm:text-3xl">{layer.line}</p>
              <code className="mt-5 block border-2 border-paper/60 px-3 py-2 font-mono text-sm">{layer.example}</code>
              {active > 0 && <p className="label mt-4 text-paper/60">↑ makes possible: {stackLayers[active - 1].name}</p>}
              {active < stackLayers.length - 1 && <p className="label mt-1 text-paper/60">↓ built from: {stackLayers[active + 1].name}</p>}
              {layer.why && (
                <Link to={`/why?q=${layer.why}`} data-cursor="why?" className="label mt-5 inline-block border-2 border-acid bg-acid px-3 py-2 text-ink hover:bg-transparent hover:text-acid">
                  Wait, but why? →
                </Link>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────────── COLOPHON ───────────────────────────── */

function Colophon() {
  return (
    <footer className="relative overflow-hidden bg-paper px-4 py-20 sm:px-10">
      <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="display text-[14vw] sm:text-[8rem]">
            Our <span className="text-coral">fact</span>
            <br />
            pledge.
          </h2>
        </div>
        <ol className="space-y-5 self-end">
          {[
            ["A language is not its implementation.", "We say “CPython is written mostly in C”, not “Python is written in C”."],
            ["Simplifications wear a badge.", "Anything marked ◐ simplified model is a teaching picture, not the real mechanism."],
            ["Claims come with sources.", "Primary sources and official docs first; every explanation lists them."],
            ["Dates are dated.", "Where history is fuzzy (“the first compiler”), we show the contenders instead of picking a myth."],
          ].map(([h, s], i) => (
            <li key={i} className="grid grid-cols-[auto_1fr] gap-4 border-t-2 border-ink pt-3">
              <span className="font-display text-4xl text-violet">{i + 1}</span>
              <span>
                <span className="block text-lg font-bold">{h}</span>
                <span className="block text-sm text-ink/70">{s}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mx-auto mt-16 flex max-w-[1300px] flex-wrap justify-between gap-4 border-t-2 border-ink pt-4">
        <span className="label">How is this even made? — Vol. 01</span>
        <span className="label text-ink/60">Made with React · Vite · TypeScript · Tailwind · GSAP · Framer Motion · d3-force</span>
      </div>
    </footer>
  );
}
