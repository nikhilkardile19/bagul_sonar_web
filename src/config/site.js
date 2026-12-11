// Business details shown across the website.
// Replace the bracketed placeholders with real information before going live.
// Later these values will come from the admin panel's Website Settings.

export const site = {
  name: 'Bagul Sonar',
  tagline: 'Fine Indian Jewellery',
  announcement: 'Celebrating Every Moment with Timeless Jewellery',
  // WhatsApp number in international format, digits only (e.g. 919876543210).
  whatsappNumber: '910000000000',
  phone: '0253 - 1234567',
  email: 'emaple@gmail.com',
  address: '3MF7+C27, Girnare Rd, Girnare, Maharashtra 422203',
  hours: '10:00 AM to 06:00 PM',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('3MF7+C27, Girnare Rd, Girnare, Maharashtra 422203'),
  social: {
    instagram: '#',
    facebook: '#',
    youtube: '#',
  },
  siteUrl: typeof window !== 'undefined' ? window.location.origin : '',
}

export const isPlaceholder = (v) => typeof v === 'string' && v.startsWith('[')
