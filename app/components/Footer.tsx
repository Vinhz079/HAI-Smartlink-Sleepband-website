'use client';

import React from 'react';
import { Moon, Mail, Phone, MapPin, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';
import NewsletterForm from './NewsletterForm';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {/* Company info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <Moon className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-400" />
              <span className="text-xl sm:text-2xl font-bold">SleepWell</span>
            </div>
            <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6 leading-relaxed">
              Giải pháp giấc ngủ thông minh cho cuộc sống khỏe mạnh. Với công nghệ AI tiên tiến, chúng tôi giúp bạn ngủ ngon hơn mỗi đêm.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:hello@sleepwell.vn" className="hover:text-white transition">
                  hello@sleepwell.vn
                </a>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+84123456789" className="hover:text-white transition">
                  +84 123 456 789
                </a>
              </div>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
                <span>Tầng 10, Tòa nhà ABC, Quận 1, TP.HCM</span>
              </div>
              <div className="flex items-start gap-3 text-gray-400">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* App download badges */}
            <div className="mt-4 sm:mt-6 flex flex-wrap gap-2 sm:gap-3">
              <a href="#" className="hover:opacity-80 transition">
                <div className="bg-white text-gray-900 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg flex items-center gap-1.5 sm:gap-2">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[9px] sm:text-[10px]">Download on the</div>
                    <div className="text-xs sm:text-sm font-semibold">App Store</div>
                  </div>
                </div>
              </a>
              <a href="#" className="hover:opacity-80 transition">
                <div className="bg-white text-gray-900 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg flex items-center gap-1.5 sm:gap-2">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[9px] sm:text-[10px]">GET IT ON</div>
                    <div className="text-xs sm:text-sm font-semibold">Google Play</div>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-base sm:text-lg">Sản phẩm</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a href="#features" className="text-gray-400 hover:text-white transition">
                  Tính năng
                </a>
              </li>
              <li>
                <a href="/product" className="text-gray-400 hover:text-white transition">
                  Sản phẩm
                </a>
              </li>
              <li>
                <a href="/app" className="text-gray-400 hover:text-white transition">
                  Tải ứng dụng
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-base sm:text-lg">Công ty</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a href="/about" className="text-gray-400 hover:text-white transition">
                  Về chúng tôi
                </a>
              </li>
              <li>
                <a href="/blog" className="text-gray-400 hover:text-white transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="mailto:hello@sleepwell.vn" className="text-gray-400 hover:text-white transition">
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-base sm:text-lg">Hỗ trợ</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a href="/product/#faq" className="text-gray-400 hover:text-white transition">
                  Câu hỏi thường gặp
                </a>
              </li>
              <li>
                <a href="/app" className="text-gray-400 hover:text-white transition">
                  Hướng dẫn sử dụng
                </a>
              </li>
              <li>
                <a href="/privacy-policy" className="text-gray-400 hover:text-white transition">
                  Chính sách bảo mật
                </a>
              </li>
              <li>
                <a href="/terms" className="text-gray-400 hover:text-white transition">
                  Điều khoản dịch vụ
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 pt-8 sm:pt-10 md:pt-12 mb-8 sm:mb-10 md:mb-12">
          <div className="max-w-2xl mx-auto text-center px-4">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
              Nhận tips về giấc ngủ mỗi tuần
            </h3>
            <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6">
              Đăng ký nhận bản tin để cập nhật những tips, nghiên cứu mới nhất về giấc ngủ
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
            <div className="text-gray-400 text-xs sm:text-sm text-center md:text-left">
              <p>
                © {new Date().getFullYear()} HAI Smartlink. Tất cả quyền được bảo lưu.
              </p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-4 sm:gap-6 text-xs sm:text-sm">
              <a href="/privacy-policy" className="text-gray-400 hover:text-white transition">
                Chính sách bảo mật
              </a>
              <a href="/terms" className="text-gray-400 hover:text-white transition">
                Điều khoản dịch vụ
              </a>
              <a href="/cookie-policy" className="text-gray-400 hover:text-white transition">
                Chính sách cookie
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Shield icon component
const Shield = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

export default Footer;
