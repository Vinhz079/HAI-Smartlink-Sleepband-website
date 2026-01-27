'use client';

import React, { useEffect, useRef } from 'react';
import { Moon, Heart, Brain, ChevronRight } from 'lucide-react';
import Image from 'next/image';

const HowItWorks = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Animate step cards individually
            if (entry.target === stepsRef.current) {
              const stepCards = entry.target.querySelectorAll('.group');
              stepCards.forEach((card, index) => {
                setTimeout(() => {
                  (card as HTMLElement).style.opacity = '1';
                  (card as HTMLElement).style.transform = 'translateY(0)';
                }, index * 200);
              });
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (headerRef.current) {
      headerRef.current.classList.add('animate-on-scroll', 'fade-up');
      observer.observe(headerRef.current);
    }
    if (stepsRef.current) {
      stepsRef.current.classList.add('animate-on-scroll', 'fade-up');
      observer.observe(stepsRef.current);
    }
    if (ctaRef.current) {
      ctaRef.current.classList.add('animate-on-scroll', 'scale');
      observer.observe(ctaRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const steps = [
    {
      step: '01',
      title: 'Tải và cài đặt',
      description: 'Tải ứng dụng và thiết lập hồ sơ cá nhân của bạn trong vài phút',
      icon: <Moon className="w-8 h-8" />,
      // Placeholder for image
      imagePlaceholder: (
        <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-6 h-48 flex items-center justify-center">
          <div className="text-center">
            <Moon className="w-16 h-16 text-indigo-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Download & Setup</p>
          </div>
        </div>
      )
    },
    {
      step: '02',
      title: 'Theo dõi giấc ngủ',
      description: 'Đeo thiết bị và ứng dụng tự động theo dõi',
      icon: <Heart className="w-8 h-8" />,
      imagePlaceholder: (
        <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 h-48 flex items-center justify-center">
          <div className="text-center">
            <Heart className="w-16 h-16 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Sleep Tracking</p>
          </div>
        </div>
      )
    },
    {
      step: '03',
      title: 'Nhận thông tin',
      description: 'Xem phân tích chi tiết và nhận gợi ý cá nhân hóa từ AI',
      icon: <Brain className="w-8 h-8" />,
      imagePlaceholder: (
        <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 h-48 flex items-center justify-center">
          <div className="text-center">
            <Brain className="w-16 h-16 text-purple-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">AI Insights</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="how-it-works" className="py-20 relative">
      {/* Background with overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-30"
        style={{
          backgroundImage: 'url("/images/How-it-work-background.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      ></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-32 relative z-10">
        <div ref={headerRef} className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 drop-shadow-lg">
            Cách hoạt động
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-blue-100 drop-shadow-md px-4">
            Đơn giản, thông minh và hiệu quả
          </p>
        </div>

        <div ref={stepsRef} className="grid md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((item, index) => (
            <div 
              key={index} 
              className="relative group"
              style={{ 
                animationDelay: `${index * 0.2}s`,
                opacity: 0,
                transform: 'translateY(30px)'
              }}
            >
              <div className="bg-white bg-opacity-95 backdrop-blur-sm p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl border border-white border-opacity-20 h-full hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                {/* Step number */}
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-black-100 mb-3 sm:mb-4">{item.step}</div>

                {/* Image */}
                <div className="mb-6 overflow-hidden rounded-xl">
                  <Image
                    src={`/images/how-it-work-${index + 1}.jpg`}
                    alt={item.title}
                    width={400}
                    height={300}
                    className="rounded-xl w-full h-auto transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{item.description}</p>
              </div>

              {/* Arrow connector */}
              {index < 2 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10 animate-float">
                  <ChevronRight className="w-6 md:w-8 h-6 md:h-8 text-blue-600" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional visual element */}
        <div ref={ctaRef} className="mt-8 sm:mt-12 md:mt-16 bg-gradient-to-r from-blue-50 via-cyan-50 to-teal-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            Và còn nhiều tính năng khác đang chờ bạn khám phá!
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 max-w-2xl mx-auto px-4">
            Từ phân tích chi tiết giấc ngủ đến trợ lý AI thông minh, SleepWell đồng hành cùng bạn mỗi đêm
          </p>
          <a href="#technology">
          <button className="bg-black text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105 text-sm sm:text-base">
            Khám phá ngay
          </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
