import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

/**
 * Starlight opens every table of contents with an "Overview" entry for the top of the page. On a page that has a
 * section of that name the list would show it twice, so there the top entry goes and the section leads the list.
 */
export const onRequest = defineRouteMiddleware((context) => {
	const toc = context.locals.starlightRoute.toc;
	const [top, ...sections] = toc?.items ?? [];
	if (!toc || top?.slug !== '_top') return;

	const name = (text: string) => text.trim().toLocaleLowerCase();
	if (sections.some((section) => name(section.text) === name(top.text))) {
		toc.items = sections;
	}
});
