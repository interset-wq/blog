// @ts-check

import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import katex from 'katex';
import legacyRedirects from './src/data/legacy-redirects.mjs';

const mathClasses = (node) => {
	const className = node.properties?.className;
	return Array.isArray(className) ? className : [];
};

const renderMath = (tex, displayMode) =>
	katex.renderToString(tex, {
		displayMode,
		throwOnError: false,
		strict: false,
	});

/** Render Sätteri's math nodes with KaTeX instead of raw TeX. */
const katexMath = {
	name: 'katex-math',
	element: [
		{
			filter: ['pre'],
			visit(node, ctx) {
				const code = (node.children ?? []).find(
					(child) =>
						child.type === 'element' &&
						child.tagName === 'code' &&
						mathClasses(child).includes('math-display'),
				);
				if (!code) return;
				ctx.replaceNode(node, {
					type: 'raw',
					value: renderMath(ctx.textContent(code), true),
				});
			},
		},
		{
			filter: ['code'],
			visit(node, ctx) {
				if (!mathClasses(node).includes('math-inline')) return;
				ctx.replaceNode(node, {
					type: 'raw',
					value: renderMath(ctx.textContent(node), false),
				});
			},
		},
	],
};

// https://astro.build/config
export default defineConfig({
	site: 'https://interset-wq.github.io',
	// GitHub Pages 部署在 interset-wq.github.io/blog/ 子路径下
	base: '/blog',
	redirects: {
		...legacyRedirects,
		'/posts/page/1': '/blog/posts/',
	},
	integrations: [mdx(), sitemap()],
	markdown: {
		processor: satteri({ features: { math: true }, hastPlugins: [katexMath] }),
		shikiConfig: {
			themes: {
				light: 'github-light',
				dark: 'github-dark',
			},
			defaultColor: false,
			wrap: false,
		},
	},
	prefetch: {
		defaultStrategy: 'hover',
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
