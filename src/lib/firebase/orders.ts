import { db } from './config';
import {
    collection,
    updateDoc,
    doc,
    getDoc,
    getDocs,
    query,
    where,
    orderBy,
    serverTimestamp,
    writeBatch
} from 'firebase/firestore';
import { Order } from '@/types';

const ORDERS_COLLECTION = 'orders';
const PRODUCTS_COLLECTION = 'products';

/**
 * Generate a unique order number like GG202412250001
 */
function generateOrderNumber() {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `GG${dateStr}${random}`;
}

export async function createOrder(orderData: Omit<Order, 'orderId' | 'orderNumber' | 'createdAt' | 'updatedAt'>) {
    try {
        if (!db) return null;
        const orderNumber = generateOrderNumber();
        const batch = writeBatch(db);

        // 1. Create Order Document
        const orderRef = doc(collection(db, ORDERS_COLLECTION));
        const newOrder = {
            ...orderData,
            orderNumber,
            orderStatus: 'placed',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        };

        batch.set(orderRef, newOrder);

        // 2. Update Stock (Simplified logic)
        for (const item of orderData.items) {
            // Logic for stock update can be added here
        }

        await batch.commit();

        return { orderId: orderRef.id, orderNumber };
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
}

export async function getOrderById(orderId: string) {
    try {
        if (!db) return null;
        const orderDoc = await getDoc(doc(db, ORDERS_COLLECTION, orderId));
        if (orderDoc.exists()) {
            return { orderId: orderDoc.id, ...orderDoc.data() } as unknown as Order;
        }
        return null;
    } catch (error) {
        console.error('Error fetching order:', error);
        return null;
    }
}

export async function getOrderByNumber(orderNumber: string) {
    try {
        if (!db) return null;
        const q = query(
            collection(db, ORDERS_COLLECTION),
            where('orderNumber', '==', orderNumber)
        );
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            const doc = querySnapshot.docs[0];
            return {
                orderId: doc.id,
                ...doc.data(),
                createdAt: (doc.data() as any).createdAt?.toDate(),
                updatedAt: (doc.data() as any).updatedAt?.toDate()
            } as unknown as Order;
        }
        return null;
    } catch (error) {
        console.error('Error fetching order by number:', error);
        return null;
    }
}

export async function getUserOrders(userId: string) {
    try {
        if (!db) return [];
        const q = query(
            collection(db, ORDERS_COLLECTION),
            where('userId', '==', userId),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            orderId: doc.id,
            ...doc.data(),
            createdAt: (doc.data() as any).createdAt?.toDate(),
            updatedAt: (doc.data() as any).updatedAt?.toDate()
        })) as unknown as Order[];
    } catch (error) {
        console.error('Error fetching user orders:', error);
        return [];
    }
}

export async function getAllOrders() {
    try {
        if (!db) return [];
        const q = query(
            collection(db, ORDERS_COLLECTION),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            orderId: doc.id,
            ...doc.data(),
            createdAt: (doc.data() as any).createdAt?.toDate(),
            updatedAt: (doc.data() as any).updatedAt?.toDate()
        })) as unknown as Order[];
    } catch (error) {
        console.error('Error fetching all orders:', error);
        return [];
    }
}

export async function updateOrderStatus(orderId: string, status: Order['orderStatus']) {
    try {
        if (!db) return false;
        const orderRef = doc(db, ORDERS_COLLECTION, orderId);
        await updateDoc(orderRef, {
            orderStatus: status,
            updatedAt: serverTimestamp()
        });
        return true;
    } catch (error) {
        console.error('Error updating order status:', error);
        return false;
    }
}
