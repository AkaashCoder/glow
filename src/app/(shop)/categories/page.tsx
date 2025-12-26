'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Flower2, Heart, Check } from 'lucide-react';

export default function CategoriesPage() {
    const categories = [
        {
            name: 'Skin Care',
            slug: 'Skin Care',
            description: 'Ancient herbal remedies for radiant, naturally glowing skin',
            features: ['Anti-aging formulas', 'Deep nourishment', 'Natural radiance'],
            icon: Sparkles,
            gradient: 'from-amber-500 via-orange-500 to-red-500',
            bgColor: 'bg-gradient-to-br from-amber-50 to-orange-50',
        },
        {
            name: 'Hair Care',
            slug: 'Hair Care',
            description: 'Traditional hair growth formulas passed down through generations',
            features: ['Promotes growth', 'Prevents hair fall', 'Adds natural shine'],
            icon: Flower2,
            gradient: 'from-green-500 via-emerald-500 to-teal-500',
            bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50',
        },
        {
            name: 'Body Wellness',
            slug: 'Body Wellness',
            description: 'Complete body care with nature\'s purest ingredients',
            features: ['Detoxifying blends', 'Deep moisturizing', 'Natural healing'],
            icon: Heart,
            gradient: 'from-purple-500 via-pink-500 to-rose-500',
            bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50',
        },
    ];

    return (
        <div className="min-h-screen bg-white">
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
                            <span>Browse by Category</span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-tight tracking-tight">
                            Explore Our
                            <span className="block mt-2">
                                <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 bg-clip-text text-transparent">
                                    Collection
                                </span>
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
                            Each category carefully curated with products sourced from authentic village farms
                        </p>
                    </div>
                </div>
            </section>

            {/* Categories Grid */}
            <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16 py-16 md:py-20 lg:py-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
                    {categories.map((category) => {
                        const IconComponent = category.icon;
                        return (
                            <Link
                                key={category.slug}
                                href={`/products?category=${encodeURIComponent(category.slug)}`}
                                className="group relative overflow-hidden rounded-[2.5rem] md:rounded-[3rem] transition-all duration-500 hover:scale-105 shadow-xl hover:shadow-3xl"
                            >
                                <div className={`${category.bgColor} p-10 md:p-12 h-full border-2 border-gray-100/50 hover:border-gray-200 transition-all`}>
                                    {/* Icon */}
                                    <div className={`mb-8 inline-flex p-6 rounded-3xl bg-gradient-to-br ${category.gradient} shadow-lg group-hover:scale-110 transition-transform`}>
                                        <IconComponent className="w-12 h-12 text-white" />
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-5 tracking-tight">
                                        {category.name}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed mb-6 text-base md:text-lg">
                                        {category.description}
                                    </p>

                                    {/* Feature list */}
                                    <div className="space-y-3 mb-8">
                                        {category.features.map((feature, i) => (
                                            <div key={i} className="flex items-center gap-2 text-gray-700">
                                                <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                                                <span className="text-sm md:text-base font-medium">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* CTA */}
                                    <div className="flex items-center gap-3 text-green-700 font-bold text-lg group-hover:gap-5 transition-all">
                                        <span>Shop Collection</span>
                                        <ArrowRight className="w-6 h-6" />
                                    </div>

                                    {/* Decorative Element */}
                                    <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-white/40 rounded-full blur-3xl" />
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* All Products Link */}
                <div className="mt-16 md:mt-20 text-center">
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-12 py-6 rounded-full text-xl font-bold transition-all hover:scale-105 shadow-xl shadow-green-600/25 hover:shadow-2xl hover:shadow-green-600/40"
                    >
                        Browse All Products
                        <ArrowRight className="w-6 h-6" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
