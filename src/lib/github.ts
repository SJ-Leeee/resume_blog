// 빌드 시점에 GitHub 공개 데이터를 가져온다. 실패해도 빌드는 깨지지 않는다.
const API = 'https://api.github.com';
const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
const cache = new Map<string, Promise<any>>();

function gh<T = any>(path: string): Promise<T | null> {
  if (!cache.has(path)) {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'personal-site-build',
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    cache.set(
      path,
      fetch(API + path, { headers })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    );
  }
  return cache.get(path)!;
}

export interface RepoInfo {
  url: string;
  pushedAt: Date;
  language: string | null;
  stars: number;
}

export async function getRepo(repo: string): Promise<RepoInfo | null> {
  const r = await gh(`/repos/${repo}`);
  if (!r) return null;
  return {
    url: r.html_url,
    pushedAt: new Date(r.pushed_at),
    language: r.language,
    stars: r.stargazers_count,
  };
}

export interface GithubActivity {
  date: Date;
  repo: string;
  kind: 'push' | 'repo' | 'release';
  text: string;
  href: string;
}

/** 최근 90일 공개 이벤트(GitHub API 한계)를 타임라인용으로 정리 */
export async function getGithubActivity(
  user: string,
  { excludeRepos = [] as string[], pushGroupDays = 1 } = {},
): Promise<GithubActivity[]> {
  const pages = await Promise.all(
    [1, 2, 3].map((p) => gh<any[]>(`/users/${user}/events/public?per_page=100&page=${p}`)),
  );
  const events = pages.flatMap((p) => p ?? []);
  const out: GithubActivity[] = [];
  const pushes = new Map<string, GithubActivity & { count: number }>();
  const bucketMs = pushGroupDays * 86_400_000;

  for (const e of events) {
    const repo: string = e.repo?.name ?? '';
    const short = repo.split('/')[1] ?? repo;
    if (excludeRepos.includes(short) || excludeRepos.includes(repo)) continue;
    const date = new Date(e.created_at);
    const href = `https://github.com/${repo}`;

    if (e.type === 'PushEvent') {
      const n = e.payload?.size ?? e.payload?.commits?.length ?? 1;
      const key = `${repo}:${Math.floor(date.getTime() / bucketMs)}`;
      const prev = pushes.get(key);
      if (prev) {
        prev.count += n;
        if (date > prev.date) prev.date = date;
      } else {
        pushes.set(key, { date, repo: short, kind: 'push', text: '', href, count: n });
      }
    } else if (e.type === 'CreateEvent' && e.payload?.ref_type === 'repository') {
      out.push({ date, repo: short, kind: 'repo', text: `새 저장소 ${short}`, href });
    } else if (e.type === 'PublicEvent') {
      out.push({ date, repo: short, kind: 'repo', text: `${short} 공개`, href });
    } else if (e.type === 'ReleaseEvent' && e.payload?.action === 'published') {
      const tag = e.payload.release?.tag_name ?? '';
      out.push({
        date, repo: short, kind: 'release',
        text: `${short} ${tag} 릴리스`,
        href: e.payload.release?.html_url ?? href,
      });
    }
  }
  for (const p of pushes.values()) {
    out.push({ ...p, text: `${p.repo}에 커밋 ${p.count}개` });
  }
  return out;
}
