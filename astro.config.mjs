// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import minifyInline from './src/lib/minify-inline.mjs';

// 서체는 빌드할 때 구글 폰트에서 받아 이 사이트에 함께 올린다. 방문자는 구글 서버에 접속하지 않는다.
// 한글 서체는 구글이 글자 범위별로 잘게 나눠 둔 파일을 그대로 써서, 페이지에 나온 글자의 조각만 받는다.
const google = fontProviders.google();

export default defineConfig({
  // 사이트 주소. 사이트맵과 링크 미리보기에 쓰인다. GitHub 아이디를 바꾸면 함께 고친다.
  site: 'https://dowon-here.github.io',
  integrations: [minifyInline()],
  fonts: [
    // 본문. 영문과 숫자는 Arial이 먼저 잡고, 한글은 Noto Sans KR
    { provider: google, name: 'Noto Sans KR', cssVariable: '--font-noto-sans', weights: [400, 600, 800], styles: ['normal'], fallbacks: ['sans-serif'] },
    // 제목. 영문은 Times New Roman, 한글은 본명조
    { provider: google, name: 'Noto Serif KR', cssVariable: '--font-noto-serif', weights: [700], styles: ['normal'], fallbacks: ['serif'] },
    // 이름
    { provider: google, name: 'Song Myung', cssVariable: '--font-song-myung', weights: [400], styles: ['normal'], fallbacks: ['serif'] },
    // 한 줄 문구
    { provider: google, name: 'Gowun Dodum', cssVariable: '--font-gowun-dodum', weights: [400], styles: ['normal'], fallbacks: ['sans-serif'] },
  ],
});
