import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor: a dot that tracks exactly + a lagging ring that grows and
 * shows a label over interactive elements (data-cursor="label", links, buttons).
 * Disabled on touch / coarse pointers.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    let x = window.innerWidth / 2,
      y = window.innerHeight / 2,
      rx = x,
      ry = y,
      raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const el = (e.target as HTMLElement | null)?.closest?.("[data-cursor], a, button, [role=button], input, select") as HTMLElement | null;
      if (!el) setLabel(null);
      else setLabel(el.dataset.cursor ?? (el.tagName === "A" ? "go" : el.tagName === "INPUT" || el.tagName === "SELECT" ? "" : "tap"));
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const d = () => setDown(true);
    const u = () => setDown(false);
    const leave = () => {
      if (dot.current) dot.current.style.opacity = "0";
      if (ring.current) ring.current.style.opacity = "0";
    };
    const enter = () => {
      if (dot.current) dot.current.style.opacity = "1";
      if (ring.current) ring.current.style.opacity = "1";
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", d);
    window.addEventListener("pointerup", u);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", d);
      window.removeEventListener("pointerup", u);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;
  const active = label !== null;
  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference"
        style={{ willChange: "transform" }}
      >
        <div
          className="flex items-center justify-center rounded-full border-2 border-white transition-all duration-200 ease-out"
          style={{
            width: active ? 64 : 34,
            height: active ? 64 : 34,
            marginLeft: active ? -32 : -17,
            marginTop: active ? -32 : -17,
            background: active ? "white" : "transparent",
            scale: down ? 0.8 : 1,
          }}
        >
          {active && label && <span className="label text-[9px] font-bold tracking-widest text-black">{label}</span>}
        </div>
      </div>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference">
        <div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white" style={{ opacity: active ? 0 : 1 }} />
      </div>
    </>
  );
}
