import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import HomeScreen from '@/components/HomeScreen';
import Gallery from '@/components/Gallery';
import Appointments from '@/components/Appointments';
import PriceList from '@/components/PriceList';
import AdminConfig from '@/components/AdminConfig';
import { Toaster } from '@/components/ui/toaster';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isEditMode, setIsEditMode] = useState(false);

  return (
    <>
      <Helmet>
        <title>Sil Nails Arts - Servicios de Belleza Premium</title>
        <meta name="description" content="Reservá tu turno para uñas y pestañas. Mirá nuestra galería, precios y transformá tu mirada hoy mismo." />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-[#1a0b1c] via-[#2d1b36] to-[#1a0b1c] relative overflow-hidden">
        {/* Animated background effects */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[#F6C1D1]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#3FE0FF]/10 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#9B4DFF]/10 rounded-full blur-3xl animate-pulse delay-500" />
        </div>

        <Header 
          activeSection={activeSection} 
          setActiveSection={setActiveSection}
          isEditMode={isEditMode}
          setIsEditMode={setIsEditMode}
        />
        
        <main className="relative z-10">
          <AnimatePresence mode="wait">
            {activeSection === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <HomeScreen setActiveSection={setActiveSection} isEditMode={isEditMode} />
              </motion.div>
            )}
            
            {activeSection === 'gallery' && (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Gallery isEditMode={isEditMode} />
              </motion.div>
            )}
            
            {activeSection === 'appointments' && (
              <motion.div
                key="appointments"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Appointments />
              </motion.div>
            )}
            
            {activeSection === 'prices' && (
              <motion.div
                key="prices"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <PriceList />
              </motion.div>
            )}

            {activeSection === 'admin' && (
              <motion.div
                key="admin"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <AdminConfig />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        
        <Toaster />
      </div>
    </>
  );
}

export default App;