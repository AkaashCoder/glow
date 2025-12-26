'use client';

import React, { useEffect, useState } from 'react';
import { getBlogPosts } from '@/lib/firebase/blog';
import { BlogPost } from '@/types';
import Link from 'next/link';
import { Calendar, User, Clock, ChevronRight, Loader2 } from 'lucide-react';

export default function BlogListPage() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPosts() {
            const data = await getBlogPosts();
            setPosts(data);
            setLoading(false);
        }
        fetchPosts();
    }, []);

    return (
        <div className="bg-white min-h-screen">
            <div className="bg-green-700 py-20 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-black mb-4">Gramathu Wisdom</h1>
                    <p className="text-xl text-green-100 italic">"Ancient village secrets for modern natural beauty."</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="animate-spin h-10 w-10 text-green-700" />
                    </div>
                ) : posts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {posts.map((post) => (
                            <Link
                                key={post.postId}
                                href={`/blog/${post.slug}`}
                                className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                            >
                                <div className="aspect-[16/10] overflow-hidden relative">
                                    <img
                                        src={post.featuredImage}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-white/90 backdrop-blur-sm text-green-800 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-8 flex-grow flex flex-col">
                                    <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
                                        <span className="flex items-center gap-1"><Calendar size={12} /> {post.publishedAt?.toLocaleDateString()}</span>
                                        <span>•</span>
                                        <span className="flex items-center gap-1"><Clock size={12} /> 5 min read</span>
                                    </div>

                                    <h2 className="text-xl font-extrabold text-gray-900 mb-3 group-hover:text-green-700 transition-colors">
                                        {post.title}
                                    </h2>

                                    <p className="text-sm text-gray-500 leading-relaxed mb-6 line-clamp-3 italic">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-[10px] font-bold text-green-700">
                                                {post.author.charAt(0)}
                                            </div>
                                            <span className="text-xs font-bold text-gray-600">{post.author}</span>
                                        </div>
                                        <ChevronRight size={16} className="text-gray-300 group-hover:text-green-700 transition-all group-hover:translate-x-1" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 text-gray-400">
                        <p className="italic">Village storytellers are gathering their thoughts. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
