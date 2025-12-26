'use client';

import React from 'react';
import { Heart } from 'lucide-react';
import Link from 'next/link';

export default function WishlistPage() {
    return (
        <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900">My Wishlist</h2>
                <p className="text-gray-500 text-sm">Save your favorite natural products for later.</p>
            </div>

            <div className="bg-white p-20 rounded-3xl shadow-sm border border-gray-100 text-center">
                <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="h-10 w-10 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Your wishlist is empty</h3>
                <p className="text-gray-500 max-w-sm mx-auto mb-8">Save items you like to keep track of them and buy them later.</p>
                <Link href="/products" className="text-green-700 font-bold hover:underline">Explore Products</Link>
            </div>
        </div>
    );
}
