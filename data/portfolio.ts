// ─────────────────────────────────────────
// Types
// ─────────────────────────────────────────
export type EducationItem = {
  name: string;
  period: string; // 기간 (비워두면 표시 안 됨)
  detail: string;
};

export type ExperienceItem = {
  co: string;
  role: string;
  detail: string;
};

export type WorkItem = {
  period: string;
  name: string;
  client: string;
  desc: string;
  tags: string[];
};

export type Project = {
  name: string;
  thumb: "rolling" | "whyne" | "coworkers";
  desc: string;
  roles: string[];
  url: string;
  github: string;
};

// ─────────────────────────────────────────
// About
// ─────────────────────────────────────────
export const profile = [
  { k: "Name", v: "김송현" },
  { k: "Phone", v: "010.2482.4869" },
  { k: "E-Mail", v: "ziy1027@naver.com" },
];

export const education: EducationItem[] = [
  {
    name: "동양미래대학교",
    period: "2011.03 — 2013.02",
    detail: "무선 정보통신과",
  },
  {
    name: "아이씨에이화정컴퓨터학원",
    period: "2015.12 — 2016.03",
    detail: "일러스트레이터 & 포토샵 기초+활용",
  },
  {
    name: "서울현대직업전문학교",
    period: "2016.08 — 2017.01",
    detail: "스마트 콘텐츠 제작 (HTML5, CSS3, JS, jQuery)",
  },
  {
    name: "그린컴퓨터아트학원",
    period: "2018.04 — 2018.06",
    detail: "HTML5, CSS3, JS, jQuery 스킬업",
  },
  {
    name: "코드잇 평생교육원",
    period: "2025.11 — 2026.05",
    detail: "프론트엔드 부트캠프 (React, Next.js, TypeScript)",
  },
];

export const experience: ExperienceItem[] = [
  { co: "(주)씨티케이", role: "실습생", detail: "2013.07 - 2013.08" },
  { co: "인피닉", role: "QA 엔지니어", detail: "2014.04 - 2015.06" },
  { co: "재능인쇄", role: "총무팀 사무직원", detail: "2015.07 - 2016.07" },
  { co: "후아후", role: "웹 디자인", detail: "2017.01 - 2017.03" },
  {
    co: "Kpopmap (구 Tosclone)",
    role: "웹 퍼블리셔 / 디자인 / 개발 / 컨텐츠 제작",
    detail: "2017.07 — 2025.11",
  },
];

export const skills = [
  "HTML",
  "CSS3",
  "jQuery",
  "Javascript",
  "WordPress",
  "React",
  "Next.js",
];
export const tools = [
  "Adobe Photoshop",
  "Figma",
  "Adobe Premiere",
  "VS Code",
  "Cursor",
  "Github",
];
export const licenses = [
  "자동차운전면허 2종 보통",
  "GTQ(그래픽기술자격) 1급",
  "GTQi 1급(일러스트)",
];

