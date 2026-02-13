import heroBg from "@/assets/hero-bg.jpg";
import loveVideo from "@/assets/ssstik.io_1770994761188.mp4";
import { Heart, Sparkles, X, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, useRef } from "react";

// Love Particle Component
const LoveParticle = ({ id, x, y }) => {
  const randomDuration = 2 + Math.random() * 1.5;
  const randomX = (Math.random() - 0.5) * 200;
  const randomY = -200 - Math.random() * 100;
  const randomRotate = Math.random() * 360;
  const randomScale = 0.3 + Math.random() * 0.7;

  return (
    <motion.div
      key={id}
      initial={{ x, y, opacity: 1, scale: randomScale, rotate: 0 }}
      animate={{
        x: x + randomX,
        y: y + randomY,
        opacity: 0,
        rotate: randomRotate,
      }}
      transition={{
        duration: randomDuration,
        ease: "easeOut",
      }}
      className="fixed pointer-events-none"
    >
      <Heart className="w-6 h-6 text-rose-400 fill-rose-400 drop-shadow-lg" />
    </motion.div>
  );
};

// Floating Hearts Background Component
const FloatingHearts = () => {
  const hearts = Array.from({ length: 5 });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-gold-warm/20"
          initial={{
            x: Math.random() * 100 + "%",
            y: "100%",
            opacity: 0,
          }}
          animate={{
            y: "-10%",
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            delay: i * 1.2,
            ease: "easeIn",
          }}
        >
          <Heart className="w-8 h-8 fill-current" />
        </motion.div>
      ))}
    </div>
  );
};

