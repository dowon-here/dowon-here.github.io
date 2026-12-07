// LoRa 그림의 좌표와 AoI 톱니 데이터. 빌드 때 그리는 코드(Lora.astro)와 재생 스크립트가 함께 쓴다.
// 새 정보가 게이트웨이에 도착하는 시각(개념도용), 전체 길이, 도착 직후의 나이
export const arrivals = [1.3, 2.5, 4.0, 4.9, 6.2, 7.6];
export const T = 8.4;
export const base = 0.35;

type Pt = [number, number];
const make = (devs: Pt[], relays: Pt[], gw: Pt, gx0: number, gx1: number, gy0: number, gy1: number) => ({
  devs, relays, gw, gx0, gx1, gy0, gy1,
  X: (t: number) => gx0 + (t / T) * (gx1 - gx0),
  Y: (a: number) => gy1 - (a / 2.2) * (gy1 - gy0),
  /** 기기 i가 거치는 릴레이 */
  relayOf: (i: number) => relays[i < 2 ? 0 : 1],
});

// 넓은 판 900×420: 망과 설명이 위에 나란히, 톱니 그래프가 아래
export const wide = make([[90, 40], [60, 95], [110, 140], [70, 190], [130, 230]], [[330, 90], [330, 190]], [560, 140], 70, 860, 300, 395);
// 세로 판 360×530: 망, 설명, 톱니 그래프가 위에서 아래로
export const tall = make([[44, 34], [24, 84], [58, 132], [30, 180], [66, 226]], [[180, 82], [180, 182]], [310, 132], 42, 340, 400, 492);
export type Geometry = typeof wide;
