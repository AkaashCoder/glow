'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Product } from '@/types';
import { getProductById } from '@/lib/firebase/products';
import { MOCK_PRODUCTS } from '@/lib/firebase/mockData';
import { Star, Minus, Plus, ShoppingCart, Heart, Share2, ShieldCheck, Truck, RefreshCcw, Loader2 } from 'lucide-react';
import { useCart } from '@/lib/store/cart';
import { RatingStars, RatingDistribution } from '@/components/reviews/RatingStars';
import { ReviewCard } from '@/components/reviews/ReviewCard';
import { getProductReviews } from '@/lib/firebase/reviews';
import JsonLd from '@/components/seo/JsonLd';

export default function ProductDetailClient({ id }: { id: string }) {
    const router = useRouter();
    const { addItem } = useCart();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedVariant, setSelectedVariant] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState<'details' | 'ingredients' | 'reviews'>('details');
    const [reviews, setReviews] = useState<any[]>([]);
    const [selectedImage, setSelectedImage] = useState(0);

    useEffect(() => {
        async function fetchData() {
            if (!id) return;
            setLoading(true);
            try {
                const [pData, rData] = await Promise.all([
                    getProductById(id),
                    getProductReviews(id)
                ]);

                if (pData) {
                    setProduct(pData);
                } else {
                    const mock = MOCK_PRODUCTS.find(p => p.productId === id);
                    if (mock) setProduct(mock);
                }
                setReviews(rData);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [id]);

    const handleAddToCart = () => {
        if (!product) return;
        const variant = product.variants[selectedVariant];
        addItem({
            productId: product.productId,
            name: product.name,
            variant: variant,
            quantity: quantity,
            price: variant.price,
            image: product.images[0],
        });
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-20 flex justify-center items-center">
                <Loader2 className="animate-spin h-12 w-12 text-green-700" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
                <button
                    onClick={() => router.push('/products')}
                    className="mt-4 text-green-700 font-bold hover:underline"
                >
                    Back to Shop
                </button>
            </div>
        );
    }

    const currentVariant = product.variants[selectedVariant];
    const distribution: Record<number, number> = reviews.reduce((acc, r) => {
        acc[r.rating] = (acc[r.rating] || 0) + 1;
        return acc;
    }, {} as Record<number, number>);

    // JSON-LD Product Schema
    const productSchema = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": product.name,
        "image": product.images,
        "description": product.description,
        "brand": {
            "@type": "Brand",
            "name": "Gramathu Glow"
        },
        "offers": {
            "@type": "Offer",
            "url": `https://www.gramathuglow.com/products/${product.productId}`,
            "priceCurrency": "INR",
            "price": currentVariant?.price || product.finalPrice,
            "availability": currentVariant?.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
        },
        "aggregateRating": reviews.length > 0 ? {
            "@type": "AggregateRating",
            "ratingValue": product.averageRating,
            "reviewCount": reviews.length
        } : undefined
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.gramathuglow.com"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Products",
                "item": "https://www.gramathuglow.com/products"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": product.name,
                "item": `https://www.gramathuglow.com/products/${product.productId}`
            }
        ]
    };

    return (
        <div className="bg-white min-h-screen pb-20">
            <JsonLd data={productSchema} />
            <JsonLd data={breadcrumbSchema} />
            <div className="container mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <nav className="text-xs text-gray-500 mb-8 space-x-2">
                    <span className="hover:text-green-700 cursor-pointer" onClick={() => router.push('/')}>Home</span>
                    <span>/</span>
                    <span className="hover:text-green-700 cursor-pointer" onClick={() => router.push('/products')}>Products</span>
                    <span>/</span>
                    <span className="text-gray-900 font-bold">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden border border-gray-100 relative group">
                            <Image
                                src={product.images[selectedImage]}
                                alt={product.name}
                                fill
                                priority
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {product.discount > 0 && (
                                <div className="absolute top-6 left-6 bg-red-500 text-white font-bold px-3 py-1 rounded-full shadow-lg">
                                    {product.discount}% OFF
                                </div>
                            )}
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {product.images.map((img, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => setSelectedImage(idx)}
                                    className={`aspect-square bg-gray-50 rounded-xl overflow-hidden border cursor-pointer transition-all relative ${selectedImage === idx ? 'border-green-600 scale-95 shadow-inner' : 'border-gray-200 hover:border-green-300'}`}
                                >
                                    <Image src={img} alt="" fill className="object-cover" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Info Section */}
                    <div className="space-y-6">
                        {/* ... rest of the component unchanged ... */}
                        <div className="space-y-2">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-green-700 bg-green-50 px-3 py-1 rounded-full">
                                {product.category}
                            </span>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{product.name}</h1>
                            <div className="flex items-center space-x-4">
                                <RatingStars rating={product.averageRating} size={16} />
                                <span className="text-sm text-gray-500">({reviews.length} customer reviews)</span>
                            </div>
                        </div>

                        <div className="flex items-baseline space-x-4">
                            <span className="text-3xl font-extrabold text-green-800">₹{currentVariant?.price || product.finalPrice}</span>
                            {product.discount > 0 && (
                                <span className="text-xl text-gray-400 line-through">₹{product.basePrice}</span>
                            )}
                        </div>

                        <p className="text-gray-600 leading-relaxed italic">
                            "{product.description}"
                        </p>

                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-gray-900">Select Variant</h3>
                            <div className="flex flex-wrap gap-3">
                                {product.variants.map((v, i) => (
                                    <button
                                        key={v.sku}
                                        onClick={() => setSelectedVariant(i)}
                                        className={`px-6 py-2 rounded-full border-2 text-sm font-bold transition-all ${selectedVariant === i
                                            ? 'border-green-700 bg-green-700 text-white shadow-md'
                                            : 'border-gray-200 text-gray-600 hover:border-green-300'
                                            }`}
                                    >
                                        {v.size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-gray-900">Quantity</h3>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center border border-gray-200 rounded-full px-4 py-2 space-x-6">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-gray-500 hover:text-green-700">
                                        <Minus className="h-4 w-4" />
                                    </button>
                                    <span className="text-lg font-bold w-4 text-center">{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)} className="text-gray-500 hover:text-green-700">
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>
                                <div className="text-xs font-medium text-green-600 uppercase tracking-tighter font-bold">
                                    {currentVariant?.stock > 0 ? `In Stock: ${currentVariant.stock} units` : 'Out of Stock'}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                onClick={handleAddToCart}
                                className="flex-grow flex items-center justify-center gap-3 bg-green-700 hover:bg-green-800 text-white py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
                            >
                                <ShoppingCart className="h-5 w-5" />
                                Add to Cart
                            </button>
                            <button className="px-6 border-2 border-gray-100 text-gray-400 hover:border-pink-500 hover:text-pink-500 rounded-full transition-all">
                                <Heart className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y border-gray-100">
                            <div className="flex items-center space-x-3">
                                <ShieldCheck className="h-10 w-10 text-green-600 p-2 bg-green-50 rounded-lg" />
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-gray-500">Quality</p>
                                    <p className="text-xs font-bold text-gray-900">100% Organic</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Truck className="h-10 w-10 text-green-600 p-2 bg-green-50 rounded-lg" />
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-gray-500">Delivery</p>
                                    <p className="text-xs font-bold text-gray-900">Fast Shipping</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <RefreshCcw className="h-10 w-10 text-green-600 p-2 bg-green-50 rounded-lg" />
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-gray-500">Easy Return</p>
                                    <p className="text-xs font-bold text-gray-900">7-Day Guarantee</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                {/* ... tab content unchanged ... */}
                <div className="mt-20">
                    <div className="flex border-b border-gray-100 mb-8 overflow-x-auto">
                        {['details', 'ingredients', 'reviews'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab as any)}
                                className={`pb-4 px-8 text-sm font-bold transition-all border-b-2 whitespace-nowrap capitalize ${activeTab === tab ? 'border-green-700 text-green-700' : 'border-transparent text-gray-400'}`}
                            >
                                {tab === 'reviews' ? `User Reviews (${reviews.length})` : tab}
                            </button>
                        ))}
                    </div>

                    <div className="max-w-4xl mx-auto">
                        {activeTab === 'details' && (
                            <div className="space-y-6 text-gray-600 leading-relaxed">
                                <p>{product.description}</p>
                                <div className="bg-gray-50 p-8 rounded-[2rem]">
                                    <h4 className="font-bold text-gray-900 mb-4">Why Choose Gramathu Glow?</h4>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-600 rounded-full" /> Handcrafted in small batches</li>
                                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-600 rounded-full" /> Sourced from village farmers</li>
                                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-600 rounded-full" /> Cruelty-free and vegan</li>
                                        <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-600 rounded-full" /> Sustainable packaging</li>
                                    </ul>
                                </div>
                            </div>
                        )}
                        {activeTab === 'ingredients' && (
                            <div className="bg-green-50 p-10 rounded-[2rem] border-l-8 border-green-700">
                                <h4 className="font-bold text-gray-900 text-xl mb-4">Pure Ingredients</h4>
                                <p className="text-lg text-green-900 leading-relaxed font-medium">
                                    {product.ingredients}
                                </p>
                            </div>
                        )}
                        {activeTab === 'reviews' && (
                            <div className="space-y-12">
                                <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-green-50 flex flex-col md:flex-row items-center gap-12">
                                    <div className="text-center md:border-r border-gray-100 md:pr-12">
                                        <p className="text-7xl font-black text-green-900 leading-none mb-4">{product.averageRating.toFixed(1)}</p>
                                        <RatingStars rating={product.averageRating} size={24} className="justify-center mb-4" />
                                        <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Customer Satisfaction</p>
                                    </div>
                                    <div className="flex-grow w-full">
                                        <RatingDistribution distribution={distribution} />
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex justify-between items-center px-4">
                                        <h3 className="text-xl font-bold text-gray-900">Latest Reviews ({reviews.length})</h3>
                                    </div>

                                    {reviews.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {reviews.map((review) => (
                                                <ReviewCard key={review.id} review={review} />
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
                                            <p className="text-gray-400 font-medium italic mb-4">"Be the first to share your glow with the world!"</p>
                                            <p className="text-xs text-gray-300">Detailed reviews help our village artisans reach more people.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
