import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Heart } from "lucide-react";

export default function PasswordGate({ onUnlock }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const correct = "olajumoke";

  function handleSubmit(e) {
    e.preventDefault();

    if (value.trim().toLowerCase() === correct) {
      setError("");
      onUnlock();
    } else {
      setError("Wrong password 😭 try again baby");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md"
    >
      <div className="rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-2 justify-center">
          <Lock className="text-pink-400" />
          <h1 className="text-xl font-bold">Private Valentine 💗</h1>
        </div>

        <p className="mt-3 text-center text-white/70 text-sm">
          This page is only for{" "}
          <span className="text-pink-400 font-semibold">Jummy</span> 😌
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter password..."
            className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 outline-none focus:border-pink-400 transition"
          />

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            className="w-full px-4 py-3 rounded-2xl bg-pink-500 text-black font-semibold hover:scale-[1.01] transition"
          >
            Unlock 💗
          </button>
        </form>

        <p className="mt-6 text-center text-white/60 text-xs">
          Hint: her full name 😌
        </p>

        <div className="mt-6 flex justify-center">
          <Heart className="text-pink-400 animate-pulse" />
        </div>
      </div>
    </motion.div>
  );
}
