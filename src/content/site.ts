export const site = {
  name: 'Bit & Byte Ideas',
  url: 'https://www.bitandbyteideas.com',
  tagline: 'Building digital ideas, one bit at a time.',
  heroEyebrow: 'custom-built, not templated',
  heroDescription:
    'We build and run the websites and software small businesses need to grow — so you never have to think about the technical side. Based in San Diego, working with small businesses across the United States.',
  // Proton Calendar booking page (free 30-minute consultation).
  bookingUrl: 'https://calendar.proton.me/bookings#aNZjjs2md7QkO_9KkckJeSl3bg5cn9coDj6K7g_GOFY=',
  githubUrl: 'https://github.com/bit-and-byte-ideas',
  foundedYear: 2024,
  // Cloudflare Web Analytics beacon. The token is a public site identifier (it ships in the HTML).
  analytics: {
    cloudflareBeaconSrc: 'https://static.cloudflareinsights.com/beacon.min.js',
    cloudflareBeaconToken: '45a59432d69e4b82bc51670fb43ec0c0',
  },
  // Geographic targeting (SEO H5): US-wide service, San Diego home base.
  location: {
    city: 'San Diego',
    region: 'CA',
    country: 'US',
    display: 'San Diego, CA',
    areaServed: 'United States',
  },
} as const;
