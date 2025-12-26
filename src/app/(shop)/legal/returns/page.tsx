import React from 'react';

export default function ShippingReturnsPage() {
    return (
        <div className="bg-white min-h-screen py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <h1 className="text-4xl font-black text-gray-900 mb-8 font-display">Shipping & Returns</h1>

                <div className="prose prose-lg max-w-none text-gray-600 space-y-8 italic">
                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-gray-800 not-italic">Shipping Policy</h2>
                        <ul className="list-disc pl-6">
                            <li>We ship across India using trusted partners like Delhivery and BlueDart.</li>
                            <li>Orders are usually processed within 24-48 hours.</li>
                            <li>Delivery takes 3-7 business days depending on your location.</li>
                            <li>Flat shipping fee of ₹50 on all orders below ₹1000. Free shipping on orders above ₹1000.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-gray-800 not-italic">Pure Glow Guarantee (Returns)</h2>
                        <p>We are confident in our village wisdom. If our products don't suit you, we offer a 7-day return policy.</p>
                        <ul className="list-disc pl-6">
                            <li>Products must be returned within 7 days of delivery.</li>
                            <li>Items must be at least 80% full and in their original packaging.</li>
                            <li>Return shipping costs are to be borne by the customer.</li>
                            <li>Refunds will be processed within 5-7 business days after we receive the item.</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-gray-800 not-italic">Damaged Items</h2>
                        <p>If you receive a damaged product, please email us with a photo/video within 24 hours of delivery. We will send a replacement immediately at no extra cost.</p>
                    </section>
                </div>
            </div>
        </div>
    );
}
