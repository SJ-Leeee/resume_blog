import { site, timeline as cfg, categoryLabel } from '@/data/site';
import { getPosts, getProjects } from './content';
import { getGithubActivity } from './github';

export interface TimelineItem {
  date: Date;
  type: 'post' | 'project' | 'github';
  label: string;   // 왼쪽 작은 꼬리표
  text: string;
  href: string;
  external?: boolean;
}

/** 글·프로젝트·GitHub 활동을 하나의 시간축으로 합친다 */
export async function getTimeline(limit = 20): Promise<TimelineItem[]> {
  const [posts, projects, gh] = await Promise.all([
    getPosts(),
    getProjects(),
    getGithubActivity(site.github, cfg),
  ]);

  const items: TimelineItem[] = [
    ...posts.map((p) => ({
      date: p.data.date,
      type: 'post' as const,
      label: categoryLabel[p.data.category],
      text: p.data.title,
      href: `/posts/${p.id}`,
    })),
    ...projects.flatMap((p) => {
      const base = { type: 'project' as const, label: '프로젝트', href: `/projects/${p.id}` };
      const list: TimelineItem[] = [{ ...base, date: p.data.started, text: `${p.data.title} 시작` }];
      if (p.data.ended) list.push({ ...base, date: p.data.ended, text: `${p.data.title} 마무리` });
      return list;
    }),
    ...gh.map((g) => ({
      date: g.date,
      type: 'github' as const,
      label: g.kind === 'release' ? '릴리스' : 'GitHub',
      text: g.text,
      href: g.href,
      external: true,
    })),
  ];

  return items.sort((a, b) => b.date.valueOf() - a.date.valueOf()).slice(0, limit);
}
