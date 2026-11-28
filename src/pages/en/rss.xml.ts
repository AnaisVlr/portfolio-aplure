import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '@/config/site';
import { t } from '@/i18n';
import { getPosts, postPath } from '@/lib/blog';

export async function GET(context: APIContext) {
  const { blog } = t('en');
  const posts = await getPosts('en');
  return rss({
    title: `${site.name} · ${blog.title}`,
    description: blog.description,
    site: context.site!,
    customData: '<language>en</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postPath(post),
    })),
  });
}
