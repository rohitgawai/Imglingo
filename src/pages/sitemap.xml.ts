import type { APIRoute } from 'astro';
import { ALL_TOOL_KEYS } from '../i18n/tools';
import { ALL_INFO_PAGE_IDS, getInfoPageUrl } from '../i18n/infoPages';
import { getToolUrl, supportedLocales } from '../i18n/utils';

const SITE = 'https://imglingo.com';
const LASTMOD = new Date().toISOString().slice(0, 10);

function buildAlternates(links: { hreflang: string; href: string }[]): string {
  return links
    .map(
      ({ hreflang, href }) =>
        `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`
    )
    .join('\n');
}

export const GET: APIRoute = () => {
  const homeAlternates = [
    ...supportedLocales.map((loc) => ({
      hreflang: loc,
      href: `${SITE}/${loc}/`,
    })),
    { hreflang: 'x-default', href: `${SITE}/` },
  ];

  const urls: string[] = [];

  // Root home page
  urls.push(`  <url>
    <loc>${SITE}/</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${buildAlternates(homeAlternates)}
  </url>`);

  // Localized home pages
  for (const loc of supportedLocales) {
    urls.push(`  <url>
    <loc>${SITE}/${loc}/</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${buildAlternates(homeAlternates)}
  </url>`);
  }

  // Localized tool pages
  for (const toolId of ALL_TOOL_KEYS) {
    const toolAlternates = [
      ...supportedLocales.map((loc) => ({
        hreflang: loc,
        href: new URL(getToolUrl(toolId, loc), SITE).href,
      })),
      {
        hreflang: 'x-default',
        href: new URL(getToolUrl(toolId, 'en'), SITE).href,
      },
    ];

    for (const loc of supportedLocales) {
      const locUrl = new URL(getToolUrl(toolId, loc), SITE).href;
      urls.push(`  <url>
    <loc>${locUrl}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
${buildAlternates(toolAlternates)}
  </url>`);
    }
  }

  // Localized info & legal pages
  for (const pageId of ALL_INFO_PAGE_IDS) {
    const pageAlternates = [
      ...supportedLocales.map((loc) => ({
        hreflang: loc,
        href: new URL(getInfoPageUrl(pageId, loc), SITE).href,
      })),
      {
        hreflang: 'x-default',
        href: new URL(getInfoPageUrl(pageId, 'en'), SITE).href,
      },
    ];

    const priority = pageId === 'about' || pageId === 'contact' ? '0.7' : '0.5';

    for (const loc of supportedLocales) {
      const locUrl = new URL(getInfoPageUrl(pageId, loc), SITE).href;
      urls.push(`  <url>
    <loc>${locUrl}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
${buildAlternates(pageAlternates)}
  </url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
