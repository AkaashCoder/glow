'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getOrderById } from '@/lib/firebase/orders';
import { generateInvoice } from '@/lib/pdf/invoice';
import { Order } from '@/types';
import {
    Package,
    Truck,
    CheckCircle2,
    Clock,
    MapPin,
    CreditCard,
    Download,
    ChevronLeft,
    Loader2
} from 'lucide-react';

export default function OrderDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchOrder() {
            if (!id) return;
            setLoading(true);
            const data = await getOrderById(id as string);
            setOrder(data);
            setLoading(false);
        }
        fetchOrder();
    }, [id]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="h-10 w-10 text-green-700 animate-spin mb-4" />
                <p className="text-gray-500 font-medium">Loading order details...</p>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-800">Order not found</h2>
                <button onClick={() => router.push('/profile/orders')} className="mt-4 text-green-700 font-bold hover:underline">
                    Back to My Orders
                </button>
            </div>
        );
    }

    const steps = [
        { label: 'Placed', status: 'placed', icon: Clock },
        { label: 'Confirmed', status: 'confirmed', icon: CheckCircle2 },
        { label: 'Packed', status: 'packed', icon: Package },
        { label: 'Shipped', status: 'shipped', icon: Truck },
        { label: 'Delivered', status: 'delivered', icon: CheckCircle2 },
    ];

    const currentStepIndex = steps.findIndex(s => s.status === order.orderStatus);

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            <button
                onClick={() => router.push('/profile/orders')}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-700 font-bold mb-8 transition-colors"
            >
                <ChevronLeft className="h-4 w-4" />
                Back to Orders
            </button>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900">Order #{order.orderNumber}</h1>
                    <p className="text-gray-500">Placed on {(order.createdAt as any)?.toLocaleDateString()}</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => generateInvoice(order)}
                        className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-bold shadow-sm hover:border-green-200 transition-all"
                    >
                        <Download className="h-4 w-4" />
                        Download Invoice
                    </button>
                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-xl text-sm font-bold capitalize">
                        {order.orderStatus}
                    </span>
                </div>
            </div>

            {/* Order Tracking Timeline */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8">
                <h2 className="text-lg font-bold text-gray-900 mb-8">Order Status</h2>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative gap-8">
                    {steps.map((step, index) => {
                        const isCompleted = index <= currentStepIndex;
                        const isCurrent = index === currentStepIndex;
                        return (
                            <div key={step.label} className="flex md:flex-col items-center gap-4 md:gap-2 relative z-10 flex-grow text-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isCompleted ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-400'
                                    } ${isCurrent ? 'ring-4 ring-green-100' : ''}`}>
                                    <step.icon className="h-5 w-5" />
                                </div>
                                <span className={`text-xs font-bold uppercase tracking-tighter ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                                    {step.label}
                                </span>
                            </div>
                        );
                    })}
                    {/* Timeline Connector (Desktop) */}
                    <div className="hidden md:block absolute top-5 left-8 right-8 h-1 bg-gray-100 -z-10">
                        <div
                            className="h-full bg-green-700 transition-all duration-1000"
                            style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Order Items */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-900 mb-6">Items Ordered</h3>
                        <div className="space-y-6">
                            {order.items.map((item) => (
                                <div key={`${item.productId}-${item.variant}`} className="flex gap-4">
                                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-grow">
                                        <p className="font-bold text-gray-900">{item.name}</p>
                                        <p className="text-xs text-gray-500">{item.variant} • Qty: {item.quantity}</p>
                                        <p className="text-sm font-bold text-green-800 mt-1">₹{item.price * item.quantity}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Order Details Boxes */}
                <div className="space-y-6">
                    {/* Shipping Address */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Delivery Address
                        </h3>
                        <p className="text-sm font-bold text-gray-900 mb-1">{order.shippingAddress.fullAddress}</p>
                        <p className="text-xs text-gray-600">
                            {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                        </p>
                    </div>

                    {/* Payment Info */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <CreditCard className="h-4 w-4" />
                            Payment Details
                        </h3>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Subtotal</span>
                                <span className="font-bold">₹{order.subtotal}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Shipping</span>
                                <span className="font-bold">{order.shippingCharge === 0 ? 'FREE' : `₹${order.shippingCharge}`}</span>
                            </div>
                            <div className="border-t pt-2 mt-2 flex justify-between text-lg font-bold">
                                <span className="text-gray-900">Total</span>
                                <span className="text-green-800">₹{order.totalAmount}</span>
                            </div>
                            <p className="text-[10px] text-gray-400 mt-4 italic">Paid via {order.paymentMethod}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
