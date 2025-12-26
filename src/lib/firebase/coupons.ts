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

const COUPONS_COLLECTION = 'coupons';

export interface Coupon {
    code: string;
    type: 'percentage' | 'fixed' | 'shipping';
    value: number;
    minOrder: number;
    maxDiscount?: number;
    expiryDate: any;
    usageLimit: number;
    usedCount: number;
    isActive: boolean;
}

export async function validateCoupon(code: string, subtotal: number) {
    try {
        if (!db) return { valid: false, message: 'Platform not connected' };
        const q = query(
            collection(db, COUPONS_COLLECTION),
            where('code', '==', code.toUpperCase()),
            where('isActive', '==', true),
            limit(1)
        );
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return { valid: false, message: 'Invalid coupon code' };
        }

        const coupon = querySnapshot.docs[0].data() as Coupon;

        // Check expiry
        if (coupon.expiryDate && coupon.expiryDate.toDate() < new Date()) {
            return { valid: false, message: 'Coupon has expired' };
        }

        // Check usage limit
        if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
            return { valid: false, message: 'Coupon usage limit reached' };
        }

        // Check min order
        if (subtotal < coupon.minOrder) {
            return { valid: false, message: `Minimum order of ₹${coupon.minOrder} required` };
        }

        let discountAmount = 0;
        if (coupon.type === 'percentage') {
            discountAmount = (subtotal * coupon.value) / 100;
            if (coupon.maxDiscount) {
                discountAmount = Math.min(discountAmount, coupon.maxDiscount);
            }
        } else if (coupon.type === 'fixed') {
            discountAmount = coupon.value;
        } else if (coupon.type === 'shipping') {
            discountAmount = 0; // Handled separately in shipping logic
        }

        return {
            valid: true,
            discountAmount,
            couponType: coupon.type,
            couponValue: coupon.value
        };
    } catch (error) {
        console.error('Error validating coupon:', error);
        return { valid: false, message: 'Error validating coupon' };
    }
}

export async function getAllCoupons() {
    if (!db) return [];
    const querySnapshot = await getDocs(collection(db, COUPONS_COLLECTION));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}
