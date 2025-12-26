'use client';

import React, { useEffect, useState } from 'react';
import { getAllOrders, updateOrderStatus } from '@/lib/firebase/orders';
import { Order } from '@/types';
import {
    Search,
    Filter,
    Eye,
    Edit,
    CheckCircle,
    XCircle,
    Clock,
    Truck,
    Package,
    MoreVertical,
    Loader2
} from 'lucide-react';
import Link from 'next/link';

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        async function fetchOrders() {
            setLoading(true);
            const data = await getAllOrders();
            setOrders(data);
            setLoading(false);
        }
        fetchOrders();
    }, []);

    const handleStatusUpdate = async (orderId: string, status: Order['orderStatus']) => {
        const success = await updateOrderStatus(orderId, status);
        if (success) {
            setOrders(orders.map(o => o.orderId === orderId ? { ...o, orderStatus: status } : o));
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'delivered': return 'bg-green-100 text-green-700';
            case 'shipped': return 'bg-blue-100 text-blue-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-amber-100 text-amber-700';
        }
    };

    const filteredOrders = orders.filter(o =>
        o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.userId.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
                <div className="flex gap-2 text-sm text-gray-500 font-medium">
                    Total: {orders.length} | Pending: {orders.filter(o => o.orderStatus === 'placed').length}
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by Order # or Customer ID..."
                        className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-gray-100 font-bold text-gray-700 hover:bg-gray-50 transition-all">
                    <Filter className="h-4 w-4" />
                    More Filters
                </button>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="p-20 flex flex-col items-center">
                        <Loader2 className="h-10 w-10 text-green-700 animate-spin mb-4" />
                        <p className="text-gray-500 font-medium">Fetching orders...</p>
                    </div>
                ) : filteredOrders.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Order Info</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.map((order) => (
                                    <tr key={order.orderId} className="border-b border-gray-50 hover:bg-gray-50 transition-colors group">
                                        <td className="px-6 py-6">
                                            <p className="font-bold text-gray-900">#{order.orderNumber}</p>
                                            <p className="text-xs text-gray-400">{(order.createdAt as any)?.toLocaleDateString()}</p>
                                        </td>
                                        <td className="px-6 py-6">
                                            <p className="text-sm font-medium text-gray-700">{order.userId.slice(0, 10)}...</p>
                                        </td>
                                        <td className="px-6 py-6">
                                            <p className="font-bold text-green-800">₹{order.totalAmount}</p>
                                            <p className="text-[10px] text-gray-400 uppercase font-medium">{order.paymentMethod}</p>
                                        </td>
                                        <td className="px-6 py-6">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-tighter uppercase ${getStatusColor(order.orderStatus)}`}>
                                                {order.orderStatus}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6">
                                            <div className="flex gap-2">
                                                <Link
                                                    href={`/profile/orders/${order.orderId}`}
                                                    className="p-2 hover:bg-white rounded-lg transition-colors text-gray-400 hover:text-green-700 shadow-sm border border-transparent hover:border-green-100"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Link>
                                                <div className="relative group/menu">
                                                    <button className="p-2 hover:bg-white rounded-lg transition-colors text-gray-400 hover:text-blue-700 shadow-sm border border-transparent hover:border-blue-100">
                                                        <Edit className="h-4 w-4" />
                                                    </button>
                                                    {/* Status Quick Menu */}
                                                    <div className="absolute right-0 top-full mt-2 w-40 bg-white shadow-xl rounded-2xl border border-gray-100 py-2 hidden group-hover/menu:block z-50">
                                                        {['confirmed', 'packed', 'shipped', 'delivered', 'cancelled'].map((st) => (
                                                            <button
                                                                key={st}
                                                                onClick={() => handleStatusUpdate(order.orderId, st as any)}
                                                                className="w-full text-left px-4 py-2 text-xs font-bold text-gray-600 hover:bg-green-50 hover:text-green-700 capitalize"
                                                            >
                                                                Mark as {st}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-20 text-center">
                        <Package className="h-12 w-12 text-gray-200 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-gray-900">No orders found</h3>
                        <p className="text-gray-500 text-sm">No orders matching your current filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
