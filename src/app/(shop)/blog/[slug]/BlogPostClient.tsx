'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { getPostBySlug } from '@/lib/firebase/blog';
import { BlogPost } from '@/types';
import { Calendar, User, Clock, Share2, ChevronLeft, Loader2, MessageSquare } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';

export default function BlogPostClient({ slug }: { slug: string }) {
    const router = useRouter();
    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPost() {
            if (slug) {
                const data = await getPostBySlug(slug as string);
                setPost(data);
                setLoading(false);
            }
        }
        fetchPost();
    }, [slug]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <Loader2 className="animate-spin h-12 w-12 text-green-700" />
        </div>
    );

    if (!post) return (
        <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
            <h1 className="text-2xl font-bold">Post not found</h1>
            <button onClick={() => router.push('/blog')} className="text-green-700 font-bold hover:underline">
                Back to Blog
            </button>
        </div>
    );

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": post.title,
        "image": [post.featuredImage],
        "datePublished": post.publishedAt?.toISOString(),
        "author": [{
            "@type": "Person",
            "name": post.author,
            "url": "https://www.gramathuglow.com/blog"
        }]
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.gramathuglow.com"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Wisdom Blog",
                "item": "https://www.gramathuglow.com/blog"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": post.title,
                "item": `https://www.gramathuglow.com/blog/${post.slug}`
            }
        ]
    };

    return (
        <article className="bg-white min-h-screen pb-20">
            <JsonLd data={articleSchema} />
            <JsonLd data={breadcrumbSchema} />
            {/* Featured Image Header */}
            <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
                <Image
                    src={post.featuredImage}
                    alt={post.title}
                    fill
                    priority
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
                    <div className="container mx-auto">
                        <button
                            onClick={() => router.push('/blog')}
                            className="flex items-center gap-2 text-white/80 hover:text-white text-sm font-bold mb-6 transition-colors"
                        >
                            <ChevronLeft size={16} />
                            Back to Wisdom
                        </button>

                        <div className="space-y-4 max-w-4xl">
                            <span className="bg-green-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-[0.2em]">
                                {post.category}
                            </span>
                            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
                                {post.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-6 text-white/70 text-sm font-bold pt-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-green-700 flex items-center justify-center text-xs">
                                        {post.author.charAt(0)}
                                    </div>
                                    <span>{post.author}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} />
                                    <span>{post.publishedAt?.toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={16} />
                                    <span>5 min read</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="container mx-auto px-4 -mt-10 relative z-10">
                <div className="bg-white rounded-[3rem] shadow-2xl p-8 md:p-16 max-w-5xl mx-auto border border-gray-50">

                    <div className="prose prose-lg prose-green max-w-none">
                        <div
                            className="text-gray-700 leading-relaxed space-y-8"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />
                    </div>

                    <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-6">
                        <div className="flex flex-wrap gap-2">
                            {post.tags.map(tag => (
                                <span key={tag} className="text-[10px] font-bold text-gray-400 bg-gray-50 px-3 py-1 rounded-full uppercase">
                                    #{tag}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-gray-400">Share:</span>
                            <button className="p-2 hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-lg transition-colors">
                                <Share2 size={18} />
                            </button>
                            <button className="p-2 hover:bg-green-50 text-gray-400 hover:text-green-600 rounded-lg transition-colors">
                                <MessageSquare size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Author Bio Section */}
            <div className="container mx-auto px-4 py-20">
                <div className="max-w-3xl mx-auto bg-gray-50 p-10 rounded-[2rem] flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                    <div className="w-24 h-24 rounded-full bg-green-700 text-white flex items-center justify-center text-4xl font-black">
                        {post.author.charAt(0)}
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">Written by {post.author}</h4>
                        <p className="text-gray-500 italic leading-relaxed">
                            A village historian and expert in local flora, sharing generations of herbal wisdom from the heart of Tamil Nadu.
                        </p>
                    </div>
                </div>
            </div>
        </article>
    );
}
