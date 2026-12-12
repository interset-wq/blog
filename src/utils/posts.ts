import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** 每页文章数，列表页和分页路由共用。 */
export const POSTS_PER_PAGE = 10;

export type SeriesInfo = {
	id: string;
	title: string;
	description: string;
	tags: string[];
	overview?: Post;
	/** Overview first, then chapters ordered by `seriesOrder`. */
	posts: Post[];
	chapters: Post[];
	latest: Date;
	href: string;
};

export function byNewest(a: Post, b: Post) {
	return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
}

export function getPosts(posts: Post[]) {
	return [...posts].sort(byNewest);
}

/** Series posts live in a directory, so the first path segment is the series id. */
export function seriesIdOf(post: Post): string | undefined {
	const slash = post.id.indexOf('/');
	if (slash > 0) return post.id.slice(0, slash);
	return post.data.seriesId;
}

export function seriesOrderOf(post: Post) {
	return post.data.seriesOrder ?? 0;
}

export function isSeriesOverview(post: Post) {
	return seriesIdOf(post) !== undefined && seriesOrderOf(post) === 0;
}

export function isSeriesPart(post: Post) {
	return seriesIdOf(post) !== undefined && seriesOrderOf(post) > 0;
}

/** Only overview posts and standalone articles, without series chapters. */
export function getTopLevelPosts(posts: Post[]) {
	return getPosts(posts).filter((post) => !isSeriesPart(post));
}

export function getSeriesPosts(posts: Post[], seriesId?: string) {
	if (!seriesId) return [];
	return posts
		.filter((post) => seriesIdOf(post) === seriesId)
		.sort((a, b) => seriesOrderOf(a) - seriesOrderOf(b));
}

export function getSeriesList(posts: Post[]): SeriesInfo[] {
	const groups = new Map<string, Post[]>();
	for (const post of posts) {
		const id = seriesIdOf(post);
		if (!id) continue;
		const group = groups.get(id);
		if (group) group.push(post);
		else groups.set(id, [post]);
	}

	const list: SeriesInfo[] = [];
	for (const [id, group] of groups) {
		const ordered = [...group].sort((a, b) => seriesOrderOf(a) - seriesOrderOf(b));
		const overview = ordered.find((post) => seriesOrderOf(post) === 0);
		if (ordered.length < 2) continue;
		const chapters = ordered.filter((post) => seriesOrderOf(post) > 0);
		const latest = ordered.reduce(
			(max, post) => (post.data.pubDate > max ? post.data.pubDate : max),
			ordered[0].data.pubDate,
		);
		list.push({
			id,
			title: overview?.data.title ?? chapters[0]?.data.title ?? id,
			description: overview?.data.description ?? chapters[0]?.data.description ?? '',
			tags: overview?.data.tags ?? chapters[0]?.data.tags ?? [],
			overview,
			posts: ordered,
			chapters,
			latest,
			href: postHref(overview ?? ordered[0]),
		});
	}

	return list.sort((a, b) => b.latest.valueOf() - a.latest.valueOf());
}

export function countSeriesParts(posts: Post[]) {
	const counts = new Map<string, number>();
	for (const post of posts) {
		const id = seriesIdOf(post);
		if (!id) continue;
		counts.set(id, (counts.get(id) ?? 0) + 1);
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
