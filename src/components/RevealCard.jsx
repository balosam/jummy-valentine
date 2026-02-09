import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function RevealCard({ title, preview, revealed, text }) {
  const [open, setOpen] = useState(false);

  // allow old prop name (text) or new one (revealed)
  const finalRevealed = revealed ?? text;

  // if preview isn't passed, auto-generate a nice one
  const finalPreview =
    preview ??
    (typeof finalRevealed === "string"
      ? finalRevealed.slice(0, 45) + (finalRevealed.length > 45 ? "..." : "")
      : "Tap to open 💗");

  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      className="group relative w-full rounded-3xl border border-white/10 bg-white/5 p-6 text-left shadow-xl shadow-black/30 transition hover:bg-white/10 active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/60">{finalPreview}</p>
          <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
        </div>

        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex items-center gap-2 rounded-full bg-pink-500/15 px-3 py-1 text-xs font-medium text-pink-200"
        >
          Tap 😌 <ChevronDown className="h-4 w-4" />
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 8, height: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mt-4 overflow-hidden text-sm leading-relaxed text-white/85"
          >
            {finalRevealed}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-4 h-[1px] w-full bg-gradient-to-r from-transparent via-pink-400/40 to-transparent" />

      <motion.p
        animate={{ opacity: open ? 1 : 0.65 }}
        className="mt-3 text-xs text-white/55"
      >
        {open ? "Okay now you’re blushing 😭💗" : "Click to open your surprise"}
      </motion.p>
    </button>
  );
}
