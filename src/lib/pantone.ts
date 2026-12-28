// 그해의 팬톤 올해의 색으로 사이트 색을 계산한다. 시안 v0.2(sian/pantone/build.py)의 계산을 옮겼다.
// 규칙(design.md 결정 기록): 밝고 차분한 색(OKLCH L 0.84 이상, C 0.035 이하)은 바탕에 그대로 쓰고,
// 나머지는 바탕에 18%를 섞고 포인트로 쓴다(2026-12-07 6%에서 올림, 해마다 차이가 보이게). 밤 화면은 같은 색의 어두운 판.

// 연도, 이름, 번호, 화면용 근삿값. 두 색인 해는 (바탕에 섞을 색, 포인트 색) 순서.
export type PantoneYear = [year: number, name: string, code: string, colors: string[]];

export const PANTONE: PantoneYear[] = [
  [2000, '세룰리안', '15-4020', ['#9BB7D4']],
  [2001, '푸크시아 로즈', '17-2031', ['#C74375']],
  [2002, '트루 레드', '19-1664', ['#BF1932']],
  [2003, '아쿠아 스카이', '14-4811', ['#7BC4C4']],
  [2004, '타이거릴리', '17-1456', ['#E2583E']],
  [2005, '블루 터쿼이즈', '15-5217', ['#53B0AE']],
  [2006, '샌드 달러', '13-1106', ['#DECDBE']],
  [2007, '칠리 페퍼', '19-1557', ['#9B1B30']],
  [2008, '블루 아이리스', '18-3943', ['#5A5B9F']],
  [2009, '미모사', '14-0848', ['#F0C05A']],
  [2010, '터쿼이즈', '15-5519', ['#45B5AA']],
  [2011, '허니서클', '18-2120', ['#D65076']],
  [2012, '탠저린 탱고', '17-1463', ['#DD4124']],
  [2013, '에메랄드', '17-5641', ['#009473']],
  [2014, '래디언트 오키드', '18-3224', ['#B163A3']],
  [2015, '마르살라', '18-1438', ['#955251']],
  [2016, '로즈 쿼츠와 세레니티', '13-1520, 15-3919', ['#F7CAC9', '#92A8D1']],
  [2017, '그리너리', '15-0343', ['#88B04B']],
  [2018, '울트라 바이올렛', '18-3838', ['#5F4B8B']],
  [2019, '리빙 코랄', '16-1546', ['#FF6F61']],
  [2020, '클래식 블루', '19-4052', ['#0F4C81']],
  [2021, '얼티밋 그레이와 일루미네이팅', '17-5104, 13-0647', ['#939597', '#F5DF4D']],
  [2022, '베리 페리', '17-3938', ['#6667AB']],
  [2023, '비바 마젠타', '18-1750', ['#BB2649']],
  [2024, '피치 퍼즈', '13-1023', ['#FFBE98']],
  [2025, '모카 무스', '17-1230', ['#A47864']],
  [2026, '클라우드 댄서', '11-4201', ['#F0EEE9']],
  [2027, '아쿠아 스플래시', '14-4812', ['#85CED1']],
];

type Lab = [number, number, number];

const lin = (c: number) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const gam = (c: number) => { c = Math.max(0, Math.min(1, c)); return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)); };
const lab = (h: string): Lab => {
  const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16)));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
};
const hex = ([L, a, b]: Lab) => {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  return '#' + rgb.map((v) => gam(v).toString(16).padStart(2, '0')).join('');
};
const lch = ([L, a, b]: Lab): Lab => [L, Math.hypot(a, b), Math.atan2(b, a)];
const fromLch = (L: number, C: number, h: number): Lab => [L, C * Math.cos(h), C * Math.sin(h)];
const mix = (x: Lab, y: Lab, t: number): Lab => x.map((v, i) => v + (y[i] - v) * t) as Lab;
const WHITE = lab('#ffffff');

