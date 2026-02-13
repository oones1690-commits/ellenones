import { useState, useCallback, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Play, Volume2, VolumeX, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import gallery1 from "@/assets/IMG-20260110-WA0039.jpg";
import gallery2 from "@/assets/IMG-20260114-WA0010.jpg";
import gallery3 from "@/assets/IMG-20260117-WA0029.jpg";
import gallery4 from "@/assets/IMG-20260203-WA0032.jpg";
import gallery5 from "@/assets/IMG-20260204-WA0034.jpg";
import gallery6 from "@/assets/1770236879535.jpg";

import video1 from "@/assets/VID-20260117-WA0030.mp4";
import video2 from "@/assets/c658f7be7364c141b944ff23f8cd5232 (1).mp4";

const media = [
  { type: "image", src: gallery1, alt: "Beach walk at sunset" },
  { type: "image", src: gallery2, alt: "Holding hands with roses" },
  { type: "image", src: gallery3, alt: "Candlelit dinner" },
  { type: "image", src: gallery4, alt: "Dancing under lights" },
  { type: "image", src: gallery5, alt: "Beautiful roses" },
  { type: "image", src: gallery6, alt: "Embrace in flower field" },
  { type: "video", src: video1, alt: "Our Special Moment Video 1" },
  { type: "video", src: video2, alt: "Our Special Moment Video 2" },
];

const PhotoGallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (lightbox === null) return;

      switch (e.key) {
        case "ArrowLeft":
          e.preventDefault();
          navigate(-1);
          break;
        case "ArrowRight":
          e.preventDefault();
          navigate(1);
          break;
        case "Escape":
          e.preventDefault();
          setLightbox(null);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [lightbox]);

  // Prevent scroll when lightbox is open
  useEffect(() => {
    if (lightbox !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [lightbox]);

  const navigate = useCallback(
    (dir: number) => {
      if (lightbox === null) return;
      setIsLoading(true);
      setTimeout(() => {
        setLightbox((lightbox + dir + media.length) % media.length);
        setIsLoading(false);
      }, 200);
    },
    [lightbox]
  );

  const handleOpenLightbox = useCallback((index: number) => {
    setIsLoading(true);
    setTimeout(() => {
      setLightbox(index);
      setIsLoading(false);
    }, 150);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightbox(null);
    setIsVideoMuted(true);
  }, []);

  const toggleVideoMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVideoMuted((prev) => !prev);
  }, []);

  // Masonry grid layout with staggered animation
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-rose-500/10 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gold-warm/5 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, -30, 0] }}
          transition={{ duration: 25, repeat: Infinity, delay: 1 }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            className="inline-block mb-4"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <span className="text-4xl">✨</span>
          </motion.div>
          <h2 className="font-cursive text-5xl sm:text-6xl md:text-7xl text-white mb-4">
            Our Beautiful Moments
          </h2>
          <p className="text-lg sm:text-xl text-white/70 font-light max-w-2xl mx-auto">
            A collection of precious memories and cherished moments together
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max"
        >
          {media.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => handleOpenLightbox(i)}
              className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group shadow-xl border border-gold-warm/10 backdrop-blur-sm"
            >
              {/* Gradient Overlay Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800/40 to-slate-900/60 group-hover:opacity-0 transition-opacity duration-300 z-10" />

              {/* Media Content */}
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
              ) : (
                <>
                  <video
                    src={item.src}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                    muted
                    preload="metadata"
                  />
                  {/* Video Play Indicator */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors duration-300"
                    initial={false}
                    whileHover={{ scale: 1.1 }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Play className="w-12 h-12 text-white drop-shadow-lg fill-white" />
                    </motion.div>
                  </motion.div>
                </>
              )}

              {/* Hover Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-r from-gold-warm/20 via-transparent to-rose-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={false}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Advanced Lightbox Modal */}
      <AnimatePresence>
        {lightbox !== null && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseLightbox}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Lightbox Container */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              onClick={handleCloseLightbox}
            >
              {/* Close Button - Top Right */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.2 }}
                onClick={handleCloseLightbox}
                className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors duration-200 border border-white/20"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6" />
              </motion.button>

              {/* Navigation Buttons */}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: 0.2 }}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(-1);
                }}
                className="absolute left-4 sm:left-6 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors duration-200 border border-white/20 group"
                aria-label="Previous media"
              >
                <ChevronLeft className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: 0.2 }}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(1);
                }}
                className="absolute right-4 sm:right-6 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors duration-200 border border-white/20 group"
                aria-label="Next media"
              >
                <ChevronRight className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
              </motion.button>

              {/* Main Content Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl"
              >
                {/* Media Display */}
                <div className="relative rounded-3xl overflow-hidden bg-black shadow-2xl border border-gold-warm/20">
                  {media[lightbox].type === "image" ? (
                    <motion.div
                      key={`img-${lightbox}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={media[lightbox].src}
                        alt={media[lightbox].alt}
                        className="w-full max-h-[75vh] object-contain"
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`vid-${lightbox}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="relative"
                    >
                      <video
                        src={media[lightbox].src}
                        controls
                        autoPlay
                        muted={isVideoMuted}
                        controlsList="nodownload"
                        className="w-full max-h-[75vh] object-contain"
                      />
                    </motion.div>
                  )}

                  {/* Loading Spinner */}
                  {isLoading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      >
                        <div className="w-12 h-12 border-3 border-gold-warm/30 border-t-gold-warm rounded-full" />
                      </motion.div>
                    </motion.div>
                  )}

                  {/* Glowing Border */}
                  <motion.div
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-0 rounded-3xl bg-gradient-to-r from-gold-warm/20 via-transparent to-rose-400/20 pointer-events-none"
                  />
                </div>

                {/* Control Bar - Video Only */}
                {media[lightbox].type === "video" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center justify-between mt-6 px-4"
                  >
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={toggleVideoMute}
                      className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors duration-200 border border-white/20"
                      aria-label={isVideoMuted ? "Unmute" : "Mute"}
                    >
                      {isVideoMuted ? (
                        <VolumeX className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </motion.button>

                    <div className="flex items-center gap-2 text-white/60 text-sm font-light">
                      <span>
                        {lightbox + 1} / {media.length}
                      </span>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      disabled
                      className="p-2.5 rounded-full bg-white/5 text-white/30 cursor-not-allowed"
                      aria-label="Download"
                    >
                      <Download className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                )}

                {/* Media Counter - Images */}
                {media[lightbox].type === "image" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-center mt-6 text-white/60 text-sm font-light"
                  >
                    {lightbox + 1} / {media.length}
                  </motion.div>
                )}
              </motion.div>

              {/* Keyboard Hint */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-xs font-light tracking-widest uppercase hidden sm:block"
              >
                ← → to navigate • ESC to close
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoGallery;