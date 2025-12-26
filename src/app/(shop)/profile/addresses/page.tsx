'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import { MapPin, Plus, Trash2, Edit2, ShieldCheck } from 'lucide-react';
import { Address } from '@/types';

export default function AddressesPage() {
    const { user } = useAuth();
    const [isAdding, setIsAdding] = useState(false);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Shipping Addresses</h2>
                    <p className="text-gray-500 text-sm">Manage your saved addresses for faster checkout.</p>
                </div>
                <button
                    onClick={() => setIsAdding(true)}
                    className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
                >
                    <Plus className="h-5 w-5" />
                    Add New
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {user?.addresses && user.addresses.length > 0 ? (
                    user.addresses.map((address) => (
                        <div key={address.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 relative group transition-all hover:shadow-md">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-2 rounded-xl border ${address.isDefault ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-50 border-gray-100 text-gray-400'}`}>
                                    <MapPin className="h-5 w-5" />
                                </div>
                                {address.isDefault && (
                                    <span className="text-[10px] font-bold bg-green-700 text-white px-2 py-1 rounded-full uppercase tracking-tighter">Default</span>
                                )}
                            </div>

                            <div className="space-y-1 mb-6">
                                <h3 className="font-bold text-gray-900 uppercase text-xs tracking-wider">{address.type}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed font-medium">
                                    {address.fullAddress}<br />
                                    {address.city}, {address.state}<br />
                                    {address.pincode}
                                </p>
                            </div>

                            <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                                <button className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-green-700 transition-colors">
                                    <Edit2 className="h-3 w-3" />
                                    Edit
                                </button>
                                <button className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-red-500 transition-colors ml-auto">
                                    <Trash2 className="h-3 w-3" />
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="md:col-span-2 text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
                        <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                            <MapPin className="h-10 w-10" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No addresses saved yet</h3>
                        <p className="text-gray-500 max-w-sm mx-auto mb-8">Add your first shipping address to experience seamless and faster checkout.</p>
                        {/* Show Add button if not already showing */}
                    </div>
                )}
            </div>

            {/* Security Tip */}
            <div className="bg-green-50 p-6 rounded-3xl border border-green-100 flex items-center gap-4">
                <ShieldCheck className="h-8 w-8 text-green-700 shrink-0" />
                <p className="text-sm text-green-900 leading-relaxed italic">
                    "Your address data is encrypted and used only for shipping purposes. We value your privacy and village trust."
                </p>
            </div>
        </div>
    );
}
