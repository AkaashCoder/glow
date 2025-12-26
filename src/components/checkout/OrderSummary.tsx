'use client';

import React, { useState } from 'react';
import { useCart } from '@/lib/store/cart';
import { ShoppingBag, ChevronDown, ChevronUp, Ticket, X, Loader2 } from 'lucide-react';
import { validateCoupon } from '@/lib/firebase/coupons';

export function OrderSummary() {
    const { items, getTotalPrice, getTotalItems, coupon, applyCoupon, removeCoupon } = useCart();
    const [isExpanded, setIsExpanded] = useState(false);
    const [couponCode, setCouponCode] = useState('');
    const [isApplying, setIsApplying] = useState(false);
    const [error, setError] = useState('');

    const subtotalWithDiscount = getTotalPrice();
    // Calculate raw subtotal for shipping calculation
    const rawSubtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = rawSubtotal >= 499 ? 0 : 49;
    const total = subtotalWithDiscount + shipping;

    const handleApplyCoupon = async () => {
        if (!couponCode) return;
        setIsApplying(true);
        setError('');

        const result = await validateCoupon(couponCode, rawSubtotal);
        if (result.valid) {
            applyCoupon({
                code: couponCode.toUpperCase(),
                discountAmount: result.discountAmount || 0,
                type: result.couponType
            });
            setCouponCode('');
        } else {
            setError(result.message || 'Invalid coupon');
        }
        setIsApplying(false);
    };

    return (
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden sticky top-24">
            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5 text-green-700" />
                    Order Summary
                </h3>
                <span className="text-xs font-bold text-gray-400">{getTotalItems()} Items</span>
            </div>

            <div className="p-6 space-y-4">
                {/* Toggleable Items List */}
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="w-full flex justify-between items-center text-xs font-bold text-gray-500 hover:text-green-700 transition-colors"
                >
                    <span>VIEW ITEMS</span>
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>

                {isExpanded && (
                    <div className="max-h-60 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                        {items.map((item) => (
                            <div key={`${item.productId}-${item.variant.sku}`} className="flex gap-4">
                                <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-50 shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-grow min-w-0">
                                    <p className="text-xs font-bold text-gray-900 line-clamp-1">{item.name}</p>
                                    <p className="text-[10px] text-gray-500 uppercase tracking-tighter">
                                        Qty: {item.quantity} • {item.variant.size}
                                    </p>
                                </div>
                                <p className="text-xs font-bold text-gray-900">₹{item.price * item.quantity}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Coupon Section */}
                <div className="pt-4 border-t border-gray-50 space-y-3">
                    {!coupon ? (
                        <div className="space-y-2">
                            <div className="flex gap-2">
                                <div className="relative flex-grow">
                                    <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="COUPON CODE"
                                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-50 text-xs font-bold border-none focus:ring-2 focus:ring-green-500 transition-all outline-none uppercase"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                    />
                                </div>
                                <button
                                    onClick={handleApplyCoupon}
                                    disabled={isApplying || !couponCode}
                                    className="bg-green-700 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-green-800 transition-all disabled:opacity-50"
                                >
                                    {isApplying ? <Loader2 className="h-4 w-4 animate-spin" /> : 'APPLY'}
                                </button>
                            </div>
                            {error && <p className="text-[10px] text-red-500 font-bold ml-1">{error}</p>}
                        </div>
                    ) : (
                        <div className="flex items-center justify-between bg-green-50 p-3 rounded-xl border border-green-100">
                            <div className="flex items-center gap-2">
                                <Ticket className="h-4 w-4 text-green-700" />
                                <span className="text-xs font-bold text-green-700 uppercase tracking-widest">{coupon.code} Applied!</span>
                            </div>
                            <button onClick={removeCoupon} className="text-green-700 hover:bg-green-100 p-1 rounded-lg">
                                <X size={14} />
                            </button>
                        </div>
                    )}
                </div>

                <div className="space-y-3 pt-4 border-t border-gray-50">
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Subtotal</span>
                        <span className="font-bold">₹{rawSubtotal}</span>
                    </div>
                    {coupon && (
                        <div className="flex justify-between text-sm text-green-600 font-bold">
                            <span>Coupon Discount</span>
                            <span>-₹{coupon.discountAmount}</span>
                        </div>
                    )}
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Shipping</span>
                        <span className={`font-bold ${shipping === 0 ? 'text-green-600' : ''}`}>
                            {shipping === 0 ? 'FREE' : `₹${shipping}`}
                        </span>
                    </div>
                </div>

                <div className="border-t pt-4 flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">Grand Total</span>
                    <span className="text-2xl font-extrabold text-green-800">₹{total}</span>
                </div>
            </div>
        </div>
    );
}
