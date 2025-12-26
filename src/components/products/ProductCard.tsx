'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { ShoppingCart, Heart, Star, Sparkles } from 'lucide-react';
import { useCart } from '@/lib/store/cart';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();
    const {
        productId,
        name,
        basePrice,
        discount,
        finalPrice,
        images,
        category,
        averageRating,
        isFeatured,
        variants
    } = product;

    const handleQuickAdd = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const variant = variants[0];
        addItem({
            productId,
            name,
            variant,
            quantity: 1,
            price: variant.price,
            image: images[0],
        });
    };

    return (
        <div className="group relative bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-50 overflow-hidden hover:-translate-y-2">
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10" />

            {/* Badges */}
            <div className="absolute top-4 left-4 z-20 space-y-2">
                {discount > 0 && (
                    <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-extrabold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        {discount}% OFF
                    </div>
                )}
                {isFeatured && (
                    <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-full shadow-lg">
                        ⭐ FEATURED
                    </div>
                )}
            </div>

            {/* Wishlist Button */}
            <button className="absolute top-4 right-4 z-20 p-2.5 bg-white/90 backdrop-blur-sm rounded-full hover:bg-pink-50 hover:scale-110 transition-all duration-300 shadow-lg group/heart">
                <Heart className="h-5 w-5 text-gray-400 group-hover/heart:text-pink-500 group-hover/heart:fill-pink-500 transition-all" />
            </button>

            {/* Image */}
            <Link href={`/products/${productId}`} className="block aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 relative">
                <Image
                    src={images[0] || 'https://via.placeholder.com/400'}
                    alt={name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    loading={isFeatured ? "eager" : "lazy"}
                />

                {/* Quick view overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-bold text-sm bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
                        Quick View
                    </span>
                </div>
            </Link>

            {/* Content */}
            <div className="p-5 space-y-3">
                <div className="flex justify-between items-start">
                    <span className="text-xs uppercase tracking-widest text-green-700 font-black">
                        {category}
                    </span>
                    <div className="flex items-center space-x-1.5">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-bold text-gray-900">{averageRating}</span>
                    </div>
                </div>

                <Link href={`/products/${productId}`}>
                    <h3 className="text-base font-bold text-gray-900 line-clamp-2 group-hover:text-green-700 transition-colors leading-tight min-h-[3rem]">
                        {name}
                    </h3>
                </Link>

                <div className="flex items-baseline space-x-2">
                    <span className="text-2xl font-extrabold text-gray-900">
                        ₹{finalPrice}
                    </span>
                    {discount > 0 && (
                        <span className="text-sm text-gray-400 line-through font-medium">
                            ₹{basePrice}
                        </span>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-2">
                    <button
                        onClick={handleQuickAdd}
                        className="flex-grow flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-sm font-bold py-3.5 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
                    >
                        <ShoppingCart className="h-4 w-4" />
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}
