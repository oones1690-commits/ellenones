import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";

interface FloatingItem {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  type: "heart" | "sparkle" | "star" | "kiss";
}

const symbols = {
  heart: "❤",
  sparkle: "✦",
  star: "⭐",
  kiss: "💋",
};

const FloatingHearts = () => {
  const items = useMemo<FloatingItem[]>(() => {
    const types: FloatingItem["type"][] = [
      "heart",
      "sparkle",
      "star",
      "kiss",
      "heart",
      "heart",
      "sparkle",
    ];
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 18 + 10,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.4 + 0.15,
      type: types[i % types.length],
    }));
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: "100vh", rotate: 0 },
    animate: (item: FloatingItem) => ({
      opacity: [item.opacity, item.opacity, 0],
      y: "-100vh",
      rotate: Math.random() * 360,
      transition: {
        duration: item.duration,
        delay: item.delay,
        repeat: Infinity,
        repeatType: "loop" as const,
      },
    }),
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {items.map((item) => (
        <motion.div
          key={item.id}
          custom={item}
          variants={itemVariants}
          initial="hidden"
          animate="animate"
          className={`absolute will-change-transform ${
            item.type === "sparkle"
              ? "text-gold-warm/80"
              : item.type === "star"
              ? "text-gold-light/70"
              : item.type === "kiss"
              ? "text-rose-400/70"
              : "text-rose-400/80"
          }`}
          style={{
            left: `${item.left}%`,
            fontSize: `${item.size}px`,
            filter: "drop-shadow(0 0 2px rgba(255, 255, 255, 0.3))",
          }}
        >
          {symbols[item.type]}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;