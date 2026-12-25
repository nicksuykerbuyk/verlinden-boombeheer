/** Controleert de maintenance mode: de regels zelf, het bericht en (als het live staat) het echte domein. */
import { test, expect } from '@playwright/test';
import { site } from '../src/site.config';
import { kies } from '../src/lib/onderhoud';

const domein = new URL(site.url).hostname;

test('maintenance mode verbergt de volledige site enkel op het echte domein', () => {
  for (const host of [domein, `www.${domein}`]) {
    for (const pad of ['/', '/over/', '/diensten/tomografie/', '/contact/', '/bestaat-niet', '/wp-login.php']) expect(kies(host, pad, true)).toBe('bericht');
    expect(kies(host, '/sitemap-index.xml', true)).toBe('niet-gevonden');
    expect(kies(host, '/_astro/stijl.css', true)).toBe('gewoon');
    expect(kies(host, '/over/', false)).toBe('gewoon');
  }
  expect(kies('verlinden-boombeheer.nick-c6f.workers.dev', '/over/', true)).toBe('gewoon');
});

test('het bericht staat er volledig', async ({ page }) => {
  await page.goto('/onderhoud/');
  await expect(page.locator('h1')).toHaveText(site.onderhoud.titel);
  await expect(page.getByText(site.onderhoud.ondertekening, { exact: true })).toBeVisible();
  await expect(page.locator('header, footer')).toHaveCount(0);
});

test('live: elk adres toont het bericht', async ({ request }) => {
  test.skip(!site.live || !site.maintenance, 'site niet live of maintenance mode uit');
  for (const pad of ['/', '/over/', '/diensten/', '/contact/']) {
    expect(await (await request.get(site.url + pad)).text(), pad).toContain(site.onderhoud.titel);
  }
});
