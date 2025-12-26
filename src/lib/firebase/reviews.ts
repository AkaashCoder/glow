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
    updateDoc,
    increment
} from 'firebase/firestore';

const REVIEWS_COLLECTION = 'reviews';
const PRODUCTS_COLLECTION = 'products';

export async function submitReview(reviewData: any) {
    try {
        if (!db) return null;
        const reviewRef = await addDoc(collection(db, REVIEWS_COLLECTION), {
            ...reviewData,
            createdAt: serverTimestamp(),
            helpfulCount: 0,
            isVerified: true // Simplified for demo
        });

        // Update product ratings (simplified)
        const productRef = doc(db, PRODUCTS_COLLECTION, reviewData.productId);
        await updateDoc(productRef, {
            totalReviews: increment(1),
            // In a real app, you'd calculate average rating properly
        });

        return reviewRef.id;
    } catch (error) {
        console.error('Error submitting review:', error);
        throw error;
    }
}

export async function getProductReviews(productId: string) {
    try {
        if (!db) return [];
        const q = query(
            collection(db, REVIEWS_COLLECTION),
            where('productId', '==', productId),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            date: doc.data().createdAt?.toDate()?.toISOString() || new Date().toISOString()
        }));
    } catch (error) {
        console.error('Error fetching reviews:', error);
        return [];
    }
}
