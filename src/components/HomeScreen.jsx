import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Clock, Phone, Instagram, Upload, Trash2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { SITE_CONFIG } from '@/data/siteConfig';

const HomeScreen = ({ setActiveSection, isEditMode }) => {
  const { toast } = useToast();
  const fileInputRef = useRef(null);
  const [logoMedia, setLogoMedia] = useState(null);

  useEffect(() => {
    // 1. Check LocalStorage (User Uploads) first
    const savedLogo = localStorage.getItem('site_logo');
    
    if (savedLogo) {
      setLogoMedia(JSON.parse(savedLogo));
    } else if (SITE_CONFIG.logo.useManual) {
      // 2. Fallback to Manual Config if enabled
      setLogoMedia(SITE_CONFIG.logo);
    } else {
      // 3. Else empty (show placeholder)
      setLogoMedia(null);
    }
  }, []);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 10000000) { // 10MB limit
      toast({
        title: "Archivo muy grande",
        description: "Por favor subí una imagen o video de menos de 10MB.",
        variant: "destructive"
      });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const mediaData = {
        type: file.type.startsWith('video') ? 'video' : 'image',
        url: reader.result
      };
      setLogoMedia(mediaData);
      localStorage.setItem('site_logo', JSON.stringify(mediaData));
      toast({
        title: "Logo actualizado",
        description: "El logo se ha guardado correctamente.",
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteLogo = (e) => {
    e.stopPropagation(); // Prevent triggering the file input
    if (window.confirm('¿Estás segura de que querés borrar el logo actual?')) {
      localStorage.removeItem('site_logo');
      // Revert to manual config if it exists, otherwise null
      setLogoMedia(SITE_CONFIG.logo.useManual ? SITE_CONFIG.logo : null);
      toast({
        title: "Logo eliminado",
        description: "Se ha eliminado el logo personalizado.",
      });
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 py-12">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative mb-8 group"
      >
        {/* Circular Logo Container */}
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-[#FF4FD8] via-[#9B4DFF] to-[#3FE0FF] p-[3px] shadow-[0_0_50px_rgba(255,79,216,0.6)] relative">
          <div className="w-full h-full rounded-full bg-[#1a0b1c] flex items-center justify-center relative overflow-hidden group-hover:shadow-[0_0_30px_rgba(255,79,216,0.3)] transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF4FD8]/20 via-[#9B4DFF]/20 to-[#3FE0FF]/20 animate-pulse" />
            
            {/* Logo Media Content */}
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              {logoMedia ? (
                logoMedia.type === 'video' ? (
                  <video 
                    src={logoMedia.url} 
                    autoPlay 
                    muted 
                    loop 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img 
                    src={logoMedia.url} 
                    alt={logoMedia.alt || "Logo"} 
                    className="w-full h-full object-cover"
                  />
                )
              ) : (
                <div className="flex flex-col items-center justify-center">
                   <span className="text-6xl md:text-7xl mb-2">💅</span>
                   {!isEditMode && <span className="text-xs text-gray-500">Sin logo</span>}
                </div>
              )}
            </div>

            {/* Edit Mode Overlay */}
            {isEditMode && (
              <div className="absolute inset-0 z-20 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 backdrop-blur-sm">
                 {/* File Input (Hidden) */}
                 <input 
                    type="file" 
                    ref={fileInputRef}
                    className="hidden" 
                    accept="image/*,video/*"
                    onChange={handleLogoUpload}
                  />

                  {logoMedia ? (
                    <>
                      <Button 
                        size="sm"
                        variant="ghost" 
                        onClick={triggerFileUpload}
                        className="text-white hover:text-[#3FE0FF] hover:bg-white/10 gap-2"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Cambiar
                      </Button>
                      
                      <Button 
                        size="sm"
                        variant="ghost"
                        onClick={handleDeleteLogo}
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/20 gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Eliminar
                      </Button>
                    </>
                  ) : (
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={triggerFileUpload}
                      className="flex flex-col h-auto py-4 text-white hover:text-[#3FE0FF] hover:bg-white/10"
                    >
                      <Upload className="w-8 h-8 mb-2" />
                      <span className="text-xs font-semibold">Subir Logo</span>
                    </Button>
                  )}
              </div>
            )}
            
            {/* Helper text for non-hover states (mobile mostly, or just visual cue) */}
            {isEditMode && !logoMedia && (
               <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity">
                  <div className="bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
                    <span className="text-[10px] text-white font-bold flex items-center gap-1">
                       <Upload className="w-3 h-3" /> Editar
                    </span>
                  </div>
               </div>
            )}
          </div>
        </div>
        
        {/* Sparkle effects */}
        <motion.div
          className="absolute -top-4 -right-4 text-[#FF4FD8]"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        >
          <Sparkles className="w-8 h-8 shadow-neon-pink" />
        </motion.div>
        <motion.div
          className="absolute -bottom-4 -left-4 text-[#3FE0FF]"
          animate={{
            rotate: [360, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 0.5,
          }}
        >
          <Sparkles className="w-8 h-8 shadow-neon-cyan" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center max-w-2xl"
      >
        <h1 className="text-4xl md:text-6xl font-black mb-4 text-neon-gradient tracking-wider uppercase drop-shadow-[0_0_10px_rgba(255,79,216,0.5)]">
          SIL NAILS ARTS
        </h1>
        <p className="text-[#FFEAF4] text-lg md:text-xl mb-8 font-light tracking-wide">
          MANICURA PROFESIONAL • DISEÑOS PERSONALIZADOS
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            onClick={() => setActiveSection('gallery')}
            className="bg-gradient-to-r from-[#FF4FD8] to-[#9B4DFF] hover:from-[#E85BA8] hover:to-[#A56CC1] text-white px-8 py-6 text-lg rounded-full shadow-[0_0_30px_rgba(255,79,216,0.4)] transition-all duration-300 border border-[#FFEAF4]/20"
          >
            Ver Galería
          </Button>
          <Button
            onClick={() => setActiveSection('appointments')}
            className="bg-gradient-to-r from-[#9B4DFF] to-[#3FE0FF] hover:from-[#A56CC1] hover:to-[#3FE0FF]/80 text-white px-8 py-6 text-lg rounded-full shadow-[0_0_30px_rgba(155,77,255,0.4)] transition-all duration-300 border border-[#FFEAF4]/20"
          >
            Reservar Turno
          </Button>
        </div>

        {/* Business Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm md:text-base">
           <div className="bg-[#2d1b36]/50 p-4 rounded-xl border border-[#FF4FD8]/20 backdrop-blur-sm hover:border-[#FF4FD8]/60 transition-colors shadow-[0_0_15px_rgba(255,79,216,0.1)]">
             <Clock className="w-6 h-6 text-[#FF4FD8] mx-auto mb-2" />
             <h3 className="font-bold text-white mb-1">Horarios</h3>
             <p className="text-[#FFEAF4]">Lun - Sáb: 08:00 - 18:00</p>
           </div>
           
           <div className="bg-[#2d1b36]/50 p-4 rounded-xl border border-[#9B4DFF]/20 backdrop-blur-sm hover:border-[#9B4DFF]/60 transition-colors shadow-[0_0_15px_rgba(155,77,255,0.1)]">
             <Phone className="w-6 h-6 text-[#9B4DFF] mx-auto mb-2" />
             <h3 className="font-bold text-white mb-1">WhatsApp</h3>
             <p className="text-[#FFEAF4]">{SITE_CONFIG.owner.phone}</p>
           </div>
           
           <div className="bg-[#2d1b36]/50 p-4 rounded-xl border border-[#3FE0FF]/20 backdrop-blur-sm hover:border-[#3FE0FF]/60 transition-colors shadow-[0_0_15px_rgba(63,224,255,0.1)]">
             <Instagram className="w-6 h-6 text-[#3FE0FF] mx-auto mb-2" />
             <h3 className="font-bold text-white mb-1">Instagram</h3>
             <p className="text-[#FFEAF4]">{SITE_CONFIG.owner.instagram}</p>
           </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HomeScreen;