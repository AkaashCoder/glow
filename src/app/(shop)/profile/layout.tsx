'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    User,
    ShoppingBag,
    MapPin,
    Heart,
    Settings,
    LogOut,
    ChevronRight
} from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';

export default function ProfileLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const { logout, user } = useAuth();

    const menuItems = [
        { name: 'Overview', href: '/profile', icon: User },
        { name: 'My Orders', href: '/profile/orders', icon: ShoppingBag },
        { name: 'Addresses', href: '/profile/addresses', icon: MapPin },
        { name: 'Wishlist', href: '/profile/wishlist', icon: Heart },
        { name: 'Settings', href: '/profile/settings', icon: Settings },
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 py-12">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-8">My Account</h1>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <aside className="w-full lg:w-72 shrink-0">
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-8 text-center bg-green-50">
                                <div className="w-20 h-20 bg-green-200 rounded-full mx-auto mb-4 flex items-center justify-center text-green-700 font-bold text-2xl">
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                                <h2 className="font-bold text-gray-900">{user?.name || 'User'}</h2>
                                <p className="text-xs text-gray-500">{user?.email}</p>
                            </div>

                            <nav className="p-4 space-y-1">
                                {menuItems.map((item) => {
                                    const isActive = pathname === item.href;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={`flex items-center justify-between p-4 rounded-2xl transition-all ${isActive
                                                    ? 'bg-green-700 text-white shadow-md'
                                                    : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                                                }`}
                                        >
                                            <div className="flex items-center space-x-3">
                                                <item.icon className="h-5 w-5" />
                                                <span className="font-bold text-sm">{item.name}</span>
                                            </div>
                                            {!isActive && <ChevronRight className="h-4 w-4 opacity-50" />}
                                        </Link>
                                    );
                                })}

                                <button
                                    onClick={logout}
                                    className="flex items-center space-x-3 w-full p-4 rounded-2xl text-red-600 hover:bg-red-50 transition-all font-bold text-sm mt-4"
                                >
                                    <LogOut className="h-5 w-5" />
                                    <span>Logout</span>
                                </button>
                            </nav>
                        </div>
                    </aside>

                    {/* Content */}
                    <main className="flex-grow">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
