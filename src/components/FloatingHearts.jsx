import { motion } from "framer-motion";

function Heart({ style }) {
  return (
    <motion.div
      className="pointer-events-none absolute select-none text-pink-400/25"
      style={style}
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: -220, opacity: [0, 1, 0] }}
      transition={{
        duration: 8 + Math.random() * 5,
        repeat: Infinity,
        delay: Math.random() * 3,
        ease: "easeInOut",
      }}
    >
      ♥
    </motion.div>
  );
}

export default function FloatingHearts() {
  const hearts = new Array(14).fill(0).map((_, i) => {
    const left = Math.floor(Math.random() * 100);
    const size = 12 + Math.floor(Math.random() * 18);
    const top = 90 + Math.floor(Math.random() * 30);

    return (
      <Heart
        key={i}
        style={{
          left: `${left}%`,
          top: `${top}%`,
          fontSize: `${size}px`,
        }}
      />
    );
  });

  return (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    {hearts}
  </div>
);
}
