import {
    collection,
    getDocs,
    getDoc,
    doc,
    query,
    where,
    orderBy,
    limit,
    DocumentData,
    QueryConstraint
} from 'firebase/firestore';
import { db } from './config';
import { Product } from '@/types';
import { MOCK_PRODUCTS } from './mockData';

const PRODUCTS_COLLECTION = 'products';

export async function getProducts(options?: {
    category?: string;
    featured?: boolean;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: 'priceAsc' | 'priceDesc' | 'newest';
}) {
    try {
        // If API Key is missing or invalid, fallback to mock data immediately
        if (!db || !process.env.NEXT_PUBLIC_FIREBASE_API_KEY || process.env.NEXT_PUBLIC_FIREBASE_API_KEY.includes('YOUR_')) {
            console.warn('Firebase DB not initialized or API Key missing. Using mock products.');
            let filtered = [...MOCK_PRODUCTS];
            if (options?.category) filtered = filtered.filter(p => p.category === options.category);
            if (options?.featured) filtered = filtered.filter(p => p.isFeatured);
            return filtered;
        }

        const productsRef = collection(db, PRODUCTS_COLLECTION);
        const constraints: QueryConstraint[] = [];

        if (options?.category) {
            constraints.push(where('category', '==', options.category));
        }

        if (options?.featured) {
            constraints.push(where('isFeatured', '==', true));
        }

        if (options?.sortBy === 'priceAsc') {
            constraints.push(orderBy('finalPrice', 'asc'));
        } else if (options?.sortBy === 'priceDesc') {
            constraints.push(orderBy('finalPrice', 'desc'));
        } else {
            constraints.push(orderBy('createdAt', 'desc'));
        }

        const q = query(productsRef, ...constraints);
        const querySnapshot = await getDocs(q);

        const products = querySnapshot.docs.map(doc => ({
            ...doc.data(),
            productId: doc.id,
            createdAt: doc.data().createdAt?.toDate(),
            updatedAt: doc.data().updatedAt?.toDate(),
        })) as Product[];

        // If Firestore is empty, also fallback to mock data for better UX/Dev experience
        if (products.length === 0) {
            return MOCK_PRODUCTS;
        }

        return products;
    } catch (error) {
        console.error('Error fetching products, falling back to mock data:', error);
        return MOCK_PRODUCTS;
    }
}

export async function getProductById(id: string) {
    try {
        const docRef = doc(db, PRODUCTS_COLLECTION, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data();
            return {
                ...data,
                productId: docSnap.id,
                createdAt: data.createdAt?.toDate(),
                updatedAt: data.updatedAt?.toDate(),
            } as Product;
        }
        return null;
    } catch (error) {
        console.error('Error fetching product by ID:', error);
        return null;
    }
}

export async function getFeaturedProducts() {
    return getProducts({ featured: true });
}

export async function getProductsByCategory(category: string) {
    return getProducts({ category });
}
