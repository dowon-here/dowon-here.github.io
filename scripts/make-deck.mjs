// 지원서용 발표형 PDF 두 판(일반, 블라인드)을 만든다. `npm run deck`
// 1) DECK=1로 빌드해 /deck/general/, /deck/blind/를 만들고
// 2) dist를 잠깐 띄운 작은 서버에서 Chrome(headless)으로 PDF를 뽑는다.
// 결과는 portfolio/pdf/에 둔다(site 저장소 밖이라 공개 저장소에 올라가지 않는다).
// 끝나면 DECK 없이 다시 빌드하지 않는다. 배포는 GitHub Actions가 따로 빌드하므로 공개 사이트에는 영향이 없다.
import { execFileSync, execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createServer } from 'node:http';
import { readFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const out = resolve(root, '..', 'pdf');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const versions = [
  ['general', '김도원_포트폴리오.pdf'],
  ['blind', '포트폴리오_블라인드.pdf'],
];

// 글만 고쳐 다시 뽑을 때는 SKIP_BUILD=1로 빌드를 건너뛸 수 있다
if (!process.env.SKIP_BUILD) execFileSync('npx', ['astro', 'build'], { cwd: root, stdio: 'inherit', env: { ...process.env, DECK: '1' } });

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.avif': 'image/avif' };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  try {
    const body = await readFile(join(dist, p));
    res.writeHead(200, { 'Content-Type': types[extname(p)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

await mkdir(out, { recursive: true });
// 평소 쓰는 Chrome이 켜져 있으면 같은 프로필을 잡으려다 멈추므로, 빈 임시 프로필로 띄운다
const profile = await mkdtemp(join(tmpdir(), 'deck-chrome-'));
try {
  for (const [v, file] of versions) {
    const target = join(out, file);
    // 창 크기: 기본 창(800px)으로 뽑으면 폰 화면 규칙이 걸린다
    // 가상 시간 예산: 대시보드 그림의 실행 연출(약 4.3초)이 끝난 뒤에 찍는다
    // 같은 프로세스의 서버가 응답해야 하므로 동기 실행(execFileSync)을 쓰면 서로 기다리다 멈춘다
    await promisify(execFile)(chrome, ['--headless=new', `--user-data-dir=${profile}`, '--no-first-run', '--disable-gpu', '--window-size=1280,720', '--no-pdf-header-footer', '--virtual-time-budget=10000', `--print-to-pdf=${target}`, `http://127.0.0.1:${port}/deck/${v}/`], { timeout: 90000 });
    console.log('PDF:', target);
  }
} finally {
  server.close();
  await rm(profile, { recursive: true, force: true });
}
