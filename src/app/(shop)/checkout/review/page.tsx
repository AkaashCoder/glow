'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckoutStepper } from '@/components/checkout/CheckoutStepper';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { useCart } from '@/lib/store/cart';
import { useAuth } from '@/lib/hooks/useAuth';
import { ClipboardCheck, Truck, CreditCard, ChevronRight, Loader2, Info } from 'lucide-react';

import { createOrder } from '@/lib/firebase/orders';
import { OrderItem } from '@/types';

const steps = [
    { id: 'shipping', name: 'Shipping' },
    { id: 'payment', name: 'Payment' },
    { id: 'review', name: 'Review' },
];

export default function ReviewPage() {
    const router = useRouter();
    const { items, getTotalPrice, clearCart } = useCart();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);

    // In a real app, these would come from a context/store populated in previous steps
    const shippingAddress = user?.addresses?.find(a => a.isDefault) || user?.addresses?.[0];
    const paymentMethod = 'Online Payment (Razorpay)';

    const handlePlaceOrder = async () => {
        if (!user || !shippingAddress) return;

        setLoading(true);
        try {
            const subtotal = getTotalPrice();
            const shippingCharge = subtotal >= 499 ? 0 : 49;
            const totalAmount = subtotal + shippingCharge;

            // 1. Create Razorpay Order via API
            const res = await fetch('/api/create-razorpay-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    amount: totalAmount,
                    receipt: `rcpt_${Date.now()}`,
                }),
            });

            const rpOrder = await res.json();

            if (rpOrder.error) throw new Error(rpOrder.error);

            // 2. Open Razorpay Checkout
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, // Use public key
                amount: rpOrder.amount,
                currency: 'INR',
                name: 'Gramathu Glow',
                description: 'Quality Herbal Products',
                order_id: rpOrder.id,
                handler: async function (response: any) {
                    // Verify payment
                    const verifyRes = await fetch('/api/verify-payment', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        }),
                    });

                    const verifyData = await verifyRes.json();

                    if (verifyData.status === 'success') {
                        // 3. Create Order in Firestore
                        const orderItems: OrderItem[] = items.map(item => ({
                            productId: item.productId,
                            name: item.name,
                            image: item.image,
                            variant: item.variant.size,
                            price: item.price,
                            quantity: item.quantity
                        }));

                        const result = await createOrder({
                            userId: user.userId,
                            items: orderItems,
                            subtotal,
                            shippingCharge,
                            discount: 0,
                            totalAmount,
                            shippingAddress,
                            paymentMethod: 'razorpay',
                            paymentStatus: 'completed',
                            paymentId: response.razorpay_payment_id,
                            orderStatus: 'placed',
                        });

                        if (!result) {
                            alert('Failed to save order in our database. Please contact support.');
                            setLoading(false);
                            return;
                        }

                        const { orderNumber } = result;

                        clearCart();
                        router.push(`/checkout/success?orderId=${orderNumber}`);
                    } else {
                        alert('Payment verification failed');
                    }
                },
                prefill: {
                    name: user.name,
                    email: user.email,
                    contact: user.phone || '',
                },
                theme: {
                    color: '#15803d',
                },
            };

            const rzp = new (window as any).Razorpay(options);
            rzp.open();
        } catch (error: any) {
            console.error('Order placement failed:', error);
            alert(error.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!shippingAddress) {
        return (
            <div className="text-center py-20">
                <Info className="h-12 w-12 text-amber-500 mx-auto mb-4" />
                <h2 className="text-xl font-bold">Incomplete Information</h2>
                <p className="text-gray-500 mb-6">Please provide a shipping address first.</p>
                <button onClick={() => router.push('/checkout/shipping')} className="text-green-700 font-bold hover:underline">
                    Go to Shipping
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">
            <CheckoutStepper steps={steps} currentStep={2} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                            <ClipboardCheck className="h-6 w-6 text-green-700" />
                            Final Review
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Shipping Info */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                        <Truck className="h-4 w-4" />
                                        Shipping to
                                    </h3>
                                    <button onClick={() => router.push('/checkout/shipping')} className="text-xs font-bold text-green-700 hover:underline">Edit</button>
                                </div>
                                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                                    <p className="text-sm font-bold text-gray-900 mb-1">{user?.name}</p>
                                    <p className="text-xs text-gray-600 leading-relaxed">
                                        {shippingAddress.fullAddress}<br />
                                        {shippingAddress.city}, {shippingAddress.state}<br />
                                        {shippingAddress.pincode}
                                    </p>
                                </div>
                            </div>

                            {/* Payment Info */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                        <CreditCard className="h-4 w-4" />
                                        Payment Method
                                    </h3>
                                    <button onClick={() => router.push('/checkout/payment')} className="text-xs font-bold text-green-700 hover:underline">Edit</button>
                                </div>
                                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                                    <p className="text-sm font-bold text-gray-900 mb-1">{paymentMethod}</p>
                                    <p className="text-[10px] text-gray-500 italic">Secure payment gateway</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 p-6 bg-green-50 border border-green-100 rounded-3xl">
                            <p className="text-xs text-green-800 font-medium leading-relaxed">
                                <span className="font-bold">Estimated Delivery:</span> 3 - 5 business days from today.
                                We'll send you an email with tracking details once your handcrafted items are dispatched.
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <button
                            onClick={() => router.push('/checkout/payment')}
                            className="text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
                        >
                            Back
                        </button>
                        <button
                            onClick={handlePlaceOrder}
                            disabled={loading}
                            className="bg-green-700 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center gap-2"
                        >
                            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Confirm & Pay'}
                            {!loading && <ChevronRight className="h-5 w-5" />}
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <OrderSummary />
                </div>
            </div>
        </div>
    );
}
