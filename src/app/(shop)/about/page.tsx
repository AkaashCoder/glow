'use client';

import React from 'react';
import { Leaf, Heart, Users, MapPin, Sparkles, Award } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Enhanced Hero Section */}
            <section className="relative py-16 md:py-20 lg:py-24 bg-gradient-to-br from-emerald-50 via-green-50 to-white overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.08)_0%,transparent_50%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(52,211,153,0.08)_0%,transparent_50%)]" />
                </div>

                <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
                    <div className="max-w-4xl mx-auto text-center space-y-6">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-green-100/50 border border-green-200/50">
                            <Sparkles className="w-4 h-4 text-green-600" />
                            <span>Our Story • Since 2023</span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-tight tracking-tight">
                            Our Village
                            <span className="block mt-2">
                                <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 bg-clip-text text-transparent">
                                    Story
                                </span>
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light italic">
                            Born in the fields of Tamil Nadu, carried by generations, shared with the world
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-16 md:py-20 lg:py-24 bg-white">
                <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-20 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
                                Authentic Herbal Wisdom, Bottled with Love
                            </h2>
                            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                                Gramathu Glow started with a simple observation: the vibrant health and radiant skin of our village elders. While the world moved towards chemical-laden shortcuts, our mothers and grandmothers continued to harvest the healing power of the earth.
                            </p>
                            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                                We partnered with 12 organic farming families in rural Tamil Nadu to bring these time-tested recipes to your doorstep. Every product is handcrafted in small batches, following traditional cycles and sustainable practices.
                            </p>

                            <div className="grid grid-cols-2 gap-6 md:gap-8 pt-4">
                                <div className="flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-100">
                                    <div className="h-14 w-14 bg-gradient-to-br from-green-100 to-emerald-100 text-green-700 rounded-2xl flex items-center justify-center shrink-0">
                                        <Leaf size={28} />
                                    </div>
                                    <span className="font-black text-gray-800 text-lg">100% Organic</span>
                                </div>
                                <div className="flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 border-2 border-pink-100">
                                    <div className="h-14 w-14 bg-gradient-to-br from-pink-100 to-rose-100 text-pink-700 rounded-2xl flex items-center justify-center shrink-0">
                                        <Heart size={28} />
                                    </div>
                                    <span className="font-black text-gray-800 text-lg">Cruelty Free</span>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                                <img
                                    src="/images/products/saffron-oil.png"
                                    alt="Village Harvest"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -left-8 bg-gradient-to-br from-green-600 to-emerald-600 text-white p-10 rounded-[2.5rem] shadow-2xl max-w-[280px] hidden md:block">
                                <p className="text-4xl font-black mb-2">10k+</p>
                                <p className="text-sm font-bold opacity-90 uppercase tracking-wider">Happy Glowers</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 md:py-20 lg:py-24 bg-gradient-to-b from-white via-green-50/30 to-white">
                <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
                            Values That Guide Our Harvest
                        </h2>
                        <div className="w-24 h-1.5 bg-gradient-to-r from-green-600 to-emerald-600 mx-auto rounded-full" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
                        {[
                            {
                                title: 'Community First',
                                desc: 'We ensure fair wages and direct profits for our village farmers.',
                                icon: Users,
                                gradient: 'from-blue-100 to-cyan-100'
                            },
                            {
                                title: 'Zero Synthetics',
                                desc: 'No parabens, no sulfates, no lies. Just nature in its purest form.',
                                icon: Leaf,
                                gradient: 'from-green-100 to-emerald-100'
                            },
                            {
                                title: 'Local Roots',
                                desc: 'Every ingredient is sourced within a 100km radius of our village.',
                                icon: MapPin,
                                gradient: 'from-purple-100 to-pink-100'
                            }
                        ].map((val, idx) => (
                            <div key={idx} className="group bg-white p-10 md:p-12 rounded-[3rem] shadow-lg hover:shadow-2xl transition-all text-center space-y-6">
                                <div className={`w-20 h-20 bg-gradient-to-br ${val.gradient} text-gray-700 rounded-3xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform shadow-lg`}>
                                    <val.icon size={36} />
                                </div>
                                <h3 className="text-2xl font-black text-gray-900">{val.title}</h3>
                                <p className="text-gray-600 leading-relaxed text-lg">{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact Stats */}
            <section className="py-16 md:py-20 lg:py-24 bg-white">
                <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900">
                                Our Impact
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
                            <div className="p-10 md:p-12 rounded-[3rem] bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 text-center shadow-lg">
                                <div className="text-5xl md:text-6xl lg:text-7xl font-black text-green-600 mb-4">50+</div>
                                <div className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Villages</div>
                                <div className="text-gray-600 text-lg">Partnered across India</div>
                            </div>
                            <div className="p-10 md:p-12 rounded-[3rem] bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 text-center shadow-lg">
                                <div className="text-5xl md:text-6xl lg:text-7xl font-black text-blue-600 mb-4">10K+</div>
                                <div className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Customers</div>
                                <div className="text-gray-600 text-lg">Trusting our products</div>
                            </div>
                            <div className="p-10 md:p-12 rounded-[3rem] bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 text-center shadow-lg">
                                <div className="text-5xl md:text-6xl lg:text-7xl font-black text-purple-600 mb-4">200+</div>
                                <div className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Artisans</div>
                                <div className="text-gray-600 text-lg">Empowered families</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
