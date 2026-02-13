import { useEffect, useRef, useState, useCallback } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

interface BackgroundMusicProps {
  musicUrl: string; // Path to your background music file
  volume?: number; // 0-1, default 0.5
  loop?: boolean; // default true
}

/**
 * Global music state management
 * This allows components across the app to control music playback
 */
interface MusicState {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  activeVideos: number; // Count of playing videos
}

class MusicManager {
  private static instance: MusicManager;
  private audioElement: HTMLAudioElement | null = null;
  private state: MusicState = {
    isPlaying: false,
    isMuted: false,
    volume: 0.5,
    activeVideos: 0,
  };
  private listeners: Set<() => void> = new Set();

  private constructor() {}

  static getInstance(): MusicManager {
    if (!MusicManager.instance) {
      MusicManager.instance = new MusicManager();
    }
    return MusicManager.instance;
  }

  setAudioElement(audio: HTMLAudioElement | null) {
    this.audioElement = audio;
  }

  getState(): MusicState {
    return { ...this.state };
  }

  subscribe(callback: () => void): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notifyListeners() {
    this.listeners.forEach((callback) => callback());
  }

  play() {
    if (this.audioElement) {
      this.audioElement.play().catch((err) => {
        console.warn("Failed to play background music:", err);
      });
      this.state.isPlaying = true;
      this.notifyListeners();
    }
  }

  pause() {
    if (this.audioElement) {
      this.audioElement.pause();
      this.state.isPlaying = false;
      this.notifyListeners();
    }
  }

  setVolume(vol: number) {
    if (this.audioElement) {
      this.audioElement.volume = Math.max(0, Math.min(1, vol));
      this.state.volume = this.audioElement.volume;
      this.notifyListeners();
    }
  }

  toggleMute() {
    if (this.audioElement) {
      this.state.isMuted = !this.state.isMuted;
      this.audioElement.muted = this.state.isMuted;
      this.notifyListeners();
    }
  }

  incrementVideoCount() {
    this.state.activeVideos++;
    if (this.state.activeVideos > 0 && this.state.isPlaying) {
      this.pause();
    }
  }

  decrementVideoCount() {
    this.state.activeVideos = Math.max(0, this.state.activeVideos - 1);
    if (this.state.activeVideos === 0 && !this.state.isMuted) {
      this.play();
    }
  }
}

// Hook to use the music manager
export const useMusicManager = () => {
  const manager = MusicManager.getInstance();
  const [state, setState] = useState<MusicState>(manager.getState());

  useEffect(() => {
    const unsubscribe = manager.subscribe(() => {
      setState(manager.getState());
    });

    return unsubscribe;
  }, []);

  return {
    ...state,
    play: () => manager.play(),
    pause: () => manager.pause(),
    setVolume: (vol: number) => manager.setVolume(vol),
    toggleMute: () => manager.toggleMute(),
    incrementVideoCount: () => manager.incrementVideoCount(),
    decrementVideoCount: () => manager.decrementVideoCount(),
  };
};

// Hook for video components to manage music
export const useVideoMusicControl = () => {
  const manager = MusicManager.getInstance();
  const hasRegistered = useRef(false);

  const startVideo = useCallback(() => {
    if (!hasRegistered.current) {
      manager.incrementVideoCount();
      hasRegistered.current = true;
    }
  }, []);

  const stopVideo = useCallback(() => {
    if (hasRegistered.current) {
      manager.decrementVideoCount();
      hasRegistered.current = false;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (hasRegistered.current) {
        stopVideo();
      }
    };
  }, [stopVideo]);

  return { startVideo, stopVideo };
};

/**
 * BackgroundMusic Component
 * Place this once at the root level of your app
 */
const BackgroundMusic: React.FC<BackgroundMusicProps> = ({
  musicUrl,
  volume = 0.5,
  loop = true,
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const manager = MusicManager.getInstance();
  const [isReady, setIsReady] = useState(false);
  const {
    isPlaying,
    isMuted,
    volume: currentVolume,
    toggleMute,
    setVolume,
  } = useMusicManager();

  // Initialize audio element and manager
  useEffect(() => {
    if (audioRef.current) {
      manager.setAudioElement(audioRef.current);
      audioRef.current.volume = volume;
      audioRef.current.loop = loop;

      const handleCanPlay = () => {
        setIsReady(true);
        manager.play();
      };

      audioRef.current.addEventListener("canplay", handleCanPlay);

      return () => {
        audioRef.current?.removeEventListener("canplay", handleCanPlay);
      };
    }
  }, [manager, volume, loop]);

  // Request user interaction for autoplay (browser policy)
  useEffect(() => {
    const handleUserInteraction = () => {
      if (!isReady && audioRef.current) {
        audioRef.current
          .play()
          .then(() => setIsReady(true))
          .catch((err) => console.warn("Autoplay prevented:", err));
        document.removeEventListener("click", handleUserInteraction);
        document.removeEventListener("touchstart", handleUserInteraction);
      }
    };

    document.addEventListener("click", handleUserInteraction);
    document.addEventListener("touchstart", handleUserInteraction);

    return () => {
      document.removeEventListener("click", handleUserInteraction);
      document.removeEventListener("touchstart", handleUserInteraction);
    };
  }, [isReady]);

  return (
    <>
      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={musicUrl}
        preload="auto"
        crossOrigin="anonymous"
      />

      {/* Music Control Widget */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="fixed bottom-8 left-8 z-30 flex items-center gap-3 p-4 rounded-full bg-gradient-to-r from-rose-600/90 to-rose-700/90 shadow-xl border border-gold-warm/30 backdrop-blur-md"
      >
        {/* Music Icon with Animation */}
        <motion.div
          animate={isPlaying && !isMuted ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Music className="w-5 h-5 text-white" />
        </motion.div>

        {/* Volume Control */}
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleMute}
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-white" />
            ) : (
              <Volume2 className="w-4 h-4 text-white" />
            )}
          </motion.button>

          {/* Volume Slider */}
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={currentVolume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-20 h-1 bg-white/30 rounded-full cursor-pointer accent-gold-warm"
            aria-label="Volume"
          />

          {/* Volume Percentage */}
          <span className="text-xs text-white font-semibold w-8 text-right">
            {Math.round(currentVolume * 100)}%
          </span>
        </div>

        {/* Status Indicator */}
        <motion.div
          className="w-2 h-2 rounded-full"
          animate={{
            backgroundColor: isReady ? ["#fbbf24", "#fbbf24"] : "#ef4444",
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        />
      </motion.div>
    </>
  );
};

export default BackgroundMusic;