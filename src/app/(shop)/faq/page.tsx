'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, MessageCircle } from 'lucide-react';
import JsonLd from '@/components/seo/JsonLd';

const faqs = [
    {
        question: "Are your products 100% natural?",
        answer: "Yes, every Gramathu Glow product is handcrafted using pure, traditional ingredients sourced directly from village farmers in Tamil Nadu. We avoid all synthetic chemicals, parabens, and sulfates.",
        category: "Product"
    },
    {
        question: "How long does shipping take?",
        answer: "Typically, orders are processed within 24-48 hours. Shipping usually takes 3-5 business days across India. We use eco-friendly packaging for all our shipments.",
        category: "Shipping"
    },
    {
        question: "Can I return a product if it doesn't suit me?",
        answer: "We offer a 7-day Pure Guarantee. If you are not satisfied with your purchase, you can initiate a return within 7 days of delivery. The product must be unused and in its original packaging.",
        category: "Returns"
    },
    {
        question: "Are the products safe for sensitive skin?",
        answer: "Our ingredients are time-tested herbal remedies. However, we always recommend doing a patch test first, especially if you have highly sensitive skin or known allergies.",
        category: "Product"
    },
    {
        question: "Do you ship internationally?",
        answer: "Currently, we only ship within India. We are working hard to bring our village wisdom to the global community soon!",
        category: "Shipping"
    }
];

export default function FAQPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return (
        <div className="bg-white min-h-screen pb-20">
            <JsonLd data={faqSchema} />

            {/* Hero Section */}
            <div className="bg-green-900 py-20 text-white relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-black mb-6">How can we help you?</h1>
                    <p className="text-green-100 max-w-2xl mx-auto text-lg italic">"Wisdom is best shared. Find answers to common questions about our village harvests."</p>

                    <div className="mt-10 max-w-xl mx-auto relative">
                        <input
                            type="text"
                            placeholder="Search your question..."
                            className="w-full bg-white text-gray-900 p-5 pl-14 rounded-full shadow-2xl outline-none focus:ring-4 focus:ring-green-400/50 transition-all font-bold"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 h-6 w-6" />
                    </div>
                </div>
                {/* Decor */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-green-800 rounded-full blur-[120px] opacity-50 -mr-48 -mt-48" />
            </div>

            <div className="container mx-auto px-4 -mt-10 relative z-10">
                <div className="max-w-3xl mx-auto space-y-4">
                    {filteredFaqs.length > 0 ? (
                        filteredFaqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full p-6 text-left flex justify-between items-center group"
                                >
                                    <div className="space-y-1">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-green-600 opacity-50">{faq.category}</span>
                                        <h3 className="font-bold text-gray-800 group-hover:text-green-700 transition-colors uppercase tracking-tight text-lg">
                                            {faq.question}
                                        </h3>
                                    </div>
                                    {openIndex === index ? (
                                        <ChevronUp className="h-6 w-6 text-green-700 shrink-0" />
                                    ) : (
                                        <ChevronDown className="h-6 w-6 text-gray-400 shrink-0" />
                                    )}
                                </button>

                                <div
                                    className={`px-6 pb-6 text-gray-600 leading-relaxed font-medium italic transition-all duration-300 ${openIndex === index ? 'block' : 'hidden'}`}
                                >
                                    <div className="pt-4 border-t border-gray-50">
                                        {faq.answer}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
                            <p className="text-gray-400 font-bold italic mb-2">"No matching wisdom found..."</p>
                            <p className="text-xs text-gray-300 uppercase tracking-widest">Try different keywords or contact us directly.</p>
                        </div>
                    )}
                </div>

                {/* Contact CTA */}
                <div className="mt-20 max-w-2xl mx-auto bg-green-50 p-10 rounded-[3rem] text-center space-y-6">
                    <h2 className="text-2xl font-black text-green-900">Still have questions?</h2>
                    <p className="text-green-800 font-medium italic">Our village elders and care experts are always here to help.</p>
                    <button className="bg-green-700 hover:bg-green-800 text-white px-10 py-4 rounded-full font-black shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 mx-auto">
                        <MessageCircle className="h-5 w-5" />
                        Chat with Support
                    </button>
                </div>
            </div>
        </div>
    );
}
