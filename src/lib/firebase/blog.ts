import { db } from './config';
import {
    collection,
    addDoc,
    getDocs,
    query,
    where,
    orderBy,
    serverTimestamp,
    doc,
    getDoc,
    updateDoc,
    deleteDoc,
    limit
} from 'firebase/firestore';
import { BlogPost } from '@/types';
import { MOCK_BLOG_POSTS } from './mockData';

const BLOG_COLLECTION = 'blog_posts';

export async function createBlogPost(postData: Omit<BlogPost, 'postId' | 'views' | 'publishedAt'>) {
    try {
        const docRef = await addDoc(collection(db, BLOG_COLLECTION), {
            ...postData,
            views: 0,
            publishedAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });
        return docRef.id;
    } catch (error) {
        console.error('Error creating blog post:', error);
        throw error;
    }
}

export async function getBlogPosts(onlyPublished = true) {
    try {
        // Fallback for build environment or missing API keys
        if (!db || !process.env.NEXT_PUBLIC_FIREBASE_API_KEY || process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('YOUR_')) {
            console.warn('Firebase DB not initialized or API Key missing. Using mock blog posts.');
            return MOCK_BLOG_POSTS.filter(p => !onlyPublished || p.isPublished);
        }

        let q = query(
            collection(db, BLOG_COLLECTION),
            orderBy('publishedAt', 'desc')
        );

        if (onlyPublished) {
            q = query(q, where('isPublished', '==', true));
        }

        const querySnapshot = await getDocs(q);
        const posts = querySnapshot.docs.map(doc => ({
            postId: doc.id,
            ...doc.data(),
            publishedAt: doc.data().publishedAt?.toDate()
        })) as unknown as BlogPost[];

        if (posts.length === 0) {
            return MOCK_BLOG_POSTS;
        }

        return posts;
    } catch (error) {
        console.error('Error fetching blog posts, falling back to mock data:', error);
        return MOCK_BLOG_POSTS;
    }
}

export async function getPostBySlug(slug: string) {
    try {
        const q = query(
            collection(db, BLOG_COLLECTION),
            where('slug', '==', slug),
            limit(1)
        );
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            // Increment views
            await updateDoc(doc.ref, { views: (doc.data().views || 0) + 1 });

            return {
                postId: doc.id,
                ...doc.data(),
                publishedAt: doc.data().publishedAt?.toDate()
            } as unknown as BlogPost;
        }
        return null;
    } catch (error) {
        console.error('Error fetching post by slug:', error);
        return null;
    }
}
