// 링크 미리보기 이미지(public/og.png, 1200x630)를 만든다.
// 실행: npm run build 뒤에 npm run og
//
// 서체를 시스템에 설치하지 않고, 빌드가 받아 둔 서체 조각(dist/_astro/fonts)에서 글자 모양을 꺼내
// SVG 경로로 그린 뒤 sharp로 PNG를 만든다. 그래서 사이트와 같은 서체(송명, 고운돋움, Noto Sans KR)로 나온다.
// 색은 빌드한 해의 팬톤 색(src/lib/pantone.ts와 같은 계산)이다. 해가 바뀌면 다시 실행한다.
// fontkitten과 sharp는 Astro와 함께 설치되는 라이브러리라 따로 설치하지 않았다.
import { readFileSync } from 'node:fs';
import { create } from 'fontkitten';
import sharp from 'sharp';

const W = 1200, H = 630;
const dist = new URL('../dist/', import.meta.url);

// 1) dist/fonts.css에서 서체 이름, 굵기, 글자 범위, 파일을 읽는다
const css = readFileSync(new URL('fonts.css', dist), 'utf8');
const faces = [];
for (const m of css.matchAll(/@font-face\{([^}]*)\}/g)) {
  const body = m[1];
  const fam = /font-family:"([^"]+)"/.exec(body)?.[1] ?? '';
  if (fam.includes('fallback')) continue;
  const url = /url\("([^"]+)"\)/.exec(body)?.[1];
  const weight = /font-weight:(\d+)/.exec(body)?.[1];
  const ranges = (/unicode-range:([^;]+)/.exec(body)?.[1] ?? 'U+0-10FFFF').split(',').map((r) => {
    const [a, b] = r.trim().slice(2).split('-');
    return [parseInt(a, 16), parseInt(b ?? a, 16)];
  });
  faces.push({ family: fam.replace(/-[0-9a-f]{16}$/, ''), weight, url, ranges });
}
const cache = new Map();
const fontFor = (family, weight, cp) => {
  const f = faces.find((x) => x.family === family && x.weight === weight && x.ranges.some(([a, b]) => cp >= a && cp <= b));
  if (!f) throw new Error(`${family} ${weight}에 U+${cp.toString(16)} 글자가 없습니다`);
  if (!cache.has(f.url)) cache.set(f.url, create(readFileSync(new URL('.' + f.url, dist))));
  return cache.get(f.url);
};

// 2) 글자를 하나씩 SVG 경로로 바꾼다(글자 사이 간격 조정은 하지 않음)
function text(str, { family, weight = '400', size, x, y, fill, track = 0 }) {
  let d = '', cx = x;
  for (const ch of str) {
    const font = fontFor(family, weight, ch.codePointAt(0));
    const s = size / font.unitsPerEm;
    const g = font.glyphsForString(ch)[0];
    if (ch !== ' ') d += g.path.scale(s, -s).translate(cx, y).toSVG();
    cx += g.advanceWidth * s + track;
  }
  return { svg: `<path d="${d}" fill="${fill}"/>`, width: cx - x };
}

// 3) 색: 그해의 팬톤 색으로 계산한 낮 화면의 색을 빌드된 홈에서 읽는다
const home = readFileSync(new URL('index.html', dist), 'utf8');
const v = (k) => new RegExp(`--${k}:(#[0-9a-f]{6})`).exec(home)[1];
const bg = v('bgL'), ink = v('inkL'), sub = v('subL'), acc = v('accL');

// 4) 그림: 이름, 한 줄 문구, 걸어온 길 노선(홈의 정거장 모양)
const parts = [];
parts.push(`<rect width="${W}" height="${H}" fill="${bg}"/>`);
parts.push(`<rect x="0" y="0" width="${W}" height="10" fill="${ink}"/>`);
parts.push(text('김도원', { family: 'Song Myung', size: 150, x: 90, y: 250, fill: ink }).svg);
parts.push(text('AI와 일을 나누는 개발자', { family: 'Gowun Dodum', size: 56, x: 94, y: 350, fill: ink }).svg);

const stops = ['웹개발', '강화학습', '생성형 AI', '지금'];
const lineY = 470, x0 = 100, gap = 300;
parts.push(`<line x1="${x0}" y1="${lineY}" x2="${x0 + gap * 3 + 60}" y2="${lineY}" stroke="${ink}" stroke-width="4"/>`);
stops.forEach((label, i) => {
  const cx = x0 + gap * i;
  const last = i === stops.length - 1;
  parts.push(`<circle cx="${cx}" cy="${lineY}" r="15" fill="${last ? acc : bg}" stroke="${ink}" stroke-width="5"/>`);
  parts.push(text(label, { family: 'Noto Sans KR', weight: '800', size: 30, x: cx - 15, y: lineY + 62, fill: last ? ink : sub }).svg);
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${parts.join('')}</svg>`;
const out = new URL('../public/og.png', import.meta.url);
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out.pathname);
console.log('public/og.png 만듦', bg, ink, acc);
