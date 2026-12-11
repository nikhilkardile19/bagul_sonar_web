// Business details shown across the website.
// Replace the bracketed placeholders with real information before going live.
// Later these values will come from the admin panel's Website Settings.

export const site = {
  name: 'Bagul Sonar',
  tagline: 'Fine Indian Jewellery',
  announcement: 'Celebrating Every Moment with Timeless Jewellery',
  // WhatsApp number in international format, digits only (e.g. 919876543210).
  whatsappNumber: '910000000000',
  phone: '[CONTACT NUMBER]',
  email: '[EMAIL ADDRESS]',
  address: '[SHOP ADDRESS]',
  hours: '[OPENING HOURS]',
  mapsUrl: 'https://maps.google.com/',
  social: {
    instagram: '#',
    facebook: '#',
    youtube: '#',
  },
  siteUrl: typeof window !== 'undefined' ? window.location.origin : '',
}

export const isPlaceholder = (v) => typeof v === 'string' && v.startsWith('[')
