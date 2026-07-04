import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { PhotoItem } from "../config/birthdayData";

interface LightboxProps {
  photo: PhotoItem | null;
  allPhotos: PhotoItem[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({ photo, allPhotos, onClose, onPrev, onNext }: LightboxProps) {
  if (!photo) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-6"
        onClick={onClose}
      >
        {/* Top bar controls */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-4">
          <span className="text-zinc-500 font-mono text-xs sm:text-sm select-none">
            {photo.id} / {allPhotos.length}
          </span>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 text-white/80 hover:text-white hover:bg-white/20 cursor-pointer flex items-center justify-center"
          >
            <X size={20} />
          </motion.button>
        </div>

        {/* Carousel Content */}
        <div 
          className="relative max-w-4xl w-full flex flex-col items-center"
          onClick={(e) => e.stopPropagation()} // Prevent closing when clicking content
        >
          {/* Main Image Viewport */}
          <div className="relative w-full aspect-[4/5] sm:max-h-[70vh] flex items-center justify-center rounded-2xl overflow-hidden shadow-2xl bg-zinc-900 border border-white/5">
            <motion.img
              key={photo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              src={photo.url}
              alt={photo.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover sm:object-contain select-none pointer-events-none"
            />
          </div>

          {/* Romantic Caption in Cursive Style */}
          <motion.p
            key={`caption-${photo.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mt-6 text-2xl sm:text-3.5xl text-pink-300 font-handwritten text-center px-4 leading-relaxed font-semibold drop-shadow-md select-none"
          >
            “ {photo.caption} ”
          </motion.p>
        </div>

        {/* Left/Right controls (Overlay sides on desktop, simple buttons on mobile) */}
        <div className="absolute inset-y-0 left-2 right-2 sm:left-6 sm:right-6 flex items-center justify-between pointer-events-none z-10">
          <motion.button
            whileHover={{ scale: 1.1, x: -3 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white cursor-pointer pointer-events-auto flex items-center justify-center shadow-lg backdrop-blur-md"
            title="Previous Photo"
          >
            <ChevronLeft size={24} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1, x: 3 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white cursor-pointer pointer-events-auto flex items-center justify-center shadow-lg backdrop-blur-md"
            title="Next Photo"
          >
            <ChevronRight size={24} />
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
