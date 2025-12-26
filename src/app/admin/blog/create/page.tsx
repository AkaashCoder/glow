'use client';

import React, { useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import { createBlogPost } from '@/lib/firebase/blog';
import { useRouter } from 'next/navigation';
import {
    ChevronLeft,
    Bold,
    Italic,
    List,
    Heading1,
    Heading2,
    Link as LinkIcon,
    Image as ImageIcon,
    Save,
    Loader2,
    Eye
} from 'lucide-react';

const MenuBar = ({ editor }: { editor: any }) => {
    if (!editor) return null;

    const btnClass = (active: boolean) =>
        `p-2 rounded-lg transition-colors ${active ? 'bg-green-100 text-green-700' : 'text-gray-400 hover:bg-gray-100'}`;

    return (
        <div className="flex flex-wrap gap-1 p-2 border-b border-gray-100 sticky top-0 bg-white z-10">
            <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={btnClass(editor.isActive('bold'))}>
                <Bold size={18} />
            </button>
            <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={btnClass(editor.isActive('italic'))}>
                <Italic size={18} />
            </button>
            <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className={btnClass(editor.isActive('heading', { level: 1 }))}>
                <Heading1 size={18} />
            </button>
            <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={btnClass(editor.isActive('heading', { level: 2 }))}>
                <Heading2 size={18} />
            </button>
            <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={btnClass(editor.isActive('bulletList'))}>
                <List size={18} />
            </button>
            <div className="w-px h-6 bg-gray-100 mx-2 self-center" />
            <button type="button" onClick={() => {
                const url = window.prompt('URL');
                if (url) editor.chain().focus().setLink({ href: url }).run();
            }} className={btnClass(editor.isActive('link'))}>
                <LinkIcon size={18} />
            </button>
            <button type="button" onClick={() => {
                const url = window.prompt('Image URL');
                if (url) editor.chain().focus().setImage({ src: url }).run();
            }} className={btnClass(false)}>
                <ImageIcon size={18} />
            </button>
        </div>
    );
};

export default function CreateBlogPost() {
    const router = useRouter();
    const [title, setTitle] = useState('');
    const [slug, setSlug] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [featuredImage, setFeaturedImage] = useState('');
    const [category, setCategory] = useState('Skin Care');
    const [isPublished, setIsPublished] = useState(false);
    const [loading, setLoading] = useState(false);

    const editor = useEditor({
        extensions: [
            StarterKit,
            Link.configure({ openOnClick: false }),
            Image
        ],
        content: '<p>Start telling your village secret here...</p>',
        editorProps: {
            attributes: {
                class: 'prose prose-green max-w-none focus:outline-none min-h-[400px] p-8',
            },
        },
    });

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !slug || !editor) return;

        setLoading(true);
        try {
            await createBlogPost({
                title,
                slug: slug.toLowerCase().replace(/ /g, '-'),
                excerpt,
                content: editor.getHTML(),
                featuredImage: featuredImage || 'https://images.unsplash.com/photo-1540555700478-4be289fbecef',
                author: 'Gramathu Elder',
                category,
                tags: [],
                isPublished
            });
            router.push('/admin/blog');
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleCreate} className="max-w-6xl mx-auto space-y-8">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <button type="button" onClick={() => router.back()} className="p-2 hover:bg-white rounded-xl transition-all">
                        <ChevronLeft size={20} />
                    </button>
                    <h1 className="text-3xl font-black text-gray-900">Create New Story</h1>
                </div>
                <div className="flex gap-3">
                    <button
                        type="button"
                        className="flex items-center gap-2 bg-white border border-gray-100 text-gray-600 px-6 py-3 rounded-2xl font-bold hover:shadow-md transition-all"
                    >
                        <Eye size={18} />
                        Preview
                    </button>
                    <button
                        disabled={loading}
                        type="submit"
                        className="flex items-center gap-2 bg-green-700 text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:bg-green-800 transition-all active:scale-95 disabled:opacity-50"
                    >
                        {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                        Publish Post
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Editor Main */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                        <MenuBar editor={editor} />
                        <EditorContent editor={editor} />
                    </div>
                </div>

                {/* Sidebar Settings */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                        <h3 className="font-bold text-gray-900 uppercase tracking-widest text-xs">Post Details</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Title</label>
                                <input
                                    type="text"
                                    className="w-full p-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all outline-none text-sm font-bold"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="The Power of Neem..."
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Slug</label>
                                <input
                                    type="text"
                                    className="w-full p-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all outline-none text-sm"
                                    value={slug}
                                    onChange={(e) => setSlug(e.target.value)}
                                    placeholder="power-of-neem"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Excerpt</label>
                                <textarea
                                    rows={3}
                                    className="w-full p-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all outline-none text-sm italic"
                                    value={excerpt}
                                    onChange={(e) => setExcerpt(e.target.value)}
                                    placeholder="A short summary of the post..."
                                />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                        <h3 className="font-bold text-gray-900 uppercase tracking-widest text-xs">Media & Visibility</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Featured Image URL</label>
                                <input
                                    type="text"
                                    className="w-full p-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all outline-none text-xs"
                                    value={featuredImage}
                                    onChange={(e) => setFeaturedImage(e.target.value)}
                                />
                                {featuredImage && <img src={featuredImage} className="mt-4 rounded-xl aspect-video object-cover" />}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Category</label>
                                <select
                                    className="w-full p-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all outline-none text-sm font-bold"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    <option>Skin Care</option>
                                    <option>Hair Care</option>
                                    <option>Body Wellness</option>
                                    <option>Village Lifestyle</option>
                                </select>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                                <span className="text-sm font-bold text-gray-700">Publish Immediately</span>
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 accent-green-700"
                                    checked={isPublished}
                                    onChange={(e) => setIsPublished(e.target.checked)}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
}