// WCAG 대비. 포인트 색 위에 올리는 선이나 글은 글색과 바탕색 가운데 대비가 큰 쪽을 쓴다.
const lum = (h: string) => {
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const contrast = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

/** 밝고 차분해서 바탕에 그대로 쓰는 색인가 */
export const isDirect = (e: PantoneYear) => {
  const [L, C] = lch(lab(e[3][0]));
  return L >= 0.84 && C <= 0.035 && e[3].length === 1;
};

/** 포인트 색을 글자에 쓸 때의 색. 색상은 그대로 두고 바탕과 대비가 4.5가 될 때까지 낮에는 어둡게, 밤에는 밝게 옮긴다 */
const textAcc = (acc: Lab, bg: Lab, step: number) => {
  const [L, C, h] = lch(acc);
  for (let l = L; l > 0.2 && l < 0.98; l += step) if (contrast(hex(fromLch(l, C, h)), hex(bg)) >= 4.5) return hex(fromLch(l, C, h));
  return hex(acc);
};

/** 낮(L)과 밤(D)의 바탕, 글, 흐린 글, 선, 상자, 중간, 포인트 색, 포인트 위의 선 색, 글자용 포인트 색.
    밤 화면은 바탕을 짙은 회색으로 올리고 글색과 포인트 색의 밝기를 낮춰 눈부심을 줄인다(2026-12-28) */
export function palette(e: PantoneYear): Record<string, string> {
  const cols = e[3], base = lab(cols[0]), acc0 = lab(cols[cols.length - 1]);
  const [, C, h] = lch(base), [aL, aC, ah] = lch(acc0);
  const direct = isDirect(e);
  const bgL = direct ? base : mix(WHITE, base, 0.18);
  const inkL = fromLch(0.2, Math.min(C, 0.02), h);
  const accL = direct ? fromLch(0.45, Math.max(C * 2.5, 0.035), h) : acc0;
  const bgD = fromLch(0.285, Math.min(C * 0.35, 0.032), h);
  const inkD = fromLch(0.9, 0.008, h);
  const accD = direct ? fromLch(0.82, Math.max(C * 2.5, 0.04), h) : fromLch(aL < 0.66 ? 0.74 : Math.min(aL, 0.82), Math.min(aC, 0.13), ah);
  const o: Record<string, string> = {};
  for (const [k, bg, ink, ac] of [['L', bgL, inkL, accL], ['D', bgD, inkD, accD]] as [string, Lab, Lab, Lab][]) {
    o['bg' + k] = hex(bg); o['ink' + k] = hex(ink); o['acc' + k] = hex(ac);
    o['sub' + k] = hex(mix(bg, ink, k === 'D' ? 0.7 : 0.64)); o['line' + k] = hex(mix(bg, ink, k === 'D' ? 0.2 : 0.16));
    o['box' + k] = hex(mix(bg, ink, 0.06)); o['mid' + k] = hex(mix(bg, ink, 0.34));
    // 포인트 색 위의 선(바닥글 정보의 나이 그림). 밤 화면의 밝은 포인트 위에 밝은 글색을 쓰면 보이지 않는다
    o['onAcc' + k] = contrast(o['ink' + k], o['acc' + k]) >= contrast(o['bg' + k], o['acc' + k]) ? o['ink' + k] : o['bg' + k];
    o['accT' + k] = textAcc(ac, bg, k === 'D' ? 0.01 : -0.01);
  }
  return o;
}

/** 색견본 배경. 두 색인 해는 반씩 */
export const swatch = (e: PantoneYear) => (e[3].length > 1 ? `linear-gradient(90deg,${e[3][0]} 50%,${e[3][1]} 50%)` : e[3][0]);

/** 빌드한 해의 색. 다음 해가 되면 다시 빌드해야 바뀐다 */
export const currentYear = (now = new Date()) => [...PANTONE].reverse().find((e) => e[0] <= now.getFullYear()) ?? PANTONE[PANTONE.length - 1];

/** html 요소의 style 속성에 넣을 CSS 변수 */
export const paletteStyle = (e: PantoneYear) => Object.entries(palette(e)).map(([k, v]) => `--${k}:${v}`).join(';');
