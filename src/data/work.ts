// 전체 이력 18개와 기술 분류. 와이어(wire/index.html)의 groups, cats에서 옮겼다.
// 항목 필드: id(주소 조각 #w-id), year, title, oneLine(한 줄), tech(쓴 기술), summary(펼치면 보이는 설명) 또는 href(상세 페이지)

import type { ImageMetadata } from 'astro';
import mini4List from '../assets/screens/mini4-list.png';

export interface WorkItem {
  id: string;
  year: string;
  title: string;
  oneLine: string;
  tech: string[];
  summary?: string;
  /** 펼치면 설명 아래에 보이는 실제 화면 */
  shot?: { src: ImageMetadata; alt: string; cap: string };
  href?: string;
}

export interface WorkGroup {
  id: string;
  key: string;
  title: string;
  /** 묶음 제목 아래 설명. 한 조각에 한 줄 */
  sub: string[];
  items: WorkItem[];
}

export const groups: WorkGroup[] = [
  {
    id: "job",
    key: "실무",
    title: "실무",
    sub: ["정소프트", "웹개발 사원", "2021.09–2022.08"],
    items: [
      {
        id: "dash",
        year: "2021.09–2022.06",
        title: "래스터 이미지 분석 대시보드",
        oneLine: "고객사가 만든 이미지 변환 알고리즘 여러 개를 작업에 맞는 순서로 실행",
        tech: ["Python", "Django", "JavaScript"],
        href: "/work/dashboard/",
      },
      {
        id: "att",
        year: "2021.10–2022.03",
        title: "근태관리의 연장근로 한도 계산",
        oneLine: "결재 중인 연장근로를 한도에서 빠뜨려 퇴근 처리가 막히던 문제를 고침",
        tech: ["Java", "Spring", "JavaScript", "MySQL", "SQL"],
        summary: "승인이 끝난 연장근로만 한도에 넣다 보니, 결재 중인 신청을 두고 추가로 신청하면 한도를 넘을 수 있었습니다. 테스트해 보니 실제로 한도를 넘었고, 그 때문에 주간 한도와 하루 근무시간이 맞지 않아 퇴근 처리가 막혔습니다. 결재 중인 신청도 한도에 넣고, 반려되면 되돌리도록 고쳤습니다.",
      },
      {
        id: "hwp",
        year: "2022.04–2022.06",
        title: "ActiveX 기안기의 웹한글기안기 전환",
        oneLine: "인터넷 익스플로러 전용 결재 문서 작성기를 웹 방식으로 교체",
        tech: ["Java", "JavaScript"],
        summary: "결재 문서를 쓰는 기안기를 인터넷 익스플로러 전용 ActiveX 방식에서 한글과컴퓨터의 웹한글기안기로 바꿨습니다. 기안기가 준비되기 전에 화면이 먼저 그려져 기안기가 뜨지 않던 문제는, 준비가 끝날 때까지 로딩 화면을 보여 주도록 해 풀었습니다.",
      },
      {
        id: "line",
        year: "2022.05–2022.07",
        title: "ERP 결재선 저장과 재사용",
        oneLine: "결재를 받는 순서를 양식으로 저장해 부서가 함께 다시 씀",
        tech: ["Java", "JavaScript", "SQL"],
        summary: "ERP에서 기본 결재선을 불러와 결재자 일부만 바꾸고, 양식으로 저장해 부서 사람들과 다시 쓸 수 있게 했습니다. 화면부터 서버, SQL까지 고쳤습니다.",
      },
    ],
  },
  {
    id: "research",
    key: "연구",
    title: "연구",
    sub: ["학부 연구와 석사과정", "학술지 논문 2편, 학술대회 발표 2편(제1저자 3편)"],
    items: [
      {
        id: "lora",
        year: "2024.12",
        title: "LoRa 릴레이망의 정보 최신성(AoI) 강화학습",
        oneLine: "SCIE 국제학술지 제1저자",
        tech: ["Python", "Q-learning"],
        href: "/work/lora/",
      },
      {
        id: "dqn",
        year: "2024.01",
        title: "이기종 무선 네트워크의 DQN 기반 접속 제어",
        oneLine: "한국통신학회논문지 제1저자, 상대 정보 없이 충돌을 피하는 학습",
        tech: ["Python", "TensorFlow", "DQN"],
        summary: "서로 다른 접속 방식(TDMA, q-ALOHA)이 한 채널을 나눠 쓰면 전송이 겹쳐 충돌이 납니다. 다른 노드와 정보를 주고받지 않고도 상대의 전송 패턴을 학습해 충돌을 피하는 DQN 노드를 설계했습니다. DOI 10.7840/kics.2024.49.1.88",
      },
      {
        id: "arima",
        year: "2023.02",
        title: "ARIMA 기반 배터리 수명 예측",
        oneLine: "학술대회 발표(제1저자), 배터리 셀 10개의 수명 예측 오차 분석",
        tech: ["R"],
        summary: "강화학습 밖의 예측 방법이 필요해 R과 ARIMA라는 시계열 모델을 새로 익혔습니다. 배터리 셀 10개의 데이터로, 얼마나 오래 지켜본 데이터로 예측하느냐에 따라 오차가 어떻게 달라지는지 분석했습니다.",
      },
      {
        id: "mctd",
        year: "2021.11",
        title: "강화학습 MC와 TD 방식 비교",
        oneLine: "학술대회 발표(공동 제2저자), 강화학습을 처음 만난 연구",
        tech: ["Python"],
        summary: "밀집한 통신기기의 무선 접속에 쓸 강화학습 방식 가운데, 에피소드가 끝난 뒤 학습하는 MC를 Python으로 구현해 단계마다 학습하는 TD와 비교했습니다.",
      },
    ],
  },
  {
    id: "edu",
    key: "교육",
    title: "교육과정",
    sub: ["KT AIVLE AI 개발자 과정", "2026.04–2026.08", "프로젝트 7개"],
    items: [
      {
        id: "final",
        year: "2026.06–08",
        title: "고객 맞춤형 데이터 상품 판매 서비스",
        oneLine: "최종 프로젝트, 5인 팀, 데이터 계층과 민감정보 처리 설계",
        tech: ["Python", "PostgreSQL", "SQLAlchemy", "FastAPI", "SQL", "AWS", "Claude Code"],
        href: "/work/data-layer/",
      },
      {
        id: "m6",
        year: "2026.06",
        title: "도서 관리 서비스 AWS 배포",
        oneLine: "미니 6차, 인스턴스가 계속 교체되던 원인 찾기",
        tech: ["AWS"],
        summary: "Auto Scaling 그룹의 헬스체크에 실패해 EC2 인스턴스가 계속 교체됐습니다. CPU 부하가 아님을 먼저 확인하고, 로그에서 환경 파일이 없어 서비스가 뜨지 않던 원인을 찾아 해결했습니다.",
      },
      {
        id: "m5",
        year: "2026.06",
        title: "Writers Walk 풀스택 전환과 로그인",
        oneLine: "미니 5차, 세션 로그인이 풀리던 문제 해결",
        tech: ["Java", "Spring Boot", "React"],
        summary: "도서 서비스에 Spring Boot 백엔드를 붙이며 로그인과 세션을 맡았습니다. 로그인이 유지되지 않던 문제를 프런트엔드와 백엔드 양쪽의 CORS와 세션 쿠키 설정을 함께 맞춰 풀었습니다.",
      },
      {
        id: "m4",
        year: "2026.05",
        title: "AI 도서 표지 서비스의 메인 화면",
        oneLine: "미니 4차, 목록과 검색, 정렬 담당",
        tech: ["React", "JavaScript"],
        summary: "메인 페이지의 목록, 검색, 정렬을 맡았습니다. 정렬이 깨진 원인은 팀원마다 다른 날짜 형식이었고, ISO 8601로 통일했습니다.",
        shot: {
          src: mini4List,
          alt: "도서 목록 화면. 위쪽에 제목과 저자 검색 칸, 최신순 정렬, 도서 등록 버튼이 있고 아래에 표지와 제목, 저자, 날짜, 좋아요 수가 적힌 책 다섯 권이 있다",
          cap: "맡은 메인 화면. 책과 표지는 예시입니다.",
        },
      },
      {
        id: "m3",
        year: "2026.05",
        title: "상품 리뷰 감성 분석 에이전트",
        oneLine: "미니 3차, 실패 사유별 재시도 Supervisor 설계",
        tech: ["Python", "LangGraph"],
        summary: "리뷰 감성 분석 에이전트의 결과를 정상과 실패 사유 4가지로 나누고, 사유마다 다른 재시도 정책을 두는 Supervisor를 설계했습니다.",
      },
      {
        id: "m2",
        year: "2026.04",
        title: "강의 자료로 영상을 만드는 AI 강사 에이전트",
        oneLine: "미니 2차, LangGraph 흐름 설계와 병렬 처리",
        tech: ["Python", "LangGraph"],
        summary: "강의 자료를 넣으면 자막과 음성이 붙은 강의 영상이 나오는 에이전트입니다. 처리 흐름을 LangGraph 그래프로 설계했고, 슬라이드마다 쌓이던 대기를 병렬 처리로 바꾸되 슬라이드 순서는 지켰습니다.",
      },
      {
        id: "m1",
        year: "2026.04",
        title: "항공사 고객 만족도 예측",
        oneLine: "미니 1차, 설문의 0점을 어떻게 볼지 팀 리뷰에서 논의",
        tech: ["Python", "scikit-learn", "TensorFlow"],
        summary: "각자 전 과정을 실습한 뒤 팀이 결과를 골랐습니다. 설문 점수 0은 불만이 아니라 해당 없음일 수 있어, 0 범주를 남기는 가변수화를 팀 코드 리뷰에서 논의했습니다.",
      },
    ],
  },
  {
    id: "personal",
    key: "개인",
    title: "개인 프로젝트",
    sub: ["생활과 개발에 쓰려고 AI와 함께 만드는 것"],
    items: [
      {
        id: "site",
        year: "2026.12",
        title: "이 사이트",
        oneLine: "조사부터 구현까지 만든 과정",
        tech: ["JavaScript", "Claude Code"],
        href: "/colophon/",
      },
      {
        id: "brief",
        year: "2026.11",
        title: "매일 아침 받는 브리핑 메일",
        oneLine: "기술, 시사, 연구 소식을 AI로 정리해 매일 받음",
        tech: ["Python", "Codex"],
        href: "/now/",
      },
      {
        id: "game",
        year: "2026.11",
        title: "판화 경비대",
        oneLine: "자리를 비운 사이 전리품이 쌓이는 방치형 게임 시제품",
        tech: ["JavaScript", "Codex"],
        href: "/now/",
      },
    ],
  },
];

export const allItems = groups.flatMap((g) => g.items);

// 홈 소개의 기술 칸. 숫자는 그 기술을 쓴 이력 수로 빌드 때 센다.
export const techCategories: [string, string[]][] = [
  ["언어", ["Java", "Python", "JavaScript", "SQL", "R"]],
  ["프레임워크", ["Spring", "Spring Boot", "Django", "FastAPI", "React"]],
  ["데이터", ["MySQL", "PostgreSQL", "SQLAlchemy"]],
  ["AI와 머신러닝", ["Q-learning", "DQN", "TensorFlow", "scikit-learn", "LangGraph"]],
  ["인프라", ["AWS"]],
  ["함께 쓰는 AI", ["Claude Code", "Codex"]],
];

export const techCount = (tech: string) => allItems.filter((i) => i.tech.includes(tech)).length;
