'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send, Loader2, CheckCircle } from 'lucide-react';

export function Footer() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSubscribed(true);
            setEmail('');
        }, 1500);
    };

    return (
        <footer className="bg-green-50 border-t relative overflow-hidden">
            {/* Newsletter Overlay Section */}
            <div className="bg-green-900 py-16 text-white overflow-hidden relative">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
                        <div className="flex-grow space-y-4">
                            <h2 className="text-3xl md:text-5xl font-black leading-tight">Join the Glow Circle</h2>
                            <p className="text-green-100 font-medium italic">"Be the first to know about ancient remedies and special village harvests."</p>
                        </div>
                        <div className="w-full md:w-[400px]">
                            {subscribed ? (
                                <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 flex items-center gap-4 animate-in fade-in zoom-in duration-500">
                                    <CheckCircle className="text-green-400 h-10 w-10 shrink-0" />
                                    <div>
                                        <p className="font-black text-lg">You're in!</p>
                                        <p className="text-xs text-green-100 uppercase tracking-widest font-bold">Welcome to the village family.</p>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubscribe} className="relative group">
                                    <input
                                        required
                                        type="email"
                                        placeholder="your@email.com"
                                        className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder:text-white/40 p-5 pr-16 rounded-[2rem] focus:ring-2 focus:ring-green-400 outline-none transition-all font-bold"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="absolute right-2 top-2 bottom-2 aspect-square bg-green-500 hover:bg-green-400 text-green-900 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                                    >
                                        {loading ? <Loader2 className="animate-spin h-5 w-5" /> : <Send className="h-5 w-5 fill-current" />}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-green-800 rounded-full -mr-32 -mt-32 blur-3xl opacity-50" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-800 rounded-full -ml-32 -mb-32 blur-3xl opacity-50" />
            </div>

            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand & Mission */}
                    <div className="space-y-6">
                        <Link href="/" className="text-2xl font-black text-green-800 tracking-tighter block hover:scale-105 transition-transform origin-left">
                            GRAMATHU<span className="text-green-600">GLOW</span>
                        </Link>
                        <p className="text-sm text-gray-600 leading-relaxed font-medium italic">
                            Bringing you the purest natural beauty secrets from the heart of our villages. Handcrafted with love and generations of tradition.
                        </p>
                        <div className="flex space-x-4">
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <Link key={i} href="#" className="h-10 w-10 bg-white shadow-sm hover:shadow-md border border-gray-100 text-green-700 hover:text-green-900 rounded-xl flex items-center justify-center transition-all hover:-translate-y-1">
                                    <Icon className="h-5 w-5" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xs font-black uppercase tracking-widest mb-6 text-green-900 opacity-50">Quick Links</h4>
                        <ul className="space-y-3 text-sm font-bold text-gray-600">
                            <li><Link href="/products" className="hover:text-green-700 transition-colors inline-block hover:translate-x-1 duration-300">Shop Collection</Link></li>
                            <li><Link href="/categories" className="hover:text-green-700 transition-colors inline-block hover:translate-x-1 duration-300">Our Categories</Link></li>
                            <li><Link href="/about" className="hover:text-green-700 transition-colors inline-block hover:translate-x-1 duration-300">Village Story</Link></li>
                            <li><Link href="/blog" className="hover:text-green-700 transition-colors inline-block hover:translate-x-1 duration-300">Beauty Wisdom</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-xs font-black uppercase tracking-widest mb-6 text-green-900 opacity-50">Support</h4>
                        <ul className="space-y-3 text-sm font-bold text-gray-600">
                            <li><Link href="/legal/returns" className="hover:text-green-700 transition-colors inline-block hover:translate-x-1 duration-300">Shipping Journey</Link></li>
                            <li><Link href="/legal/returns" className="hover:text-green-700 transition-colors inline-block hover:translate-x-1 duration-300">Pure Guarantee</Link></li>
                            <li><Link href="/legal/privacy" className="hover:text-green-700 transition-colors inline-block hover:translate-x-1 duration-300">Privacy Circle</Link></li>
                            <li><Link href="/faq" className="hover:text-green-700 transition-colors inline-block hover:translate-x-1 duration-300">The Knowledge Hub</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h4 className="text-xs font-black uppercase tracking-widest text-green-900 opacity-50">Village Contact</h4>
                        <div className="space-y-4 text-sm font-bold text-gray-700">
                            <div className="flex items-start space-x-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm group hover:scale-110 transition-transform">
                                    <MapPin className="h-4 w-4 text-green-700 shrink-0" />
                                </div>
                                <span className="pt-1">123 Village Road, Madurai, Tamil Nadu, India</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm group hover:scale-110 transition-transform">
                                    <Phone className="h-4 w-4 text-green-700 shrink-0" />
                                </div>
                                <span>+91 98765 43210</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-white rounded-lg shadow-sm group hover:scale-110 transition-transform">
                                    <Mail className="h-4 w-4 text-green-700 shrink-0" />
                                </div>
                                <span>hello@gramathuglow.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-green-200 text-center">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">
                        © {new Date().getFullYear()} Gramathu Glow. Handcrafted in India.
                    </p>
                </div>
            </div>
        </footer>
    );
}
