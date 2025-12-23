'use client';

import React, { useState, useMemo } from 'react';
import { ComponentCard } from '@/lib/ComponentCard';
import { allComponents } from '@/lib/components';
import { categories, Category } from '@/lib/types';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredComponents = useMemo(() => {
    return allComponents.filter((component) => {
      const matchesCategory = selectedCategory === 'All' || component.category === selectedCategory;
      const matchesSearch = 
        searchQuery === '' ||
        component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        component.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const componentCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    categories.forEach((cat) => {
      if (cat === 'All') {
        counts[cat] = allComponents.length;
      } else {
        counts[cat] = allComponents.filter((c) => c.category === cat).length;
      }
    });
    return counts;
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-black mb-2">
                Arkham Design System
              </h1>
              <p className="text-gray-600">
                Interactive component gallery with {allComponents.length} components
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-gray-100 text-gray-700 border border-gray-200 rounded-full text-sm font-medium">
                v1.0.0
              </span>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-11 bg-gray-50 border border-gray-200 rounded-lg text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            <svg
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Categories */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-32">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                Categories
              </h2>
              <nav className="space-y-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-left transition-colors ${
                      selectedCategory === category
                        ? 'bg-black text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="font-medium">{category}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-semibold ${
                        selectedCategory === category
                          ? 'bg-gray-800 text-gray-200'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {componentCounts[category] || 0}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Component Grid */}
          <main className="flex-1">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-black mb-2">
                {selectedCategory === 'All' ? 'All Components' : selectedCategory}
              </h2>
              <p className="text-gray-600">
                {filteredComponents.length} component{filteredComponents.length !== 1 ? 's' : ''} found
              </p>
            </div>

            {filteredComponents.length === 0 ? (
              <div className="text-center py-16">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="mt-4 text-lg font-medium text-gray-700">No components found</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {filteredComponents.map((component) => (
                  <ComponentCard key={component.id} component={component} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">
              © 2024 Arkham Design System. Built with Next.js and Tailwind CSS.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-600 hover:text-black transition-colors text-sm"
              >
                Documentation
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-black transition-colors text-sm"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
