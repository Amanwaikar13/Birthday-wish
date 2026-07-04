import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playMusic = async () => {
    if (!audioRef.current) return;

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (err) {
      console.log("Autoplay blocked by browser.");
    }
  };

  const pauseMusic = () => {
    if (!audioRef.current) return;

    audioRef.current.pause();
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  };

  // Try autoplay
  useEffect(() => {
    playMusic();
  }, []);

  // Browser blocks autoplay?
  // Start music on first interaction.
  useEffect(() => {
    const startMusic = async () => {
      if (!isPlaying) {
        await playMusic();
      }

      window.removeEventListener("click", startMusic);
      window.removeEventListener("touchstart", startMusic);
      window.removeEventListener("keydown", startMusic);
    };

    window.addEventListener("click", startMusic);
    window.addEventListener("touchstart", startMusic);
    window.addEventListener("keydown", startMusic);

    return () => {
      window.removeEventListener("click", startMusic);
      window.removeEventListener("touchstart", startMusic);
      window.removeEventListener("keydown", startMusic);
    };
  }, [isPlaying]);

  return (
    <>
      <audio
        ref={audioRef}
        src="/assets/tum-se-hi.mp3"
        loop
        preload="auto"
      />

      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center gap-2 rounded-full bg-white/60 backdrop-blur-lg px-4 py-2 shadow-lg border border-white/60"
            >
              <div className="flex items-end gap-1 h-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1 rounded-full bg-pink-500"
                    animate={{
                      height: [6, 18, 6],
                    }}
                    transition={{
                      duration: 0.6 + i * 0.1,
                      repeat: Infinity,
                    }}
                  />
                ))}
              </div>

              <span className="text-sm text-pink-600 font-medium">
                🎵 Tum Se Hi
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleMusic}
          className={`p-3 rounded-full shadow-lg ${
            isPlaying
              ? "bg-pink-500 text-white"
              : "bg-white text-pink-500"
          }`}
        >
          {isPlaying ? <Volume2 size={22} /> : <VolumeX size={22} />}
        </motion.button>
      </div>
    </>
  );
}