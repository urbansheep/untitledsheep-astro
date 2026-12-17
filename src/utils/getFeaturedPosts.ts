import type { CollectionEntry } from "astro:content";

const featuredSlugs = ["112873", "105494", "110276", "112895", "1076482"];

export default function getFeaturedPosts(published: CollectionEntry<"blog">[]) {
    const posts = new Map(published.map(post => [post.id, post]));
    return featuredSlugs.flatMap(slug => posts.get(slug) ?? []);
}
