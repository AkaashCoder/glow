'use client';

import React, { useEffect, useState } from 'react';
import { getAllCoupons, Coupon } from '@/lib/firebase/coupons';
import { db } from '@/lib/firebase/config';
import { collection, addDoc, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Plus, Ticket, Calendar, Users, Trash2, Power, PowerOff, Loader2 } from 'lucide-react';

export default function AdminCouponsPage() {
    const [coupons, setCoupons] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newCoupon, setNewCoupon] = useState({
        code: '',
        type: 'percentage',
        value: 0,
        minOrder: 0,
        maxDiscount: 0,
        expiryDate: '',
        usageLimit: 0,
        isActive: true
    });

    useEffect(() => {
        async function fetchCoupons() {
            const data = await getAllCoupons();
            setCoupons(data);
            setLoading(false);
        }
        fetchCoupons();
    }, []);

    const handleToggle = async (id: string, current: boolean) => {
        await updateDoc(doc(db, 'coupons', id), { isActive: !current });
        setCoupons(coupons.map(c => c.id === id ? { ...c, isActive: !current } : c));
    };

    const handleDelete = async (id: string) => {
        if (confirm('Delete this coupon?')) {
            await deleteDoc(doc(db, 'coupons', id));
            setCoupons(coupons.filter(c => c.id !== id));
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        const docRef = await addDoc(collection(db, 'coupons'), {
            ...newCoupon,
            code: newCoupon.code.toUpperCase(),
            expiryDate: new Date(newCoupon.expiryDate),
            usedCount: 0,
            createdAt: new Date()
        });
        setCoupons([{ id: docRef.id, ...newCoupon, code: newCoupon.code.toUpperCase(), usedCount: 0 }, ...coupons]);
        setShowModal(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Coupons & Discounts</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:bg-green-800 transition-all active:scale-95"
                >
                    <Plus size={18} />
                    Create Coupon
                </button>
            </div>

            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="p-20 flex flex-col items-center">
                        <Loader2 className="h-10 w-10 text-green-700 animate-spin mb-4" />
                        <p className="text-gray-500 font-medium">Loading valid codes...</p>
                    </div>
                ) : coupons.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Code</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Discount</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Min Order</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Usage</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {coupons.map((coupon) => (
                                    <tr key={coupon.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="p-3 bg-green-50 rounded-xl text-green-700">
                                                    <Ticket size={20} />
                                                </div>
                                                <span className="font-black text-gray-900 text-sm italic uppercase tracking-tighter">{coupon.code}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <p className="font-bold text-gray-900 text-sm">
                                                {coupon.type === 'percentage' ? `${coupon.value}% OFF` : `₹${coupon.value} OFF`}
                                            </p>
                                            <p className="text-[10px] text-gray-400 uppercase font-medium">{coupon.type}</p>
                                        </td>
                                        <td className="px-6 py-6 font-bold text-gray-900 text-sm">
                                            ₹{coupon.minOrder}
                                        </td>
                                        <td className="px-6 py-6">
                                            <p className="text-sm font-bold text-gray-900">{coupon.usedCount} / {coupon.usageLimit || '∞'}</p>
                                            <div className="w-24 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                                                <div
                                                    className="h-full bg-green-500"
                                                    style={{ width: `${coupon.usageLimit ? (coupon.usedCount / coupon.usageLimit) * 100 : 0}%` }}
                                                />
                                            </div>
                                        </td>
                                        <td className="px-6 py-6">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${coupon.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                                                {coupon.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6 text-right">
                                            <div className="flex gap-2 justify-end">
                                                <button
                                                    onClick={() => handleToggle(coupon.id, coupon.isActive)}
                                                    className={`p-2 rounded-lg transition-colors ${coupon.isActive ? 'hover:bg-amber-50 text-amber-500' : 'hover:bg-green-50 text-green-500'}`}
                                                >
                                                    {coupon.isActive ? <PowerOff size={18} /> : <Power size={18} />}
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(coupon.id)}
                                                    className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-700 rounded-lg transition-colors"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-20 text-center text-gray-400">
                        No active coupons. Start gaining traction!
                    </div>
                )}
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[2.5rem] p-8 md:p-12 w-full max-w-2xl shadow-2xl">
                        <h2 className="text-2xl font-black text-gray-900 mb-8 uppercase tracking-widest">New Promo Code</h2>
                        <form onSubmit={handleCreate} className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Coupon Code</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all font-black text-lg"
                                        value={newCoupon.code}
                                        onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })}
                                        placeholder="SAVE50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Discount Value</label>
                                    <input
                                        required
                                        type="number"
                                        className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all font-bold"
                                        value={newCoupon.value}
                                        onChange={(e) => setNewCoupon({ ...newCoupon, value: Number(e.target.value) })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Min Order Amount</label>
                                    <input
                                        type="number"
                                        className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all font-bold"
                                        value={newCoupon.minOrder}
                                        onChange={(e) => setNewCoupon({ ...newCoupon, minOrder: Number(e.target.value) })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Discount Type</label>
                                    <select
                                        className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all font-bold"
                                        value={newCoupon.type}
                                        onChange={(e) => setNewCoupon({ ...newCoupon, type: e.target.value as any })}
                                    >
                                        <option value="percentage">Percentage (%)</option>
                                        <option value="fixed">Fixed Amount (₹)</option>
                                        <option value="shipping">Free Shipping</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Expiry Date</label>
                                    <input
                                        required
                                        type="date"
                                        className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all font-bold"
                                        value={newCoupon.expiryDate}
                                        onChange={(e) => setNewCoupon({ ...newCoupon, expiryDate: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Usage Limit</label>
                                    <input
                                        type="number"
                                        className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-green-500 transition-all font-bold"
                                        value={newCoupon.usageLimit}
                                        onChange={(e) => setNewCoupon({ ...newCoupon, usageLimit: Number(e.target.value) })}
                                        placeholder="0 for unlimited"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-grow p-4 bg-gray-100 text-gray-500 rounded-2xl font-bold hover:bg-gray-200 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-grow p-4 bg-green-700 text-white rounded-2xl font-bold hover:bg-green-800 shadow-lg transition-all"
                                >
                                    Confirm
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
