// 사이트 전역 정보. 카피는 여기서만 고친다.
export const site = {
  name: '이승준',
  title: '이승준',
  role: 'Server Developer',
  /** 첫인상 한 줄 — 자기소개서의 문장 */
  tagline: '필요한 도구는 직접 만듭니다.',
  description: '서버와 인프라를 만드는 개발자 이승준. 직접 만든 도구, 한 주제를 끝까지 파본 기록, 기억에 남는 활동.',
  email: 'sjun.leee@gmail.com',
  github: 'SJ-Leeee',
  links: [
    { label: 'GitHub', href: 'https://github.com/SJ-Leeee' },
  ],
  /** 사이드바 "요즘". 한 달에 한 번 정도 손보면 충분 */
  now: [
    '메뉴바 앱 cc-office 다듬기',
    '이 사이트 만들기',
  ],
};

export const categoryLabel = { study: '공부', life: '기록' } as const;
export const projectStatusLabel = { live: '운영 중', wip: '만드는 중', archived: '완료' } as const;
export const platformLabel = {
  web: '웹',
  macos: 'macOS 앱',
  cli: 'CLI',
  library: '라이브러리',
  system: '시스템',
} as const;

export const timeline = {
  /** 타임라인에서 숨길 레포 (예: 매일 커밋되는 알고리즘 풀이) */
  excludeRepos: [] as string[],
  /** 같은 레포의 커밋은 이 일수 단위로 한 줄로 묶는다 */
  pushGroupDays: 1,
};
