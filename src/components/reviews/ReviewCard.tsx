'use client';

import React from 'react';
import { RatingStars } from './RatingStars';
import { CheckCircle2, ThumbsUp } from 'lucide-react';

interface Review {
    id: string;
    userName: string;
    rating: number;
    comment: string;
    date: string;
    isVerified: boolean;
    images?: string[];
    helpfulCount: number;
}

export function ReviewCard({ review }: { review: Review }) {
    return (
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex justify-between items-start">
                <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center font-bold text-green-700">
                        {review.userName.charAt(0)}
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm">{review.userName}</h4>
                        <div className="flex items-center gap-2">
                            <RatingStars rating={review.rating} size={12} />
                            <span className="text-[10px] text-gray-400 font-medium">
                                {new Date(review.date).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                </div>
                {review.isVerified && (
                    <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
                        <CheckCircle2 size={10} className="text-green-600" />
                        <span className="text-[10px] font-bold text-green-700 uppercase">Verified Purchase</span>
                    </div>
                )}
            </div>

            <p className="text-sm text-gray-600 leading-relaxed italic">
                "{review.comment}"
            </p>

            {review.images && review.images.length > 0 && (
                <div className="flex gap-2">
                    {review.images.map((img, i) => (
                        <div key={i} className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                            <img src={img} alt="review" className="w-full h-full object-cover" />
                        </div>
                    ))}
                </div>
            )}

            <div className="pt-2 flex items-center gap-4">
                <button className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-green-700 transition-colors">
                    <ThumbsUp size={14} />
                    Helpful ({review.helpfulCount})
                </button>
                <button className="text-xs font-bold text-gray-300 hover:text-red-500 transition-colors uppercase tracking-wider">
                    Report
                </button>
            </div>
        </div>
    );
}
