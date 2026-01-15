import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SERVICES } from '@/data/servicesData';
const PriceList = () => {
  return <div className="container mx-auto px-4 py-12">
      <motion.div initial={{
      opacity: 0,
      y: -20
    }} animate={{
      opacity: 1,
      y: 0
    }} className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-neon-gradient drop-shadow-[0_0_10px_rgba(255,79,216,0.5)]">
          Servicios y Precios
        </h2>
        <p className="text-[#FFEAF4] text-lg">Calidad Y Diseños</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {SERVICES.map((category, categoryIndex) => <motion.div key={category.category} initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: categoryIndex * 0.1
      }} className="bg-[#2d1b36]/50 backdrop-blur-xl rounded-2xl p-6 border border-[#FF4FD8]/20 shadow-[0_0_30px_rgba(255,79,216,0.1)] hover:shadow-[0_0_50px_rgba(255,79,216,0.2)] hover:border-[#FF4FD8]/40 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF4FD8] via-[#9B4DFF] to-[#3FE0FF] flex items-center justify-center shadow-[0_0_15px_rgba(255,79,216,0.4)]">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#FF4FD8] to-[#9B4DFF] bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(255,79,216,0.3)]">
                {category.category}
              </h3>
            </div>

            <div className="space-y-4">
              {category.items.map((service, serviceIndex) => <motion.div key={service.name} initial={{
            opacity: 0,
            x: -10
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            delay: categoryIndex * 0.1 + serviceIndex * 0.05
          }} className="flex justify-between items-start group hover:bg-[#1a0b1c]/50 p-3 rounded-lg transition-all duration-300">
                  <div className="flex-1">
                    <p className="font-semibold text-white group-hover:text-[#FF4FD8] transition-colors duration-300">
                      {service.name}
                    </p>
                    {service.description && <p className="text-sm text-[#D7B7E8] mt-1">{service.description}</p>}
                  </div>
                  <span className="text-lg font-bold bg-gradient-to-r from-[#3FE0FF] to-[#9B4DFF] bg-clip-text text-transparent ml-4">
                    ${service.price}
                  </span>
                </motion.div>)}
            </div>
          </motion.div>)}
      </div>
    </div>;
};
export default PriceList;