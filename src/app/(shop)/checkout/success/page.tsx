'use client';

import React, { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CheckCircle, Package, ArrowRight, Download, Home, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { getOrderById } from '@/lib/firebase/orders';
import { generateInvoice } from '@/lib/pdf/invoice';
import { Order } from '@/types';

import { getOrderByNumber } from '@/lib/firebase/orders';

function SuccessContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const orderId = searchParams.get('orderId') || '';
    const [order, setOrder] = React.useState<Order | null>(null);
    const [loading, setLoading] = React.useState(false);

    React.useEffect(() => {
        async function fetchOrder() {
            if (orderId && orderId.startsWith('GG')) {
                setLoading(true);
                const data = await getOrderByNumber(orderId);
                setOrder(data);
                setLoading(false);
            }
        }
        fetchOrder();
    }, [orderId]);

    return (
        <div className="max-w-2xl mx-auto py-12 px-4 text-center">
            <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce-slow">
                <CheckCircle className="h-12 w-12 text-green-700" />
            </div>

            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Order Placed Successfully!</h1>
            <p className="text-gray-600 mb-8">
                Thank you for choosing Gramathu Glow. Your order <span className="font-bold text-green-700">#{orderId}</span> has been received and is being processed by our village artisans.
            </p>

            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 mb-8 space-y-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <button
                        onClick={() => router.push(order ? `/profile/orders/${order.orderId}` : '/profile/orders')}
                        className="flex-grow flex items-center justify-center gap-2 bg-green-700 text-white py-4 rounded-full font-bold shadow-md hover:bg-green-800 transition-all"
                    >
                        <Package className="h-5 w-5" />
                        Track Order
                    </button>
                    <button
                        disabled={!order || loading}
                        onClick={() => order && generateInvoice(order)}
                        className="flex-grow flex items-center justify-center gap-2 bg-white border-2 border-gray-100 text-gray-600 py-4 rounded-full font-bold hover:border-green-200 transition-all disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Download className="h-5 w-5" />}
                        Invoice
                    </button>
                </div>

                <div className="pt-6 border-t border-gray-50 flex flex-col items-center gap-2">
                    <p className="text-xs text-gray-400 font-medium">Want to continue shopping?</p>
                    <Link href="/products" className="text-green-700 font-bold flex items-center gap-1 hover:underline">
                        Back to Collection <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>

            <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-green-700 transition-colors font-medium">
                <Home className="h-4 w-4" />
                Return to Home Page
            </Link>
        </div>
    );
}

export default function SuccessPage() {
    return (
        <Suspense fallback={<div className="text-center py-20">Loading order confirmation...</div>}>
            <SuccessContent />
        </Suspense>
    );
}
