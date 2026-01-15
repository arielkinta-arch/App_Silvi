import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Calendar = ({ selectedDate, setSelectedDate }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const daysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const firstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const renderCalendarDays = () => {
    const days = [];
    const totalDays = daysInMonth(currentMonth);
    const firstDay = firstDayOfMonth(currentMonth);
    const today = new Date();

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="aspect-square" />);
    }

    // Calendar days
    for (let day = 1; day <= totalDays; day++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
      const isToday = date.toDateString() === today.toDateString();
      const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
      const isPast = date < today.setHours(0,0,0,0) && !isToday; // Strict past check
      const isSunday = date.getDay() === 0;
      const isDisabled = isPast || isSunday;

      days.push(
        <motion.button
          key={day}
          onClick={() => !isDisabled && setSelectedDate(date)}
          disabled={isDisabled}
          whileHover={!isDisabled ? { scale: 1.1 } : {}}
          whileTap={!isDisabled ? { scale: 0.95 } : {}}
          className={`aspect-square rounded-lg flex items-center justify-center font-semibold transition-all duration-300 relative text-sm sm:text-base ${
            isDisabled
              ? 'text-gray-700 cursor-not-allowed bg-[#1a0b1c]/30'
              : isSelected
              ? 'bg-gradient-to-br from-[#FF4FD8] via-[#9B4DFF] to-[#3FE0FF] text-white shadow-[0_0_15px_rgba(255,79,216,0.5)] z-10'
              : isToday
              ? 'bg-[#2d1b36] text-[#FF4FD8] border border-[#FF4FD8]/50 shadow-[0_0_10px_rgba(255,79,216,0.2)]'
              : 'bg-[#1a0b1c]/50 text-[#FFEAF4] hover:bg-[#2d1b36] hover:text-white border border-transparent hover:border-[#9B4DFF]/30'
          }`}
        >
          {day}
          {isSelected && (
            <motion.div
              layoutId="selected-day"
              className="absolute inset-0 bg-gradient-to-br from-[#FF4FD8] via-[#9B4DFF] to-[#3FE0FF] rounded-lg -z-10"
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          )}
        </motion.button>
      );
    }

    return days;
  };

  return (
    <div className="bg-[#2d1b36]/50 backdrop-blur-xl rounded-2xl p-6 border border-[#FF4FD8]/20 shadow-[0_0_40px_rgba(255,79,216,0.1)] h-full">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <Button
          onClick={goToPreviousMonth}
          variant="ghost"
          size="icon"
          className="text-[#FF4FD8] hover:text-[#E85BA8] hover:bg-[#2d1b36]"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>

        <h3 className="text-xl sm:text-2xl font-bold text-neon-gradient">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>

        <Button
          onClick={goToNextMonth}
          variant="ghost"
          size="icon"
          className="text-[#3FE0FF] hover:text-[#3FE0FF]/80 hover:bg-[#2d1b36]"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map((day) => (
          <div key={day} className={`text-center text-xs sm:text-sm font-semibold ${day === 'Dom' ? 'text-red-900/50' : 'text-[#D7B7E8]'}`}>
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {renderCalendarDays()}
      </div>

      {/* Legend */}
      <div className="mt-6 flex gap-4 justify-center text-xs text-[#D7B7E8]">
         <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-gradient-to-br from-[#FF4FD8] to-[#3FE0FF]"></div>
            <span>Seleccionado</span>
         </div>
         <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-[#1a0b1c] border border-gray-700"></div>
            <span>Disponible</span>
         </div>
      </div>
    </div>
  );
};

export default Calendar;