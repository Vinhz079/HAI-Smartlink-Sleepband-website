'use client';

import React from 'react';
import { ChevronRight, Star } from 'lucide-react';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Hero Banner Image - Full Screen */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Hero-banner.jpg"
          alt="Hero Banner"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl px-6 w-full">
        <div className="text-left">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Ngủ ngon hơn,
            <br />
            <span className="text-white">
              Sống khỏe hơn
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl leading-relaxed">
            Cải thiện chất lượng giấc ngủ của bạn với thiết bị AI - HAI smartlink.
          </p>
          <a href="#features">
            <div className="flex justify-start">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition flex items-center gap-2 group">
                Khám phá ngay
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </button>
            </div>
          </a>

        </div>
      </div>

    </section>
  );
};

export default HeroSection;
