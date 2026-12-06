import { getCollection } from 'astro:content';
import { plainExcerpt } from '../lib/site';

export async function GET() {
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  const payload = posts.map((post) => ({
    title: post.data.title,
    slug: post.data.slug,
    date: post.data.date.toISOString().slice(0, 10),
    tags: post.data.tags,
    summary: post.data.summary,
    excerpt: plainExcerpt(post.body, 400),
  }));

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