const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [particles, setParticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const particleIdRef = useRef(0);
  const videoRef = useRef(null);

  // Generate love particles on button click
  const createParticles = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const newParticles = Array.from({ length: 12 }).map(() => ({
      id: particleIdRef.current++,
      x,
      y,
    }));

    setParticles((prev) => [...prev, ...newParticles]);

    // Clean up old particles
    setTimeout(() => {
      setParticles((prev) =>
        prev.filter((p) => particleIdRef.current - p.id < 50)
      );
    }, 3000);
  }, []);

  const scrollToMessages = useCallback(() => {
    const messagesEl = document.getElementById("messages");
    if (messagesEl) {
      messagesEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleOpenHeart = useCallback((e) => {
    createParticles(e);
    setIsLoading(true);

    // Simulate video loading
    setTimeout(() => {
      setIsVideoOpen(true);
      setIsLoading(false);
    }, 300);
  }, [createParticles]);

  const handleCloseVideo = useCallback(() => {
    setIsVideoOpen(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, []);

  const toggleMute = useCallback((e) => {
    e.stopPropagation();
    setIsMuted((prev) => !prev);
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
  }, [isMuted]);

  // Prevent scroll when video is open
  useEffect(() => {
    if (isVideoOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isVideoOpen]);

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-950 to-slate-900">
        {/* Background Image with overlay */}
        <div className="absolute inset-0 opacity-40">
          <img
            src={heroBg}
            alt="Romantic couple silhouette"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/60 to-slate-950/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-rose-900/10 via-transparent to-rose-900/10" />

        {/* Floating hearts background */}
        <FloatingHearts />

        {/* Animated Sparkle Accents */}
        <motion.div
          className="absolute top-20 left-10 text-gold-warm text-3xl"
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.8, 1.3, 0.8],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          ✦
        </motion.div>
        <motion.div
          className="absolute top-32 right-16 text-gold-light text-2xl"
          animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.5, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
        >
          ✦
        </motion.div>
        <motion.div
          className="absolute bottom-40 left-20 text-gold-warm text-2xl"
          animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.9, 1.4, 0.9] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: 1 }}
        >
          ✦
        </motion.div>
        <motion.div
          className="absolute bottom-32 right-24 text-gold-light text-lg"
          animate={{ opacity: [0.3, 1, 0.3], rotate: [0, 360] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
        >
          ✦
        </motion.div>

        {/* Main Content */}
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          {/* Subtitle with Icon */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-6 flex items-center justify-center gap-3"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-6 h-6 text-gold-warm" />
            </motion.div>
            <span className="font-dancing text-xl sm:text-2xl text-gold-warm tracking-wider uppercase letter-spacing">
              A Message of Love
            </span>
            <motion.div
              animate={{ rotate: [0, -360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-6 h-6 text-gold-warm" />
            </motion.div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 60 }}
            className="font-cursive text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white mb-4 drop-shadow-2xl leading-tight"
          >
            Happy Valentine's Day
          </motion.h1>

          {/* Recipient Name */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-cursive text-3xl sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-gold-warm to-gold-light mb-6 drop-shadow-lg"
          >
            Ellen Ngobeni Baloyi
          </motion.p>

          {/* Decorative Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7, type: "spring" }}
            className="h-1 w-40 mx-auto bg-gradient-to-r from-transparent via-gold-warm to-transparent mb-8 rounded-full"
          />

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="font-light text-lg sm:text-xl md:text-2xl text-white/90 mb-12 italic tracking-wide"
          >
            Every moment with you is my favorite ✨
          </motion.p>

          {/* CTA Button with Enhanced Styling */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.06, translateY: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleOpenHeart}
              disabled={isLoading}
              className="group relative inline-flex items-center gap-3 px-12 py-5 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-pink-600 text-white font-semibold text-lg transition-all duration-300 border border-rose-300/30 shadow-2xl hover:shadow-rose-500/50 disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {/* Animated Background Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-pink-600 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />

              {/* Content */}
              <motion.div
                animate={{ scale: isLoading ? [1, 1.2, 1] : 1 }}
                transition={{ duration: 0.6, repeat: isLoading ? Infinity : 0 }}
              >
                <Heart className="w-6 h-6 relative z-10 group-hover:animate-pulse" />
              </motion.div>
              <span className="relative z-10 font-serif-display tracking-wider">
                {isLoading ? "Opening..." : "Open My Heart"}
              </span>
              <motion.div
                animate={{ scale: isLoading ? [1, 1.2, 1] : 1 }}
                transition={{ duration: 0.6, repeat: isLoading ? Infinity : 0 }}
              >
                <Heart className="w-6 h-6 relative z-10 group-hover:animate-pulse" />
              </motion.div>
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="mt-20"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="text-white/40 text-sm font-light tracking-widest uppercase"
            >
              ↓ Scroll to explore ↓
            </motion.div>
          </motion.div>
        </div>

        {/* Particle Container */}
        {particles.map((particle) => (
          <LoveParticle key={particle.id} {...particle} />
        ))}
      </section>

      {/* Professional Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <>
            {/* Enhanced Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseVideo}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-40"
              aria-hidden="true"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.75, y: 50 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            >
              <motion.div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-gold-warm/20"
              >
                {/* Header Bar */}
                <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 sm:p-6 bg-gradient-to-b from-black/80 to-transparent">
                  <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-white font-semibold text-lg hidden sm:block"
                  >
                    ♥ Your Special Message
                  </motion.h2>

                  <div className="flex items-center gap-3 ml-auto">
                    {/* Mute Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={toggleMute}
                      className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200 backdrop-blur-sm"
                      aria-label={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? (
                        <VolumeX className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </motion.button>

                    {/* Close Button */}
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCloseVideo}
                      className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200 backdrop-blur-sm"
                      aria-label="Close video"
                    >
                      <X className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>

                {/* Video Container */}
                <div
                  className="relative w-full bg-black overflow-hidden"
                  style={{ aspectRatio: "16 / 9" }}
                >
                  <video
                    ref={videoRef}
                    autoPlay
                    controls
                    muted={isMuted}
                    controlsList="nodownload"
                    className="w-full h-full object-contain"
                    onEnded={handleCloseVideo}
                  >
                    <source src={loveVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>

                  {/* Loading State */}
                  {isLoading && (
                    <motion.div className="absolute inset-0 flex items-center justify-center bg-black/50">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      >
                        <Heart className="w-12 h-12 text-rose-400" />
                      </motion.div>
                    </motion.div>
                  )}
                </div>

                {/* Glowing Border Effect */}
                <motion.div
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold-warm/20 via-transparent to-gold-warm/20 pointer-events-none"
                />
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default HeroSection;