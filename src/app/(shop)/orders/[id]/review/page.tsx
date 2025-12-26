'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getOrderById } from '@/lib/firebase/orders';
import { submitReview } from '@/lib/firebase/reviews';
import { ReviewForm } from '@/components/reviews/ReviewForm';
import { Order, Product } from '@/types';
import { ChevronLeft, Loader2, Info } from 'lucide-react';

export default function SubmitReviewPage() {
    const { id } = useParams();
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchOrder() {
            if (id) {
                const data = await getOrderById(id as string);
                setOrder(data);
                setLoading(false);
            }
        }
        fetchOrder();
    }, [id]);

    const handleSubmit = async (reviewData: any) => {
        // In real app, you'd handle image uploads here
        await submitReview({
            ...reviewData,
            userName: order?.userId || 'Customer', // Simplified
            userId: order?.userId
        });
    };

    if (loading) return <div className="p-20 flex justify-center"><Loader2 className="animate-spin text-green-700" /></div>;

    if (!order) return <div className="p-20 text-center">Order not found</div>;

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            <button
                onClick={() => router.back()}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-green-700 font-bold mb-8 transition-colors"
            >
                <ChevronLeft className="h-4 w-4" />
                Back
            </button>

            <div className="mb-10 text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Write a Review</h1>
                <p className="text-gray-500 italic">"Help others find their glow with your honest feedback."</p>
            </div>

            <div className="space-y-8">
                {order.items.map((item) => (
                    <div key={item.productId} className="space-y-6">
                        <div className="flex items-center gap-4 bg-white p-4 rounded-3xl border border-gray-100">
                            <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                            <div>
                                <h4 className="font-bold text-gray-900">{item.name}</h4>
                                <p className="text-xs text-gray-400">{item.variant}</p>
                            </div>
                        </div>

                        <ReviewForm
                            productId={item.productId}
                            orderId={order.orderId}
                            onSubmit={handleSubmit}
                        />
                    </div>
                ))}

                <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100 flex gap-4">
                    <Info className="h-6 w-6 text-amber-600 shrink-0" />
                    <p className="text-xs text-amber-800 leading-relaxed font-medium">
                        <span className="font-bold">Privacy Note:</span> Your review will be public, but your phone number and address will never be shared. We only show your first name and the city.
                    </p>
                </div>
            </div>
        </div>
    );
}
