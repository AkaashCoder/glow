'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Product } from '@/types';
import { getProducts } from '@/lib/firebase/products';
import { MOCK_PRODUCTS } from '@/lib/firebase/mockData';
import { ProductCard } from '@/components/products/ProductCard';
import { Filter, ChevronDown, Search, Sparkles } from 'lucide-react';

function ProductsPageContent() {
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get('category');

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'All');

    const categories = ['All', 'Skin Care', 'Hair Care', 'Body Wellness'];

    useEffect(() => {
        // Update selectedCategory when URL param changes
        if (categoryParam && categories.includes(categoryParam)) {
            setSelectedCategory(categoryParam);
        }
    }, [categoryParam]);

    useEffect(() => {
        async function fetchProducts() {
            setLoading(true);
            try {
                const data = await getProducts(selectedCategory !== 'All' ? { category: selectedCategory } : undefined);
                if (data && data.length > 0) {
                    setProducts(data);
                } else {
                    // Fallback to mock data for demonstration
                    const filtered = selectedCategory === 'All'
                        ? MOCK_PRODUCTS
                        : MOCK_PRODUCTS.filter(p => p.category === selectedCategory);
                    setProducts(filtered);
                }
            } catch (error) {
                console.error('Failed to fetch products:', error);
                setProducts(MOCK_PRODUCTS);
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, [selectedCategory]);

    return (
        <div className="bg-white min-h-screen">
            {/* Enhanced Header Section */}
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
                            <span>Our Natural Collection</span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-tight tracking-tight">
                            Authentic Village
                            <span className="block mt-2">
                                <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 bg-clip-text text-transparent">
                                    Beauty Products
                                </span>
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-light">
                            Direct from village farms to your beauty cabinet
                        </p>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16 py-12 md:py-16">
                {/* Enhanced Category Pills */}
                <div className="flex flex-wrap gap-3 md:gap-4 mb-10 md:mb-12 justify-center">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-8 py-3 rounded-full text-sm md:text-base font-bold transition-all ${selectedCategory === cat
                                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-xl shadow-green-600/25 scale-105'
                                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-green-300 hover:bg-green-50 shadow-md hover:shadow-lg'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Enhanced Toolbar */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 md:mb-12 gap-4 md:gap-6 bg-gradient-to-br from-gray-50 to-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-lg">
                    <div className="flex items-center gap-2 text-sm md:text-base font-semibold text-gray-700">
                        <span className="inline-flex items-center gap-2">
                            Showing
                            <span className="inline-flex items-center justify-center min-w-[2rem] h-8 bg-green-100 text-green-700 px-3 rounded-full font-black">
                                {products.length}
                            </span>
                            products
                        </span>
                    </div>

                    <div className="flex items-center gap-3 md:gap-4">
                        <div className="relative">
                            <select className="appearance-none bg-white border-2 border-gray-200 rounded-xl px-5 py-3 pr-12 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all cursor-pointer hover:border-gray-300 shadow-md">
                                <option>Sort by: Newest</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                                <option>Popularity</option>
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                        </div>

                        <button className="flex items-center gap-2 bg-white border-2 border-gray-200 rounded-xl px-5 py-3 text-sm font-bold text-gray-700 hover:bg-green-50 hover:text-green-700 hover:border-green-300 transition-all shadow-md hover:shadow-lg">
                            <Filter className="h-5 w-5" />
                            <span className="hidden sm:inline">Filters</span>
                        </button>
                    </div>
                </div>

                {/* Product Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="animate-pulse space-y-4">
                                <div className="aspect-square bg-gray-200 rounded-3xl"></div>
                                <div className="h-4 bg-gray-200 rounded-lg w-3/4"></div>
                                <div className="h-4 bg-gray-200 rounded-lg w-1/2"></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
                        {products.map((product) => (
                            <ProductCard key={product.productId} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function ProductsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                    <p className="mt-4 text-gray-600">Loading products...</p>
                </div>
            </div>
        }>
            <ProductsPageContent />
        </Suspense>
    );
}
