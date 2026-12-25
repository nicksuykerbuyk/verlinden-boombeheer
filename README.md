# Verlinden Boombeheer (verlindenboombeheer.be)

Statische site op basis van `billie-astro-starter`, gepubliceerd via de Cloudflare Worker `verlinden-boombeheer`. Elke push naar `main` gaat online.

## Maintenance mode aan of uit

In `src/site.config.ts`:

```ts
maintenance: true,  // enkel het bericht van Serge
maintenance: false, // de volledige website
```

| Adres | `true` | `false` |
|---|---|---|
| verlindenboombeheer.be (en www), elk adres | bericht | volledige website |
| workers.dev | volledige website | volledige website |

De tekst van het bericht staat in hetzelfde bestand bij `onderhoud`. workers.dev staat altijd op noindex.

## Waar staat wat

| Onderdeel | Bestand |
|---|---|
| Contactgegevens, openingsuren, menu | `src/site.config.ts` |
| Diensten (teksten, foto's, kleurvlakken) | `src/content/diensten/*.yml` |
| Kleuren en maten | `src/styles/tokens.css` |
| Pagina's | `src/pages/` |
| Oude adressen | `public/_redirects` |

Geen contactformulier: bezoekers bellen of mailen. De mail loopt via Microsoft 365: mailrecords in de DNS nooit wijzigen.

## Bij de livegang

1. `live: true` in `src/site.config.ts`.
2. Domein en www als custom domain op de Worker, oude A-records weg, mailrecords laten staan.
3. Always Use HTTPS en Cloudflare Web Analytics aan.

## Controleren

```bash
npm install
npm run check
npm run build
npx wrangler dev                                   # site lokaal, met de maintenance-regels
KLIKRONDE_URL=http://localhost:8787 npm run klikronde
```
