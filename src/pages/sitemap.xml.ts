// 검색엔진용 사이트맵(/sitemap.xml). 사이트맵에는 전체 주소가 필요해서,
// astro.config.mjs에 site(사이트 주소)를 채우기 전에는 빈 목록을 낸다.
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { lastUpdated } from '../lib/updated';

export async function GET({ site }: APIContext) {
  const projects = await getCollection('projects');
  const paths = ['/', '/story/', '/work/', ...projects.map((p) => `/work/${p.id}/`), '/now/', '/colophon/'];
  const lastmod = lastUpdated();
  const urls = site
    ? paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')
    : '  <!-- 사이트 주소(site)가 아직 정해지지 않았습니다 -->';
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
