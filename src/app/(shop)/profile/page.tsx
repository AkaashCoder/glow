'use client';

import React from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import { ShoppingBag, Heart, MapPin, Star } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
    const { user } = useAuth();

    const stats = [
        { name: 'Total Orders', value: '0', icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50' },
        { name: 'Wishlist', value: user?.wishlist?.length || '0', icon: Heart, color: 'text-pink-600', bg: 'bg-pink-50' },
        { name: 'Addresses', value: user?.addresses?.length || '0', icon: MapPin, color: 'text-green-600', bg: 'bg-green-50' },
        { name: 'Loyalty Points', value: user?.loyaltyPoints || '0', icon: Star, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    ];

    return (
        <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, {user?.name}!</h2>
                <p className="text-gray-500">From your account dashboard you can view your recent orders, manage your shipping addresses, and edit your password and account details.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <div className={`p-3 rounded-2xl ${stat.bg} w-fit mb-4`}>
                            <stat.icon className={`h-6 w-6 ${stat.color}`} />
                        </div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.name}</p>
                        <p className="text-2xl font-extrabold text-gray-900">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Recent Orders - Placeholder */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
                        <Link href="/profile/orders" className="text-xs font-bold text-green-700 hover:underline">View All</Link>
                    </div>
                    <div className="italic text-gray-400 text-sm py-8 text-center border-2 border-dashed border-gray-50 rounded-2xl">
                        No orders found yet.
                    </div>
                </div>

                {/* Account Info */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Account Information</h3>
                        <Link href="/profile/settings" className="text-xs font-bold text-green-700 hover:underline">Edit</Link>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase">Email Address</p>
                            <p className="text-sm font-medium text-gray-900">{user?.email}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase">Phone Number</p>
                            <p className="text-sm font-medium text-gray-900">{user?.phone || 'Not provided'}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
