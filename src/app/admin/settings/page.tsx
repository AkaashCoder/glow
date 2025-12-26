'use client';

import React, { useState } from 'react';
import { Settings, Bell, Shield, Smartphone, Globe, Save, Loader2, Mail } from 'lucide-react';

export default function AdminSettingsPage() {
    const [loading, setLoading] = useState(false);

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => setLoading(false), 1000);
    };

    return (
        <div className="max-w-4xl space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Platform Settings</h1>
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="flex items-center gap-2 bg-green-700 text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:bg-green-800 transition-all active:scale-95 disabled:opacity-50"
                >
                    {loading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                    Save Configuration
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* General Settings */}
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 space-y-6">
                    <div className="flex items-center gap-3 text-green-700">
                        <Globe size={24} />
                        <h3 className="text-lg font-black uppercase tracking-widest">General</h3>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Store Name</label>
                            <input type="text" defaultValue="Gramathu Glow" className="w-full p-4 rounded-2xl bg-gray-50 border-none mt-1 font-bold text-gray-700" />
                        </div>
                        <div>
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Support Email</label>
                            <input type="email" defaultValue="hello@gramathuglow.com" className="w-full p-4 rounded-2xl bg-gray-50 border-none mt-1 font-bold text-gray-700" />
                        </div>
                    </div>
                </div>

                {/* Security */}
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 space-y-6">
                    <div className="flex items-center gap-3 text-red-700">
                        <Shield size={24} />
                        <h3 className="text-lg font-black uppercase tracking-widest">Security</h3>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                            <span className="text-sm font-bold text-gray-700">Two-Factor Auth</span>
                            <input type="checkbox" className="w-5 h-5 accent-green-700" defaultChecked />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                            <span className="text-sm font-bold text-gray-700">Admin Whitelist</span>
                            <input type="checkbox" className="w-5 h-5 accent-green-700" />
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 space-y-6 lg:col-span-2">
                    <div className="flex items-center gap-3 text-blue-700">
                        <Bell size={24} />
                        <h3 className="text-lg font-black uppercase tracking-widest">Notification Channels</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                            <div className="flex items-center gap-3">
                                <Smartphone className="text-gray-400" size={18} />
                                <span className="text-sm font-bold text-gray-700">WhatsApp Alerts</span>
                            </div>
                            <input type="checkbox" className="w-5 h-5 accent-green-700" defaultChecked />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                            <div className="flex items-center gap-3">
                                <Mail className="text-gray-400" size={18} />
                                <span className="text-sm font-bold text-gray-700">Email Newsletters</span>
                            </div>
                            <input type="checkbox" className="w-5 h-5 accent-green-700" defaultChecked />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
