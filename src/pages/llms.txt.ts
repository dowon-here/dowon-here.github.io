// AI가 읽기 좋은 정리본(/llms.txt). 사람이 읽는 페이지와 같은 데이터에서 만든다.
// 형식은 llms.txt 제안(https://llmstxt.org)을 따른다: 제목, 요약 인용, 이어서 섹션과 링크 목록.
// 연락처는 공개 링크만 넣는다. 메일 주소는 스팸 수집을 막으려고 넣지 않고, 전화와 주소도 넣지 않는다.
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { name, tagline, intro, about, now, elsewhere } from '../data/profile';
import { chapters } from '../data/story';
import { groups } from '../data/work';
import { lastUpdated } from '../lib/updated';
import { abs } from '../lib/url';

export async function GET({ site }: APIContext) {
  const projects = await getCollection('projects');
  const order = ['data-layer', 'lora', 'dashboard'];
  projects.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const L: string[] = [];

  L.push(`# ${name}`, '', `> ${tagline}. ${intro}`, '');
  L.push(`이 문서는 ${name}의 포트폴리오 사이트를 AI가 읽기 좋게 한 파일로 정리한 것입니다. 사람이 읽는 페이지와 같은 내용이며, 마지막으로 고친 날은 ${lastUpdated()}입니다.`, '');
  L.push('## 소개', '');
  for (const r of about) L.push(`- ${r.term}: ${r.text}`);
  const home = site ? `홈페이지(${abs('/', site)})` : '사이트 첫 화면';
  const others = elsewhere.filter((l) => l.href).map((l) => `${l.label} ${l.href}`);
  L.push(`- 연락: 메일 주소는 스팸 수집을 막으려고 이 파일에는 적지 않았습니다. ${home}에서 확인해 주세요.${others.length ? ` ${others.join(', ')}` : ''}`);
  L.push('');

  L.push('## 걸어온 길', '', `페이지: ${abs('/story/', site)}`, '');
  for (const c of chapters) {
    L.push(`### ${c.years} ${c.title}`, '', ...c.paragraphs.flatMap((p) => [p, '']));
    if (c.questions) L.push('지금 고민하는 것(앞으로 연구하려는 주제):', ...c.questions.map((q) => `- ${q}`), '');
  }

  L.push('## 대표 프로젝트', '');
  for (const p of projects) {
    L.push(`### [${p.data.title}](${abs(`/work/${p.id}/`, site)})`, '', p.data.head.replaceAll(' | ', ', '), '', (p.body ?? '').trim(), '');
    for (const f of p.data.facts) L.push(`- ${f.term}: ${f.text}`);
    L.push('');
  }

  L.push('## 전체 이력', '', `페이지: ${abs('/work/', site)}`, '');
  for (const g of groups) {
    L.push(`### ${g.title}`, '', g.sub.join(', '), '');
    for (const it of g.items) {
      const link = it.href ? ` (${abs(it.href, site)})` : '';
      L.push(`- ${it.year} ${it.title}${link}: ${it.oneLine}. 기술: ${it.tech.join(', ')}.${it.summary ? ' ' + it.summary : ''}`);
    }
    L.push('');
  }

  L.push('## 지금 만들고 있는 것', '', `페이지: ${abs('/now/', site)}`, '');
  for (const n of now) L.push(`- ${n.title}: ${n.text}`);
  L.push('');

  L.push('## 이 사이트', '', `조사부터 구현까지 단계마다 AI에 맡길 부분을 정해 가며 만들었습니다. 만든 방법: ${abs('/colophon/', site)}`, '');

  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
