/**
 * Beslist wat een bezoeker te zien krijgt als de maintenance mode aan staat.
 * - Op het echte domein: elk adres toont het bericht.
 * - Op workers.dev: altijd de volledige website, zodat die te bekijken blijft.
 */
import { site } from '../site.config';

const domein = new URL(site.url).hostname;

export const isEchtDomein = (host: string) => host === domein || host === `www.${domein}`;

export type Keuze = 'bericht' | 'niet-gevonden' | 'gewoon';

export function kies(host: string, pad: string, maintenance: boolean = site.maintenance): Keuze {
  if (!maintenance || !isEchtDomein(host)) return 'gewoon';
  // De sitemap somt de volledige website op: niet tonen zolang die verborgen is
  if (/^\/sitemap.*\.xml$/.test(pad)) return 'niet-gevonden';
  // Stijlen, lettertypes en foto's van het bericht zelf
  if (pad.startsWith('/_astro/')) return 'gewoon';
  if (['/robots.txt', '/build.txt', '/favicon.svg', '/apple-touch-icon.png', '/og-image.jpg'].includes(pad)) return 'gewoon';
  return 'bericht';
}
