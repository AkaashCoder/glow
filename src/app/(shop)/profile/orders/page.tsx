'use client';

import React from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import { getUserOrders } from '@/lib/firebase/orders';
import { Order } from '@/types';
import Link from 'next/link';
import { ShoppingBag, ChevronRight, Calendar, Package } from 'lucide-react';

export default function OrdersPage() {
    const { user } = useAuth();
    const [orders, setOrders] = React.useState<Order[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        async function fetchOrders() {
            if (!user) return;
            setLoading(true);
            const data = await getUserOrders(user.userId);
            setOrders(data);
            setLoading(false);
        }
        fetchOrders();
    }, [user]);

    return (
        <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
                <p className="text-gray-500 text-sm">Review your past purchases and track current shipments.</p>
            </div>

            {loading ? (
                <div className="bg-white p-20 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
                    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-700 mb-4"></div>
                    <p className="text-gray-500">Loading your orders...</p>
                </div>
            ) : orders.length > 0 ? (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <Link
                            key={order.orderId}
                            href={`/profile/orders/${order.orderId}`}
                            className="block bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md hover:border-green-200 transition-all group"
                        >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-green-50 rounded-2xl text-green-700 group-hover:scale-110 transition-transform">
                                        <Package className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">Order #{order.orderNumber}</h3>
                                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                                            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {(order.createdAt as any)?.toLocaleDateString()}</span>
                                            <span>•</span>
                                            <span>{order.items.length} Items</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-gray-900">₹{order.totalAmount}</p>
                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${order.orderStatus === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                            {order.orderStatus}
                                        </span>
                                    </div>
                                    <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-green-700 transition-colors" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="bg-white p-20 rounded-3xl shadow-sm border border-gray-100 text-center">
                    <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag className="h-10 w-10 text-gray-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">You haven't placed any orders yet</h3>
                    <p className="text-gray-500 max-w-sm mx-auto">Once you start shopping, your orders will appear here for easy tracking.</p>
                    <Link href="/products" className="mt-6 inline-block bg-green-700 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all">
                        Start Shopping
                    </Link>
                </div>
            )}
        </div>
    );
}
