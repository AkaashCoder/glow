'use client';

import React, { useEffect, useState } from 'react';
import { getBlogPosts } from '@/lib/firebase/blog';
import { BlogPost } from '@/types';
import { Plus, Search, Edit, Trash2, Eye, Calendar, User, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function AdminBlogPage() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        async function fetchPosts() {
            const data = await getBlogPosts(false); // get all including unpublished
            setPosts(data);
            setLoading(false);
        }
        fetchPosts();
    }, []);

    const filteredPosts = posts.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.author.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Blog Management</h1>
                <Link
                    href="/admin/blog/create"
                    className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:bg-green-800 transition-all active:scale-95"
                >
                    <Plus size={18} />
                    New Post
                </Link>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search posts..."
                        className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="p-20 flex flex-col items-center">
                        <Loader2 className="h-10 w-10 text-green-700 animate-spin mb-4" />
                        <p className="text-gray-500 font-medium">Loading wisdom...</p>
                    </div>
                ) : filteredPosts.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Article</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Author</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Date</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Views</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredPosts.map((post) => (
                                    <tr key={post.postId} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-6 max-w-sm">
                                            <div className="flex items-center gap-4">
                                                <img src={post.featuredImage} className="w-12 h-12 rounded-xl object-cover" />
                                                <div>
                                                    <p className="font-bold text-gray-900 text-sm line-clamp-1">{post.title}</p>
                                                    <p className="text-[10px] text-gray-400 uppercase font-medium">{post.category}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <span className="text-sm font-medium text-gray-600">{post.author}</span>
                                        </td>
                                        <td className="px-6 py-6">
                                            <span className="text-xs text-gray-400">{(post.publishedAt as any)?.toLocaleDateString()}</span>
                                        </td>
                                        <td className="px-6 py-6 font-bold text-gray-900 text-sm">
                                            {post.views || 0}
                                        </td>
                                        <td className="px-6 py-6">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${post.isPublished ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                                                }`}>
                                                {post.isPublished ? 'Published' : 'Draft'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6 text-right">
                                            <div className="flex gap-2 justify-end">
                                                <Link
                                                    href={`/blog/${post.slug}`}
                                                    className="p-2 hover:bg-gray-100 text-gray-400 hover:text-green-700 rounded-lg transition-colors"
                                                >
                                                    <Eye size={18} />
                                                </Link>
                                                <Link
                                                    href={`/admin/blog/${post.postId}/edit`}
                                                    className="p-2 hover:bg-gray-100 text-gray-400 hover:text-blue-700 rounded-lg transition-colors"
                                                >
                                                    <Edit size={18} />
                                                </Link>
                                                <button className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-700 rounded-lg transition-colors">
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-20 text-center text-gray-400">
                        No posts found. Create your first village secret!
                    </div>
                )}
            </div>
        </div>
    );
}
