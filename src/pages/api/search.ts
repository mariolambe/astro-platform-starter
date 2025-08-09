import type { APIRoute } from 'astro';
import { performSearch } from '../../utils/search';

export const GET: APIRoute = async ({ url }) => {
    const query = url.searchParams.get('q') || '';

    if (!query.trim()) {
        return new Response(JSON.stringify({ results: [], query: '' }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    const results = performSearch(query);

    return new Response(JSON.stringify({
        results,
        query,
        total: results.length
    }), {
        status: 200,
        headers: {
            'Content-Type': 'application/json',
        },
    });
};

export const POST: APIRoute = async ({ request }) => {
    try {
        const { query } = await request.json();

        if (!query || typeof query !== 'string') {
            return new Response(JSON.stringify({
                error: 'Query is required and must be a string'
            }), {
                status: 400,
                headers: {
                    'Content-Type': 'application/json',
                },
            });
        }

        const results = performSearch(query);

        return new Response(JSON.stringify({
            results,
            query,
            total: results.length
        }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    } catch (error) {
        return new Response(JSON.stringify({
            error: 'Invalid JSON in request body'
        }), {
            status: 400,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }
};
