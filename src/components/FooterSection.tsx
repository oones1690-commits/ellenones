import { Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const FooterSection = () => {
  const heartVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.4,
      },
    }),
  };

  const beatVariants = {
    animate: {
      scale: [1, 1.3, 1],
      rotate: [0, 10, -10, 0],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <footer className="relative py-24 px-4 bg-gradient-to-b from-slate-900 via-rose-900/20 to-slate-950 overflow-hidden border-t border-gold-warm/10">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-rose-500/10 blur-3xl"
          animate={{ x: [0, 60, 0], y: [0, 60, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gold-warm/5 blur-3xl"
          animate={{ x: [0, -60, 0], y: [0, -60, 0] }}
          transition={{ duration: 30, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Sparkle Decorations - Top */}
        <motion.div
          className="absolute -top-20 left-[10%] text-gold-warm text-lg"
          animate={{ opacity: [0.2, 1, 0.2], rotate: [0, 360], scale: [0.8, 1.3, 0.8] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          ✦
        </motion.div>
        <motion.div
          className="absolute -top-16 right-[12%] text-gold-light text-sm"
          animate={{ opacity: [0.3, 1, 0.3], rotate: [360, 0], scale: [1, 1.4, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 1, ease: "easeInOut" }}
        >
          ✦
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-10"
        >
          {/* Made with Love */}
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-cursive text-5xl sm:text-6xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-gold-warm via-rose-400 to-gold-light mb-4 leading-tight"
          >
            Made with Love
          </motion.p>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-dancing text-2xl sm:text-3xl text-gold-warm tracking-wider mb-10"
          >
            For Ellen Ngobeni Baloyi 💝
          </motion.p>
        </motion.div>

        {/* Animated Hearts Row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex items-center justify-center gap-4 sm:gap-6 mb-12"
        >
          {[0, 0.2, 0.4, 0.6, 0.8].map((delay, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={heartVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              animate={i === 2 ? "animate" : undefined}
              className={`relative ${
                i === 2 ? "order-2" : i < 2 ? "order-1" : "order-3"
              }`}
            >
              <motion.div
                animate={{ scale: [1, 1.25, 1], rotate: [0, 10, -10, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: delay * 0.3,
                  ease: "easeInOut",
                }}
              >
                <Heart
                  className={`${
                    i === 2 ? "w-10 h-10" : i === 1 || i === 3 ? "w-7 h-7" : "w-5 h-5"
                  } text-rose-400 fill-current drop-shadow-lg`}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="space-y-4"
        >
          {/* Date Info */}
          <motion.div
            className="flex items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <Sparkles className="w-4 h-4 text-gold-warm" />
            <p className="text-base sm:text-lg text-white font-light">
              Happy Valentine's Day 2026
            </p>
            <Sparkles className="w-4 h-4 text-gold-warm" />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-sm sm:text-base text-white/70 font-dancing tracking-wide"
          >
            Every love story is beautiful, but ours is my favorite ✨
          </motion.p>
        </motion.div>

        {/* Sparkle Decorations - Bottom */}
        <motion.div
          className="absolute -bottom-16 left-[15%] text-gold-warm text-sm"
          animate={{ opacity: [0.3, 1, 0.3], rotate: [0, -360], scale: [1, 1.3, 1] }}
          transition={{ duration: 4, repeat: Infinity, delay: 2, ease: "easeInOut" }}
        >
          ✦
        </motion.div>
        <motion.div
          className="absolute -bottom-20 right-[10%] text-gold-light text-lg"
          animate={{ opacity: [0.2, 1, 0.2], rotate: [360, 0], scale: [0.8, 1.4, 0.8] }}
          transition={{ duration: 5, repeat: Infinity, delay: 3, ease: "easeInOut" }}
        >
          ✦
        </motion.div>

        {/* Divider Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-warm/30 to-transparent"
        />
      </div>
    </footer>
  );
};

export default FooterSection;