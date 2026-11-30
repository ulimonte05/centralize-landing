import type { APIRoute } from 'astro';
import casos from '@/data/casos.json';
import guias from '@/data/guias.json';
import { USOS } from '@/lib/usos';

// Sitemap generado en el build: solo páginas indexables (sin /cuenta, /gracias, /sandbox ni legales con noindex).
const SITE = 'https://centralize.dev';
const HOY = new Date().toISOString().slice(0, 10);
const urls: { loc: string; lastmod?: string }[] = [
  { loc: '/' }, { loc: '/inmobiliarias' }, { loc: '/contratar' }, { loc: '/contacto' },
  { loc: '/usos' }, ...USOS.map(u => ({ loc: u.path })),
  { loc: '/casos' }, ...casos.map(c => ({ loc: `/casos/${c.slug}`, lastmod: c.publicado })),
  { loc: '/guias' }, ...guias.map(g => ({ loc: `/guias/${g.slug}`, lastmod: g.publicado })),
  { loc: '/integraciones' }, { loc: '/integraciones/tokko-broker' },
];

export const GET: APIRoute = () => {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u.loc === '/' ? '/' : u.loc}</loc><lastmod>${u.lastmod ?? HOY}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
