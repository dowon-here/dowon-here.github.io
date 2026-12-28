// 홈 대표 프로젝트 그림의 밤 화면용 판. 원본 그림 하나에서 색만 바꿔 만들어, 그림을 고치면 두 판이 함께 바뀐다.
import type { APIRoute } from 'astro';
import lora from '../../assets/home/lora.svg?raw';
import dash from '../../assets/home/dash.svg?raw';

const src: Record<string, string> = { lora, dash };
// 낮 화면의 색 → 밤 화면의 색. 흰 글자는 밝아진 상자 위에 놓이므로 어두운 색으로 바꾼다
const map: Record<string, string> = {
  '#171612': '#e0ddd6', '#5c5b56': '#b9b6af', '#8f8d87': '#9d9a93', '#b9b7b1': '#75736d', '#c9c7c2': '#6a6862', '#d6d3cc': '#55534e',
  '#e5e2db': '#4a4844', '#e2ddcf': '#4b463a', '#f0eee9': '#3a3835', '#fbfaf7': '#2b2a28', '#fff': '#353330',
  '#5d553f': '#cdbf9c', '#5b7aa6': '#8ea9cc', '#b4532a': '#e0936f',
};
const night = (svg: string) =>
  svg
    .replace(/<text[^>]*fill="#fff"/g, (t) => t.replace('fill="#fff"', 'fill="#1f1e1c"'))
    .replace(/#[0-9a-f]{3,6}\b/gi, (c) => map[c.toLowerCase()] ?? c);

export const getStaticPaths = () => Object.keys(src).map((name) => ({ params: { name } }));
export const GET: APIRoute = ({ params }) => new Response(night(src[params.name!]), { headers: { 'Content-Type': 'image/svg+xml' } });
