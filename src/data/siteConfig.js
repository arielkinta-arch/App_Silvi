// DEVELOPER NOTE: Use this file to manually control site-wide settings in code.
// You can upload a logo by replacing the URL below with your local path or an external URL.

export const SITE_CONFIG = {
  logo: {
    // Set to true to force this configuration, false to allow UI uploads to take precedence
    useManual: true, 
    // Type can be 'image' or 'video'
    type: 'image',
    // Put your image URL here. Example: '/logo.png' (if in public folder) or an external URL
    url: 'https://horizons-cdn.hostinger.com/0221f964-ebc4-4ffd-a5e2-b092b74ecc85/28b25a4f277c342dc04fc0b2573b31f2.png', 
    alt: 'SIL NAILS ARTS wings design with "BEAUTY-STUDIO" subtitle'
  },
  owner: {
    email: "silvinavangelchivi@gmail.com",
    phone: "11 3936-3891",
    instagram: "@sil.nails.arts"
  },
  schedule: {
    days: [2, 3, 4, 5, 6], // Tuesday (2) to Saturday (6)
    hours: {
      default: ['08:00', '10:00', '15:00', '17:00'], // Tue-Fri
      6: ['08:00', '10:00', '15:00', '17:00', '19:00'] // Saturday specific
    }
  }
};