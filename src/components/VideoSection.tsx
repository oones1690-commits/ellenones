import { Heart, Play, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const videos = [
  {
    title: "leswi niti twisaku swona hi wen",
    url: "https://www.youtube.com/embed/QWyFGqUrJQE",
    description: "A heartfelt moment captured",
  },
  {
    title: "xi suprisin nyana xa romentic🥹",
    url: "https://www.youtube.com/embed/lp-EO5I60KA?autoplay=1&rel=0",
    description: "A romantic surprise just for you",
  },
];

const VideoCard = ({ video, index, onPlay }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-gold-warm/20 backdrop-blur-sm cursor-pointer"
    >
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-rose-900/30 to-slate-950/60 z-10" />

      {/* Ambient Glow Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-gold-warm/0 via-rose-400/0 to-gold-warm/0 z-5"
        animate={{ opacity: isHovered ? 0.3 : 0.1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Play State */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center z-20 cursor-pointer"
        onClick={() => onPlay(index)}
      >
        {/* Background Decorative Elements */}
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: isHovered ? 0.5 : 0.2 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute top-8 right-8 w-32 h-32 rounded-full bg-gold-warm/10 blur-3xl" />
          <div className="absolute bottom-8 left-8 w-40 h-40 rounded-full bg-rose-400/5 blur-3xl" />
        </motion.div>

        {/* Play Button */}
        <motion.div
          className="relative z-30"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.3 }}
        >
          {/* Outer Pulse Ring */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-warm to-rose-400"
            animate={{ scale: [1, 1.3, 1], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ width: 88, height: 88 }}
          />

          {/* Main Button Circle */}
          <motion.div
            className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center shadow-2xl"
            whileHover={{ boxShadow: "0 0 40px rgba(244, 63, 94, 0.6)" }}
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Play className="w-8 h-8 text-white fill-white" />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Video Title */}
        <motion.div
          className="mt-8 text-center z-30"
          animate={{ y: isHovered ? -8 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-white font-semibold text-lg sm:text-xl tracking-wide mb-2 drop-shadow-lg">
            {video.title}
          </p>
          <p className="text-white/60 font-light text-sm sm:text-base">
            {video.description}
          </p>
        </motion.div>

        {/* Hover Indicator */}
        <motion.div
          className="absolute bottom-6 z-30"
          animate={{ opacity: isHovered ? 1 : 0.5, y: isHovered ? 0 : 4 }}
          transition={{ duration: 0.3 }}
        >
          <Sparkles className="w-5 h-5 text-gold-warm" />
        </motion.div>
      </motion.div>

      {/* Glowing Border */}
      <motion.div
        className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold-warm/20 via-transparent to-rose-400/20 pointer-events-none"
        animate={{ opacity: isHovered ? 1 : 0.5 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

const VideoModal = ({ video, isOpen, onClose, onVolumeToggle, isMuted }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            onClick={onClose}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.2 }}
              onClick={onClose}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors duration-200 border border-white/20"
              aria-label="Close video"
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Video Container */}
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.1, type: "spring" }}
              className="w-full max-w-5xl relative rounded-3xl overflow-hidden shadow-2xl border border-gold-warm/20 bg-black"
            >
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 sm:p-6 bg-gradient-to-b from-black/80 to-transparent"
              >
                <motion.h3
                  className="text-white font-semibold text-lg sm:text-xl hidden sm:block max-w-xs"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  ♥ {video.title}
                </motion.h3>

                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onVolumeToggle}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200 backdrop-blur-sm border border-white/20"
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </motion.button>
              </motion.div>

              {/* Video Container */}
              <div className="relative w-full bg-black" style={{ aspectRatio: "16 / 9" }}>
                <iframe
                  src={video.url}
                  title={video.title}
                  className="w-full h-full"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                  style={{ border: "none" }}
                />
              </div>

              {/* Glowing Border Effect */}
              <motion.div
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold-warm/20 via-transparent to-rose-400/20 pointer-events-none"
              />
            </motion.div>

            {/* Keyboard Hint */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.4 }}
              className="absolute bottom-4 sm:bottom-6 text-white/40 text-xs font-light tracking-widest uppercase"
            >
              ESC to close
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const VideoSection = () => {
  const [playingIndex, setPlayingIndex] = useState(null);
  const [isMuted, setIsMuted] = useState(false);

  const handlePlayVideo = useCallback((index) => {
    setPlayingIndex(index);
    setIsMuted(false);
  }, []);

  const handleCloseVideo = useCallback(() => {
    setPlayingIndex(null);
  }, []);

  const handleVolumeToggle = useCallback((e) => {
    e.stopPropagation();
    setIsMuted((prev) => !prev);
  }, []);

  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-rose-500/10 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gold-warm/5 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, -40, 0] }}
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
          {/* Tagline */}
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
            Press play for magic ✨
          </motion.span>

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-cursive text-5xl sm:text-6xl md:text-7xl text-white mt-4 mb-6 leading-tight"
          >
            Special Videos for You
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

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {videos.map((video, index) => (
            <VideoCard
              key={index}
              video={video}
              index={index}
              onPlay={handlePlayVideo}
            />
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {playingIndex !== null && (
        <VideoModal
          video={videos[playingIndex]}
          isOpen={playingIndex !== null}
          onClose={handleCloseVideo}
          onVolumeToggle={handleVolumeToggle}
          isMuted={isMuted}
        />
      )}
    </section>
  );
};

export default VideoSection;