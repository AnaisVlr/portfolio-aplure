import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '@/i18n';

export type Post = CollectionEntry<'blog'>;

/** Langue et slug déduits du chemin : « fr/mon-article » → { locale: 'fr', slug: 'mon-article' }. */
export function parsePostId(id: string): { locale: Locale; slug: string } {
  const [locale, ...rest] = id.split('/');
  return { locale: locale as Locale, slug: rest.join('/') };
}

/** Articles publiés d'une langue, du plus récent au plus ancien (brouillons visibles en dev). */
export async function getPosts(locale: Locale): Promise<Post[]> {
  const posts = await getCollection(
    'blog',
    (post) => parsePostId(post.id).locale === locale && (import.meta.env.DEV || !post.data.draft),
  );
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function postPath(post: Post): string {
  const { locale, slug } = parsePostId(post.id);
  return `${locale === 'fr' ? '' : `/${locale}`}/blog/${slug}/`;
}
