// Search utilities for the website

export interface SearchResult {
    title: string;
    url: string;
    content: string;
    description: string;
}

export const searchData: SearchResult[] = [
    {
        title: "Home",
        url: "/",
        content: "Netlify Platform Starter for Astro. An Astro website can go way beyond static pages - on the right platform. Netlify supports Streaming SSR and fast Edge Middleware, on-demand revalidation and stale-while-revalidate. Cache tags purge API performance",
        description: "Welcome to the Netlify Platform Starter for Astro - explore advanced Netlify features"
    },
    {
        title: "Revalidation",
        url: "/revalidation",
        content: "Server-rendered page cache revalidation on-demand invalidation. Cache-Tag header purge API stale-while-revalidate. Invalidate content pieces based on tags. Real-world applications performance CDN level caching browsers",
        description: "Learn about cache revalidation, cache tags, and on-demand content invalidation"
    },
    {
        title: "Image CDN",
        url: "/image-cdn",
        content: "Image optimization CDN Astro Image component Netlify Image CDN optimized images responsive srcSet WebP format. Original vs optimized images unpic-img package automatic format detection",
        description: "Image optimization, CDN features, and responsive image handling"
    },
    {
        title: "Edge Functions",
        url: "/edge",
        content: "Netlify Edge Functions URL rewriting visitor geography framework-agnostic Astro Middleware. Access transform response body edge functions examples",
        description: "Edge functions for geographic routing and server-side processing"
    },
    {
        title: "Edge - Australia",
        url: "/edge/australia",
        content: "Australia-specific edge function demonstration location-based content delivery geographic routing",
        description: "Australia-specific edge function routing example"
    },
    {
        title: "Edge - Not Australia",
        url: "/edge/not-australia",
        content: "Non-Australia edge function demonstration default content delivery geographic routing other regions",
        description: "Default edge function routing for non-Australia regions"
    },
    {
        title: "Blobs",
        url: "/blobs",
        content: "Blob storage functionality Netlify Blobs binary data storage retrieval data management serverless storage",
        description: "Blob storage and binary data management with Netlify"
    }
];

export function performSearch(query: string): SearchResult[] {
    const normalizedQuery = query.toLowerCase().trim();

    if (normalizedQuery.length < 2) {
        return [];
    }

    return searchData.filter(item => {
        const searchableText = [
            item.title,
            item.content,
            item.description,
            item.url
        ].join(' ').toLowerCase();

        // Split query into words and check if all words are found
        const queryWords = normalizedQuery.split(/\s+/);
        return queryWords.every(word => searchableText.includes(word));
    });
}

// Function to highlight search terms in text
export function highlightSearchTerms(text: string, query: string): string {
    if (!query.trim()) return text;

    const words = query.trim().split(/\s+/);
    let highlightedText = text;

    words.forEach(word => {
        const regex = new RegExp(`(${word})`, 'gi');
        highlightedText = highlightedText.replace(regex, '<mark class="bg-warning/60 text-accent rounded-md px-1 font-semibold">$1</mark>');
    });

    return highlightedText;
}
