// 빌드가 끝난 HTML에서 주석을 지우고 페이지 안 스크립트를 압축한다. Astro는 is:inline 스크립트를 손대지 않는다.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { minifySync } from 'vite';

export default function minifyInline() {
  return {
    name: 'minify-inline',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
        let before = 0, after = 0;
        for (const f of files) {
          const path = join(root, f);
          const html = await readFile(path, 'utf8');
          const out = html
            .replace(/<script(?![^>]*\b(?:src|type)=)([^>]*)>([\s\S]*?)<\/script>/g, (whole, attrs, code) => {
              const r = minifySync('inline.js', code, { sourcemap: false });
              if (r.errors?.length) throw new Error(`${f}: ${r.errors[0].message}`);
              return `<script${attrs}>${r.code.trim().replaceAll('</script', '<\\/script')}</script>`;
            })
            .replace(/<!--[\s\S]*?-->/g, '');
          before += html.length;
          after += out.length;
          await writeFile(path, out);
        }
        logger.info(`HTML ${files.length}개, ${Math.round(before / 1024)}KB → ${Math.round(after / 1024)}KB`);
      },
    },
  };
}
