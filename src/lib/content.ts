import { getCollection } from 'astro:content';

const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getPosts(category?: 'study' | 'life') {
  const all = await getCollection('posts', visible);
  return all
    .filter((p) => !category || p.data.category === category)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const all = await getCollection('projects', visible);
  return all.sort(
    (a, b) => a.data.order - b.data.order || b.data.started.valueOf() - a.data.started.valueOf(),
  );
}

export const fmtDate = (d: Date) =>
  `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;

export const fmtMonth = (d: Date) => `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}`;
