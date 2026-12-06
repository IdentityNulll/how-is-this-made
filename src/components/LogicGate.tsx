import { motion } from "framer-motion";
import { useState } from "react";

type Gate = "AND" | "OR" | "XOR" | "NAND";
const fn: Record<Gate, (a: boolean, b: boolean) => boolean> = {
  AND: (a, b) => a && b,
  OR: (a, b) => a || b,
  XOR: (a, b) => a !== b,
  NAND: (a, b) => !(a && b),
};
const gatePath: Record<Gate, string> = {
  AND: "M0 0 H40 A40 40 0 0 1 40 80 H0 Z",
  NAND: "M0 0 H40 A40 40 0 0 1 40 80 H0 Z",
  OR: "M-6 0 Q30 0 80 40 Q30 80 -6 80 Q14 40 -6 0 Z",
  XOR: "M-6 0 Q30 0 80 40 Q30 80 -6 80 Q14 40 -6 0 Z",
};

/** A tiny, honest logic gate: flip the inputs, watch the output and the truth table. */
export function LogicGate() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  const [g, setG] = useState<Gate>("AND");
  const out = fn[g](a, b);
  const hot = "#F3D84B";
  const cold = "#3a3a3a";

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
      <div className="relative">
        <svg viewBox="0 0 520 260" className="w-full" role="img" aria-label={`${g} gate: A=${+a}, B=${+b}, output=${+out}`}>
          {/* wires */}
          <motion.path d="M90 80 H210" strokeWidth="8" fill="none" animate={{ stroke: a ? hot : cold }} />
          <motion.path d="M90 180 H210" strokeWidth="8" fill="none" animate={{ stroke: b ? hot : cold }} />
          <motion.path d="M330 130 H420" strokeWidth="8" fill="none" animate={{ stroke: out ? hot : cold }} />
          {/* current dots */}
          {a && <Flow d="M90 80 H210" />}
          {b && <Flow d="M90 180 H210" />}
          {out && <Flow d="M330 130 H420" />}
          {/* gate body */}
          <g transform="translate(210 90)">
            {g === "XOR" && <path d="M-18 0 Q2 40 -18 80" stroke="#F5F0E7" strokeWidth="5" fill="none" />}
            <path d={gatePath[g]} fill="#6748D7" stroke="#F5F0E7" strokeWidth="5" strokeLinejoin="round" />
            {g === "NAND" && <circle cx="88" cy="40" r="8" fill="#171717" stroke="#F5F0E7" strokeWidth="4" />}
            <text x="30" y="47" textAnchor="middle" fontFamily="Anton" fontSize="22" fill="#F5F0E7">
              {g}
            </text>
          </g>
          {/* switches */}
          <Switch x={20} y={56} on={a} label="A" onClick={() => setA((v) => !v)} />
          <Switch x={20} y={156} on={b} label="B" onClick={() => setB((v) => !v)} />
          {/* lamp */}
          <g transform="translate(460 130)">
            <motion.circle r="36" animate={{ fill: out ? "#F3D84B" : "#2a2a2a", filter: out ? "drop-shadow(0 0 18px #F3D84B)" : "none" }} stroke="#F5F0E7" strokeWidth="5" />
            <text y="10" textAnchor="middle" fontFamily="Anton" fontSize="30" fill={out ? "#171717" : "#F5F0E7"}>
              {+out}
            </text>
          </g>
        </svg>
        <div className="label mt-2 text-paper/50">↑ click A and B · pick a gate →</div>
      </div>

      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(fn) as Gate[]).map((k) => (
            <button
              key={k}
              onClick={() => setG(k)}
              className={`border-2 px-3 py-1.5 font-mono text-sm font-bold transition ${g === k ? "border-acid bg-acid text-ink" : "border-paper/40 text-paper hover:border-paper"}`}
            >
              {k}
            </button>
          ))}
        </div>
        <table className="w-full max-w-xs border-collapse font-mono text-sm text-paper">
          <thead>
            <tr className="text-paper/50">
              <th className="border-b border-paper/30 py-1 text-left font-normal">A</th>
              <th className="border-b border-paper/30 py-1 text-left font-normal">B</th>
              <th className="border-b border-paper/30 py-1 text-left font-normal">{g}</th>
            </tr>
          </thead>
          <tbody>
            {[
              [false, false],
              [false, true],
              [true, false],
              [true, true],
            ].map(([x, y]) => {
              const cur = x === a && y === b;
              return (
                <tr key={`${x}${y}`} className={cur ? "bg-acid text-ink" : ""}>
                  <td className="px-1 py-1">{+x}</td>
                  <td className="px-1 py-1">{+y}</td>
                  <td className="px-1 py-1 font-bold">{+fn[g](x, y)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="max-w-sm text-sm leading-relaxed text-paper/75">
          Inside a chip, a gate is a handful of transistors. Combine gates and you can add numbers, remember bits and decode instructions. Modern processors
          contain billions of transistors, switching billions of times per second.
        </p>
      </div>
    </div>
  );
}

function Switch({ x, y, on, label, onClick }: { x: number; y: number; on: boolean; label: string; onClick: () => void }) {
  return (
    <g transform={`translate(${x} ${y})`} onClick={onClick} style={{ cursor: "pointer" }} data-cursor="flip" role="button" aria-label={`Toggle input ${label}`} aria-pressed={on}>
      <rect width="70" height="48" rx="24" fill={on ? "#FF4D36" : "#2a2a2a"} stroke="#F5F0E7" strokeWidth="4" />
      <motion.circle cy="24" r="16" fill="#F5F0E7" animate={{ cx: on ? 46 : 24 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
      <text x="-2" y="-8" fontFamily="JetBrains Mono" fontWeight="800" fontSize="14" fill="#F5F0E7">
        {label} = {+on}
      </text>
    </g>
  );
}

function Flow({ d }: { d: string }) {
  return (
    <path d={d} stroke="#171717" strokeWidth="3" strokeDasharray="2 14" fill="none" strokeLinecap="round">
      <animate attributeName="stroke-dashoffset" from="32" to="0" dur="0.6s" repeatCount="indefinite" />
    </path>
  );
}
