// 사이트 주소(astro.config.mjs의 site)가 정해졌으면 전체 주소, 아니면 경로만 돌려준다.
export const abs = (path: string, site?: URL) => (site ? new URL(path, site).href : path);
