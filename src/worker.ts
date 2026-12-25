/**
 * Geeft de vooraf gebouwde pagina's door en regelt de maintenance mode.
 * Aan- of uitzetten: `maintenance` in src/site.config.ts.
 */
import { isEchtDomein, kies } from './lib/onderhoud';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const keuze = kies(url.hostname, url.pathname);

    if (keuze === 'niet-gevonden') return new Response('Niet gevonden', { status: 404 });

    if (keuze === 'bericht') {
      const bericht = await env.ASSETS.fetch(new Request(new URL('/onderhoud/', url), { method: request.method === 'HEAD' ? 'HEAD' : 'GET' }));
      const headers = new Headers(bericht.headers);
      headers.set('Cache-Control', 'no-store');
      // Enkel de homepage mag in Google blijven staan
      if (url.pathname !== '/') headers.set('X-Robots-Tag', 'noindex');
      return new Response(bericht.body, { status: bericht.status, headers });
    }

    const antwoord = await env.ASSETS.fetch(request);
    if (isEchtDomein(url.hostname)) return antwoord;
    // Preview op workers.dev: nooit in Google
    const headers = new Headers(antwoord.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(antwoord.body, { status: antwoord.status, headers });
  },
} satisfies ExportedHandler<{ ASSETS: Fetcher }>;
