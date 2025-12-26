'use client';

import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function SearchBar() {
    const [query, setQuery] = useState('');
    const [isExpanded, setIsExpanded] = useState(false);
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query)}`);
            setIsExpanded(false);
        }
    };

    return (
        <div className="relative">
            <form onSubmit={handleSearch} className={`flex items-center transition-all duration-300 ${isExpanded ? 'w-64 bg-gray-50 rounded-full px-4' : 'w-10'}`}>
                <button
                    type="button"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors flex items-center justify-center shrink-0"
                >
                    <SearchIcon className="h-5 w-5 text-gray-700" />
                </button>

                {isExpanded && (
                    <>
                        <input
                            autoFocus
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search soaps, oils..."
                            className="bg-transparent border-none focus:ring-0 text-sm w-full py-2 ml-2"
                        />
                        {query && (
                            <button onClick={() => setQuery('')} type="button" className="p-1 hover:bg-gray-200 rounded-full transition-colors">
                                <X className="h-3 w-3 text-gray-400" />
                            </button>
                        )}
                    </>
                )}
            </form>
        </div>
    );
}
