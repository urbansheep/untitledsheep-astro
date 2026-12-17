import type { APIRoute } from 'astro';
import getPublishedPosts from '@/utils/getPublishedPosts';
import { getPostTitles, getPostUrl } from '@/utils/postTitles';

export const GET: APIRoute = async () => {
    const posts = await getPublishedPosts();

    const postData = posts.map(post => ({
        slug: post.id,
        title: post.data.title,
        label: getPostTitles(post).label,
        date: post.data.date,
        url: getPostUrl(post)
    }));

    return new Response(JSON.stringify(postData), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}
