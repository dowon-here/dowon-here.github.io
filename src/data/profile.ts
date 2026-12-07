// 홈과 지금 페이지의 글. AI용 정리본(llms.txt)도 같은 글을 읽는다.

export const name = '김도원';

// 연락처. 지원서와 같은 이메일을 쓴다. href가 없는 링크는 화면에 보이지 않는다(LinkedIn은 만든 뒤 채운다)
// 메일 주소는 스팸 수집기가 페이지 원본에서 긁어 가지 못하게 앞뒤를 나눠 두고, 브라우저에서 합쳐 보여 준다(Base.astro). AI용 정리본에는 적지 않는다.
export const emailParts = { user: 'wlsgur479', domain: 'gmail.com' };
export const elsewhere: { label: string; href: string | null }[] = [
  { label: 'GitHub', href: 'https://github.com/dowon-here' },
  { label: 'LinkedIn', href: null },
];
export const tagline = 'AI와 일을 나누는 개발자';
export const intro =
  '웹개발로 일을 시작했고, 강화학습에 끌려 대학원에서 무선 네트워크를 연구했습니다. 지금은 팀 프로젝트와 개인 도구를 AI와 함께 개발하며, 어떤 일을 맡기고 그 결과를 어떻게 검증할지 고민하고 있습니다.';

// 홈 소개 표. 취미 칸에는 홈에서 팬톤 색 고르기가 붙는다.
export const about: { term: string; text: string }[] = [
  { term: '학력', text: '컴퓨터과학 학사(2022), 컴퓨터과학 석사(2024, 정보통신전공)' },
  { term: '연구', text: '무선 네트워크의 강화학습, 정보 최신성(AoI)' },
  { term: '관심', text: 'AI 에이전트의 설계와 검증, 새 기술의 업무 적용' },
  { term: '취미', text: '클라이밍, RPG 게임, 팬톤 컬러' },
  { term: '특기', text: '일의 전체 흐름부터 그려 보기' },
  { term: '자격', text: '정보처리기사, TOEIC Speaking IM3' },
];

// 홈의 걸어온 길 정거장 네 개
export const route = [
  { href: '/story/#s1', title: '웹개발', got: '실무 1년', text: '내가 쓴 코드가 실제로 돌아가는 보람' },
  { href: '/story/#s2', title: '강화학습', got: '석사, 제1저자 논문 3편', text: '시행착오로 배우는 프로그램에 끌려 대학원으로' },
  { href: '/story/#s3', title: '생성형 AI', got: '교육과정 프로젝트 7개', text: 'AI에 맡길 일과 사람이 판단할 일을 나누며' },
  { href: '/now/', title: '지금', got: '개인 프로젝트 3개', text: '필요한 도구를 AI와 함께 만드는 중' },
];

// 홈의 대표 프로젝트 세 개
export const featured = [
  { href: '/work/data-layer/', kind: '교육', title: '카드 결제 데이터 가공 자동화의 DB', text: '성별, 나이, 지역을 좁혀 조회해도 한 사람이 드러나지 않게 고친 재식별 방지 규칙', meta: 'AIVLE 최종 프로젝트' },
  { href: '/work/lora/', kind: '연구', title: 'LoRa 릴레이망의 정보 최신성(AoI) 강화학습', text: '여러 IoT 기기가 릴레이를 거쳐 보낼 때, 받는 정보가 낡지 않게 경로와 전송속도를 고르는 방법', meta: 'IEEE Access 제1저자' },
  { href: '/work/dashboard/', kind: '실무', title: '이미지 변환 과정을 블록으로 잇는 대시보드', text: '고객사의 이미지 변환 알고리즘들을 블록처럼 끌어다 잇고, 이은 순서대로 한 번에 실행하는 화면과 서버', meta: '정소프트' },
];

// 지금 만들고 있는 것. placeholder는 화면이 준비되기 전 자리 표시(줄마다 한 줄)
export const now = [
  {
    title: '매일 아침 받는 브리핑 메일',
    text: '기술과 AI, 시사, 연구 소식을 한국어로 정리해 매일 받습니다. 읽을 글을 고르는 기준은 제가 정했고, 원문에 없는 숫자가 요약 뒤에도 남는 글은 빼도록 했습니다. 구현은 Codex가 했고, 매일의 한국어 본문은 Gemini가 씁니다.',
    placeholder: ['발송된 메일 화면'],
  },
  {
    title: '판화 경비대',
    text: '자리를 비웠다 돌아온 사람이 전리품을 발견하고, 장비를 바꾼 차이를 다음 전투에서 바로 느끼는 방치형 게임입니다. 방향과 무기 소재는 제가 정했고 코드는 Codex가 썼습니다.',
    placeholder: ['플레이 화면', '배포 후 바로 해 보기'],
  },
];
