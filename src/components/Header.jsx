import React from 'react';
import { motion } from 'framer-motion';
import { Home, Image, Calendar, DollarSign, Settings, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = ({ activeSection, setActiveSection, isEditMode, setIsEditMode }) => {
  const navItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'gallery', label: 'Galería', icon: Image },
    { id: 'appointments', label: 'Turnos', icon: Calendar },
    { id: 'prices', label: 'Precios', icon: DollarSign },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#1a0b1c]/80 border-b border-[#FF4FD8]/30 shadow-[0_4px_30px_rgba(255,79,216,0.1)]">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <nav className="w-full md:w-auto overflow-x-auto">
          <ul className="flex justify-center md:justify-start gap-2 min-w-max">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <motion.button
                    onClick={() => setActiveSection(item.id)}
                    className={`relative px-4 py-2 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 text-sm md:text-base ${
                      activeSection === item.id
                        ? 'bg-gradient-to-r from-[#FF4FD8] via-[#9B4DFF] to-[#3FE0FF] text-white shadow-[0_0_20px_rgba(255,79,216,0.6)]'
                        : 'bg-[#2d1b36]/50 text-[#FFEAF4] hover:text-white hover:bg-[#2d1b36]/80 hover:shadow-[0_0_10px_rgba(155,77,255,0.3)]'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="inline">{item.label}</span>
                    {activeSection === item.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-[#FF4FD8] via-[#9B4DFF] to-[#3FE0FF] rounded-full -z-10"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Tools Section */}
        <div className="flex items-center gap-2">
          {/* Admin Config Button */}
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setActiveSection('admin')}
            className={`rounded-full p-2 h-10 w-10 transition-colors ${
              activeSection === 'admin'
                ? 'bg-[#3FE0FF]/20 text-[#3FE0FF]' 
                : 'bg-[#2d1b36] text-gray-400 hover:text-white hover:bg-[#2d1b36]/80'
            }`}
            title="Configuración Admin"
          >
            <Settings className="w-5 h-5" />
          </Button>

          {/* Edit Mode Toggle */}
          <div className="flex items-center gap-2 ml-2 pl-2 border-l border-gray-700">
            <span className="hidden md:block text-xs text-[#FFEAF4]/60 uppercase tracking-wider font-bold">
              {isEditMode ? 'Edición' : 'Vista'}
            </span>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsEditMode(!isEditMode)}
              className={`rounded-full p-2 h-10 w-10 transition-colors ${
                isEditMode 
                  ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                  : 'bg-[#2d1b36] text-[#FFEAF4] hover:bg-[#3FE0FF]/20 hover:text-[#3FE0FF]'
              }`}
              title={isEditMode ? "Desactivar Edición" : "Activar Edición"}
            >
              <Lock className={`w-4 h-4 ${isEditMode ? 'hidden' : 'block'}`} />
              <span className={`text-xs font-bold ${isEditMode ? 'block' : 'hidden'}`}>ON</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;