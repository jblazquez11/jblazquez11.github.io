import type { APIRoute } from 'astro';

const paths = [
  { lang: 'en', path: '/' },
  { lang: 'es', path: '/es/' },
] as const;

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://joaquin.hermanosblazquez.com');
  const url = (path: string) => new URL(path, base).href;

  const alternates = [
    ...paths.map(({ lang, path }) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url(path)}" />`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${url('/')}" />`,
  ].join('\n');

  const urls = paths
    .map(
      ({ path }) =>
        `  <url>\n    <loc>${url(path)}</loc>\n${alternates}\n  </url>`,
    )
    .join('\n');

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${urls}\n` +
    `</urlset>\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
