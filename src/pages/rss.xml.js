import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../lib/config';

export async function GET(context) {
	const [blog, research] = await Promise.all([
    getCollection('blog', ({ data }) => !data.draft),
    getCollection('research', ({ data }) => !data.draft),
  ]);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: [...blog.map(post => ({ title: post.data.title, description: post.data.description, pubDate: post.data.date, link: `/blog/${post.id}/` })), ...research.map((post) => ({
			title: post.data.title,
			description: post.data.excerpt,
			pubDate: post.data.date,
			link: `/research/${post.id}/`,
		}))].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime()),
	});
}