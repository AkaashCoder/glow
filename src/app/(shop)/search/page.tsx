'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Product } from '@/types';
import { MOCK_PRODUCTS } from '@/lib/firebase/mockData';
import { ProductCard } from '@/components/products/ProductCard';
import { Search, Loader2 } from 'lucide-react';

function SearchResultsContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q');
    const [results, setResults] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (query) {
            setLoading(true);
            // Mock search logic
            const filtered = MOCK_PRODUCTS.filter(p =>
                p.name.toLowerCase().includes(query.toLowerCase()) ||
                p.category.toLowerCase().includes(query.toLowerCase()) ||
                p.tags.some((t: string) => t.toLowerCase().includes(query.toLowerCase()))
            );

            // Simulate API lag
            setTimeout(() => {
                setResults(filtered);
                setLoading(false);
            }, 500);
        }
    }, [query]);

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-12">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
                    {query ? `Search results for "${query}"` : 'Search our products'}
                </h1>
                <p className="text-gray-500">
                    Showing {results.length} results matching your search.
                </p>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <Loader2 className="h-10 w-10 text-green-700 animate-spin mb-4" />
                    <p className="text-gray-500 font-medium">Finding the best natural products for you...</p>
                </div>
            ) : results.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {results.map((product) => (
                        <ProductCard key={product.productId} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
                    <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                        <Search className="h-8 w-8 text-gray-300" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No results found</h3>
                    <p className="text-gray-500 max-w-sm mx-auto">
                        Try adjusting your search terms or explore our categories for more handcrafted goodness.
                    </p>
                </div>
            )}
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading search...</div>}>
            <SearchResultsContent />
        </Suspense>
    );
}
