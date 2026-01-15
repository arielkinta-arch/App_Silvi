import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImagePlus, X, Upload, Loader2 } from 'lucide-react';
import ImageCarousel from '@/components/ImageCarousel';
import { useToast } from '@/components/ui/use-toast';
import { GALLERY_DATA } from '@/data/galleryData';
import { Button } from '@/components/ui/button';

const Gallery = ({ isEditMode }) => {
  const { toast } = useToast();
  const [galleryItems, setGalleryItems] = useState([]);
  const [uploadingSlots, setUploadingSlots] = useState([false, false, false, false]);

  useEffect(() => {
    const loadGalleryData = () => {
      const storedData = localStorage.getItem('gallery_designs');
      const localItems = storedData ? JSON.parse(storedData) : [];
      const mergedItems = [...GALLERY_DATA, ...localItems];
      setGalleryItems(mergedItems);
    };
    loadGalleryData();
  }, []);

  const handleSlotUpload = (e, slotIndex) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    // Set loading state for this slot
    const newUploadingSlots = [...uploadingSlots];
    newUploadingSlots[slotIndex] = true;
    setUploadingSlots(newUploadingSlots);

    let successCount = 0;
    let errorCount = 0;

    const processFile = (file) => {
      return new Promise((resolve) => {
        if (file.size > 10000000) {
          errorCount++;
          resolve(null);
          return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
          const newItem = {
            type: file.type.startsWith('video') ? 'video' : 'image',
            url: reader.result,
            alt: `Diseño ${new Date().toLocaleDateString()}`
          };
          successCount++;
          resolve(newItem);
        };
        reader.onerror = () => {
          errorCount++;
          resolve(null);
        };
        reader.readAsDataURL(file);
      });
    };

    Promise.all(files.map(processFile)).then((results) => {
      const validNewItems = results.filter(item => item !== null);
      
      if (validNewItems.length > 0) {
        const updatedItems = [...galleryItems, ...validNewItems];
        setGalleryItems(updatedItems);
        
        const storedData = localStorage.getItem('gallery_designs');
        const currentLocalItems = storedData ? JSON.parse(storedData) : [];
        const newLocalItems = [...currentLocalItems, ...validNewItems];
        
        localStorage.setItem('gallery_designs', JSON.stringify(newLocalItems));
        
        toast({
          title: "✨ Diseño agregado",
          description: `Se agregaron ${successCount} elemento(s) a la galería.`,
        });
      }

      if (errorCount > 0) {
        toast({
          title: "⚠️ Error de carga",
          description: `${errorCount} archivo(s) no se pudieron cargar (máximo 10MB).`,
          variant: "destructive"
        });
      }

      // Reset loading state
      const newUploadingSlots = [...uploadingSlots];
      newUploadingSlots[slotIndex] = false;
      setUploadingSlots(newUploadingSlots);
      
      // Reset file input
      e.target.value = '';
    });
  };

  const handleDeleteItem = (index) => {
    const itemToDelete = galleryItems[index];
    const updatedItems = [...galleryItems];
    updatedItems.splice(index, 1);
    setGalleryItems(updatedItems);

    const storedData = localStorage.getItem('gallery_designs');
    if (storedData) {
      const localItems = JSON.parse(storedData);
      const newLocalItems = localItems.filter(item => item.url !== itemToDelete.url);
      localStorage.setItem('gallery_designs', JSON.stringify(newLocalItems));
    }

    toast({
      title: "Diseño eliminado",
      description: "El elemento fue removido de la galería.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      {/* 
        Styling Fix: 
        We inject specific styles to force images to be vertical/square (4:5 or 1:1) and cover the area 
        to ensure nails and eyelashes are clearly visible and centered.
      */}
      <style>{`
        /* Target images inside any div that looks like a carousel slide */
        div[class*="swiper-slide"] img, 
        div[class*="carousel"] img,
        .gallery-image-container img {
          object-fit: cover !important;
          object-position: center !important;
          width: 100% !important;
          height: 100% !important;
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-neon-gradient drop-shadow-[0_0_10px_rgba(255,79,216,0.5)]">
          Mis Diseños
        </h2>
        <p className="text-[#FFEAF4] text-lg">Explorá mi colección completa de trabajos y transformaciones</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-5xl mx-auto gallery-image-container"
      >
        {/* Main Carousel - Height increased to 800px on desktop to better support vertical 4:5 ratio for nails/lashes */}
        <ImageCarousel 
          items={galleryItems} 
          height="h-[600px] md:h-[800px]" 
          autoPlay={true} 
          onDelete={isEditMode ? handleDeleteItem : undefined}
          isEditMode={isEditMode}
        />

        {/* Upload Slots Grid - Only in Edit Mode */}
        {isEditMode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12"
          >
            <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-[#FF4FD8] to-[#3FE0FF] bg-clip-text text-transparent">
              Agregar Nuevos Diseños
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[0, 1, 2, 3].map((slotIndex) => (
                <motion.div
                  key={slotIndex}
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-[4/5]" // Changed from square to 4:5 vertical
                >
                  <input
                    type="file"
                    id={`upload-slot-${slotIndex}`}
                    className="hidden"
                    accept="image/*,video/*"
                    multiple
                    onChange={(e) => handleSlotUpload(e, slotIndex)}
                    disabled={uploadingSlots[slotIndex]}
                  />
                  
                  <label
                    htmlFor={`upload-slot-${slotIndex}`}
                    className={`
                      flex flex-col items-center justify-center 
                      w-full h-full rounded-2xl border-2 border-dashed
                      transition-all duration-300 cursor-pointer
                      ${uploadingSlots[slotIndex] 
                        ? 'border-[#9B4DFF] bg-[#9B4DFF]/10 cursor-wait' 
                        : 'border-[#FF4FD8]/40 bg-[#2d1b36]/30 hover:border-[#FF4FD8] hover:bg-[#2d1b36]/50'
                      }
                      backdrop-blur-sm
                    `}
                  >
                    {uploadingSlots[slotIndex] ? (
                      <>
                        <Loader2 className="w-12 h-12 text-[#9B4DFF] animate-spin mb-3" />
                        <span className="text-[#9B4DFF] text-sm font-semibold">Subiendo...</span>
                      </>
                    ) : (
                      <>
                        <ImagePlus className="w-12 h-12 text-[#FF4FD8] mb-3" />
                        <span className="text-[#FFEAF4] text-sm font-semibold text-center px-2">
                          Click para subir
                        </span>
                        <span className="text-[#D7B7E8] text-xs mt-1">imagen/video</span>
                      </>
                    )}
                  </label>
                </motion.div>
              ))}
            </div>

            <p className="text-center text-xs text-gray-500 mt-4">
              Máximo 10MB por archivo • Formatos: JPG, PNG, MP4, WebM
            </p>
          </motion.div>
        )}

        <div className="mt-8 text-center">
          <p className="text-[#D7B7E8] text-sm">
            Mostrando {galleryItems.length} diseños
          </p>
          {isEditMode && (
            <p className="text-xs text-gray-500 mt-2">
              * Los diseños base del código permanecen al recargar. Los subidos manualmente se guardan en el navegador.
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Gallery;