// ─────────────────────────────────────────
// Work
// ─────────────────────────────────────────
export const workItems: WorkItem[] = [
  {
    period: "2017.07 —",
    name: "Kpopmap 운영",
    client: "토스클론",
    desc: "해외 K-POP 미디어 플랫폼 전체 디자인·개발·운영 참여. 기사 작성·읽기 등 웹퍼블리싱 기본 기능, Vote / Quiz / 이상형월드컵 등 참여형 콘텐츠, 자체 및 타 사이트 랭킹 콘텐츠, 구독 서비스 개발 및 운영. 워드프레스 기반 자체 테마 제작, 최대 천만 명 이상 참여 기록. (2025.11 퇴사)",
    tags: ["HTML", "CSS3", "jQuery", "WordPress", "반응형 웹"],
  },
  {
    period: "2017.07",
    name: "LG CNS IRM Dashboard",
    client: "LG CNS",
    desc: "LG 인플루언서 마케팅 플랫폼 통계 사이트. Python·PHP로 인스타그램 / 유튜브 / 페이스북 / 트위터 SNS 크롤링 후 amChart.js로 통계 시각화. (~ 2017.12)",
    tags: ["HTML", "CSS3", "jQuery", "반응형 웹"],
  },
  {
    period: "2017.09",
    name: "고위험 임산부 입원치료비 지원 계산 서비스",
    client: "한국페링(주)",
    desc: "항목 선택 시 지원 입원치료비를 모의 계산해주는 온라인 서비스. 워드프레스 자체 테마·플러그인 제작 적용. (~ 2017.10)",
    tags: ["HTML", "CSS3", "jQuery", "반응형 웹"],
  },
  {
    period: "2017.11",
    name: "온라인 강연 관리 시스템",
    client: "한국과학창의재단 (Kofac)",
    desc: "다들배움 프로그램 강연 예약 신청 시스템. 캘린더형 예약 관리, 강연 후기·사진 업로드, 회원·예약·승인·매칭 통합 관리. (~ 2018.11)",
    tags: ["HTML", "CSS3", "jQuery", "반응형 웹"],
  },
  {
    period: "2017 — 2018",
    name: "LG Ultra Wide 프로모션 페이지",
    client: "LG CNS · 해외향",
    desc: "LG Ultra Wide 모니터 해외 타겟 프로모션 페이지 웹 퍼블리싱 담당.",
    tags: ["HTML", "CSS3", "jQuery", "반응형 웹"],
  },
  {
    period: "2017 — 2018",
    name: "LG Gram 프로모션 페이지",
    client: "LG CNS · 해외향",
    desc: "LG Gram 노트북 해외 타겟 프로모션 페이지 웹 퍼블리싱 담당.",
    tags: ["HTML", "CSS3", "jQuery", "반응형 웹"],
  },
  {
    period: "2018.01",
    name: "LG Uplus 사전예약판매 챗봇",
    client: "LG Uplus / 42Maru / 지어소프트",
    desc: "갤럭시 S9부터 애플워치까지 유플러스 휴대폰 사전예약 챗봇 개발. 기기·용량·색상 선택 후 예약 완료, 개인정보(성명/전화번호) 암호화 DB 저장, 월 납부금 계산, 유심 호환 비교 기능. (~ 2020.02)",
    tags: ["HTML", "CSS3", "jQuery", "반응형 웹"],
  },
  {
    period: "2018.08",
    name: "서브원 ChatBot",
    client: "LG CNS / 서브원",
    desc: "서브원 협력사 소통 강화를 위한 챗봇. LG CNS DAP Chatbot 빌더 활용 개발. (~ 2018.11)",
    tags: ["HTML", "CSS3", "jQuery", "반응형 웹"],
  },
  {
    period: "2018.09",
    name: "LG Uplus 챗봇 구축",
    client: "LG Uplus / 42Maru / 지어소프트",
    desc: "챗봇 빌더 API 연동으로 LG Uplus 챗봇 구축. 기기·요금제·사은품·제휴카드 관리도구 개발, 자동 크롤링, 해피톡 연동(청약/가입확인). 2020년 3월 예판 시스템·카카오톡 챗봇 통합 오픈. 갤럭시 S20부터 아이폰 13까지 사전예약 챗봇 운영. (~ 2022.04)",
    tags: ["HTML", "CSS3", "jQuery", "반응형 웹"],
  },
  {
    period: "2021",
    name: "BTS X 스톤헨지 목걸이",
    client: "Kpopmap",
    desc: "BTS 콜라보 스톤헨지 목걸이 판매 사이트. 디자인 및 코딩 전담.",
    tags: ["디자인", "HTML", "CSS3", "jQuery", "반응형 웹"],
  },
  {
    period: "2022",
    name: "LIVECON",
    client: "Kpopmap",
    desc: "골든디스크 어워즈 22·23 라이브 스트리밍 시청권 판매 및 시청 사이트. 디자인부터 코딩, 운영까지 전 과정 담당. (~ 2023)",
    tags: ["디자인", "HTML", "CSS3", "jQuery", "운영", "반응형 웹"],
  },
  {
    period: "2024",
    name: "2024 MBC MUSIC FESTIVAL (뮤니버스)",
    client: "MBC",
    desc: "MBC 가요대제전 외국인 타겟 시청권 판매 및 시청 사이트. 디자이너와 협업하여 웹 퍼블리싱 담당, 추가 기능 개발 시 간단한 디자인 보완 작업 병행.",
    tags: ["디자인", "HTML", "CSS3", "jQuery", "반응형 웹"],
  },
  {
    period: "2024",
    name: "My Koare Name",
    client: "Kpopmap",
    desc: "외국인 타겟 한국 작명 & 사주 서비스. 챗봇 UI 형식으로 사용자와 인터랙션하며 한국식 이름 및 사주 결과를 제공. (~ 2025)",
    tags: ["디자인", "HTML", "CSS3", "jQuery", "운영", "반응형 웹"],
  },
];

// ─────────────────────────────────────────
// Projects
// ─────────────────────────────────────────
export const projects: Project[] = [
  {
    name: "Rolling",
    thumb: "rolling",
    desc: "복잡한 가입 없이 링크 하나로 여러 사람이 이모지와 메시지를 담아 마음을 전하는 온라인 롤링페이퍼 서비스",
    roles: [
      "전체 레이아웃 & 반응형 구현",
      "인기 롤링 슬라이드 (Swiper)",
      "최근 롤링 더보기 기능",
      "공통 컴포넌트 — Header, Footer",
      "Name input 글자 수 제한 / Scroll To Top",
    ],
    url: "https://rolling-nine.vercel.app/",
    github: "https://github.com/sprint-22-part2/Rolling-Front",
  },
  {
    name: "Whyne",
    thumb: "whyne",
    desc: "와인 선택의 어려움을 해결하기 위한 사용자 리뷰 기반 와인 탐색 플랫폼",
    roles: [
      "Vercel 배포 & 사이트 리디자인",
      "와인 이미지 버튼 (프리뷰/삭제)",
      "체크박스 (버튼형 / 체크박스형)",
      "와인 필터 가격 슬라이드",
      "상세 페이지 리뷰 기능 / 랜딩 페이지",
    ],
    url: "https://whyne-pink.vercel.app/",
    github: "https://github.com/WHYNE-team-1/WHYNE",
  },
  {
    name: "Coworkers",
    thumb: "coworkers",
    desc: "팀의 오늘은 한 화면에, 나의 성과는 히스토리에 — 협업과 채용을 잇는 To-do 웹 서비스",
    roles: [
      "모달 컴포넌트 & 프로필 이미지 추가 컴포넌트 구현",
      "팀 페이지 UI & 기능 구현",
      "계정 설정 페이지 UI & 기능 구현",
      "input 글자 수 제한 / Scroll To Top",
      "404 에러페이지 & 로딩 구현",
      "시간 표기 (게시글 작성, 할 일 시간, 댓글 작성 시간 등)",
    ],
    url: "https://coworkers-blond.vercel.app/",
    github: "https://github.com/part4-3team/Coworkers",
  },
];
