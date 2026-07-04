import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { 
  Heart, 
  Sparkles, 
  Moon, 
  Sun, 
  Mail, 
  Check, 
  BookOpen, 
  ChevronRight, 
  MapPin, 
  Smile, 
  Gift, 
  ArrowUp,
  Volume2,
  VolumeX,
  Camera,
  Compass,
  Calendar,
  Layers
} from "lucide-react";

// Config data & subcomponents
import { BIRTHDAY_DATA, PhotoItem } from "./config/birthdayData";
import AudioPlayer from "./components/AudioPlayer";
import FloatingParticles from "./components/FloatingParticles";
import Confetti from "./components/Confetti";
import Lightbox from "./components/Lightbox";

export default function App() {
  // --- States ---
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [surpriseCount, setSurpriseCount] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);
  const [checkedDreams, setCheckedDreams] = useState<Record<number, boolean>>({});
  const [activeEnvelope, setActiveEnvelope] = useState<number | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // --- Scroll Progress ---
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // --- Preloader Counter ---
  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += Math.floor(Math.random() * 8) + 3;
      if (start >= 100) {
        start = 100;
        clearInterval(interval);
        setTimeout(() => setLoading(false), 800); // smooth exit
      }
      setLoadingProgress(start);
    }, 80);

    return () => clearInterval(interval);
  }, []);

  // --- Scroll to Top Button Visibility ---
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 800) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- Gallery Navigation Helpers ---
  const handlePrevPhoto = () => {
    if (!selectedPhoto) return;
    const currentIndex = BIRTHDAY_DATA.photos.findIndex(p => p.id === selectedPhoto.id);
    const prevIndex = (currentIndex - 1 + BIRTHDAY_DATA.photos.length) % BIRTHDAY_DATA.photos.length;
    setSelectedPhoto(BIRTHDAY_DATA.photos[prevIndex]);
  };

  const handleNextPhoto = () => {
    if (!selectedPhoto) return;
    const currentIndex = BIRTHDAY_DATA.photos.findIndex(p => p.id === selectedPhoto.id);
    const nextIndex = (currentIndex + 1) % BIRTHDAY_DATA.photos.length;
    setSelectedPhoto(BIRTHDAY_DATA.photos[nextIndex]);
  };

  // --- Interactive Dream Check ---
  const toggleDream = (id: number) => {
    const nextChecked = { ...checkedDreams, [id]: !checkedDreams[id] };
    setCheckedDreams(nextChecked);
    
    // Trigger heart confetti explosion if newly checked
    if (nextChecked[id]) {
      setSurpriseCount(prev => prev + 1);
    }
  };

  // --- Reset Entire Flow (Read Again) ---
  const handleResetFlow = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCheckedDreams({});
    setActiveEnvelope(null);
    setSurpriseCount(prev => prev + 1);
  };

  return (
    <div className={`min-h-screen transition-colors duration-1000 select-none overflow-x-hidden ${
      theme === "light" 
        ? "bg-gradient-to-br from-[#FFF5F7] via-[#F3E8FF] to-[#E0F2FE] text-zinc-800" 
        : "bg-gradient-to-br from-slate-950 via-zinc-950 to-purple-950 text-zinc-100"
    }`}>
      
      {/* 1. Loading Preloader Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fff0f3] dark:bg-zinc-950 p-6"
          >
            <div className="text-center max-w-md">
              {/* Beating Heart Icon */}
              <motion.div
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block text-pink-500 mb-6"
              >
                <Heart size={56} fill="currentColor" />
              </motion.div>

              <h2 className="text-3xl sm:text-4xl font-serif font-semibold tracking-tight text-zinc-800 dark:text-zinc-100 mb-2">
                Preparing a small surprise...
              </h2>
              
              <p className="text-pink-600 dark:text-pink-400 font-handwritten text-xl sm:text-2xl mb-8">
                Gathering stardust and sweet thoughts...
              </p>

              {/* Progress Bar Container */}
              <div className="w-full h-1.5 bg-pink-100 dark:bg-zinc-800 rounded-full overflow-hidden mb-3">
                <motion.div 
                  className="h-full bg-pink-500 rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>

              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {loadingProgress}% Complete
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Particles Backdrop */}
      <FloatingParticles theme={theme} />

      {/* Canvas Confetti Component */}
      <Confetti trigger={surpriseCount} />

      {/* Background Audio Music Synthesizer */}
      <AudioPlayer />

      {/* Progress Scroll Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-pink-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Quick Theme Toggle Floating Button */}
      <div className="fixed top-6 right-6 z-40 flex items-center gap-2">
        <motion.button
          id="theme-toggle"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="p-3.5 rounded-full shadow-lg bg-white/45 dark:bg-zinc-900/45 backdrop-blur-lg cursor-pointer border border-white/70 dark:border-zinc-800/50 text-pink-600 dark:text-pink-300"
          title={theme === "light" ? "Switch to Night Theme" : "Switch to Light Theme"}
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </motion.button>
      </div>

      {/* --- PAGE MAIN CONTENT --- */}
      <div className="relative z-20 flex flex-col items-center">
        
        {/* 2. Hero Section */}
        <section className="min-h-screen w-full flex flex-col items-center justify-center text-center px-6 relative">
          {/* Theme Decorative Background Orbs for Frosted Glass effect */}
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-pink-300/20 dark:bg-pink-900/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-300/20 dark:bg-purple-900/10 rounded-full blur-3xl pointer-events-none" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="max-w-3xl space-y-6 backdrop-blur-xl bg-white/45 dark:bg-zinc-900/45 border border-white/70 dark:border-zinc-800/50 rounded-[40px] p-8 sm:p-14 shadow-xl relative z-10"
          >
            <motion.h1 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl sm:text-8xl md:text-9xl font-cursive text-pink-500 dark:text-pink-400 font-normal drop-shadow-sm select-none"
            >
              {BIRTHDAY_DATA.hero.title}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="space-y-4 px-4"
            >
              <p className="text-lg sm:text-2xl font-serif italic text-zinc-500 dark:text-zinc-400">
                {BIRTHDAY_DATA.hero.subtitle}
              </p>
              <p className="text-xl sm:text-3xl font-serif text-zinc-800 dark:text-zinc-100 leading-relaxed font-light">
                {BIRTHDAY_DATA.hero.emphasis}
              </p>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="pt-6"
            >
              <motion.button
                id="start-surprise-btn"
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(244, 63, 94, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSurpriseCount(prev => prev + 1)}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium text-lg shadow-lg cursor-pointer flex items-center gap-2 mx-auto"
              >
                <Sparkles size={20} className="animate-spin" />
                Start the Surprise
              </motion.button>
              <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-3 font-sans">
                (Click multiple times for more confetti!)
              </p>
            </motion.div>
          </motion.div>

          {/* Decorative Chevron Down Indicator */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 text-pink-400/80 dark:text-pink-500/80 flex flex-col items-center gap-1 cursor-pointer font-sans text-xs"
            onClick={() => {
              const el = document.getElementById("wishes-section");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>Scroll with Love</span>
            <ChevronRight size={20} className="rotate-90" />
          </motion.div>
        </section>

        {/* 3. Section 1 - Birthday Wishes */}
        <section id="wishes-section" className="py-24 px-6 w-full max-w-4xl flex flex-col items-center relative">
          
          {/* Floating Balloons Decorative */}
          <div className="absolute inset-x-0 bottom-0 pointer-events-none overflow-hidden h-96 z-0">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={`balloon-${i}`}
                className="absolute w-12 h-16 rounded-t-full rounded-b-3xl bg-pink-300/20 dark:bg-pink-600/10 border border-pink-400/20 shadow-inner flex flex-col items-center"
                style={{
                  left: `${15 + i * 20}%`,
                  bottom: "-40px",
                }}
                animate={{
                  y: ["100%", "-200%"],
                  x: [0, Math.sin(i) * 30, 0],
                  rotate: [i * -5, i * 5, i * -5]
                }}
                transition={{
                  duration: 14 + i * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 1.5
                }}
              >
                <div className="w-0.5 h-10 bg-pink-300/40 dark:bg-pink-600/30 absolute top-full mt-[-2px]" />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="w-full bg-white/45 dark:bg-zinc-900/45 border border-white/70 dark:border-zinc-800/50 backdrop-blur-xl rounded-[40px] p-8 sm:p-12 shadow-xl relative z-10"
          >
            <div className="flex justify-center mb-6 text-pink-500">
              <Gift size={40} className="animate-bounce" />
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif text-center font-semibold text-zinc-800 dark:text-zinc-100 mb-8 tracking-tight">
              {BIRTHDAY_DATA.birthdayWishes.title}
            </h2>

            <div className="space-y-6 text-base sm:text-xl font-light text-zinc-600 dark:text-zinc-300 leading-relaxed text-center font-sans max-w-2xl mx-auto">
              {BIRTHDAY_DATA.birthdayWishes.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-pink-200/20 flex justify-center gap-2">
              <Heart size={16} fill="currentColor" className="text-pink-500 animate-pulse" />
              <Heart size={16} fill="currentColor" className="text-pink-400 animate-pulse delay-100" />
              <Heart size={16} fill="currentColor" className="text-pink-300 animate-pulse delay-200" />
            </div>
          </motion.div>
        </section>

        {/* 4. Section 2 - Beautiful Photo Gallery */}
        <section className="py-24 px-6 w-full max-w-7xl">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-zinc-800 dark:text-zinc-100 tracking-tight">
              A Gallery of Memories
            </h2>
            <p className="text-pink-500 dark:text-pink-400 font-handwritten text-2xl">
              Capturing your most radiant, timeless moments
            </p>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto font-sans">
              (Each photo opens in an elegant detailed lightbox with cute custom captions)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {BIRTHDAY_DATA.photos.map((photo, index) => (
              <motion.div
                key={photo.id}
                id={`gallery-photo-${photo.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                onClick={() => setSelectedPhoto(photo)}
                className="group relative cursor-pointer aspect-[4/5] rounded-2xl overflow-hidden shadow-md bg-zinc-100 dark:bg-zinc-900 border border-white/25 dark:border-zinc-800/50"
              >
                {/* Photo Image */}
                <img
                  src={photo.url}
                  alt={photo.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Dark Vignette / Hover Layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Card Info Overlay */}
                <div className="absolute inset-0 p-4 flex flex-col justify-end text-white transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-1 text-pink-400 mb-1 select-none">
                    <Camera size={14} />
                    <span className="font-mono text-[10px] tracking-widest uppercase">Memory {photo.id}</span>
                  </div>
                  <p className="text-sm font-sans font-light text-zinc-150 line-clamp-2">
                    {photo.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. Section 3 - Compliments */}
        <section className="py-24 px-6 w-full max-w-5xl">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-zinc-800 dark:text-zinc-100 tracking-tight">
              Sweet Reminders
            </h2>
            <p className="text-pink-500 dark:text-pink-400 font-handwritten text-2xl">
              Tiny, heartfelt truths about you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {BIRTHDAY_DATA.compliments.map((comp, idx) => (
              <motion.div
                key={comp.id}
                id={`compliment-card-${comp.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-[24px] bg-white/45 dark:bg-zinc-900/45 border border-white/70 dark:border-zinc-800/55 backdrop-blur-lg shadow-sm flex items-start gap-4 transition-all duration-300 group hover:border-pink-300/40 dark:hover:border-pink-900/30"
              >
                <div className="text-4xl select-none group-hover:animate-bounce mt-1">
                  {comp.emoji}
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400">
                    Reminder #{comp.id}
                  </span>
                  <p className="text-lg sm:text-xl font-sans font-light text-zinc-700 dark:text-zinc-200">
                    {comp.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 6. Section 4 - Marathi Messages (English letters) */}
        <section className="py-24 px-6 w-full max-w-5xl">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-zinc-800 dark:text-zinc-100 tracking-tight">
              Marathi Hruday Messages
            </h2>
            <p className="text-pink-500 dark:text-pink-400 font-handwritten text-2xl">
              Spoken with local rhythm, felt with absolute love
            </p>
            <p className="text-xs text-zinc-500 max-w-md mx-auto font-sans">
              (Hover or tap on the cards to reveal the sweet translation)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BIRTHDAY_DATA.marathiMessages.map((msg, idx) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="group relative h-48 rounded-[24px] p-6 bg-white/45 dark:bg-zinc-900/45 border border-white/70 dark:border-zinc-800/55 backdrop-blur-lg shadow-sm transition-all duration-300 overflow-hidden flex flex-col justify-between hover:border-pink-400 dark:hover:border-pink-800/60"
              >
                <span className="font-mono text-[10px] uppercase text-pink-400 select-none">
                  Message 0{msg.id}
                </span>

                {/* Marathi Text with English Letters */}
                <h3 className="text-lg sm:text-xl font-serif font-medium leading-relaxed text-zinc-800 dark:text-zinc-100 pr-4">
                  “{msg.englishLetters}”
                </h3>

                {/* Interactive slide-up translation layer */}
                <div className="absolute inset-0 bg-pink-500/95 dark:bg-pink-950/95 p-6 flex flex-col justify-center items-center text-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] text-pink-200/70 font-mono tracking-widest uppercase mb-1">English Meaning</span>
                  <p className="text-sm font-sans text-white font-light leading-relaxed">
                    "{msg.meaning}"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 7. Section 5 - Little Things About You */}
        <section className="py-24 px-6 w-full max-w-5xl">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-zinc-800 dark:text-zinc-100 tracking-tight">
              Little Things About You
            </h2>
            <p className="text-pink-500 dark:text-pink-400 font-handwritten text-2xl">
              Tiny sparkles that make you exactly who you are
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BIRTHDAY_DATA.littleThings.map((thing, idx) => (
              <motion.div
                key={thing.id}
                id={`trait-card-${thing.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-[24px] bg-white/45 dark:bg-zinc-900/45 border border-white/70 dark:border-zinc-800/55 backdrop-blur-lg shadow-sm space-y-4 text-center relative overflow-hidden group hover:border-pink-300 dark:hover:border-pink-900/40 transition-colors"
              >
                {/* Visual Accent */}
                <div className={`w-14 h-14 rounded-full mx-auto flex items-center justify-center text-2xl ${thing.color} transition-transform duration-300 group-hover:scale-110 select-none shadow-sm`}>
                  {thing.emoji}
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-serif font-medium text-zinc-800 dark:text-zinc-100">
                    {thing.title}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                    {thing.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 8. Section 6 - Dream Bucket List Together */}
        <section className="py-24 px-6 w-full max-w-4xl relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="p-8 sm:p-12 rounded-[40px] bg-white/45 dark:bg-zinc-900/45 border border-white/70 dark:border-zinc-800/50 backdrop-blur-xl shadow-xl"
          >
            <div className="text-center mb-10 space-y-2">
              <h2 className="text-3.5xl sm:text-5xl font-serif font-bold text-zinc-800 dark:text-zinc-100">
                {BIRTHDAY_DATA.bucketList.length > 0 ? "Maybe One Day..." : ""}
              </h2>
              <p className="text-pink-500 dark:text-pink-400 font-handwritten text-2.5xl">
                If you ever feel like it, these are the little dreams I'd love to complete together.
              </p>
              <p className="text-xs text-zinc-400 font-sans mt-2">
                (Check each one to send heart confetti!)
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BIRTHDAY_DATA.bucketList.map((dream) => {
                const isChecked = !!checkedDreams[dream.id];
                return (
                  <motion.div
                    key={dream.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => toggleDream(dream.id)}
                    className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all duration-300 ${
                      isChecked
                        ? "bg-pink-50/70 border-pink-300 dark:bg-pink-950/20 dark:border-pink-900/40"
                        : "bg-white/40 border-white/60 dark:bg-zinc-900/40 dark:border-zinc-800/40 backdrop-blur-md"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Checkbox Icon Indicator */}
                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                        isChecked 
                          ? "bg-pink-500 border-pink-500 text-white" 
                          : "border-zinc-300 dark:border-zinc-700 text-transparent"
                      }`}>
                        <Check size={14} className="stroke-[3]" />
                      </div>
                      <span className={`text-base font-sans font-light ${
                        isChecked ? "text-pink-700 dark:text-pink-300 line-through decoration-pink-300" : "text-zinc-700 dark:text-zinc-300"
                      }`}>
                        {dream.text}
                      </span>
                    </div>

                    {/* Cute Heart pop animation on Checked */}
                    <AnimatePresence>
                      {isChecked && (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: [1, 1.4, 1], opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          className="text-pink-500 text-lg"
                        >
                          ❤️
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* 9. Section 7 - Our Next Birthday Dream */}
        <section className="min-h-screen py-24 px-6 w-full flex items-center justify-center relative">
          {/* Constellations and moon visual backdrop specifically for this immersive segment */}
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/20 via-zinc-950/40 to-slate-950/20 dark:from-indigo-950/40 dark:via-zinc-950/80 dark:to-slate-950/40 pointer-events-none z-0" />
          
          {/* Custom Stars Backdrop */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-40 z-0">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  top: `${Math.random() * 95}%`,
                  left: `${Math.random() * 95}%`,
                  animationDuration: `${2 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="w-full max-w-3xl bg-zinc-900/60 border border-zinc-800/50 backdrop-blur-xl rounded-3xl p-8 sm:p-14 text-center shadow-2xl relative z-10"
          >
            <div className="absolute top-6 left-1/2 transform -translate-x-1/2 flex items-center gap-1.5 text-yellow-200">
              <Sparkles size={16} />
              <span className="font-mono text-[9px] uppercase tracking-widest text-yellow-200/80">Starlight Whisper</span>
            </div>

            <h2 className="text-3.5xl sm:text-5xl font-serif text-pink-300 font-semibold mb-8 tracking-tight">
              {BIRTHDAY_DATA.nextBirthdayDream.title}
            </h2>

            <div className="space-y-6 text-lg sm:text-2xl font-serif text-zinc-150 leading-relaxed font-light">
              {BIRTHDAY_DATA.nextBirthdayDream.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Glowing moon/star element inside the card */}
            <div className="mt-10 flex justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full border border-yellow-200/20 flex items-center justify-center text-yellow-100"
              >
                🌙
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* 10. Section 8 - Good Night Page */}
        <section className="min-h-screen py-24 px-6 w-full flex items-center justify-center relative">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/10 via-zinc-950/30 to-black/20 dark:from-indigo-950/30 dark:via-zinc-950/90 dark:to-black/60 pointer-events-none z-0" />

          {/* Twinkling Fireflies */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={`firefly-${i}`}
                className="absolute w-1.5 h-1.5 rounded-full bg-yellow-200/60 shadow-[0_0_10px_2px_rgba(253,224,71,0.5)]"
                style={{
                  top: `${20 + Math.random() * 60}%`,
                  left: `${10 + Math.random() * 80}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  x: [0, 20, 0],
                  opacity: [0.1, 0.9, 0.1]
                }}
                transition={{
                  duration: 5 + Math.random() * 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="w-full max-w-3xl text-center space-y-8 relative z-10"
          >
            {/* Animated Crescent Moon */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="text-8xl select-none inline-block filter drop-shadow-[0_0_20px_rgba(253,224,71,0.3)] mb-4"
            >
              🌙
            </motion.div>

            <h2 className="text-4xl sm:text-6xl font-serif text-indigo-300 tracking-tight font-semibold">
              {BIRTHDAY_DATA.goodNight.title}
            </h2>

            <div className="space-y-4 max-w-xl mx-auto">
              {BIRTHDAY_DATA.goodNight.lines.map((line, idx) => (
                <p 
                  key={idx} 
                  className="text-lg sm:text-2xl font-serif italic text-zinc-300 font-light"
                >
                  {line}
                </p>
              ))}
            </div>

            <p className="text-xs font-mono text-zinc-500 tracking-wider pt-6">
              Sweet dreams of starry adventures... ✨
            </p>
          </motion.div>
        </section>

        {/* 11. Section 9 - Memory Timeline */}
        <section className="py-24 px-6 w-full max-w-4xl relative">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-zinc-800 dark:text-zinc-100 tracking-tight">
              Our Memory Timeline
            </h2>
            <p className="text-pink-500 dark:text-pink-400 font-handwritten text-2xl">
              Tiny seeds that grew into beautiful flowers of memories
            </p>
          </div>

          {/* Timeline Backbone */}
          <div className="absolute left-6 md:left-1/2 top-[240px] bottom-[100px] w-0.5 bg-gradient-to-b from-pink-300 via-rose-300 to-indigo-300/30 dark:from-pink-900/40 dark:via-rose-900/40 dark:to-indigo-900/10 pointer-events-none" />

          <div className="space-y-12">
            {BIRTHDAY_DATA.timeline.map((event, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={event.id}
                  id={`timeline-item-${event.id}`}
                  className={`flex flex-col md:flex-row items-stretch md:items-center relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Node point */}
                  <div className="absolute left-6 md:left-1/2 top-4 md:top-1/2 transform -translate-x-[9px] md:-translate-x-[9px] md:-translate-y-[9px] w-[18px] h-[18px] rounded-full bg-pink-500 border-4 border-white dark:border-zinc-950 z-30 shadow-md flex items-center justify-center animate-pulse" />

                  {/* Spacer Column for layout desktop alignment */}
                  <div className="hidden md:block w-1/2" />

                  {/* Card Side */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    className="w-full md:w-[45%] pl-14 md:pl-0"
                  >
                    <div className="p-6 rounded-[24px] bg-white/45 dark:bg-zinc-900/45 border border-white/70 dark:border-zinc-800/55 backdrop-blur-lg shadow-sm space-y-3 hover:border-pink-300 dark:hover:border-pink-900/40 transition-colors">
                      <div className="flex items-center gap-2 text-pink-500">
                        <span className="text-2xl select-none">{event.emoji}</span>
                        <span className="font-mono text-xs tracking-wider font-semibold uppercase text-pink-500">
                          {event.time}
                        </span>
                      </div>

                      <h3 className="text-xl font-serif font-semibold text-zinc-800 dark:text-zinc-100">
                        {event.title}
                      </h3>

                      <p className="text-sm font-sans font-light leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {event.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 12. Section 10 - Surprise Notes */}
        <section className="py-24 px-6 w-full max-w-5xl">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-zinc-800 dark:text-zinc-100 tracking-tight">
              Surprise Envelopes
            </h2>
            <p className="text-pink-500 dark:text-pink-400 font-handwritten text-2xl">
              Cozy digital notes packed with beautiful vibes. Open them one by one.
            </p>
          </div>

          {/* Envelopes Row/Grid */}
          <div className="flex flex-wrap gap-8 justify-center max-w-4xl mx-auto mb-12">
            {BIRTHDAY_DATA.surpriseNotes.map((note) => {
              const isOpen = activeEnvelope === note.id;
              return (
                <motion.div
                  key={note.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setActiveEnvelope(isOpen ? null : note.id);
                    setSurpriseCount(prev => prev + 1); // trigger mini blast on opening
                  }}
                  className={`w-36 h-28 rounded-2xl border flex flex-col items-center justify-center cursor-pointer transition-all relative ${
                    isOpen 
                      ? "bg-gradient-to-tr from-pink-500 to-rose-500 text-white border-pink-400 shadow-lg" 
                      : "bg-white/45 dark:bg-zinc-900/45 border-white/70 dark:border-zinc-800/50 backdrop-blur-md text-pink-500 dark:text-pink-400 hover:border-pink-400"
                  }`}
                >
                  <Mail size={32} className={isOpen ? "animate-bounce" : ""} />
                  <span className="font-sans font-medium text-xs mt-2 uppercase tracking-wider select-none">
                    {note.title}
                  </span>

                  {/* Red heart sticker seal */}
                  {!isOpen && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1 w-4 h-4 text-rose-500">
                      ❤️
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Opened Note Panel Viewport */}
          <div className="max-w-2xl mx-auto h-44">
            <AnimatePresence mode="wait">
              {activeEnvelope !== null ? (
                <motion.div
                  key={activeEnvelope}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="p-8 rounded-[24px] bg-white/50 dark:bg-zinc-900/50 border border-white/75 dark:border-zinc-800/60 backdrop-blur-xl shadow-md text-center flex flex-col justify-center items-center relative"
                >
                  <div className="absolute top-[-10px] bg-pink-500 text-white text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Opened Letter
                  </div>
                  <p className="text-lg sm:text-xl font-handwritten font-medium text-zinc-800 dark:text-zinc-100 leading-relaxed max-w-xl">
                    “ {BIRTHDAY_DATA.surpriseNotes.find(n => n.id === activeEnvelope)?.content} ”
                  </p>
                </motion.div>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-400 dark:text-zinc-600 font-sans italic text-sm">
                  Click on any envelope above to unfold its magical note... 💌
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* 13. Section 11 - Reasons You Are Special */}
        <section className="py-24 px-6 w-full max-w-5xl">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-zinc-800 dark:text-zinc-100 tracking-tight">
              Why You Are Special
            </h2>
            <p className="text-pink-500 dark:text-pink-400 font-handwritten text-2xl">
              A checklist of incredible inner qualities that inspire me
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BIRTHDAY_DATA.reasonsSpecial.map((reason, idx) => (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="p-6 rounded-[24px] bg-white/45 dark:bg-zinc-900/45 border border-white/70 dark:border-zinc-800/55 backdrop-blur-lg shadow-sm space-y-3 hover:border-pink-300 dark:hover:border-pink-900/40 transition-colors"
              >
                <div className="text-3xl select-none">{reason.emoji}</div>
                <h3 className="text-lg font-serif font-semibold text-zinc-800 dark:text-zinc-100">
                  {reason.title}
                </h3>
                <p className="text-sm font-sans font-light text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 14. Section 12 - Final Letter */}
        <section className="py-24 px-6 w-full max-w-4xl relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="w-full bg-[#fdfaf6] dark:bg-zinc-900 border border-[#f5efe6] dark:border-zinc-800 shadow-2xl rounded-3xl p-8 sm:p-14 relative overflow-hidden"
          >
            {/* Vintage style paper vertical line aesthetic */}
            <div className="absolute top-0 bottom-0 left-6 sm:left-10 w-0.5 bg-red-100 dark:bg-red-900/20" />

            <div className="pl-6 sm:pl-10 space-y-6">
              <div className="flex items-center gap-2 text-zinc-400 dark:text-zinc-500">
                <BookOpen size={16} />
                <span className="font-mono text-xs uppercase tracking-widest">A Sincere Letter</span>
              </div>

              <div className="space-y-6 text-xl sm:text-2.5xl font-handwritten font-semibold leading-relaxed text-zinc-800 dark:text-zinc-100">
                {BIRTHDAY_DATA.finalLetter.paragraphs.map((p, index) => (
                  <p key={index} className="indent-4">
                    {p}
                  </p>
                ))}
              </div>

              {/* Hand drawn signature feel */}
              <div className="pt-8 border-t border-zinc-200/50 dark:border-zinc-800/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-zinc-500 dark:text-zinc-400">
                <span className="font-serif italic text-sm">Created with love.</span>
                <span className="font-cursive text-3xl sm:text-4.5xl text-pink-500">
                  Always wishing you the best...
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 15. Ending Animation Section */}
        <section className="min-h-screen py-24 px-6 w-full flex flex-col items-center justify-center text-center relative">
          
          {/* Soft Falling Flowers Overlay exclusively in this finale section */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-10">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={`petal-${i}`}
                className="absolute text-pink-300/40 text-xl"
                style={{
                  top: "-5%",
                  left: `${Math.random() * 95}%`
                }}
                animate={{
                  y: ["0vh", "105vh"],
                  x: [0, Math.sin(i) * 50, Math.cos(i) * 30],
                  rotate: [0, 360]
                }}
                transition={{
                  duration: 8 + Math.random() * 6,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.4
                }}
              >
                🌸
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="max-w-2xl space-y-8 relative z-20"
          >
            <div className="space-y-4">
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="text-pink-500 dark:text-pink-400 font-handwritten text-3xl sm:text-4xl"
              >
                {BIRTHDAY_DATA.ending.message1}
              </motion.p>
              
              <h3 className="text-2xl sm:text-3.5xl font-serif italic text-zinc-400">
                {BIRTHDAY_DATA.ending.message2}
              </h3>

              <h2 className="text-3.5xl sm:text-5.5xl font-serif font-semibold text-zinc-800 dark:text-zinc-100 tracking-tight leading-snug">
                {BIRTHDAY_DATA.ending.message3}
              </h2>
            </div>

            {/* Read Again Reset Action button */}
            <motion.div className="pt-8">
              <motion.button
                id="read-again-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleResetFlow}
                className="px-8 py-3.5 rounded-full border-2 border-pink-400 hover:bg-pink-400 hover:text-white text-pink-500 dark:text-pink-400 font-medium tracking-wide shadow-sm cursor-pointer transition-all duration-300 inline-flex items-center gap-2 mx-auto"
              >
                <Heart size={16} fill="currentColor" />
                Read Again ❤️
              </motion.button>
            </motion.div>
          </motion.div>
        </section>

      </div>

      {/* 16. Detailed Photo Lightbox Viewer */}
      <Lightbox
        photo={selectedPhoto}
        allPhotos={BIRTHDAY_DATA.photos}
        onClose={() => setSelectedPhoto(null)}
        onPrev={handlePrevPhoto}
        onNext={handleNextPhoto}
      />

      {/* Scroll to top utility button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 left-6 z-40 p-3.5 rounded-full shadow-lg bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md cursor-pointer border border-pink-200/50 dark:border-pink-900/30 text-pink-600 dark:text-pink-300"
            title="Scroll back to Top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
