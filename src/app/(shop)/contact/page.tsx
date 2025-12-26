'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Sparkles } from 'lucide-react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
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
                            <span>Get in Touch</span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-tight tracking-tight">
                            We'd Love to
                            <span className="block mt-2">
                                <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 bg-clip-text text-transparent">
                                    Hear from You
                                </span>
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
                            Have questions about our products? We're here to help
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-16 md:py-20 lg:py-24 bg-white">
                <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-16">
                        {/* Contact Information */}
                        <div className="lg:col-span-1 space-y-8">
                            <div>
                                <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-6">
                                    Contact Information
                                </h2>
                                <p className="text-gray-600 leading-relaxed mb-8">
                                    Reach out to us through any of these channels. We typically respond within 24 hours.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {[
                                    {
                                        icon: Mail,
                                        title: 'Email',
                                        value: 'hello@gramathuglow.com',
                                        gradient: 'from-green-100 to-emerald-100'
                                    },
                                    {
                                        icon: Phone,
                                        title: 'Phone',
                                        value: '+91 98765 43210',
                                        gradient: 'from-blue-100 to-cyan-100'
                                    },
                                    {
                                        icon: MapPin,
                                        title: 'Location',
                                        value: 'Tamil Nadu, India',
                                        gradient: 'from-purple-100 to-pink-100'
                                    }
                                ].map((item, index) => {
                                    const IconComponent = item.icon;
                                    return (
                                        <div key={index} className="flex items-start gap-4 p-6 rounded-2xl bg-gray-50 hover:bg-white border-2 border-gray-100 hover:border-gray-200 transition-all hover:shadow-lg">
                                            <div className={`h-14 w-14 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center shrink-0 shadow-md`}>
                                                <IconComponent className="w-7 h-7 text-gray-700" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                                                <p className="text-gray-600">{item.value}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-2">
                                            Your Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:bg-white transition-all"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:bg-white transition-all"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-sm font-bold text-gray-900 mb-2">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:bg-white transition-all"
                                        placeholder="How can we help you?"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={6}
                                        className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:bg-white transition-all resize-none"
                                        placeholder="Tell us more about your inquiry..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-12 py-5 rounded-full text-lg font-bold transition-all hover:scale-105 shadow-xl shadow-green-600/25 hover:shadow-2xl hover:shadow-green-600/40"
                                >
                                    <span>Send Message</span>
                                    <Send className="w-5 h-5" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 md:py-20 lg:py-24 bg-gradient-to-b from-white via-green-50/30 to-white">
                <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
                                Frequently Asked Questions
                            </h2>
                            <p className="text-lg md:text-xl text-gray-600">
                                Quick answers to common questions
                            </p>
                        </div>

                        <div className="space-y-6">
                            {[
                                {
                                    q: 'What makes your products different?',
                                    a: 'Our products are handcrafted using authentic village recipes passed down through generations, with 100% natural ingredients and zero chemicals.'
                                },
                                {
                                    q: 'How long does shipping take?',
                                    a: 'We offer free shipping on orders over ₹499. Delivery typically takes 3-5 business days within India.'
                                },
                                {
                                    q: 'Do you offer returns?',
                                    a: 'Yes! We offer a 30-day satisfaction guarantee. If you\'re not happy with your purchase, we\'ll provide a full refund.'
                                }
                            ].map((faq, index) => (
                                <div key={index} className="p-8 rounded-3xl bg-white border-2 border-gray-100 shadow-md hover:shadow-xl transition-all">
                                    <h3 className="text-xl font-black text-gray-900 mb-3">{faq.q}</h3>
                                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
