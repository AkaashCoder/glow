'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckoutStepper } from '@/components/checkout/CheckoutStepper';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { useAuth } from '@/lib/hooks/useAuth';
import { MapPin, Plus, CheckCircle2, Loader2 } from 'lucide-react';
import { Address } from '@/types';

const steps = [
    { id: 'shipping', name: 'Shipping' },
    { id: 'payment', name: 'Payment' },
    { id: 'review', name: 'Review' },
];

export default function ShippingPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [selectedAddressId, setSelectedAddressId] = useState<string>(
        user?.addresses?.find(a => a.isDefault)?.id || user?.addresses?.[0]?.id || ''
    );
    const [loading, setLoading] = useState(false);

    const handleContinue = () => {
        if (!selectedAddressId) {
            alert('Please select or add a shipping address');
            return;
        }
        setLoading(true);
        // In a real app, we might save this to a checkout session or store
        setTimeout(() => {
            router.push('/checkout/payment');
        }, 500);
    };

    return (
        <div className="max-w-6xl mx-auto">
            <CheckoutStepper steps={steps} currentStep={0} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                            <MapPin className="h-6 w-6 text-green-700" />
                            Delivery Address
                        </h2>

                        {user?.addresses && user.addresses.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {user.addresses.map((address) => (
                                    <div
                                        key={address.id}
                                        onClick={() => setSelectedAddressId(address.id)}
                                        className={`p-6 rounded-2xl border-2 transition-all cursor-pointer relative ${selectedAddressId === address.id
                                                ? 'border-green-700 bg-green-50 shadow-md'
                                                : 'border-gray-100 hover:border-green-200'
                                            }`}
                                    >
                                        {selectedAddressId === address.id && (
                                            <CheckCircle2 className="absolute top-4 right-4 h-5 w-5 text-green-700 fill-white" />
                                        )}
                                        <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-2">{address.type}</h3>
                                        <p className="text-sm text-gray-600 leading-relaxed">
                                            {address.fullAddress}<br />
                                            {address.city}, {address.state}<br />
                                            {address.pincode}
                                        </p>
                                    </div>
                                ))}

                                <button className="p-6 rounded-2xl border-2 border-dashed border-gray-200 text-gray-400 hover:border-green-700 hover:text-green-700 transition-all flex flex-col items-center justify-center gap-2">
                                    <Plus className="h-6 w-6" />
                                    <span className="text-xs font-bold uppercase">Add New Address</span>
                                </button>
                            </div>
                        ) : (
                            <div className="text-center py-10">
                                <p className="text-gray-500 mb-6">No saved addresses found.</p>
                                <button className="bg-white border-2 border-green-700 text-green-700 px-8 py-3 rounded-full font-bold hover:bg-green-50 transition-all">
                                    Add Shipping Address
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <button
                            onClick={() => router.push('/cart')}
                            className="text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
                        >
                            Return to Cart
                        </button>
                        <button
                            onClick={handleContinue}
                            disabled={loading || !selectedAddressId}
                            className="bg-green-700 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center gap-2"
                        >
                            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Continue to Payment'}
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
