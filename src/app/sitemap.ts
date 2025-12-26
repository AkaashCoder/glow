import { MetadataRoute } from 'next';
import { getProducts } from '@/lib/firebase/products';
import { getBlogPosts } from '@/lib/firebase/blog';

const BASE_URL = 'https://www.gramathuglow.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [products, posts] = await Promise.all([
        getProducts(),
        getBlogPosts()
    ]);

    const productUrls = products.map((product) => ({
        url: `${BASE_URL}/products/${product.productId}`,
        lastModified: product.updatedAt || new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const blogUrls = posts.map((post) => ({
        url: `${BASE_URL}/blog/${post.slug}`,
        lastModified: post.publishedAt || new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }));

    return [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        {
            url: `${BASE_URL}/products`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/blog`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.7,
        },
        ...productUrls,
        ...blogUrls,
    ];
}
