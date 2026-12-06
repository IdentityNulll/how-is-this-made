import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { exhibits, exhibitByPath } from "../content/exhibits";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const loc = useLocation();
  const current = exhibitByPath[loc.pathname];
  
  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <>
      {/* Logo stamp */}
      <Link
        to="/"
        data-cursor="home"
        className="fixed left-3 top-3 z-50 flex items-center gap-2 sm:left-5 sm:top-5"
        aria-label="How is this even made? — home"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-coral font-display text-2xl text-acid shadow-hard-sm transition hover:rotate-12">
          ?
        </span>
        <span className="hidden -rotate-2 border-2 border-ink bg-paper px-1.5 py-1 font-display text-[13px] leading-[0.95] text-ink shadow-hard-sm sm:block">
          HOW IS THIS
          <br />
          EVEN MADE?
        </span>
      </Link>

      {/* Index button */}
      <button
        onClick={() => setOpen((o) => !o)}
        data-cursor={open ? "close" : "index"}
        aria-expanded={open}
        className="fixed right-3 top-3 z-[60] flex rotate-2 items-center gap-2 border-2 border-ink bg-acid px-3 py-2 shadow-hard-sm transition hover:rotate-0 sm:right-5 sm:top-5"
      >
        <span className="label font-bold">{open ? "Close" : "Index"}</span>
        <span className="relative block h-3 w-5">
          <span className={`absolute left-0 h-0.5 w-5 bg-ink transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 top-1.5 h-0.5 w-5 bg-ink transition ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 h-0.5 w-5 bg-ink transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
        </span>
      </button>

      {/* Exhibit tracker */}
      {current && (
        <div className="pointer-events-none fixed bottom-4 left-3 z-40 hidden 2xl:block">
          <div
            className="label origin-bottom-left -rotate-90 whitespace-nowrap px-2 py-1"
            style={{ background: current.bg, color: current.fg, translate: "1.6rem 0" }}
          >
            Exhibit {current.n} — {current.title}
          </div>
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2rem)" }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 z-[55] overflow-y-auto bg-ink text-paper"
          >
            <div className="relative mx-auto flex min-h-full max-w-[1400px] flex-col px-4 pb-10 pt-24 sm:px-10">
              <div className="label mb-6 flex justify-between text-paper/50">
                <span>The exhibits</span>
                <span className="hidden sm:inline">Esc to close</span>
              </div>
              <ul className="flex-1">
                <NavRow to="/" n="00" title="The Cover" q="Everything has a beginning." color="#F5F0E7" fg="#171717" hover={hover} setHover={setHover} />
                {exhibits.map((e) => (
                  <NavRow key={e.id} to={e.path} n={e.n} title={e.title} q={e.question} color={e.bg} fg={e.fg} hover={hover} setHover={setHover} />
                ))}
              </ul>
              <div className="mt-10 grid gap-4 border-t border-paper/20 pt-6 font-mono text-xs text-paper/60 sm:grid-cols-3">
                <p>
                  <span className="text-acid">In the workshop →</span> From Zero to Software (a full journey down the stack) and Wait, But Why? (the question
                  collection) — previewed on the cover and inside the Why Chain.
                </p>
                <p>Every exhibit separates languages from implementations, and marks simplified models with ◐.</p>
                <p>Sources are listed under every explanation. Spot an error? That's a feature request.</p>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

function NavRow(props: {
  to: string;
  n: string;
  title: string;
  q: string;
  color: string;
  fg: string;
  hover: string | null;
  setHover: (s: string | null) => void;
}) {
  const { to, n, title, q, color, fg, hover, setHover } = props;
  const isHover = hover === to;
  const dim = hover && !isHover;
  return (
    <li className="relative border-b border-paper/15" onMouseEnter={() => setHover(to)} onMouseLeave={() => setHover(null)}>
      <Link to={to} data-cursor="enter" className="relative block overflow-hidden py-3 sm:py-4">
        <motion.span
          className="absolute inset-0"
          style={{ background: color, originX: 0 }}
          initial={false}
          animate={{ scaleX: isHover ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.7, 0, 0.2, 1] }}
        />
        <span className="relative flex items-baseline gap-4 px-2" style={{ color: isHover ? fg : undefined, opacity: dim ? 0.35 : 1 }}>
          <span className="label w-8 shrink-0">{n}</span>
          <span className="display text-[13vw] transition-[letter-spacing] duration-300 sm:text-[8vw] lg:text-[6.5rem]" style={{ letterSpacing: isHover ? "0.02em" : "-0.01em" }}>
            {title}
          </span>
          <span className="ml-auto hidden max-w-xs text-right font-serif text-2xl italic leading-tight md:block">{q}</span>
        </span>
      </Link>
    </li>
  );
}
