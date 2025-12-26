'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react';
import { useAuth } from '@/lib/hooks/useAuth';
import { useCart } from '@/lib/store/cart';
import { SearchBar } from './SearchBar';

export function Header() {
    const { user } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { getTotalItems } = useCart();
    const [mounted, setMounted] = useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
            ? 'bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-100/50'
            : 'bg-white/95 backdrop-blur-sm border-b border-gray-100'
            }`}>
            <div className="container mx-auto flex h-20 items-center justify-between px-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    {/* Logo Image */}
                    <div className="relative w-10 h-10 shrink-0">
                        <img
                            src="/images/Logo.png"
                            alt="Gramathu Glow Logo"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    {/* Brand Name */}
                    <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full opacity-0 group-hover:opacity-20 blur transition-opacity" />
                        <span className="relative text-2xl font-extrabold bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent">
                            Gramathu Glow
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold">
                    <Link
                        href="/products"
                        className="relative text-gray-700 hover:text-green-700 transition-colors group"
                    >
                        Shop
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-700 group-hover:w-full transition-all duration-300" />
                    </Link>
                    <Link
                        href="/categories"
                        className="relative text-gray-700 hover:text-green-700 transition-colors group"
                    >
                        Categories
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-700 group-hover:w-full transition-all duration-300" />
                    </Link>
                    <Link
                        href="/about"
                        className="relative text-gray-700 hover:text-green-700 transition-colors group"
                    >
                        Our Story
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-700 group-hover:w-full transition-all duration-300" />
                    </Link>
                    <Link
                        href="/contact"
                        className="relative text-gray-700 hover:text-green-700 transition-colors group"
                    >
                        Contact
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-700 group-hover:w-full transition-all duration-300" />
                    </Link>
                </nav>

                {/* Icons */}
                <div className="flex items-center space-x-4">
                    <SearchBar />

                    <Link
                        href="/cart"
                        className="relative p-3 hover:bg-green-50 rounded-full transition-all duration-300 group"
                    >
                        <ShoppingCart className="h-5 w-5 text-gray-700 group-hover:text-green-700 transition-colors" />
                        {mounted && getTotalItems() > 0 && (
                            <span className="absolute -top-1 -right-1 h-5 w-5 bg-gradient-to-r from-green-600 to-emerald-600 text-xs font-extrabold text-white flex items-center justify-center rounded-full shadow-lg animate-pulse">
                                {getTotalItems()}
                            </span>
                        )}
                    </Link>

                    <Link
                        href={user ? "/profile" : "/login"}
                        className="p-3 hover:bg-green-50 rounded-full transition-all duration-300 group"
                    >
                        <User className="h-5 w-5 text-gray-700 group-hover:text-green-700 transition-colors" />
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-3 hover:bg-green-50 rounded-full transition-all duration-300"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? (
                            <X className="h-6 w-6 text-gray-700" />
                        ) : (
                            <Menu className="h-6 w-6 text-gray-700" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="md:hidden border-t bg-white/95 backdrop-blur-md px-4 py-6 space-y-4 shadow-lg">
                    <Link
                        href="/products"
                        className="block text-base font-semibold text-gray-700 hover:text-green-700 transition-colors py-2"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Shop
                    </Link>
                    <Link
                        href="/categories"
                        className="block text-base font-semibold text-gray-700 hover:text-green-700 transition-colors py-2"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Categories
                    </Link>
                    <Link
                        href="/about"
                        className="block text-base font-semibold text-gray-700 hover:text-green-700 transition-colors py-2"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Our Story
                    </Link>
                    <Link
                        href="/contact"
                        className="block text-base font-semibold text-gray-700 hover:text-green-700 transition-colors py-2"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        Contact
                    </Link>
                </div>
            )}
        </header>
    );
}
