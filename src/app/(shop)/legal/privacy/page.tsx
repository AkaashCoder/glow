import React from 'react';

export default function PrivacyPage() {
    return (
        <div className="bg-white min-h-screen py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <h1 className="text-4xl font-black text-gray-900 mb-8 font-display">Privacy Policy</h1>

                <div className="prose prose-lg max-w-none text-gray-600 space-y-8 italic">
                    <p>At Gramathu Glow, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website.</p>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-gray-800 not-italic">1. Information We Collect</h2>
                        <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
                        <ul className="list-disc pl-6">
                            <li>Identity Data (Name, Username)</li>
                            <li>Contact Data (Email, Phone, Shipping Address)</li>
                            <li>Financial Data (Payment details processed by Razorpay)</li>
                            <li>Transaction Data (Details about payments and products purchased)</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-gray-800 not-italic">2. How We Use Your Data</h2>
                        <p>We will only use your personal data for the following purposes:</p>
                        <ul className="list-disc pl-6">
                            <li>To register you as a new customer</li>
                            <li>To process and deliver your order</li>
                            <li>To manage our relationship with you</li>
                            <li>To enable you to partake in a prize draw or competition</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-gray-800 not-italic">3. Security</h2>
                        <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way. We limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-2xl font-bold text-gray-800 not-italic">4. Contact Us</h2>
                        <p>If you have any questions about this privacy policy or our privacy practices, please contact us at: support@gramathuglow.com</p>
                    </section>
                </div>
            </div>
        </div>
    );
}
