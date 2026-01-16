'use client';

import React, { useState, useEffect } from 'react';
import { Moon, ShoppingCart } from 'lucide-react';

const Navigation = () => {
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight; // Hero banner height (100vh)
      setIsScrolledPastHero(window.scrollY > heroHeight);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 backdrop-blur-lg z-50 transition-all duration-300 ${isScrolledPastHero ? 'bg-white/90 border-b border-gray-100' : 'bg-transparent border-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Moon className={`w-8 h-8 transition-colors duration-300 ${isScrolledPastHero ? 'text-indigo-600' : 'text-white'}`} />
            <span className={`text-xl font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-900' : 'text-white'}`}>SleepWell</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="/product" className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
              Đặt mua
            </a>
            <a href="#features" className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
              Tính năng
            </a>
            <a href="#reviews" className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
              Review
            </a>
            <a href="#blog" className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
              Blog
            </a>
            <a href="/about" className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
              Giới thiệu
            </a>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button className={`p-2 transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
              <ShoppingCart className="w-6 h-6" />
            </button>
            <button className="bg-white text-gray-900 px-6 py-2.5 rounded-full font-semibold border border-gray-300 hover:bg-gray-50 transition">
              Mua ngay
            </button>
          </div>
          {/* Mobile menu button */}
          <button className={`md:hidden p-2 transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600' : 'text-white'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
