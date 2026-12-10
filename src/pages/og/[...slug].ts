/**
 * This file is a route that generates Open Graph images for documentation pages.
 * The OG images are generated at build tile using the Astro OG Canvas plugin.
 *
 * See https://hideoo.dev/notes/starlight-og-images
 */
import { getCollection } from 'astro:content';
import { OGImageRoute } from 'astro-og-canvas';

const entries = await getCollection('docs');
const pages = Object.fromEntries(entries.map(({ data, id }) => [id, { data }]));

export const { getStaticPaths, GET } = await OGImageRoute({
    pages,
    // See https://github.com/delucis/astro-og-canvas/tree/latest/packages/astro-og-canvas#image-options
    getImageOptions: (_path, page: (typeof pages)[number]) => {
        return {
            title: page.data.title,
            description: page.data.description,
            padding: 55,
            logo: {
                path: './src/assets/og/logo.png',
            },
            bgImage: {
                path: './src/assets/og/background.jpg',
            },
            // Same families as the site: Manrope for titles, Inter for body text (Raven).
            font: {
                title: {
                    color: [255, 255, 255],
                    size: 70,
                    weight: 'SemiBold',
                    families: ['Manrope'],
                },
                description: {
                    color: [227, 227, 227],
                    size: 35,
                    families: ['Inter'],
                },
            },
            fonts: [
                './node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
                './node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
            ]
        }
    },
})
