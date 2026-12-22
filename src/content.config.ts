// 대표 프로젝트 상세 글 모음. 글은 src/content/projects/*.md, 도판은 src/components/figures/.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // 제목 위 머리 정보 한 줄. 구분선 | 로 나눠 적는다.
    head: z.string(),
    // 첫 문단 바로 아래에 두는 실제 화면. 없으면 생략.
    screen: z.enum(['aivle-dash']).optional(),
    // 도판 이름. src/pages/work/[slug].astro의 figures 목록에서 고른다.
    figure: z.enum(['dashboard', 'lora', 'count-compare']),
    // 도판 아래 설명. 도판이 설명을 직접 담으면(LoRa) 비워 둔다
    caption: z.string().optional(),
    facts: z.array(z.object({ term: z.string(), text: z.string() })),
    // 사실 표 아래에 붙는 발표자료 같은 그림. 없으면 생략.
    extra: z.enum(['data-more', 'lora-more']).optional(),
    next: z.array(z.object({ href: z.string(), label: z.string(), title: z.string() })).length(2),
  }),
});

export const collections = { projects };
