'use client';

import React, { useEffect, useState } from 'react';
import { db } from '@/lib/firebase/config';
import { collection, getDocs, query, orderBy, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { RatingStars } from '@/components/reviews/RatingStars';
import { CheckCircle, XCircle, Trash2, Eye, ShieldAlert, Loader2 } from 'lucide-react';

export default function AdminReviewsPage() {
    const [reviews, setReviews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchReviews() {
            const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
            const snap = await getDocs(q);
            setReviews(snap.docs.map(d => ({ id: d.id, ...d.data() })));
            setLoading(false);
        }
        fetchReviews();
    }, []);

    const handleAction = async (id: string, action: 'approve' | 'reject' | 'delete') => {
        try {
            if (action === 'delete') {
                await deleteDoc(doc(db, 'reviews', id));
                setReviews(reviews.filter(r => r.id !== id));
            } else {
                await updateDoc(doc(db, 'reviews', id), {
                    status: action === 'approve' ? 'approved' : 'rejected'
                });
                setReviews(reviews.map(r => r.id === id ? { ...r, status: action === 'approve' ? 'approved' : 'rejected' } : r));
            }
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Review Moderation</h1>
                <div className="flex gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                    <span>Pending: {reviews.filter(r => !r.status).length}</span>
                    <span>Approved: {reviews.filter(r => r.status === 'approved').length}</span>
                </div>
            </div>

            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="p-20 flex flex-col items-center">
                        <Loader2 className="h-10 w-10 text-green-700 animate-spin mb-4" />
                        <p className="text-gray-500 font-medium">Loading reviews...</p>
                    </div>
                ) : reviews.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100">
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">User</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Product</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Review</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="px-6 py-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {reviews.map((review) => (
                                    <tr key={review.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-6">
                                            <p className="font-bold text-gray-900 text-sm">{review.userName}</p>
                                            <p className="text-[10px] text-gray-400 uppercase font-medium">Verify ID: {review.userId?.slice(0, 6)}</p>
                                        </td>
                                        <td className="px-6 py-6">
                                            <p className="text-sm font-medium text-gray-700">{review.productId}</p>
                                        </td>
                                        <td className="px-6 py-6 max-w-md">
                                            <RatingStars rating={review.rating} size={12} className="mb-2" />
                                            <p className="text-xs text-gray-600 line-clamp-2">"{review.comment}"</p>
                                        </td>
                                        <td className="px-6 py-6">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${review.status === 'approved' ? 'bg-green-100 text-green-700' :
                                                    review.status === 'rejected' ? 'bg-red-100 text-red-700' :
                                                        'bg-amber-100 text-amber-700'
                                                }`}>
                                                {review.status || 'Pending'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleAction(review.id, 'approve')}
                                                    className="p-2 hover:bg-green-50 text-gray-400 hover:text-green-600 rounded-lg transition-colors"
                                                    title="Approve"
                                                >
                                                    <CheckCircle size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleAction(review.id, 'reject')}
                                                    className="p-2 hover:bg-amber-50 text-gray-400 hover:text-amber-600 rounded-lg transition-colors"
                                                    title="Reject"
                                                >
                                                    <ShieldAlert size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleAction(review.id, 'delete')}
                                                    className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-lg transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-20 text-center text-gray-400">
                        No reviews found.
                    </div>
                )}
            </div>
        </div>
    );
}
