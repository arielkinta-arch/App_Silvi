export const ADMIN_CONFIG_DEFAULT = {
  whatsapp: {
    enabled: false,
    token: '', // WhatsApp Cloud API Token
    phoneId: '', // Phone Number ID
    recipientPhone: '541139363891', // Silvina's number
    templateName: 'booking_notification'
  },
  calendar: {
    enabled: false,
    apiKey: '', // Google Calendar API Key
    calendarId: 'silvinavangelchivi@gmail.com',
    accessToken: '' // OAuth Access Token for writing events
  }
};