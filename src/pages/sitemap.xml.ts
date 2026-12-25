import type { APIRoute } from 'astro';

const paths = Object.keys(import.meta.glob('./*.astro'))
  .map((file) => file.slice('./'.length, -'.astro'.length))
  .filter((name) => name !== '404')
  .map((name) => (name === 'index' ? '/' : `/${name}/`))
  .sort();

export const GET: APIRoute = ({ site }) => {
  const urls = site ? paths.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`) : [];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
