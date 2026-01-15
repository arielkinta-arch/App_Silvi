import { SITE_CONFIG } from '@/data/siteConfig';

const getAdminConfig = () => {
  const stored = localStorage.getItem('admin_config');
  return stored ? JSON.parse(stored) : null;
};

// This function simulates sending a notification via WhatsApp Cloud API
// In a real production environment, this should be done via a backend to protect the token
export const sendBookingNotification = async (booking) => {
  const config = getAdminConfig();
  
  if (!config?.whatsapp?.enabled || !config?.whatsapp?.token) {
    console.warn('WhatsApp service not configured or disabled');
    return { success: false, error: 'Service disabled' };
  }

  const { token, phoneId, recipientPhone } = config.whatsapp;
  
  // Format the message content
  // Since we might not have a pre-approved template, we'll try to use a standard message text
  // NOTE: For free-form text, the business must initiate the conversation within 24h, 
  // or use a pre-approved template.
  const messageBody = `✨ *NUEVO TURNO SOLICITADO* ✨\n\n` +
    `👤 *Cliente:* ${booking.firstName} ${booking.lastName}\n` +
    `📞 *Tel:* ${booking.phone}\n` +
    `💅 *Servicio:* ${booking.service}\n` +
    `📅 *Fecha:* ${booking.dateStr}\n` +
    `⏰ *Hora:* ${booking.time}\n` +
    `💬 *Comentarios:* ${booking.comments || 'Ninguno'}\n` +
    `🔢 *ID Turno:* #${booking.id}\n\n` +
    `Para aceptar y agendar en Calendar, respondé:\n` +
    `*ACEPTAR #${booking.id}*`;

  try {
    const response = await fetch(`https://graph.facebook.com/v17.0/${phoneId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: recipientPhone,
        type: 'text',
        text: { body: messageBody }
      })
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error?.message || 'Error sending WhatsApp');
    }

    return { success: true, data };
  } catch (error) {
    console.error('WhatsApp API Error:', error);
    return { success: false, error: error.message };
  }
};

// Function to handle the acceptance logic
// NOTE: This logic normally runs on a backend server receiving Webhooks
export const processIncomingMessage = async (messageText) => {
  const match = messageText.match(/ACEPTAR #(\d+)/i);
  if (!match) return { success: false, reason: 'Invalid format' };

  const bookingId = parseInt(match[1]);
  const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
  
  const bookingIndex = bookings.findIndex(b => b.id === bookingId);
  if (bookingIndex === -1) return { success: false, reason: 'Booking not found' };

  // Update booking status
  bookings[bookingIndex].status = 'confirmed';
  localStorage.setItem('bookings', JSON.stringify(bookings));

  // Sync with Google Calendar
  const calendarResult = await createCalendarEvent(bookings[bookingIndex]);

  return { 
    success: true, 
    booking: bookings[bookingIndex],
    calendarSync: calendarResult 
  };
};

const createCalendarEvent = async (booking) => {
  const config = getAdminConfig();
  if (!config?.calendar?.enabled || !config?.calendar?.accessToken) {
    return { success: false, error: 'Calendar disabled' };
  }

  const { calendarId, accessToken } = config.calendar;

  // Calculate times
  const [hours, minutes] = booking.time.split(':');
  const startDateTime = new Date(booking.date);
  startDateTime.setHours(parseInt(hours), parseInt(minutes));
  
  const endDateTime = new Date(startDateTime);
  endDateTime.setHours(startDateTime.getHours() + 2); // Assume 2 hour duration

  const event = {
    summary: `${booking.firstName} ${booking.lastName} - ${booking.service}`,
    description: `Tel: ${booking.phone}\nComentarios: ${booking.comments || ''}\nID: ${booking.id}`,
    start: {
      dateTime: startDateTime.toISOString(),
      timeZone: 'America/Argentina/Buenos_Aires'
    },
    end: {
      dateTime: endDateTime.toISOString(),
      timeZone: 'America/Argentina/Buenos_Aires'
    }
  };

  try {
    const response = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event)
    });

    if (!response.ok) throw new Error('Failed to create calendar event');
    return { success: true };
  } catch (error) {
    console.error('Calendar API Error:', error);
    return { success: false, error: error.message };
  }
};