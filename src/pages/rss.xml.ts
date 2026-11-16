import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site, categoryLabel } from '@/data/site';
import { getPosts } from '@/lib/content';

export async function GET(ctx: APIContext) {
  const posts = await getPosts();
  return rss({
    title: site.title,
    description: site.description,
    site: ctx.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.summary,
      categories: [categoryLabel[p.data.category], ...p.data.tags],
      link: `/posts/${p.id}/`,
    })),
    customData: '<language>ko</language>',
  });
}
