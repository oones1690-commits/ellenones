import { useEffect, useState, useMemo } from "react";
import { Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const getNextValentinesDay = () => {
  const now = new Date();
  let year = now.getFullYear();
  const valentines = new Date(year, 1, 14); // February 14
  if (now > valentines) year += 1;
  return new Date(year, 1, 14);
};

interface TimeUnit {
  label: string;
  value: number;
  emoji: string;
}

const CountdownSection = () => {
  const [timeLeft, setTimeLeft] = useState<TimeUnit[]>([
    { label: "Days", value: 0, emoji: "📅" },
    { label: "Hours", value: 0, emoji: "⏰" },
    { label: "Minutes", value: 0, emoji: "⏳" },
    { label: "Seconds", value: 0, emoji: "💗" },
  ]);

  const target = useMemo(() => getNextValentinesDay(), []);

  useEffect(() => {
    const update = () => {
      const diff = target.getTime() - new Date().getTime();

      if (diff <= 0) {
        setTimeLeft([
          { label: "Days", value: 0, emoji: "📅" },
          { label: "Hours", value: 0, emoji: "⏰" },
          { label: "Minutes", value: 0, emoji: "⏳" },
          { label: "Seconds", value: 0, emoji: "💗" },
        ]);
        return;
      }

      setTimeLeft([
        { label: "Days", value: Math.floor(diff / (1000 * 60 * 60 * 24)), emoji: "📅" },
        { label: "Hours", value: Math.floor((diff / (1000 * 60 * 60)) % 24), emoji: "⏰" },
        { label: "Minutes", value: Math.floor((diff / (1000 * 60)) % 60), emoji: "⏳" },
        { label: "Seconds", value: Math.floor((diff / 1000) % 60), emoji: "💗" },
      ]);
    };

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, [target]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, rotateY: -20 },
    show: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: { duration: 0.6, type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-rose-500/10 blur-3xl"
          animate={{ x: [0, 50, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gold-warm/5 blur-3xl"
          animate={{ x: [0, -50, 0], y: [0, -50, 0] }}
          transition={{ duration: 25, repeat: Infinity, delay: 1 }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <motion.div
            className="inline-block mb-6"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-6 h-6 text-gold-warm" />
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-dancing text-lg sm:text-xl text-gold-warm tracking-wider uppercase"
          >
            The countdown is on
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-cursive text-5xl sm:text-6xl md:text-7xl text-white mt-4 mb-6 leading-tight"
          >
            Until Our Next Valentine's 💝
          </motion.h2>

          {/* Decorative Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-gold-warm to-transparent rounded-full"
          />
        </motion.div>

        {/* Countdown Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-16"
        >
          {timeLeft.map((unit, i) => (
            <motion.div
              key={unit.label}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-gold-warm/20 backdrop-blur-sm shadow-xl group"
            >
              {/* Emoji with animation */}
              <motion.div
                className="text-3xl sm:text-4xl mb-4 group-hover:scale-110 transition-transform"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              >
                {unit.emoji}
              </motion.div>

              {/* Counter Number with Animation */}
              <motion.div
                key={`${unit.label}-${unit.value}`}
                initial={{ scale: 1.2, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-warm to-rose-400 mb-3"
              >
                {String(unit.value).padStart(2, "0")}
              </motion.div>

              {/* Label */}
              <p className="text-xs sm:text-sm text-white/70 font-dancing uppercase tracking-widest">
                {unit.label}
              </p>

              {/* Glowing Border */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold-warm/10 via-transparent to-rose-400/10 pointer-events-none"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Inspirational Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="relative max-w-2xl mx-auto text-center"
        >
          {/* Decorative Sparkles */}
          <motion.div
            className="absolute -top-3 -left-6 text-gold-warm"
            animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="w-5 h-5" />
          </motion.div>

          {/* Quote Card */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-gold-warm/20 backdrop-blur-sm">
            <p className="font-body text-lg sm:text-xl text-white/90 italic mb-4">
              "The best thing to hold onto in life is each other."
            </p>
            <p className="text-sm sm:text-base text-gold-warm font-dancing tracking-wider">
              — Audrey Hepburn
            </p>
          </div>

          {/* Decorative Sparkles */}
          <motion.div
            className="absolute -bottom-3 -right-6 text-gold-warm"
            animate={{ scale: [1, 1.3, 1], rotate: [0, -180, -360] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          >
            <Sparkles className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CountdownSection;