'use client';

import React from 'react';
import { Star, StarHalf } from 'lucide-react';

interface RatingStarsProps {
    rating: number;
    max?: number;
    size?: number;
    className?: string;
    showText?: boolean;
}

export function RatingStars({
    rating,
    max = 5,
    size = 16,
    className = "",
    showText = false
}: RatingStarsProps) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = max - fullStars - (hasHalfStar ? 1 : 0);

    return (
        <div className={`flex items-center gap-1 ${className}`}>
            {[...Array(fullStars)].map((_, i) => (
                <Star key={`full-${i}`} size={size} className="fill-amber-400 text-amber-400" />
            ))}

            {hasHalfStar && (
                <StarHalf size={size} className="fill-amber-400 text-amber-400" />
            )}

            {[...Array(emptyStars)].map((_, i) => (
                <Star key={`empty-${i}`} size={size} className="text-gray-200" />
            ))}

            {showText && (
                <span className="ml-2 text-sm font-bold text-gray-700">{rating.toFixed(1)}</span>
            )}
        </div>
    );
}

export function RatingDistribution({ distribution }: { distribution: Record<number, number> }) {
    const total = Object.values(distribution).reduce((a, b) => a + b, 0);

    return (
        <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((star) => {
                const count = distribution[star] || 0;
                const percentage = total > 0 ? (count / total) * 100 : 0;

                return (
                    <div key={star} className="flex items-center gap-3">
                        <div className="flex items-center gap-1 w-10 shrink-0">
                            <span className="text-sm font-bold text-gray-600">{star}</span>
                            <Star size={12} className="fill-gray-400 text-gray-400" />
                        </div>
                        <div className="flex-grow h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-amber-400 rounded-full transition-all duration-500"
                                style={{ width: `${percentage}%` }}
                            ></div>
                        </div>
                        <span className="text-xs font-medium text-gray-400 w-8">{count}</span>
                    </div>
                );
            })}
        </div>
    );
}
