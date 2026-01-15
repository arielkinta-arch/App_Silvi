import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Lock, MessageCircle, Calendar as CalendarIcon, CheckCircle, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { ADMIN_CONFIG_DEFAULT } from '@/data/adminConfigData';
import { processIncomingMessage } from '@/services/whatsappService';

const AdminConfig = () => {
  const { toast } = useToast();
  const [config, setConfig] = useState(ADMIN_CONFIG_DEFAULT);
  const [testId, setTestId] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('admin_config');
    if (stored) {
      setConfig(JSON.parse(stored));
    }
  }, []);

  const handleChange = (section, field, value) => {
    setConfig(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    localStorage.setItem('admin_config', JSON.stringify(config));
    toast({
      title: "Configuración Guardada",
      description: "Las credenciales han sido actualizadas localmente.",
    });
  };

  const handleSimulateReply = async () => {
    if (!testId) {
      toast({ title: "Error", description: "Ingresa un ID de turno", variant: "destructive" });
      return;
    }
    
    toast({ title: "Procesando...", description: `Simulando respuesta "ACEPTAR #${testId}"` });
    
    const result = await processIncomingMessage(`ACEPTAR #${testId}`);
    
    if (result.success) {
      toast({ 
        title: "¡Éxito!", 
        description: `Turno confirmado y evento de calendario ${result.calendarSync.success ? 'creado' : 'fallido'}` 
      });
    } else {
      toast({ 
        title: "Error", 
        description: result.reason || result.error, 
        variant: "destructive" 
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto bg-[#2d1b36]/80 backdrop-blur-xl p-8 rounded-2xl border border-[#FF4FD8]/20"
      >
        <div className="flex items-center gap-4 mb-8">
          <SettingsIcon className="w-8 h-8 text-[#FF4FD8]" />
          <h2 className="text-3xl font-bold text-white">Panel de Configuración</h2>
        </div>

        <div className="space-y-8">
          {/* WhatsApp Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-700 pb-2">
              <h3 className="text-xl font-semibold text-[#3FE0FF] flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                WhatsApp Cloud API
              </h3>
              <div className="flex items-center gap-2">
                <Label htmlFor="wa-enabled" className="text-sm text-gray-300">Activar</Label>
                <input
                  type="checkbox"
                  id="wa-enabled"
                  checked={config.whatsapp.enabled}
                  onChange={(e) => handleChange('whatsapp', 'enabled', e.target.checked)}
                  className="accent-[#3FE0FF]"
                />
              </div>
            </div>

            <div className="grid gap-4">
              <div>
                <Label className="text-gray-300">Phone Number ID</Label>
                <input
                  type="text"
                  value={config.whatsapp.phoneId}
                  onChange={(e) => handleChange('whatsapp', 'phoneId', e.target.value)}
                  className="w-full mt-1 p-2 bg-[#1a0b1c] rounded border border-gray-700 text-white font-mono text-sm"
                  placeholder="Ej: 10567..."
                />
              </div>
              <div>
                <Label className="text-gray-300">Permanent Access Token</Label>
                <input
                  type="password"
                  value={config.whatsapp.token}
                  onChange={(e) => handleChange('whatsapp', 'token', e.target.value)}
                  className="w-full mt-1 p-2 bg-[#1a0b1c] rounded border border-gray-700 text-white font-mono text-sm"
                  placeholder="EAAG..."
                />
              </div>
              <div>
                <Label className="text-gray-300">Teléfono Destino (Silvina)</Label>
                <input
                  type="text"
                  value={config.whatsapp.recipientPhone}
                  onChange={(e) => handleChange('whatsapp', 'recipientPhone', e.target.value)}
                  className="w-full mt-1 p-2 bg-[#1a0b1c] rounded border border-gray-700 text-white font-mono text-sm"
                />
              </div>
            </div>
          </section>

          {/* Calendar Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-700 pb-2">
              <h3 className="text-xl font-semibold text-[#9B4DFF] flex items-center gap-2">
                <CalendarIcon className="w-5 h-5" />
                Google Calendar Integration
              </h3>
              <div className="flex items-center gap-2">
                <Label htmlFor="cal-enabled" className="text-sm text-gray-300">Activar</Label>
                <input
                  type="checkbox"
                  id="cal-enabled"
                  checked={config.calendar.enabled}
                  onChange={(e) => handleChange('calendar', 'enabled', e.target.checked)}
                  className="accent-[#9B4DFF]"
                />
              </div>
            </div>

            <div className="grid gap-4">
              <div>
                <Label className="text-gray-300">Calendar ID</Label>
                <input
                  type="text"
                  value={config.calendar.calendarId}
                  onChange={(e) => handleChange('calendar', 'calendarId', e.target.value)}
                  className="w-full mt-1 p-2 bg-[#1a0b1c] rounded border border-gray-700 text-white font-mono text-sm"
                />
              </div>
              <div>
                <Label className="text-gray-300">OAuth Access Token (Write Scope)</Label>
                <input
                  type="password"
                  value={config.calendar.accessToken}
                  onChange={(e) => handleChange('calendar', 'accessToken', e.target.value)}
                  className="w-full mt-1 p-2 bg-[#1a0b1c] rounded border border-gray-700 text-white font-mono text-sm"
                  placeholder="ya29..."
                />
                <p className="text-xs text-gray-500 mt-1">
                  Nota: Los tokens de acceso expiran. En producción real se requiere un backend para refrescarlos.
                </p>
              </div>
            </div>
          </section>

          <Button 
            onClick={handleSave}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3"
          >
            <Save className="w-4 h-4 mr-2" /> Guardar Configuración
          </Button>

          {/* Simulation Tool */}
          <div className="mt-8 pt-8 border-t border-gray-700">
            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-500" />
              Simulador de Webhook (Testing)
            </h4>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="ID de Turno (ej: 170482...)" 
                value={testId}
                onChange={(e) => setTestId(e.target.value)}
                className="flex-1 p-2 bg-[#1a0b1c] rounded border border-gray-700 text-white"
              />
              <Button onClick={handleSimulateReply} variant="outline" className="border-yellow-500 text-yellow-500 hover:bg-yellow-500/10">
                Simular "ACEPTAR"
              </Button>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Usa esto para simular que Silvina respondió "ACEPTAR #ID" por WhatsApp. Esto activará la lógica de confirmación y creación de evento en Calendar.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Quick icon component for internal use
const SettingsIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
);

export default AdminConfig;