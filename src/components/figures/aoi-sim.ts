// LoRa 상세 첫 그림(Lora.astro)의 예시 시간표. 빌드 때 정지 화면을 굽는 데와 재생 스크립트에서 함께 쓴다.
// 시간 단위는 그림 속 "초"이고, 이해를 돕기 위한 예시 값이다(논문의 실험 값이 아님).
export type Trip = { gen: number; start: number; end: number; fail?: boolean };
export const SIM = 30; // 재생하는 그림 속 시간
export const SNAP = 16; // 재생 전 정지 화면의 시각
const START_GEN = -6; // 처음 화면에 있던 값은 6초 전에 잰 것

// ① 바로 보내기: 한 번에 9초. 첫 전송은 다른 센서와 겹쳐 실패하고 같은 값을 다시 보낸다
export const direct: Trip[] = [
  { gen: 0, start: 0, end: 9, fail: true },
  { gen: 0, start: 9, end: 18 },
  { gen: 18, start: 18, end: 27 },
  { gen: 27, start: 27, end: 36 },
];
// ①에 끼어드는 다른 센서. 같은 때 보내 게이트웨이에서 겹친다
export const other: Trip[] = [{ gen: 0, start: 0, end: 9, fail: true }];
// ② 릴레이 거치기: 거리를 나눠 빠르게 보내 3초 만에 도착
export const relay: Trip[] = Array.from({ length: 11 }, (_, k) => ({ gen: 3 * k, start: 3 * k, end: 3 * k + 3 }));

// 화면에 보이는 값이 잰 지 몇 초 지났는지
export const age = (trips: Trip[], t: number) => {
  let g = START_GEN;
  trips.forEach((r) => { if (!r.fail && r.end <= t) g = Math.max(g, r.gen); });
  return t - g;
};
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
