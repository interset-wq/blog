import { getCollection } from 'astro:content';

export async function GET() {
	const posts = await getCollection('blog');
	const base = import.meta.env.BASE_URL;

	const items = posts
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
		.map((post) => ({
			id: post.id,
			title: post.data.title,
			description: post.data.description ?? '',
			tags: post.data.tags ?? [],
			series: post.data.seriesId ?? null,
			seriesOrder: post.data.seriesOrder ?? null,
			date: [
				post.data.pubDate.getFullYear(),
				String(post.data.pubDate.getMonth() + 1).padStart(2, '0'),
				String(post.data.pubDate.getDate()).padStart(2, '0'),
			].join('-'),
			url: `${base}/posts/${post.id}/`,
			body: (post.body ?? '').replace(/\s+/g, ' ').slice(0, 6000),
		}));

	return new Response(JSON.stringify(items), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
		},
	});
}
