import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Phone, Instagram, CalendarX } from 'lucide-react';
import Calendar from '@/components/Calendar';
import BookingForm from '@/components/BookingForm';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/siteConfig';

const Appointments = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Load existing bookings on mount
    const savedBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    setBookings(savedBookings);
  }, [selectedDate]); // Refresh if date changes just in case

  // Available 2-hour slots
  const allTimeSlots = [
    '08:00',
    '10:00',
    '14:00',
    '16:00',
    '18:00'
  ];

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setSelectedTime(null); // Reset time when date changes
  };

  const isSlotBooked = (time) => {
    if (!selectedDate) return false;
    
    // We compare based on the date string YYYY-MM-DD
    // Using local timezone conversion to ensure "today" matches correctly
    const checkDateStr = selectedDate.toLocaleDateString('en-CA'); // YYYY-MM-DD format
    
    return bookings.some(booking => {
      // Booking date stored as ISO string, but we compare the date part
      // We stored booking.dateStr in the new BookingForm, but let's support legacy booking.date
      const bookingDate = booking.dateStr || new Date(booking.date).toLocaleDateString('en-CA');
      return bookingDate === checkDateStr && booking.time === time;
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-neon-gradient drop-shadow-[0_0_10px_rgba(255,79,216,0.5)]">
          Reservá tu Turno
        </h2>
        <p className="text-[#FFEAF4] text-lg">Seleccioná fecha y hora para tu sesión de belleza</p>
        
        {/* Social Links Section */}
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <Button
            asChild
            className="bg-green-600 hover:bg-green-700 text-white gap-2 rounded-full px-6 shadow-neon-pink border border-green-400/30"
          >
            <a href={`https://wa.me/${SITE_CONFIG.owner.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer">
              <Phone className="w-4 h-4" />
              WhatsApp: {SITE_CONFIG.owner.phone}
            </a>
          </Button>
          <Button
             asChild
             className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white gap-2 rounded-full px-6 shadow-neon-violet border border-purple-400/30"
          >
            <a href="https://www.instagram.com/sil.nails.arts?igsh=MW0zMjh0ZG9xN2NmbA==" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-4 h-4" />
              {SITE_CONFIG.owner.instagram}
            </a>
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
        {/* Calendar Column */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Calendar selectedDate={selectedDate} setSelectedDate={handleDateChange} />
        </motion.div>

        {/* Time Slots Column - Only visible when date selected */}
        <motion.div 
          className="lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: selectedDate ? 1 : 0.5, y: 0 }}
          transition={{ delay: 0.3 }}
        >
           <div className={`bg-[#2d1b36]/50 backdrop-blur-xl rounded-2xl p-6 border border-[#9B4DFF]/20 shadow-[0_0_40px_rgba(155,77,255,0.1)] h-full transition-all duration-300 ${!selectedDate ? 'pointer-events-none opacity-50 grayscale' : ''}`}>
             <div className="flex items-center gap-2 mb-6 justify-center lg:justify-start">
               <Clock className="w-5 h-5 text-[#9B4DFF]" />
               <h3 className="text-xl font-bold text-white">Horarios</h3>
             </div>
             
             <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
               {allTimeSlots.map((time) => {
                 const isBooked = isSlotBooked(time);
                 return (
                   <motion.button
                     key={time}
                     onClick={() => !isBooked && setSelectedTime(time)}
                     disabled={isBooked}
                     whileHover={!isBooked ? { scale: 1.02 } : {}}
                     whileTap={!isBooked ? { scale: 0.98 } : {}}
                     className={`py-3 px-4 rounded-xl font-semibold transition-all duration-300 border relative overflow-hidden ${
                       isBooked
                       ? 'bg-red-900/20 border-red-500/30 text-gray-500 cursor-not-allowed'
                       : selectedTime === time
                         ? 'bg-[#9B4DFF] border-[#9B4DFF] text-white shadow-[0_0_15px_rgba(155,77,255,0.4)]'
                         : 'bg-[#1a0b1c]/50 border-[#9B4DFF]/10 text-[#FFEAF4] hover:bg-[#2d1b36] hover:text-[#9B4DFF] hover:border-[#9B4DFF]/30'
                     }`}
                   >
                     {time}
                     {isBooked && (
                       <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px]">
                         <span className="text-xs text-red-400 font-bold uppercase rotate-12 border border-red-400 px-1 rounded">Reservado</span>
                       </div>
                     )}
                   </motion.button>
                 );
               })}
             </div>
             {selectedDate && (
               <p className="text-center text-xs text-gray-500 mt-4">
                 * Horarios disponibles para el {selectedDate.toLocaleDateString('es-AR')}
               </p>
             )}
           </div>
        </motion.div>

        {/* Booking Form Column */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <BookingForm selectedDate={selectedDate} selectedTime={selectedTime} />
        </motion.div>
      </div>
    </div>
  );
};

export default Appointments;