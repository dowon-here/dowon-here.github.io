// 검색엔진과 AI 수집기 안내(/robots.txt). 모두 허용하고 사이트맵 위치를 알린다.
import type { APIContext } from 'astro';

export function GET({ site }: APIContext) {
  const lines = ['User-agent: *', 'Allow: /'];
  if (site) lines.push('', `Sitemap: ${new URL('/sitemap.xml', site).href}`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
