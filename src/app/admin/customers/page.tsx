'use client';

import React, { useEffect, useState } from 'react';
import { db } from '@/lib/firebase/config';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { User, Mail, Phone, Calendar, ShoppingBag, Loader2, Search } from 'lucide-react';

export default function AdminCustomersPage() {
    const [customers, setCustomers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        async function fetchCustomers() {
            const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'), limit(50));
            const snap = await getDocs(q);
            setCustomers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
            setLoading(false);
        }
        fetchCustomers();
    }, []);

    const filtered = customers.filter(c =>
        c.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.phoneNumber?.includes(searchTerm)
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Customer Directory</h1>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Total Base: {customers.length}
                </div>
            </div>

            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search for customers by name, email or phone..."
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="p-20 flex flex-col items-center">
                        <Loader2 className="h-10 w-10 text-green-700 animate-spin mb-4" />
                        <p className="text-gray-500 font-medium">Synchronizing village database...</p>
                    </div>
                ) : filtered.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Contact</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Joined</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Orders</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filtered.map((customer) => (
                                    <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                                                    {customer.displayName?.charAt(0) || 'U'}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900 text-sm">{customer.displayName || 'Anonymous'}</p>
                                                    <p className="text-[10px] text-gray-400 uppercase font-medium">ID: {customer.id.slice(0, 8)}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <div className="space-y-1">
                                                <p className="text-xs text-gray-600 flex items-center gap-1"><Mail size={12} /> {customer.email || 'N/A'}</p>
                                                <p className="text-xs text-gray-600 flex items-center gap-1"><Phone size={12} /> {customer.phoneNumber || 'N/A'}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <span className="text-xs text-gray-400 font-medium">
                                                {customer.createdAt?.toDate()?.toLocaleDateString() || 'Recently'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6 font-bold text-gray-900 text-sm">
                                            {customer.ordersCount || 0}
                                        </td>
                                        <td className="px-6 py-6 text-right">
                                            <button className="text-xs font-bold text-green-700 hover:underline">View Details</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-20 text-center text-gray-400">
                        No customers found matching your search.
                    </div>
                )}
            </div>
        </div>
    );
}
