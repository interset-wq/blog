import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_EN_TITLE, SITE_TITLE } from '../consts';
import { getPosts } from '../utils/posts';

export async function GET(context) {
	const posts = getPosts(await getCollection('blog'));
	const base = import.meta.env.BASE_URL;

	return rss({
		title: `${SITE_TITLE} · ${SITE_EN_TITLE}`,
		description: SITE_DESCRIPTION,
		// The blog lives under the GitHub Pages base path, so the channel link
		// should point there instead of the domain root.
		site: new URL(`${base}/`, context.site),
		customData: '<language>zh-CN</language>',
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			categories: post.data.tags,
			link: `${base}/posts/${post.id}/`,
		})),
	});
}
