'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/store/cart';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CartPage() {
    const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems } = useCart();
    const [mounted, setMounted] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const subtotal = getTotalPrice();
    const shipping = subtotal >= 499 ? 0 : 49;
    const total = subtotal + shipping;

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center py-20">
                <div className="container mx-auto px-6 md:px-8 lg:px-12 text-center">
                    <div className="max-w-2xl mx-auto space-y-8">
                        <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full shadow-xl">
                            <ShoppingBag className="h-16 w-16 text-green-600" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-gray-900">Your cart is empty</h2>
                        <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-md mx-auto">
                            Looks like you haven't added anything to your cart yet. Explore our natural products and find your glow!
                        </p>
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-10 py-5 rounded-full text-lg font-bold shadow-xl shadow-green-600/25 hover:shadow-2xl hover:shadow-green-600/40 transition-all hover:scale-105"
                        >
                            Start Shopping
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen">
            {/* Header Section */}
            <section className="relative py-12 md:py-16 bg-gradient-to-br from-emerald-50 via-green-50 to-white border-b border-gray-100">
                <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16">
                    <div className="flex items-center gap-4 md:gap-6">
                        <button
                            onClick={() => router.back()}
                            className="p-3 md:p-4 bg-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 border border-gray-200"
                        >
                            <ArrowLeft className="h-5 w-5 text-gray-700" />
                        </button>
                        <div className="flex-1">
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-2">
                                Shopping Cart
                            </h1>
                            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold">
                                <Sparkles className="w-4 h-4" />
                                <span>{getTotalItems()} {getTotalItems() === 1 ? 'Item' : 'Items'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16 py-12 md:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
                    {/* Items List */}
                    <div className="lg:col-span-2 space-y-6">
                        {items.map((item) => (
                            <div
                                key={`${item.productId}-${item.variant.sku}`}
                                className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border-2 border-gray-100 hover:border-gray-200 flex flex-col md:flex-row gap-6 relative group transition-all hover:shadow-xl"
                            >
                                <div className="w-full md:w-40 aspect-square bg-gray-50 rounded-2xl overflow-hidden shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>

                                <div className="flex-grow space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <Link
                                                href={`/products/${item.productId}`}
                                                className="font-black text-xl text-gray-900 hover:text-green-700 transition-colors block mb-2"
                                            >
                                                {item.name}
                                            </Link>
                                            <p className="text-sm text-gray-600 font-medium">Variant: {item.variant.size}</p>
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.productId, item.variant.sku)}
                                            className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>

                                    <p className="text-2xl font-black text-green-700">₹{item.price}</p>

                                    <div className="flex justify-between items-end pt-2">
                                        <div className="flex items-center border-2 border-gray-200 bg-gray-50 rounded-full px-5 py-3 space-x-6">
                                            <button
                                                onClick={() => updateQuantity(item.productId, item.variant.sku, item.quantity - 1)}
                                                className="text-gray-400 hover:text-green-700 transition-colors"
                                            >
                                                <Minus className="h-5 w-5" />
                                            </button>
                                            <span className="text-lg font-black w-6 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.productId, item.variant.sku, item.quantity + 1)}
                                                className="text-gray-400 hover:text-green-700 transition-colors"
                                            >
                                                <Plus className="h-5 w-5" />
                                            </button>
                                        </div>
                                        <p className="font-black text-gray-900 text-xl">Total: ₹{item.price * item.quantity}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border-2 border-gray-100 space-y-6 sticky top-24">
                            <h3 className="text-2xl font-black text-gray-900 border-b-2 border-gray-100 pb-4">Order Summary</h3>

                            <div className="space-y-4">
                                <div className="flex justify-between text-gray-700 text-lg">
                                    <span>Subtotal</span>
                                    <span className="font-bold">₹{subtotal}</span>
                                </div>
                                <div className="flex justify-between text-gray-700 text-lg">
                                    <span>Shipping</span>
                                    <span className={`font-bold ${shipping === 0 ? 'text-green-600' : ''}`}>
                                        {shipping === 0 ? 'FREE' : `₹${shipping}`}
                                    </span>
                                </div>
                                {shipping > 0 && (
                                    <p className="text-sm text-gray-500 bg-green-50 p-3 rounded-xl border border-green-100">
                                        Add ₹{499 - subtotal} more for FREE shipping
                                    </p>
                                )}
                            </div>

                            <div className="border-t-2 border-gray-100 pt-4 flex justify-between items-center">
                                <span className="text-xl font-black text-gray-900">Grand Total</span>
                                <span className="text-3xl font-black text-green-700">₹{total}</span>
                            </div>

                            <button
                                onClick={() => router.push('/checkout')}
                                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-5 rounded-full text-lg font-bold shadow-xl shadow-green-600/25 hover:shadow-2xl hover:shadow-green-600/40 transition-all hover:scale-105"
                            >
                                Proceed to Checkout
                            </button>

                            <div className="space-y-3 pt-4">
                                <div className="flex items-center gap-3 text-sm text-gray-600 p-3 bg-gray-50 rounded-xl">
                                    <ShieldCheck className="h-5 w-5 text-green-600 flex-shrink-0" />
                                    <span className="font-medium">Secure Payment Guaranteed</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600 p-3 bg-gray-50 rounded-xl">
                                    <Truck className="h-5 w-5 text-green-600 flex-shrink-0" />
                                    <span className="font-medium">Doorstep Delivery Available</span>
                                </div>
                            </div>
                        </div>

                        {/* Support Box */}
                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-3xl border-2 border-green-200">
                            <h4 className="font-black text-green-900 mb-3 text-lg">Need Help?</h4>
                            <p className="text-sm text-green-700 leading-relaxed">
                                Contact our village support team at <span className="font-bold">+91 98765 43210</span> for any order assistance.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
