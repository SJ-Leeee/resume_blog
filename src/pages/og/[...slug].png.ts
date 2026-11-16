import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOg } from '@/lib/og';
import { getPosts, getProjects } from '@/lib/content';
import { site, categoryLabel } from '@/data/site';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  const projects = await getProjects();
  return [
    { params: { slug: 'default' }, props: { title: site.tagline, eyebrow: site.name } },
    ...posts.map((p) => ({
      params: { slug: `posts/${p.id}` },
      props: { title: p.data.title, eyebrow: categoryLabel[p.data.category] },
    })),
    ...projects.map((p) => ({
      params: { slug: `projects/${p.id}` },
      props: { title: p.data.title, eyebrow: '프로젝트' },
    })),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg({ title: props.title, eyebrow: props.eyebrow, footer: site.name });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
