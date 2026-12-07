// 서체의 @font-face 규칙을 /fonts.css 한 파일로 낸다.
// Astro의 <Font> 컴포넌트는 이 규칙(한글 서체 넷이면 약 400KB)을 페이지마다 HTML 안에 넣어서,
// 같은 내용을 한 파일로 모아 브라우저가 한 번 받고 다시 쓰게 한다.
// 주의: Astro 내부 모듈을 읽는다. Astro를 올린 뒤 빌드가 깨지면 이 파일부터 본다.
// @ts-ignore 내부 가상 모듈이라 타입이 없다
import { componentDataByCssVariable } from 'virtual:astro:assets/fonts/internal';

export function GET() {
  const css = [...(componentDataByCssVariable as Map<string, { css: string }>).values()].map((d) => d.css).join('\n');
  return new Response(css, { headers: { 'Content-Type': 'text/css; charset=utf-8' } });
}
