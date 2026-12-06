import { motion } from "framer-motion";

/**
 * Route transition: when a page mounts, three coloured slabs cover it and then
 * peel away upward, carrying the exhibit's name. Keyed by route in App.
 */
export function Curtain({ title, colors }: { title: string; colors: string[] }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[70] flex">
      {colors.map((c, i) => (
        <motion.div
          key={i}
          className="relative h-full flex-1 overflow-hidden"
          style={{ background: c }}
          initial={{ y: "0%" }}
          animate={{ y: "-101%" }}
          transition={{ duration: 0.7, delay: 0.25 + i * 0.08, ease: [0.76, 0, 0.24, 1] }}
        />
      ))}
      <motion.div
        className="display absolute inset-0 flex items-center justify-center px-4 text-center text-[13vw] text-ink sm:text-[10vw]"
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 0, y: -40 }}
        transition={{ delay: 0.3, duration: 0.3 }}
      >
        {title}
      </motion.div>
    </div>
  );
}
