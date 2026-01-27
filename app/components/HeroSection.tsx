'use client';

import React, { useEffect, useRef } from 'react';
import { ChevronRight, Star } from 'lucide-react';
import Image from 'next/image';

const HeroSection = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger animations on mount
    const timer1 = setTimeout(() => {
      titleRef.current?.classList.add('animate-fade-in-up');
    }, 100);
    
    const timer2 = setTimeout(() => {
      descriptionRef.current?.classList.add('animate-fade-in-up');
    }, 300);
    
    const timer3 = setTimeout(() => {
      buttonRef.current?.classList.add('animate-fade-in-up');
    }, 500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Hero Banner Image - Full Screen */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Hero-banner.jpg"
          alt="Hero Banner"
          fill
          className="object-cover animate-fade-in"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl px-4 sm:px-6 md:px-8 lg:px-6 w-full">
        <div className="text-left">
          <h1 
            ref={titleRef}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight opacity-0"
            style={{ animationDelay: '0.1s' }}
          >
            Ngủ ngon hơn,
            <br />
            <span className="text-white">
              Sống khỏe hơn
            </span>
          </h1>

          <p 
            ref={descriptionRef}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-8 sm:mb-10 md:mb-12 max-w-4xl leading-relaxed opacity-0"
            style={{ animationDelay: '0.3s' }}
          >
            Cải thiện chất lượng giấc ngủ của bạn với thiết bị AI - HAI smartlink.
          </p>
          <a href="#features">
            <div ref={buttonRef} className="flex justify-start opacity-0" style={{ animationDelay: '0.5s' }}>
              <button className="bg-white text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-gray-100 transition-all flex items-center gap-2 group hover:scale-105 shadow-lg hover:shadow-xl">
                Khám phá ngay
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </a>

        </div>
      </div>

    </section>
  );
};

export default HeroSection;
