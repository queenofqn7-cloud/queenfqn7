import { Speaker, Session } from './types';

export const SPEAKERS: Speaker[] = [
  {
    id: 's1',
    name: '손선옥',
    role: 'AI Research Director',
    bio: "차세대 인공지능 인터페이스의 권위자. '인간-AI 상호작용의 미래' 저자.",
    imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCw7xdOHfnM8jmzwN4f9RlDtqZbWbLAiB_sAEh_D75zs04__DOeFUi6C2SMVK4KYzobXrfz7dPDOMRKswwUuu-BPmdhPySb-Q2qzDi0kPkweDRqeCkJK89IgwwrDTqBptqNxPqLY-aYW3paVSB7DrNwdW10kOwO_np0kWDxzirNTMgbhotYDk-jvFFUmaC4MltIiIZyZqmcWv_wxpXS4M3n3LDhQE3hSRlyn_Hl5hcA7nXjF1Hupsg81ECrnzLCZJ5-Qn70FYzawZA',
    keynote: true,
  },
  {
    id: 's2',
    name: '한희경',
    role: 'Chief Creative Officer',
    bio: '디지털 경험 디자인의 선구자. 다수의 글로벌 어워드 수상 경력 보유.',
    imgUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnMieTf5LhyPo4FsUErZpH9qe55KLunl9_2kpxGsNijuekIuCP-UnxF40qR-PGiI5JRt3A5Pu3ALpPdnuLCzy6r7ybB5EE9SPonrugkpH5i-EafBJ9Op0epa0Tz8WBVLeyY3ADX9Ke5WBMIwMxcplWfSYwi3bhGZ-VIyFlP51Wg3cmeKfI7ls0Cjh1o8BmKFGhlYeeidGrShduaLOmMTpFqdpscjHCjNAevUrSXIRiZSuk1do4QsAoLT6UfxN5RpGh4v0s9TI0xr4',
    keynote: true,
  },
  {
    id: 's3',
    name: '데이비드 밀러 (David Miller)',
    role: 'Principal Agent Architect',
    bio: '자율형 시스템 및 인지 구조물 설계 부문 15년 이상의 설계 자문을 가진 아키텍트.',
    imgUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400',
  },
  {
    id: 's4',
    name: '최은지',
    role: 'Visual Synthesis Director',
    bio: '모션 그래픽과 생성적 알고리즘을 결합하여 가상 세계를 조각하는 미디어 아티스트.',
    imgUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400&h=400',
  }
];

export const SESSIONS: Session[] = [
  {
    id: 't1',
    time: '10:00 - 11:15',
    title: '오프닝 키노트 : 미래의 박동 (The Future Pulse)',
    track: 'MAIN STAGE',
    day: 1,
    description: '디지털 트랜스포메이션의 최전선에서 기술이 디자인과 결합할 때 촉발되는 새로운 감각적 패러다임을 제안합니다.',
  },
  {
    id: 't2',
    time: '11:30 - 12:45',
    title: '차세대 인터랙션 디자인의 지평',
    speaker: '한희경',
    track: 'TRACK B',
    day: 1,
    description: '미래의 미크로 인터랙션과 디자인 언어가 나아가야 할 지속 가능하고 고밀도의 UI 레이아웃 로드맵.',
  },
  {
    id: 't3',
    time: '13:30 - 14:45',
    title: 'AI와 인간의 창조적 협업',
    speaker: '손선옥',
    track: 'TRACK A',
    day: 1,
    description: '인공지능 코파일럿과 인간 디자이너의 자발적 공존과 창의적 영역 분배에 대한 심층적 고찰.',
  },
  {
    id: 't4',
    time: '15:00 - 16:15',
    title: '모던 웹에서의 브루탈리즘 미학',
    speaker: '최은지',
    track: 'TRACK B',
    day: 1,
    description: '정형화된 디자인 템플릿의 지루함을 뒤흔드는 모던 브루탈리즘 스타일과 타이포그래피 실험.',
  },
  {
    id: 't5',
    time: '16:30 - 17:45',
    title: '패널 토크: 2025년 상호작용의 진화',
    track: 'MAIN STAGE',
    day: 1,
    description: '모든 연사들이 참여해 미래의 인터페이스 규격과 브레인 컴퓨터 인터랙션(BCI)의 가능성을 논합니다.',
  },
  // Day 2
  {
    id: 't6',
    time: '10:00 - 11:15',
    title: 'DAY 2 Keynote: 디지털 공간의 새로운 맥박',
    track: 'MAIN STAGE',
    day: 2,
    description: '가상 및 물리적 현실이 초연결 네트워크로 융화되는 인터랙티브 라이브 환경 설계 개론.',
  },
  {
    id: 't7',
    time: '11:30 - 12:45',
    title: 'LLM 에이전트와 인터페이스 엔지니어링',
    speaker: '손선옥',
    track: 'TRACK A',
    day: 2,
    description: '정적 화면을 넘어 프롬프트와 에이전트 의도에 따라 동적으로 구성되는 AI 퍼스트 코딩 시스템 및 컴포넌트 규격.',
  },
  {
    id: 't8',
    time: '13:30 - 14:45',
    title: '생성형 비디오와 시네마틱 AI의 물결',
    speaker: '한희경',
    track: 'TRACK B',
    day: 2,
    description: '실시간 하이엔드 영상 생성을 활용하여 미디어 디자인에 서사를 극대화하는 혁신 실전 사례.',
  },
  {
    id: 't9',
    time: '15:00 - 16:15',
    title: '인지 오류를 극복하는 인터랙티브 프로토타이핑',
    speaker: '데이비드 밀러 (David Miller)',
    track: 'TRACK A',
    day: 2,
    description: '에러를 유려하게 흐르도록 유동화하는 에이전트 실패 감지 UX 설계 기법 및 피드백 루프 구축.',
  },
  {
    id: 't10',
    time: '16:30 - 18:00',
    title: '클로징 세션 및 네트워킹 리셉션',
    track: 'MAIN STAGE',
    day: 2,
    description: '이틀간의 세션을 한 자리에서 정리하고, 참석자 전원이 참여하는 네트워킹 맥주 파티와 미디어 퍼포먼스가 이어집니다.',
  }
];
