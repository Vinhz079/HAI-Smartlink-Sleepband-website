'use client';

import React from 'react';
import { Heart, Wind, Moon, Activity, Move, Volume2, Eye, Target, Zap, Brain } from 'lucide-react';
import Image from 'next/image';

const TechnologySection = () => {
  const sensors = [
    {
      icon: <Activity className="w-6 h-6" />,
      name: 'EEG',
      description: 'Điện não đồ',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: <Eye className="w-6 h-6" />,
      name: 'EOG',
      description: 'Chuyển động mắt',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      name: 'Nhịp tim',
      description: 'Heart Rate',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: <Moon className="w-6 h-6" />,
      name: 'SpO2',
      description: 'Nồng độ oxy',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: <Move className="w-6 h-6" />,
      name: 'IMU',
      description: 'Chuyển động đầu',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Wind className="w-6 h-6" />,
      name: 'Nhịp thở',
      description: 'Breathing Rate',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: <Volume2 className="w-6 h-6" />,
      name: 'Tiếng ngáy',
      description: 'Snore Detection',
      color: 'from-orange-500 to-yellow-500'
    }
  ];

  return (
    <section id="technology" className="py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-32">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Công nghệ Nano với độ chính xác cao theo
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              thời gian thực.
            </span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Cảm biến thông minh và AI tiên tiến được tích hợp vào thiết bị nhỏ gọn, tiện lợi
          </p>
        </div>

        {/* Sensors Badge */}
        <div className="text-center mb-12">
          <div className="inline-block bg-white rounded-2xl shadow-lg px-8 py-4 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900">
              CÔNG NGHỆ CÁM BIẾN 7 TRONG 1
            </h3>
          </div>
        </div>

        {/* Sensors Grid */}
        <div className="flex flex-wrap items-center justify-center gap-8 mb-16">
          {sensors.map((sensor, index) => (
            <div
              key={index}
              className="group flex flex-col items-center gap-3 cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${sensor.color} p-[2px] group-hover:scale-110 transition-transform duration-300`}>
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                  <div className="text-gray-600">
                    {sensor.icon}
                  </div>
                </div>
              </div>
              <div className="text-center">
                <p className="font-semibold text-gray-900">{sensor.name}</p>
                <p className="text-xs text-gray-500">{sensor.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Device Image */}
        <div className="relative mb-16">
          {/* Background wave effects */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="absolute w-[600px] h-[600px] opacity-30">
              {/* Left wave */}
              <svg className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/4 w-64 h-64" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                {[...Array(30)].map((_, i) => (
                  <line
                    key={i}
                    x1="0"
                    y1={Number((100 + Math.sin(i * 0.5) * 30).toFixed(3))}
                    x2="200"
                    y2={Number((100 + Math.sin(i * 0.5) * 30).toFixed(3))}
                    stroke="url(#waveGradient1)"
                    strokeWidth="2"
                    opacity={0.3 - i * 0.01}
                  />
                ))}
              </svg>

              {/* Right wave */}
              <svg className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 w-64 h-64" viewBox="0 0 200 200">
                <defs>
                  <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                {[...Array(30)].map((_, i) => (
                  <line
                    key={i}
                    x1="0"
                    y1={Number((100 + Math.sin(i * 0.5 + Math.PI) * 30).toFixed(3))}
                    x2="200"
                    y2={Number((100 + Math.sin(i * 0.5 + Math.PI) * 30).toFixed(3))}
                    stroke="url(#waveGradient2)"
                    strokeWidth="2"
                    opacity={0.3 - i * 0.01}
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Device container */}
          <div className="relative z-10 flex justify-center">
            <div className="relative max-w-2xl">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 blur-3xl opacity-20 rounded-full"></div>
              
              {/* Device image */}
              <div className="relative">
                <Image
                  src="/images/Technology-section.png"
                  alt="SleepWell Smart Headband"
                  width={600}
                  height={400}
                  className="w-full h-auto relative z-10"
                  priority
                />
                {/* If you want to use a different image, replace with: */}
                {/* <Image 
                  src="/images/device-headband.png" 
                  alt="SleepWell Smart Headband"
                  width={600}
                  height={400}
                  className="w-full h-auto relative z-10"
                  priority
                /> */}
              </div>

              {/* Pulse animations around device */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%]">
                <div className="absolute inset-0 rounded-full border-2 border-cyan-400/30 animate-ping"></div>
                <div className="absolute inset-0 rounded-full border-2 border-blue-400/30 animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Architecture Badge */}
        <div className="text-center">
          <div className="inline-block bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl shadow-2xl px-8 py-4">
            <h3 className="text-xl md:text-2xl font-bold">
              KIẾN TRÚC AI THÔNG MINH
            </h3>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Độ chính xác cao',
              description: 'Công nghệ cảm biến nano y tế đạt độ chính xác 99.5%',
              gradient: 'from-cyan-500 to-blue-500',
              icon: <Target className="w-6 h-6 text-white" />
            },
            {
              title: 'Theo dõi thời gian thực',
              description: 'Giám sát liên tục 24/7 với xử lý dữ liệu tức thời',
              gradient: 'from-blue-500 to-indigo-500',
              icon: <Activity className="w-6 h-6 text-white" />
            },
            {
              title: 'AI cá nhân hóa',
              description: 'Học hỏi từ dữ liệu của bạn để đưa ra gợi ý tối ưu',
              gradient: 'from-indigo-500 to-purple-500',
              icon: <Brain className="w-6 h-6 text-white" />
            }
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4 group-hover:scale-110 transition-transform flex items-center justify-center`}>
                {feature.icon}
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Technical Specs */}
        <div className="mt-16 bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-200">
          {/* <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Thông số kỹ thuật
          </h3> */}
          <h2 className="text-4xl font-bold text-cyan-400 mb-8 flex justify-center">
        Thông số kỹ thuật
      </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Thời lượng pin', value: '7-10 ngày', icon: '🔋' },
              { label: 'Thời gian sạc', value: '2 giờ', icon: '⚡' },
              { label: 'Trọng lượng', value: '45g', icon: '⚖️' },
              { label: 'Chống nước', value: 'IPX5', icon: '💧' }
            ].map((spec, index) => (
              <div key={index} className="text-center p-4 bg-white rounded-xl border border-gray-100">
                <div className="text-3xl mb-2">{spec.icon}</div>
                <div className="text-sm text-gray-600 mb-1">{spec.label}</div>
                <div className="text-lg font-bold text-gray-900">{spec.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;
