// 홈과 지금 페이지의 글. AI용 정리본(llms.txt)도 같은 글을 읽는다.

export const name = '김도원';

// 연락처. 지원서와 같은 이메일을 쓴다. href가 없는 링크는 화면에 보이지 않는다
// 메일 주소는 스팸 수집기가 페이지 원본에서 긁어 가지 못하게 앞뒤를 나눠 두고, 브라우저에서 합쳐 보여 준다(Base.astro). AI용 정리본에는 적지 않는다.
export const emailParts = { user: 'wlsgur479', domain: 'gmail.com' };
export const elsewhere: { label: string; href: string | null }[] = [
  { label: 'GitHub', href: 'https://github.com/dowon-here' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dowon-here/' },
];
export const intro =
  '웹개발자로 그룹웨어와 ERP 기능을 만들고, 이미지 분석 대시보드를 개발했습니다. 대학원에서는 강화학습을 익혀 무선 네트워크 연구에 적용했습니다. 필요한 도구를 AI와 함께 만들며, 어떤 일을 맡기고 그 결과를 어떻게 검증할지 고민하고 있습니다.';
// 홈 표지의 소개 글. intro와 같은 문장을 뜻 덩어리로 나눠 덩어리 안에서는 줄을 바꾸지 않는다.
// [k, 낱말]은 굵게 하고, 올리면 걸어온 길의 k번째 칸에 올린 것과 같이 반응한다.
export const introChunks: (string | [number, string])[][] = [
  [[0, '웹개발'], '자로'],
  ['그룹웨어와 ERP 기능을 만들고,'],
  ['이미지 분석 대시보드를'],
  ['개발했습니다.'],
  ['대학원에서는 ', [1, '강화학습'], '을 익혀'],
  [[1, '무선 네트워크'], ' 연구에'],
  ['적용했습니다.'],
  ['필요한 ', [3, '도구'], '를 ', [2, 'AI'], '와 함께 만들며,'],
  ['어떤 일을 맡기고'],
  ['그 결과를 어떻게 검증할지'],
  ['고민하고 있습니다.'],
];

// 홈 기본정보. 학력은 홈에서 연도와 함께 두 줄로, 취미 칸에는 팬톤 색 견본이 붙는다(AI용 정리본도 같은 글을 읽는다).
export const education = [
  { years: '2022–2024', text: '컴퓨터과학 석사(정보통신전공)' },
  { years: '2016–2022', text: '컴퓨터과학 학사' },
];
export const about: { term: string; text: string }[] = [
  { term: '학력', text: '컴퓨터과학 학사(2016–2022), 컴퓨터과학 석사(2022–2024, 정보통신전공)' },
  { term: '연구 분야', text: '사물인터넷, 무선 통신 프로토콜, 네트워크 정보 시스템, 강화학습, 정보 최신성(AoI)' },
  { term: '자격', text: '정보처리기사, TOEIC Speaking IM3' },
  { term: '취미', text: '팬톤 컬러 수집, 클라이밍, RPG 게임' },
];

// 홈의 걸어온 길 네 칸. 누르면 걸어온 길(이야기)의 그 장이나 지금 페이지로 간다. text는 발표형 PDF가 쓴다
export const route = [
  { href: '/story/#s1', title: '웹개발', got: '실무 1년', text: '내가 쓴 코드가 실제로 돌아가는 보람' },
  { href: '/story/#s2', title: '강화학습', got: '석사, 무선 네트워크 연구', text: '시행착오로 배우는 프로그램에 끌려 대학원으로' },
  { href: '/story/#s3', title: 'AI 에이전트', got: 'KT AIVLE 멀티에이전트 팀 프로젝트', text: 'AI에 어떤 일을 맡기고 결과를 어떻게 검증할지 고민하며' },
  { href: '/now/', title: '지금', got: '개인 프로젝트 진행 중', text: '필요한 도구를 AI와 함께 만드는 중' },
];

// 홈의 대표 프로젝트 세 개. 제목과 해시태그만 두고 자세한 내용은 상세 페이지에서. img는 index.astro가 고른다
export const featured = [
  { href: '/work/data-layer/', img: 'service', title: '고객 맞춤형 데이터 상품 판매 서비스', tags: ['AIVLE최종프로젝트', '팀프로젝트', 'AI멀티에이전트', '데이터계층설계', '민감정보처리', '재식별방지', 'PostgreSQL', 'FastAPI'], cap: '서비스 첫 화면, 예시 데이터' },
  { href: '/work/lora/', img: 'lora', title: 'LoRa 릴레이망의 정보 최신성(AoI) 강화학습', tags: ['SCIE국제학술지', '제1저자', '강화학습', '릴레이경로선택', 'SF(확산인자)선택', 'IoT', '매체접근제어'], cap: '논문 그림을 바탕으로 다시 그린 개념도' },
  { href: '/work/dashboard/', img: 'dash', title: '래스터 이미지 분석 대시보드', tags: ['정소프트', '웹개발', 'Fullstack', '실행순서제어', 'Python', 'Django', 'JavaScript'], cap: '실제 배치를 따라 다시 그림' },
];

// 지금 만들고 있는 것. placeholder는 화면이 준비되기 전 자리 표시(줄마다 한 줄)
export const now = [
  {
    title: '매일 아침 받는 브리핑 메일',
    text: '기술과 AI, 시사, 연구 소식을 한국어로 정리해 매일 받습니다. 읽을 글을 고르는 기준을 정하고, AI 요약에 원문에 없는 숫자가 있으면 그 글은 메일에서 빼도록 했습니다. Codex로 구현했고, 매일의 한국어 본문은 Gemini가 씁니다.',
    placeholder: ['발송된 메일 화면'],
  },
  {
    title: '판화 경비대',
    text: '자리를 비웠다 돌아온 사람이 전리품을 발견하고, 장비를 바꾼 차이를 다음 전투에서 바로 느끼는 방치형 게임입니다. 게임의 방향과 무기 소재를 정하고 Codex로 구현했습니다.',
    placeholder: ['플레이 화면', '배포 후 바로 해 보기'],
  },
];
