import { Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const messages = [
  { text: "You are the best thing that ever happened to me.", emoji: "💕" },
  { text: "With you, every day feels like Valentine's Day.", emoji: "🌹" },
  { text: "Your smile is my favorite view in the whole world.", emoji: "😊" },
  { text: "I fall in love with you more every single day, Ellen.", emoji: "💖" },
  { text: "You make my heart skip a beat, always and forever.", emoji: "💓" },
  { text: "Being with you is my greatest adventure.", emoji: "✨" },
  { text: "You are my today and all of my tomorrows.", emoji: "🥰" },
  { text: "Every love song finally makes sense because of you.", emoji: "🎵" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
    },
  }),
};

const hoverVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.05,
    y: -12,
    transition: { duration: 0.3 },
  },
};

const LoveMessages = () => {
  return (
    <section
      id="messages"
      className="relative py-32 px-4 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden"
    >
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
          className="text-center mb-20"
        >
          <motion.div
            className="inline-block mb-6"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-6 h-6 text-gold-warm" />
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-dancing text-lg sm:text-xl text-gold-warm tracking-wider uppercase"
          >
            Words from my heart
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-cursive text-5xl sm:text-6xl md:text-7xl text-white mt-4 mb-6 leading-tight"
          >
            My Messages to You, Ellen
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

        {/* Messages Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              whileHover={{ scale: 1.05, y: -12 }}
              viewport={{ once: true, amount: 0.2 }}
              className="group relative p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-slate-800/60 to-slate-900/60 border border-gold-warm/20 backdrop-blur-sm shadow-xl cursor-pointer transition-all duration-300"
            >
              {/* Background Gradient on Hover */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-rose-500/10 to-gold-warm/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={false}
              />

              {/* Emoji Indicator */}
              <motion.div
                className="absolute -top-4 -right-4 text-3xl"
                animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
              >
                {msg.emoji}
              </motion.div>

              {/* Sparkle Corner */}
              <motion.div
                className="absolute top-4 left-4 opacity-40 group-hover:opacity-100 transition-opacity"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4 text-gold-warm" />
              </motion.div>

              {/* Message Content */}
              <motion.div
                className="relative z-10"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 + 0.5 }}
              >
                <p className="font-body text-white/90 text-base leading-relaxed mb-6">
                  "{msg.text}"
                </p>

                {/* Divider */}
                <motion.div
                  className="flex items-center gap-3 pt-4 border-t border-gold-warm/20"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-8 h-[1px] bg-gradient-to-r from-gold-warm/60 to-transparent" />
                  <span className="text-xs text-gold-warm font-dancing uppercase tracking-wider">
                    With Love
                  </span>
                </motion.div>
              </motion.div>

              {/* Glowing Border */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold-warm/10 via-transparent to-rose-400/10 pointer-events-none"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LoveMessages;