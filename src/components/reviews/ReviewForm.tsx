'use client';

import React, { useState } from 'react';
import { Star, Camera, X, Loader2, CheckCircle } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

interface ReviewFormProps {
    productId: string;
    orderId?: string;
    onSubmit: (data: any) => Promise<void>;
}

export function ReviewForm({ productId, orderId, onSubmit }: ReviewFormProps) {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState('');
    const [images, setImages] = useState<File[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const { getRootProps, getInputProps } = useDropzone({
        accept: { 'image/*': [] },
        maxFiles: 3,
        onDrop: (acceptedFiles) => {
            setImages([...images, ...acceptedFiles].slice(0, 3));
        }
    });

    const removeImage = (index: number) => {
        setImages(images.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (rating === 0) return alert('Please select a rating');

        setIsSubmitting(true);
        try {
            await onSubmit({
                productId,
                orderId,
                rating,
                comment,
                images: images // In real app, upload these to Firebase Storage first
            });
            setIsSuccess(true);
        } catch (error) {
            console.error('Review failed:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="bg-green-50 p-8 rounded-3xl border border-green-100 text-center animate-in fade-in zoom-in duration-300">
                <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <CheckCircle className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Review Submitted!</h3>
                <p className="text-gray-500 mb-6 font-medium italic">
                    "Thank you for sharing your experience. It means a lot to our village artisans!"
                </p>
                <button
                    onClick={() => window.location.reload()}
                    className="text-green-700 font-bold hover:underline"
                >
                    View your review
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">How was your experience?</h3>
                <p className="text-sm text-gray-500 mb-4">Your rating matters to us.</p>

                <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                        <button
                            key={s}
                            type="button"
                            onMouseEnter={() => setHoverRating(s)}
                            onMouseLeave={() => setHoverRating(0)}
                            onClick={() => setRating(s)}
                            className="transition-transform active:scale-95"
                        >
                            <Star
                                size={32}
                                className={`${s <= (hoverRating || rating)
                                        ? 'fill-amber-400 text-amber-400'
                                        : 'text-gray-200'
                                    } transition-colors duration-200`}
                            />
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                    Share your feedback
                </label>
                <textarea
                    required
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="What did you like about this product? How did it feel?"
                    className="w-full p-4 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all outline-none resize-none bg-gray-50"
                />
            </div>

            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                    Add Photos (Optional)
                </label>
                <div className="flex flex-wrap gap-4">
                    <div
                        {...getRootProps()}
                        className="w-24 h-24 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:border-green-500 hover:bg-green-50 transition-all"
                    >
                        <input {...getInputProps()} />
                        <Camera className="h-6 w-6 text-gray-400" />
                        <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase">Upload</span>
                    </div>

                    {images.map((file, i) => (
                        <div key={i} className="relative w-24 h-24 rounded-2xl overflow-hidden shadow-sm group">
                            <img
                                src={URL.createObjectURL(file)}
                                alt="preview"
                                className="w-full h-full object-cover"
                            />
                            <button
                                type="button"
                                onClick={() => removeImage(i)}
                                className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X size={12} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <button
                disabled={isSubmitting || rating === 0}
                type="submit"
                className="w-full bg-green-700 text-white py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
                {isSubmitting ? <Loader2 className="animate-spin" /> : 'Submit Review'}
            </button>
        </form>
    );
}
