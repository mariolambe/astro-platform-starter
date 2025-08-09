import { defineConfig } from 'astro/config';
// import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
    site: 'https://your-coloring-pages-site.netlify.app', // Update this with your actual site URL
    output: 'static', // Use static output for now
    vite: {
        plugins: [tailwindcss()]
    },
    integrations: [
        react(),
        sitemap({
            changefreq: 'weekly',
            priority: 0.7,
            lastmod: new Date(),
            // Generate sitemap for all static and dynamic routes
            filter: (page) => !page.includes('/api/'),
        }),
        mdx(),
    ],
    // adapter: netlify() // Temporarily disabled
});
