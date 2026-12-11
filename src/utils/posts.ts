import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export function byNewest(a: Post, b: Post) {
	return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
}

export function getPosts(posts: Post[]) {
	return [...posts].sort(byNewest);
}

export function isSeriesPart(post: Post) {
	return typeof post.data.seriesOrder === 'number' && post.data.seriesOrder > 0;
}

/** Only overview posts and standalone articles, without series chapters. */
export function getTopLevelPosts(posts: Post[]) {
	return getPosts(posts).filter((post) => !isSeriesPart(post));
}

export function getSeriesPosts(posts: Post[], seriesId?: string) {
	if (!seriesId) return [];
	return posts
		.filter((post) => post.data.seriesId === seriesId)
		.sort((a, b) => (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0));
}

export function countSeriesParts(posts: Post[]) {
	const counts = new Map<string, number>();
	for (const post of posts) {
		if (!post.data.seriesId) continue;
		counts.set(post.data.seriesId, (counts.get(post.data.seriesId) ?? 0) + 1);
	}
	return counts;
}

export function readingMinutes(body = '') {
	const cjk = (body.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
	const words = body
		.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ')
		.split(/\s+/)
		.filter(Boolean).length;
	return Math.max(1, Math.round((cjk + words) / 300));
}

export function readingTime(body = '') {
	return `${readingMinutes(body)} 分钟`;
}

export function postHref(post: Post | { id: string }) {
	return `${import.meta.env.BASE_URL}/posts/${post.id}/`;
}

export function tagSlug(tag: string) {
	return tag
		.toLowerCase()
		.replace(/\s*\/\s*/g, '-')
		.replace(/\+\+/g, '-plus-plus')
		.replace(/#/g, '-sharp')
		.replace(/[\s_]+/g, '-')
		.replace(/[^\p{L}\p{N}.-]+/gu, '-')
		.replace(/-{2,}/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function tagHref(tag: string) {
	return `${import.meta.env.BASE_URL}/tags/${tagSlug(tag)}/`;
}

export function countTags(posts: Post[]) {
	const counts = new Map<string, number>();
	for (const post of posts) {
		for (const tag of post.data.tags ?? []) {
			counts.set(tag, (counts.get(tag) ?? 0) + 1);
		}
	}
	return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'));
}
