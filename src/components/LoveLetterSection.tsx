import { useState, useCallback } from "react";
import { Heart, Mail, MailOpen, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LoveLetterSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleLetter = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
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

      <div className="max-w-4xl mx-auto relative z-10">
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
            From the depths of my heart
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-cursive text-5xl sm:text-6xl md:text-7xl text-white mt-4 mb-6 leading-tight"
          >
            A Love Letter for Ellen 💌
          </motion.h2>

          {/* Decorative Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-gold-warm to-transparent rounded-full mb-8"
          />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/70 text-lg italic"
          >
            Click the envelope to read what's inside...
          </motion.p>
        </motion.div>

        {/* Envelope Container */}
        <div className="flex justify-center">
          <div className="relative max-w-2xl w-full">
            {/* Envelope Button */}
            <motion.button
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              whileHover={{ scale: 1.08, y: -8 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleLetter}
              className="mx-auto relative w-full max-w-xs h-32 rounded-3xl bg-gradient-to-br from-rose-600 to-rose-700 flex items-center justify-center group shadow-2xl border border-gold-warm/20 cursor-pointer"
            >
              {/* Envelope Flap */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-b from-rose-600 to-rose-700 flex items-center justify-center"
                animate={{ rotateX: isOpen ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring" }}
                style={{ perspective: "1200px" }}
              >
                {isOpen ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <MailOpen className="w-16 h-16 text-white drop-shadow-lg" />
                  </motion.div>
                ) : (
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Mail className="w-16 h-16 text-white drop-shadow-lg" />
                  </motion.div>
                )}
              </motion.div>

              {/* Gift Indicator */}
              {!isOpen && (
                <motion.span
                  className="absolute -top-3 -right-3 text-3xl"
                  animate={{ scale: [1, 1.4, 1], rotate: [0, 20, -20, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  💝
                </motion.span>
              )}

              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold-warm/20 via-transparent to-rose-400/20"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.button>

            {/* Letter Content */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 60, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 40, scale: 0.9 }}
                  transition={{ duration: 0.6, type: "spring", damping: 25 }}
                  className="mt-12 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 text-left relative shadow-2xl border border-gold-warm/20 backdrop-blur-sm"
                >
                  {/* Close Button */}
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleLetter}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                    aria-label="Close letter"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>

                  {/* Decorative Sparkles */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Sparkles className="w-5 h-5 text-gold-warm absolute top-6 right-8 animate-pulse" />
                  </motion.div>

                  {/* Letter Content */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                  >
                    <motion.p
                      className="font-cursive text-3xl sm:text-4xl text-white mb-8"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      My Dearest Ellen,
                    </motion.p>

                    <motion.div
                      className="font-body text-white/85 space-y-6 leading-relaxed text-base sm:text-lg"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6, staggerChildren: 0.1 }}
                    >
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.65 }}
                      >
                        From the moment you walked into my life, everything changed. The colors became
                        brighter, the music became sweeter, and my heart found its home in yours.
                      </motion.p>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.75 }}
                      >
                        Every day with you is a gift I never want to take for granted. Your laugh is my
                        favorite melody, your eyes are my favorite stars, and your embrace is the safest
                        place I've ever known. 💕
                      </motion.p>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.85 }}
                      >
                        I promise to love you on the hard days, the easy days, the ordinary days, and
                        every day in between. You are my forever, my always, my everything.
                      </motion.p>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.95 }}
                      >
                        Thank you for choosing me, for loving me, and for making every single day feel like
                        the most beautiful day in the world, Ellen Ngobeni Baloyi. 🌹
                      </motion.p>
                    </motion.div>

                    {/* Signature */}
                    <motion.div
                      className="mt-10 pt-8 border-t border-gold-warm/20 text-right"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.1 }}
                    >
                      <motion.p
                        className="font-cursive text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-gold-warm to-rose-400 mb-4"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 }}
                      >
                        Forever & Always Yours,
                      </motion.p>

                      <motion.div
                        className="flex items-center justify-end gap-2 mb-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.3 }}
                      >
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <Heart className="w-6 h-6 text-rose-400 fill-current" />
                        </motion.div>
                        <span className="font-cursive text-2xl text-white">Nhlamulo Onismas</span>
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
                        >
                          <Heart className="w-6 h-6 text-rose-400 fill-current" />
                        </motion.div>
                      </motion.div>

                      <p className="text-sm text-gold-warm font-dancing tracking-wider">
                        Your One & Only ✨
                      </p>
                    </motion.div>
                  </motion.div>

                  {/* Glowing Border */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold-warm/10 via-transparent to-rose-400/10 pointer-events-none"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveLetterSection;