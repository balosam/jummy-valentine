import React from "react";
import { motion } from "framer-motion";

export default function Section({ id, title, icon, children }) {
  return (
    <section id={id} className="max-w-5xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.55 }}
        className="mb-6"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-2xl bg-pink-500/15 border border-pink-500/20 text-pink-300">
            {icon}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold">{title}</h2>
        </div>
      </motion.div>

      {children}
    </section>
  );
}
