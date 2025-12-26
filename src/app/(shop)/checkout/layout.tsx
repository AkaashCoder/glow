'use client';

import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';

export default function CheckoutLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();

    return (
        <div className="bg-gray-50 min-h-screen">
            <Script
                id="razorpay-checkout-js"
                src="https://checkout.razorpay.com/v1/checkout.js"
            />
            {/* Mini Header */}
            <div className="bg-white border-b sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="text-xl font-bold text-green-700">
                        Gramathu Glow
                    </Link>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span className="hidden sm:inline">Secure Checkout</span>
                        <div className="h-4 w-px bg-gray-200 hidden sm:block mx-2"></div>
                        <button
                            onClick={() => router.push('/cart')}
                            className="flex items-center gap-1 hover:text-green-700 font-medium transition-colors"
                        >
                            <ChevronLeft className="h-4 w-4" />
                            Back to Cart
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {children}
            </div>
        </div>
    );
}
