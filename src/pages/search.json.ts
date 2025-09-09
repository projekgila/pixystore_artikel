import { getCollection } from 'astro:content';

export async function GET() {
  const posts = await getCollection('posts', (p) => !p.data.draft);
  const data = posts.map(({ slug, data }) => ({
    slug,
    title: data.title,
    description: data.description,
    tags: data.tags ?? [],
    pubDate: data.pubDate,
    cover: data.cover?.src ?? null,
  }));
  return new Response(JSON.stringify(data), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=600',
    },
  });
}