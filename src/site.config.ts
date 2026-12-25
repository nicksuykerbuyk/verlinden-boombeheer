/** Alle klantgegevens en instellingen op één plek. */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://verlindenboombeheer.be',
  /** workers.dev-adres van de Worker (toont altijd de volledige website). Invullen zodra de Worker gekoppeld is; leeg = klikronde op GitHub wordt overgeslagen */
  previewUrl: '',
  /** Bij de livegang op true zetten: dan test de klikronde het echte domein */
  live: false,

  /**
   * MAINTENANCE MODE
   * true  = verlindenboombeheer.be toont op elk adres enkel het bericht hieronder.
   * false = de volledige website is zichtbaar.
   * Aanpassen, opslaan en pushen naar main: na de build staat het online.
   */
  maintenance: true,
  onderhoud: {
    titel: 'Verlinden Boombeheer verhuist naar Portugal',
    alineas: [
      'Beste klanten en bezoekers,',
      'Jammer genoeg zal ik vanaf nu niet meer reageren op aanvragen in België. Wij zijn namelijk permanent verhuisd naar het mooie Portugal en zetten de zaak daar verder.',
      'Ik wil graag iedereen bedanken die wij de afgelopen jaren mochten helpen en die ons geholpen hebben.',
      'Hopelijk tot ooit nog eens.',
    ],
    ondertekening: 'Serge',
  },

  name: 'Verlinden Boombeheer',
  description: 'Verlinden Boombeheer is een gecertificeerd advies- en onderzoeksbureau voor boombeheer (European Tree Technician/ETT) in de regio Antwerpen.',
  tagline: 'Boomadviseur regio Antwerpen',
  locale: 'nl-BE',
  ogImage: '/og-image.jpg',

  contact: {
    email: 'info@verlindenboombeheer.be',
    phone: '0486 21 50 36',
    phone2: '03 366 62 35',
    address: { street: 'Varenlaan 11', postalCode: '2910', city: 'Essen', country: 'BE' },
    vat: 'BE0700.179.157',
    hours: [
      ['Maandag', '08:00 - 19:00'],
      ['Dinsdag', '08:00 - 19:00'],
      ['Woensdag', '08:00 - 19:00'],
      ['Donderdag', '08:00 - 19:00'],
      ['Vrijdag', '08:00 - 19:00'],
      ['Zaterdag', '09:00 - 13:00'],
      ['Zondag', 'Gesloten'],
    ],
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Over ons', href: '/over/' },
    { label: 'Diensten', href: '/diensten/' },
    { label: 'Contact', href: '/contact/' },
  ],

  socials: {
    facebook: 'https://www.facebook.com/people/Verlinden-Boombeheer/100064047582897/',
    linkedin: 'https://be.linkedin.com/in/serge-verlinden-02805930',
  },

  /** Statistieken via Cloudflare Web Analytics (zonder cookies). Hier leeg laten = geen cookiebanner. */
  analytics: { ga4Id: '', metaPixelId: '' },

  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-25',
    embeds: [] as ('youtube' | 'maps')[],
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export const telHref = (nr: string) => `tel:+32${nr.replace(/\D/g, '').replace(/^0/, '')}`;
export type Site = typeof site;
