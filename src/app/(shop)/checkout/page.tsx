'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/store/cart';

export default function CheckoutPage() {
    const router = useRouter();
    const { items } = useCart();

    useEffect(() => {
        if (items.length === 0) {
            router.push('/cart');
        } else {
            router.push('/checkout/shipping');
        }
    }, [items, router]);

    return (
        <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-700 mb-4"></div>
            <p className="text-gray-500 font-medium">Preparing your checkout...</p>
        </div>
    );
}
