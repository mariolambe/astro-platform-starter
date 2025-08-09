import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
    site: 'https://your-site-url.netlify.app', // Update this with your actual site URL
    vite: {
        plugins: [tailwindcss()]
    },
    integrations: [
        react(),
        sitemap(),
        mdx(),
    ],
    adapter: netlify()
});
