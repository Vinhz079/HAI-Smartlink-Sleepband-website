'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import CartModal from './CartModal';
import Link from 'next/link';
import Image from 'next/image';

const Navigation = () => {
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProcessingBuyNow, setIsProcessingBuyNow] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { state } = useCart();

  const handleBuyNow = async () => {
    setIsProcessingBuyNow(true);
    try {
      // Create checkout session with default product (quantity: 1)
      const defaultProduct = {
        id: 'hai-smartlink-device',
        name: 'HAI Smartlink - Thiết bị theo dõi giấc ngủ',
        price: 2990000, // 2.99 million VND
        image: `${process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000'}/images/CTA-section-product.png`,
        quantity: 1
      };

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: [defaultProduct],
        }),
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Buy now error:', error);
      alert('Có lỗi xảy ra khi xử lý thanh toán. Vui lòng thử lại.');
    } finally {
      setIsProcessingBuyNow(false);
    }
  };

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image 
              src="/images/icon-brand.png" 
              alt="HAI Smartlink Logo" 
              width={48} 
              height={48} 
              className="transition-opacity duration-300"
              style={{ width: '48px', height: '48px' }}
            />
            <span className={`text-lg sm:text-xl font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-900' : 'text-white'}`}>HAI smartlink</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
          <a href="/" className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
              Trang chủ
            </a>
            <a href="/product" className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
              Sản phẩm
            </a>
            <Link href="/app" className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
                Ứng dụng
            </Link>
            <a href="/review" className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
              Review
            </a>
            <a href="/blog" className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
              Blog
            </a>
            <a href="/about" className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}>
              Giới thiệu
            </a>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsCartOpen(true);
              }}
              type="button"
              className={`relative p-2 transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}
              aria-label="Open cart"
            >
              <ShoppingCart className="w-6 h-6" />
              {state.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {state.itemCount > 99 ? '99+' : state.itemCount}
                </span>
              )}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={isProcessingBuyNow}
              className="bg-white text-gray-900 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold border border-gray-300 hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              {isProcessingBuyNow ? 'Đang xử lý...' : 'Mua ngay'}
            </button>
          </div>
          {/* Mobile menu - Cart and Menu buttons */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsCartOpen(true);
              }}
              type="button"
              className={`relative p-2 transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}
              aria-label="Open cart"
            >
              <ShoppingCart className="w-6 h-6" />
              {state.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {state.itemCount > 99 ? '99+' : state.itemCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600' : 'text-white'}`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/20 pt-4">
            <div className="flex flex-col gap-4">
              <a 
                href="/" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}
              >
                Trang chủ
              </a>
              <a 
                href="/product" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}
              >
                Sản phẩm
              </a>
              <Link 
                href="/app" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}
              >
                Ứng dụng
              </Link>
              <a 
                href="/review" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}
              >
                Review
              </a>
              <a 
                href="/blog" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}
              >
                Blog
              </a>
              <a 
                href="/about" 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-bold transition-colors duration-300 ${isScrolledPastHero ? 'text-gray-600 hover:text-gray-900' : 'text-white hover:text-white/80'}`}
              >
                Giới thiệu
              </a>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  handleBuyNow();
                }}
                disabled={isProcessingBuyNow}
                className="bg-white text-gray-900 px-6 py-2.5 rounded-full font-semibold border border-gray-300 hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed text-center mt-2"
              >
                {isProcessingBuyNow ? 'Đang xử lý...' : 'Mua ngay'}
              </button>
            </div>
          </div>
        )}
      </div>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </nav>
  );
};

export default Navigation;
