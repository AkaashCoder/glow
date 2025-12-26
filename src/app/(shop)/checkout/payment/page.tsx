'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckoutStepper } from '@/components/checkout/CheckoutStepper';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { CreditCard, Wallet, Banknote, Loader2, ShieldCheck, ChevronRight } from 'lucide-react';

const steps = [
    { id: 'shipping', name: 'Shipping' },
    { id: 'payment', name: 'Payment' },
    { id: 'review', name: 'Review' },
];

export default function PaymentPage() {
    const router = useRouter();
    const [selectedMethod, setSelectedMethod] = useState<'razorpay' | 'cod'>('razorpay');
    const [loading, setLoading] = useState(false);

    const handleContinue = () => {
        setLoading(true);
        setTimeout(() => {
            router.push('/checkout/review');
        }, 500);
    };

    return (
        <div className="max-w-6xl mx-auto">
            <CheckoutStepper steps={steps} currentStep={1} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                            <CreditCard className="h-6 w-6 text-green-700" />
                            Payment Method
                        </h2>

                        <div className="space-y-4">
                            {/* Razorpay Option */}
                            <div
                                onClick={() => setSelectedMethod('razorpay')}
                                className={`p-6 rounded-3xl border-2 transition-all cursor-pointer flex items-center gap-6 ${selectedMethod === 'razorpay'
                                        ? 'border-green-700 bg-green-50'
                                        : 'border-gray-100 hover:border-green-200'
                                    }`}
                            >
                                <div className={`p-4 rounded-2xl ${selectedMethod === 'razorpay' ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-500'}`}>
                                    <Wallet className="h-6 w-6" />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-gray-900">Online Payment (Razorpay)</h3>
                                    <p className="text-xs text-gray-500">Pay securely using Cards, UPI, Net Banking, or Wallets.</p>
                                </div>
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'razorpay' ? 'border-green-700' : 'border-gray-300'}`}>
                                    {selectedMethod === 'razorpay' && <div className="w-3 h-3 bg-green-700 rounded-full"></div>}
                                </div>
                            </div>

                            {/* COD Option */}
                            <div
                                onClick={() => setSelectedMethod('cod')}
                                className={`p-6 rounded-3xl border-2 transition-all cursor-pointer flex items-center gap-6 ${selectedMethod === 'cod'
                                        ? 'border-green-700 bg-green-50'
                                        : 'border-gray-100 hover:border-green-200'
                                    }`}
                            >
                                <div className={`p-4 rounded-2xl ${selectedMethod === 'cod' ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-500'}`}>
                                    <Banknote className="h-6 w-6" />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-gray-900">Cash on Delivery (COD)</h3>
                                    <p className="text-xs text-gray-500">Pay at your doorstep when you receive your order.</p>
                                </div>
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'cod' ? 'border-green-700' : 'border-gray-300'}`}>
                                    {selectedMethod === 'cod' && <div className="w-3 h-3 bg-green-700 rounded-full"></div>}
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                            <ShieldCheck className="h-10 w-10 text-green-600" />
                            <div>
                                <p className="text-xs font-bold text-gray-900 uppercase">100% Secure Transaction</p>
                                <p className="text-[10px] text-gray-500 italic">Your data is safe with us. We use AES-256 encryption.</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <button
                            onClick={() => router.push('/checkout/shipping')}
                            className="text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
                        >
                            Back to Shipping
                        </button>
                        <button
                            onClick={handleContinue}
                            disabled={loading}
                            className="bg-green-700 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center gap-2"
                        >
                            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Review Order'}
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
