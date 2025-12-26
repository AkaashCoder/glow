import React from 'react';
import Link from 'next/link';
import { PhoneLoginForm } from '@/components/auth/PhoneLoginForm';

export default function PhoneLoginPage() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-green-800">Phone Login</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Sign in using your mobile number
                    </p>
                </div>

                <PhoneLoginForm />

                <div className="text-center text-sm space-y-2">
                    <Link href="/login" className="block font-medium text-green-600 hover:text-green-500 transition-colors">
                        Back to Email Login
                    </Link>
                    <div className="text-gray-600">
                        Don't have an account? <Link href="/signup" className="text-green-600 hover:underline">Sign up</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
