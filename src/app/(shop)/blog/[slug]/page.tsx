import { Metadata } from 'next';
import { getPostBySlug } from '@/lib/firebase/blog';
import BlogPostClient from './BlogPostClient';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
        return {
            title: 'Post Not Found - Gramathu Glow',
        };
    }

    return {
        title: `${post.title} - Gramathu Glow`,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            images: [post.featuredImage],
            type: 'article',
            publishedTime: post.publishedAt?.toISOString(),
            authors: [post.author],
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title,
            description: post.excerpt,
            images: [post.featuredImage],
        },
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    return <BlogPostClient slug={slug} />;
}
