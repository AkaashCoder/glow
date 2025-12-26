import React from 'react';
import Link from 'next/link';
import { LoginForm } from '@/components/auth/LoginForm';
import { Sparkles } from 'lucide-react';

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-white flex items-center justify-center py-16 md:py-20">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-green-50 to-white -z-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.08)_0%,transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(52,211,153,0.08)_0%,transparent_50%)]" />
            </div>

            <div className="container mx-auto px-6 md:px-8 lg:px-12 xl:px-16">
                <div className="max-w-md mx-auto">
                    <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-2xl border-2 border-gray-100 space-y-8">
                        {/* Header */}
                        <div className="text-center space-y-4">
                            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-green-100/50 border border-green-200/50 mb-4">
                                <Sparkles className="w-4 h-4 text-green-600" />
                                <span>Welcome Back</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black text-gray-900">
                                Sign In
                            </h2>
                            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                Continue your natural beauty journey
                            </p>
                        </div>

                        {/* Login Form */}
                        <LoginForm />

                        {/* Sign up link */}
                        <div className="text-center pt-4">
                            <p className="text-gray-600">
                                Don't have an account?{' '}
                                <Link
                                    href="/signup"
                                    className="font-bold text-green-700 hover:text-green-800 transition-colors"
                                >
                                    Sign up now
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
