import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Calendar as CalendarIcon, MessageCircle, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { SERVICES } from '@/data/servicesData';
import { SITE_CONFIG } from '@/data/siteConfig';
import { sendBookingNotification } from '@/services/whatsappService';

const BookingForm = ({ selectedDate, selectedTime }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    service: '',
    comments: '',
    deposit: false,
  });
  const [aliasCopied, setAliasCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const ALIAS = "silvina.vangel.mp";

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const copyAlias = () => {
    navigator.clipboard.writeText(ALIAS);
    setAliasCopied(true);
    toast({
      title: "✓ Alias copiado",
      description: "Podés pegarlo en Mercado Pago para realizar el pago.",
    });
    setTimeout(() => setAliasCopied(false), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedDate || !selectedTime) {
      toast({
        title: '⚠️ Faltan datos',
        description: 'Seleccioná fecha y hora.',
        variant: 'destructive',
      });
      return;
    }

    if (!formData.deposit) {
       toast({
        title: '⚠️ Seña requerida',
        description: 'Debes confirmar el pago de la seña.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    // Create booking object
    const newBooking = {
      ...formData,
      date: selectedDate.toISOString(),
      dateStr: selectedDate.toLocaleDateString('es-AR'),
      time: selectedTime,
      id: Date.now(), // ID needed for the acceptance logic
      status: 'pending', // 'confirmed' only after WhatsApp reply
      createdAt: new Date().toISOString(),
    };

    // Store locally
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    // Send WhatsApp Notification
    const waResult = await sendBookingNotification(newBooking);

    if (waResult.success) {
      toast({
        title: '✨ ¡Solicitud Enviada!',
        description: 'Silvina ha sido notificada por WhatsApp. Recibirás confirmación pronto.',
        duration: 5000,
      });
    } else {
      // Fallback if API fails (e.g. not configured)
      toast({
        title: '⚠️ Aviso',
        description: 'No se pudo enviar el WhatsApp automático. Por favor avisá a Silvina manualmente.',
        variant: "warning"
      });
      
      // Open WhatsApp Web as fallback
      const text = `Hola Silvina, reservé un turno para el ${newBooking.dateStr} a las ${newBooking.time}. Soy ${newBooking.firstName}.`;
      window.open(`https://wa.me/541139363891?text=${encodeURIComponent(text)}`, '_blank');
    }

    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      phone: '',
      service: '',
      comments: '',
      deposit: false,
    });
    setIsSubmitting(false);
  };

  return (
    <div className={`bg-[#2d1b36]/50 backdrop-blur-xl rounded-2xl p-6 border border-[#3FE0FF]/20 shadow-[0_0_40px_rgba(63,224,255,0.1)] h-full transition-opacity duration-300 ${(!selectedDate || !selectedTime) ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
      <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-[#3FE0FF] to-[#9B4DFF] bg-clip-text text-transparent drop-shadow-[0_0_5px_#3FE0FF]">
        Confirmar Reserva
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName" className="text-[#FFEAF4] mb-2 block">Nombre *</Label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              className="w-full px-4 py-2 bg-[#1a0b1c]/50 border border-[#FF4FD8]/30 rounded-lg text-white focus:border-[#FF4FD8] focus:ring-1 focus:ring-[#FF4FD8] outline-none"
              required
            />
          </div>
          <div>
            <Label htmlFor="lastName" className="text-[#FFEAF4] mb-2 block">Apellido *</Label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              className="w-full px-4 py-2 bg-[#1a0b1c]/50 border border-[#FF4FD8]/30 rounded-lg text-white focus:border-[#FF4FD8] focus:ring-1 focus:ring-[#FF4FD8] outline-none"
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="phone" className="text-[#FFEAF4] mb-2 block">Teléfono (con código de área) *</Label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="Ej: 11 1234 5678"
            className="w-full px-4 py-2 bg-[#1a0b1c]/50 border border-[#9B4DFF]/30 rounded-lg text-white focus:border-[#9B4DFF] focus:ring-1 focus:ring-[#9B4DFF] outline-none"
            required
          />
        </div>

        <div>
          <Label htmlFor="service" className="text-[#FFEAF4] mb-2 block">Servicio *</Label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleInputChange}
            className="w-full px-4 py-2 bg-[#1a0b1c]/50 border border-[#3FE0FF]/30 rounded-lg text-white focus:border-[#3FE0FF] focus:ring-1 focus:ring-[#3FE0FF] outline-none"
            required
          >
            <option value="">Elegí un servicio...</option>
            {SERVICES.map((category) => (
              <optgroup key={category.category} label={category.category}>
                {category.items.map((service) => (
                  <option key={service.name} value={service.name}>
                    {service.name} - ${service.price}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="comments" className="text-[#FFEAF4] mb-2 block">Comentarios (opcional)</Label>
          <textarea
            id="comments"
            name="comments"
            value={formData.comments}
            onChange={handleInputChange}
            rows={3}
            placeholder="Algún detalle especial o preferencia..."
            className="w-full px-4 py-2 bg-[#1a0b1c]/50 border border-[#9B4DFF]/30 rounded-lg text-white placeholder:text-gray-500 focus:border-[#9B4DFF] focus:ring-1 focus:ring-[#9B4DFF] outline-none resize-none"
          />
        </div>

        {/* Payment Information Card */}
        <div className="p-4 bg-[#1a0b1c]/70 rounded-xl border border-[#009EE3]/40 shadow-[0_0_15px_rgba(0,158,227,0.15)] space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <img 
              src="https://logotipoz.com/wp-content/uploads/2021/10/versio-horitzontal-logo-mercadopago.png" 
              alt="Mercado Pago" 
              className="h-5 object-contain brightness-0 invert" 
            />
            <h4 className="text-[#009EE3] font-bold">Información de Pago</h4>
          </div>
          
          <div className="bg-[#2d1b36] p-3 rounded-lg border border-[#009EE3]/20 space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Seña requerida:</span>
              <span className="text-white font-bold">$5.000</span>
            </div>
            <div className="pt-2 border-t border-gray-700">
              <p className="text-xs text-gray-400 mb-2">Alias de Mercado Pago:</p>
              <div className="flex items-center justify-between bg-[#1a0b1c] p-2 rounded-lg border border-[#009EE3]/30">
                <span className="text-[#009EE3] font-mono text-sm font-bold pl-2">{ALIAS}</span>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={copyAlias}
                  className={`h-8 transition-all duration-300 ${
                    aliasCopied 
                      ? 'text-green-400 hover:text-green-300 hover:bg-green-500/20' 
                      : 'text-[#009EE3] hover:text-white hover:bg-[#009EE3]'
                  }`}
                >
                  {aliasCopied ? (
                    <>
                      <Check className="w-4 h-4 mr-1" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-1" />
                      Copiar
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 mt-4 pt-3 border-t border-gray-700">
            <input
              type="checkbox"
              id="deposit"
              name="deposit"
              checked={formData.deposit}
              onChange={handleInputChange}
              className="mt-1 w-5 h-5 rounded border-[#009EE3]/50 bg-[#1a0b1c] text-[#009EE3] focus:ring-[#009EE3] cursor-pointer"
            />
            <Label htmlFor="deposit" className="text-[#FFEAF4] text-sm leading-tight cursor-pointer">
              Confirmo que he realizado el pago de la seña.
            </Label>
          </div>
        </div>

        <div className="text-center pt-2 space-y-3">
           {selectedDate && selectedTime && (
             <div className="p-3 bg-[#3FE0FF]/10 rounded-lg border border-[#3FE0FF]/30">
               <p className="text-sm text-[#3FE0FF] font-semibold flex items-center justify-center gap-2">
                 <CalendarIcon className="w-4 h-4" />
                 {selectedDate.toLocaleDateString('es-AR')} - {selectedTime}hs
               </p>
             </div>
           )}
           
           <Button
            type="submit"
            disabled={isSubmitting || !selectedDate || !selectedTime}
            className="w-full bg-gradient-to-r from-[#FF4FD8] via-[#9B4DFF] to-[#3FE0FF] hover:from-[#E85BA8] hover:via-[#A56CC1] hover:to-[#3FE0FF] text-white py-6 text-lg rounded-lg shadow-[0_0_20px_rgba(255,79,216,0.3)] transition-all duration-300 font-bold tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Enviando...' : (
              <>
                <MessageCircle className="w-5 h-5 mr-2" />
                Solicitar Turno
              </>
            )}
          </Button>
          
          <p className="text-xs text-gray-400 mt-2">
            Se enviará una notificación automática al WhatsApp de Silvina.
          </p>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;