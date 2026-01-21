'use client';

import React from 'react';
import { Moon, Heart, Brain, ChevronRight } from 'lucide-react';
import Image from 'next/image';

const HowItWorks = () => {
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
      description: 'Đeo thiết bị hoặc đặt điện thoại cạnh giường, ứng dụng tự động theo dõi',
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
      <div className="max-w-7xl mx-auto px-32 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Cách hoạt động
          </h2>
          <p className="text-xl text-blue-100 drop-shadow-md">
            Đơn giản, thông minh và hiệu quả
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((item, index) => (
            <div key={index} className="relative group">
              <div className="bg-white bg-opacity-95 backdrop-blur-sm p-8 rounded-2xl border border-white border-opacity-20 h-full hover:shadow-xl transition-all duration-300">
                {/* Step number */}
                <div className="text-5xl font-bold text-black-100 mb-4">{item.step}</div>
                
                {/* Icon */}
                {/* <div className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div> */}

                {/* Image */}
                <div className="mb-6">
                  <Image
                    src={`/images/how-it-work-${index + 1}.jpg`}
                    alt={item.title}
                    width={400}
                    height={300}
                    className="rounded-xl w-full h-auto"
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>

              {/* Arrow connector */}
              {index < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ChevronRight className="w-8 h-8 text-blue-600" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional visual element */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 via-cyan-50 to-teal-50 rounded-3xl p-12 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Và còn nhiều tính năng khác đang chờ bạn khám phá!
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Từ phân tích chi tiết giấc ngủ đến trợ lý AI thông minh, SleepWell đồng hành cùng bạn mỗi đêm
          </p>
          <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition">
            Khám phá ngay
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
