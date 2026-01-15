'use client';

import React from 'react';
import { Moon, ShoppingCart } from 'lucide-react';

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 backdrop-blur-lg z-50 border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Moon className="w-8 h-8 text-white" />
            <span className="text-xl font-bold text-white">SleepWell</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#purchase" className="text-white font-bold hover:text-white/80 transition">
              Đặt mua
            </a>
            <a href="#features" className="text-white font-bold hover:text-white/80 transition">
              Tính năng
            </a>
            <a href="#reviews" className="text-white font-bold hover:text-white/80 transition">
              Review
            </a>
            <a href="#blog" className="text-white font-bold hover:text-white/80 transition">
              Blog
            </a>
            <a href="#about" className="text-white font-bold hover:text-white/80 transition">
              Giới thiệu
            </a>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-gray-600 hover:text-gray-900 transition">
              <ShoppingCart className="w-6 h-6 text-white hover:text-white/80 transition" />
            </button>
            <button className="bg-white text-gray-900 px-6 py-2.5 rounded-full font-semibold border border-gray-300 hover:bg-gray-50 transition">
              Mua ngay
            </button>
          </div>
          {/* Mobile menu button */}
          <button className="md:hidden p-2 text-white">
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
