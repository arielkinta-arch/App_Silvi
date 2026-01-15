import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Pause, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const ImageCarousel = ({ items, height = 'h-[400px]', autoPlay = false, onDelete, isEditMode }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const { toast } = useToast();

  useEffect(() => {
    // Safety check if index is out of bounds after deletion
    if (currentIndex >= items.length && items.length > 0) {
      setCurrentIndex(items.length - 1);
    } else if (items.length === 0) {
      setCurrentIndex(0);
    }
  }, [items.length, currentIndex]);

  useEffect(() => {
    if (!isPlaying || items.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying, items.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (window.confirm('¿Estás segura de que querés borrar esta imagen/video?')) {
      onDelete(currentIndex);
      toast({
        title: "Elemento eliminado",
        description: "El archivo ha sido eliminado de la galería."
      });
    }
  };

  if (items.length === 0) {
    return (
      <div className={`relative ${height} bg-[#2d1b36]/50 rounded-2xl flex items-center justify-center border border-[#FF4FD8]/20`}>
        <p className="text-[#FFEAF4]">No hay imágenes para mostrar</p>
      </div>
    );
  }

  const currentItem = items[currentIndex] || items[0];

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(255,79,216,0.3)] group border border-[#FF4FD8]/30">
      <div className={`relative ${height} bg-[#1a0b1c]`}>
        <AnimatePresence mode="wait">
          {currentItem && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              {currentItem.type === 'image' ? (
                <img
                  src={currentItem.url}
                  alt={currentItem.alt}
                  className="w-full h-full object-cover"
                />
              ) : (
                <video
                  src={currentItem.url}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b1c]/80 via-transparent to-transparent" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Button - Only in Edit Mode */}
        {onDelete && isEditMode && (
          <Button
            onClick={handleDeleteClick}
            className="absolute top-4 right-4 bg-red-500/80 hover:bg-red-600 text-white rounded-full p-2 z-20 transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
            size="icon"
            title="Borrar imagen"
          >
            <Trash2 className="w-5 h-5" />
          </Button>
        )}

        {/* Navigation Buttons */}
        {items.length > 1 && (
          <>
            <Button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#1a0b1c]/50 hover:bg-[#FF4FD8]/80 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              size="icon"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <Button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#1a0b1c]/50 hover:bg-[#FF4FD8]/80 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              size="icon"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </>
        )}

        {/* Play/Pause Button */}
        {items.length > 1 && (
          <Button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute bottom-4 right-4 bg-[#1a0b1c]/50 hover:bg-[#9B4DFF]/80 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            size="icon"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </Button>
        )}

        {/* Caption */}
        {currentItem && (
          <div className="absolute bottom-4 left-4 text-white">
            <p className="text-sm font-semibold drop-shadow-md text-[#FFEAF4]">{currentItem.alt}</p>
          </div>
        )}
      </div>

      {/* Dots Indicator */}
      {items.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-[#FF4FD8] w-8 shadow-[0_0_10px_#FF4FD8]'
                  : 'bg-[#FFEAF4]/50 hover:bg-[#FFEAF4]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageCarousel;