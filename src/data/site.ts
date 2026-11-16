// 사이트 전역 정보. 카피는 여기서만 고친다.
export const site = {
  name: '이승준',
  title: '이승준',
  // TODO: 0단계 — "무엇을 만드는 사람인지" 한 문장
  tagline: '제품을 이해하고, 끝까지 만들어 전달하는 개발자',
  description: '이승준의 프로젝트, 공부 기록, 그리고 활동.',
  email: 'sjun.leee@gmail.com',
  github: 'SJ-Leeee',
  links: [
    { label: 'GitHub', href: 'https://github.com/SJ-Leeee' },
  ],
  // 홈 "요즘" 섹션. 한 달에 한 번 정도 손보면 충분
  now: [
    '개인 사이트를 만들고 있습니다',
  ],
};

export const categoryLabel = { study: '공부', life: '기록' } as const;
export const projectStatusLabel = { live: '운영 중', wip: '만드는 중', archived: '종료' } as const;

export const timeline = {
  /** 타임라인에서 숨길 레포 (예: 매일 커밋되는 알고리즘 풀이) */
  excludeRepos: [] as string[],
  /** 같은 레포의 커밋은 이 일수 단위로 한 줄로 묶는다 */
  pushGroupDays: 1,
};
