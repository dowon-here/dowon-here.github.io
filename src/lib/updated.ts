// 사이트를 마지막으로 고친 날. 바닥글의 정보의 나이(AoI)와 사이트맵에 쓴다.
// 이 폴더(site/)를 고친 마지막 커밋의 날짜다. 빌드만 다시 한 날(예: 1월 1일 색 바꾸기)은 고친 날로 치지 않는다.
// 아직 커밋하지 않은 변경은 반영되지 않는다.
import { execSync } from 'node:child_process';

const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date());

let cached: string | undefined;

/** YYYY-MM-DD */
export function lastUpdated(): string {
  if (cached) return cached;
  try {
    cached = execSync('git log -1 --format=%cs -- .', { cwd: process.cwd(), encoding: 'utf8' }).trim() || today();
  } catch {
    cached = today();
  }
  return cached;
}

/** 고친 날부터 오늘(서울 기준)까지 지난 날수 */
export function ageInDays(date = lastUpdated()): number {
  const ms = Date.parse(today()) - Date.parse(date);
  return Math.max(0, Math.round(ms / 864e5));
}
