import { Link } from "react-router-dom";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Paragraph } from "../content/types";
import { getRefs } from "../content/references";
import { whyById } from "../content/graph";
import { RichText } from "../lib/RichText";

/** Paragraphs of explanation. Simplified teaching models are visibly flagged. */
export function Explain({ paras, className = "" }: { paras: Paragraph[]; className?: string }) {
  return (
    <div className={`prose-why space-y-3 ${className}`}>
      {paras.map((p, i) => (
        <p key={i} className="leading-relaxed">
          {p.simplified && <SimplifiedBadge />}
          <RichText text={p.text} />
        </p>
      ))}
    </div>
  );
}

export function SimplifiedBadge({ label = "simplified model" }: { label?: string }) {
  return (
    <span
      title="This is a teaching model. The real mechanism has more detail."
      className="label mr-2 inline-block -translate-y-px rotate-[-2deg] border border-current px-1.5 py-0.5 text-[9px]"
    >
      ◐ {label}
    </span>
  );
}

/** Collapsible reference list. */
export function Sources({ ids, tone = "ink" }: { ids: string[]; tone?: "ink" | "paper" }) {
  const [open, setOpen] = useState(false);
  const list = getRefs(ids);
  if (!list.length) return null;
  return (
    <div className={tone === "paper" ? "text-paper" : "text-ink"}>
      <button
        data-cursor="sources"
        onClick={() => setOpen((o) => !o)}
        className="label flex items-center gap-2 opacity-70 transition hover:opacity-100"
      >
        <span className={`inline-block transition ${open ? "rotate-90" : ""}`}>▶</span>
        Sources ({list.length})
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ol
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-2 space-y-1.5 overflow-hidden font-mono text-[11px] leading-snug"
          >
            {list.map((r) => (
              <li key={r.id} className="flex gap-2">
                <span className="opacity-50">[{r.kind === "primary" ? "P" : r.kind === "docs" ? "D" : "O"}]</span>
                <span>
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noreferrer" className="underline decoration-dotted underline-offset-2 hover:decoration-solid">
                      {r.title}
                    </a>
                  ) : (
                    <em className="not-italic">{r.title}</em>
                  )}
                  {r.author && <span className="opacity-60"> — {r.author}</span>}
                  {r.year && <span className="opacity-60">, {r.year}</span>}
                </span>
              </li>
            ))}
            <li className="pt-1 opacity-50">P = primary source · D = official docs · O = overview</li>
          </motion.ol>
        )}
      </AnimatePresence>
    </div>
  );
}

/** "Wait, but why?" — related questions that jump into the WHY chain. */
export function RelatedQuestions({ ids, title = "Wait, but…", tone = "ink" }: { ids: string[]; title?: string; tone?: "ink" | "paper" }) {
  const nodes = ids.map((id) => whyById[id]).filter(Boolean);
  if (!nodes.length) return null;
  return (
    <div>
      <div className={`label mb-2 ${tone === "paper" ? "text-paper/70" : "text-ink/60"}`}>{title}</div>
      <div className="flex flex-wrap gap-2">
        {nodes.map((n, i) => (
          <Link
            key={n.id}
            to={`/why?q=${n.id}`}
            data-cursor="why?"
            style={{ rotate: `${(i % 3) - 1}deg` }}
            className={`group inline-flex items-center gap-2 border-2 px-3 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 ${
              tone === "paper"
                ? "border-paper text-paper hover:bg-paper hover:text-ink"
                : "border-ink bg-paper text-ink hover:bg-ink hover:text-paper"
            }`}
          >
            <span className="font-display text-base leading-none text-coral group-hover:text-acid">?</span>
            {n.q}
          </Link>
        ))}
      </div>
    </div>
  );
}
