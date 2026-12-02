// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
    // Public URL of the site: used for canonical links, Open Graph URLs, the feed and the sitemap
    site: 'https://opalehq.dev',
    // Match the internal links (/colors, not /colors/) so canonical URLs and the sitemap agree
    trailingSlash: 'never',
    // Keep the lossless Astro 6 whitespace rules (Astro 7 drops the space before a link on the next line).
    compressHTML: true,
    integrations: [
        sitemap({
            // Each page lists its translations (xhtml:link), as the hreflang tags do.
            // Keep in step with LANGUAGES in src/i18n/config.ts.
            i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr', de: 'de', es: 'es', it: 'it', pl: 'pl', pt: 'pt-PT', ru: 'ru' } },
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
