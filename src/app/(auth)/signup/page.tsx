import React from 'react';
import Link from 'next/link';
import { SignupForm } from '@/components/auth/SignupForm';

export default function SignupPage() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-green-800">Create Account</h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Join the Gramathu Glow family today
                    </p>
                </div>

                <SignupForm />

                <div className="text-center text-sm">
                    <span className="text-gray-600">Already have an account? </span>
                    <Link href="/login" className="font-medium text-green-600 hover:text-green-500 transition-colors">
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
}
