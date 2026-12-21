// LoRa 상세 첫 그림(Lora.astro)의 예시 시간표. 빌드 때 정지 화면을 굽는 데와 재생 스크립트에서 함께 쓴다.
// 시간 단위는 그림 속 "초"이고, 이해를 돕기 위한 예시 값이다(논문의 실험 값이 아님).
export type Trip = { gen: number; start: number; end: number; fail?: boolean };
export const SIM = 30; // 재생하는 그림 속 시간
export const SNAP = 16; // 재생 전 정지 화면의 시각

// 첫 줄은 재생 전부터 화면에 있던 값(0초에 도착)이다.
// ① 바로 보내기: 한 번에 9초. 첫 전송은 다른 센서와 겹쳐 실패하고, 다음 전송에는 그사이 새로 잰 값을 싣는다
export const direct: Trip[] = [
  { gen: -9, start: -9, end: 0 },
  { gen: 0, start: 0, end: 9, fail: true },
  { gen: 9, start: 9, end: 18 },
  { gen: 18, start: 18, end: 27 },
  { gen: 27, start: 27, end: 36 },
];
// ①에 끼어드는 다른 센서. 같은 때 보내 게이트웨이에서 겹친다
export const other: Trip[] = [{ gen: 0, start: 0, end: 9, fail: true }];
// ② 릴레이 거치기: 거리를 나눠 빠르게 보내 3초 만에 도착
export const relay: Trip[] = [{ gen: -3, start: -3, end: 0 }, ...Array.from({ length: 11 }, (_, k) => ({ gen: 3 * k, start: 3 * k, end: 3 * k + 3 }))];

// 지금 화면에 있는 값(가장 최근에 잰 것 중 도착한 값)
const shown = (trips: Trip[], t: number) => trips.filter((r) => !r.fail && r.end <= Math.max(0, t)).reduce((a, r) => (r.gen > a.gen ? r : a), trips[0]);
// 정보의 나이: 화면의 값을 잰 지 몇 초 지났는지
export const age = (trips: Trip[], t: number) => t - shown(trips, t).gen;
// 지연: 화면의 값이 재고 나서 도착하기까지 걸린 시간. 도착한 뒤에는 늘지 않는다
export const delay = (trips: Trip[], t: number) => { const r = shown(trips, t); return r.end - r.gen; };
// 0초부터 SIM초까지의 평균 나이
export const avgAge = (trips: Trip[]) => {
  let s = 0;
  for (let i = 0; i < 3000; i++) s += age(trips, ((i + 0.5) / 3000) * SIM);
  return s / 3000;
};
// t에 보내는 중인 전송과 진행 비율
export const moving = (trips: Trip[], t: number) => {
  const r = trips.find((x) => x.start <= t && t < x.end);
  return r ? { trip: r, frac: (t - r.start) / (r.end - r.start) } : null;
};
// 꺾은선 위에서 비율만큼 간 자리
export const along = (pts: [number, number][], frac: number): [number, number] => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let d = frac * seg.reduce((a, b) => a + b, 0);
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) { const k = seg[i] ? Math.min(1, d / seg[i]) : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
    d -= seg[i];
  }
  return pts[pts.length - 1];
};
export const MAX_AGE = 30; // 화면 막대가 꽉 차는 나이
