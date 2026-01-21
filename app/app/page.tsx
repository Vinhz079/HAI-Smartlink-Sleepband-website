'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const AppSliderPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: 'Tải và cài đặt',
      description: 'Tải ứng dụng và thiết lập hồ sơ cá nhân của bạn trong vài phút',
      stepNumber: '01',
      backgroundImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIKin_FasYw0wCQPDU_fTaEstO7Fi7yfZbJmcTYBXTHomcXGb-9J5rHYpusmYeY1GnN5UBM-LBDgbq5PWMnrLPoDyYIu5akKEv-nTJO_0Ky50EbKUFtQ9L1QV3NRIuFNgKW_ZF-7xZCLKpIJ4jtuIcQcYKW05WvdpAhZxGoNNCWud20E5RFqm2nzAiXAUxxdu_KPmdQ0LHd6rhS0Z5MXcBh6QTSLDnJOktcaXVoBCSHYSBqyqoKLq2YZXDzm9nR8qdWRYc9L422V8q',
      phoneContent: (
        <div className="flex flex-col items-center mt-6 w-full">
          <div className="w-20 h-20 rounded-full bg-white shadow-md flex items-center justify-center mb-6 relative">
            <span className="material-symbols-outlined text-gray-300 text-4xl">person</span>
            <div className="absolute bottom-0 right-0 w-7 h-7 bg-[#6366f1] rounded-full border-2 border-white flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-xs">add</span>
            </div>
          </div>
          <div className="w-full space-y-3">
            <div className="space-y-1">
              <div className="w-16 h-2.5 bg-gray-400/20 rounded-full ml-1"></div>
              <div className="w-full h-10 bg-white rounded-xl border border-gray-100 shadow-sm flex items-center px-3">
                <div className="w-24 h-1.5 bg-gray-100 rounded-full"></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="w-12 h-2.5 bg-gray-400/20 rounded-full ml-1"></div>
              <div className="w-full h-10 bg-white rounded-xl border border-gray-100 shadow-sm flex items-center px-3">
                <div className="w-20 h-1.5 bg-gray-100 rounded-full"></div>
              </div>
            </div>
            <div className="pt-3">
              <div className="w-full h-10 bg-[#6366f1] rounded-xl shadow-lg shadow-[#6366f1]/20 flex items-center justify-center">
                <div className="w-16 h-1.5 bg-white/40 rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-2 w-full">
            <div className="h-12 bg-white/60 rounded-lg"></div>
            <div className="h-12 bg-white/60 rounded-lg"></div>
            <div className="h-12 bg-white/60 rounded-lg"></div>
          </div>
        </div>
      ),
      phoneBg: 'bg-gradient-to-br from-[#e0e7ff] via-[#f5f3ff] to-[#faf5ff]',
      glowColor: 'rgba(99, 102, 241, 0.2)',
    },
    {
      id: 2,
      title: 'Theo dõi giấc ngủ',
      description: 'Đeo thiết bị hoặc đặt điện thoại cạnh giường, ứng dụng tự động theo dõi',
      stepNumber: '02',
      backgroundImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIKin_FasYw0wCQPDU_fTaEstO7Fi7yfZbJmcTYBXTHomcXGb-9J5rHYpusmYeY1GnN5UBM-LBDgbq5PWMnrLPoDyYIu5akKEv-nTJO_0Ky50EbKUFtQ9L1QV3NRIuFNgKW_ZF-7xZCLKpIJ4jtuIcQcYKW05WvdpAhZxGoNNCWud20E5RFqm2nzAiXAUxxdu_KPmdQ0LHd6rhS0Z5MXcBh6QTSLDnJOktcaXVoBCSHYSBqyqoKLq2YZXDzm9nR8qdWRYc9L422V8q',
      phoneContent: (
        <div className="mt-12 flex flex-col items-center w-full px-6">
          <div className="w-20 h-20 bg-indigo-500/20 rounded-full flex items-center justify-center mb-6 border border-indigo-400/30">
            <span className="material-symbols-outlined text-indigo-200 text-5xl opacity-90">dark_mode</span>
          </div>
          <div className="text-center mb-8">
            <div className="text-indigo-200/60 text-xs font-medium tracking-widest uppercase mb-1">Thời gian ngủ</div>
            <div className="text-white text-4xl font-display font-bold">7h 45m</div>
          </div>
          <div className="w-full space-y-3 wave-container py-3">
            <div className="h-10 w-full flex items-end justify-between space-x-1">
              <div className="w-full bg-indigo-400/20 h-3 rounded-full"></div>
              <div className="w-full bg-indigo-400/40 h-6 rounded-full"></div>
              <div className="w-full bg-indigo-400/60 h-10 rounded-full"></div>
              <div className="w-full bg-indigo-400/80 h-8 rounded-full"></div>
              <div className="w-full bg-indigo-400/40 h-5 rounded-full"></div>
              <div className="w-full bg-indigo-400/60 h-7 rounded-full"></div>
              <div className="w-full bg-indigo-400/30 h-4 rounded-full"></div>
            </div>
            <div className="flex justify-between text-[9px] text-indigo-300/50 uppercase font-bold tracking-tighter">
              <span>Deep</span>
              <span>Rem</span>
              <span>Light</span>
              <span>Awake</span>
            </div>
          </div>
          <button className="mt-10 w-full py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-medium backdrop-blur-sm">
            Xem chi tiết
          </button>
        </div>
      ),
      phoneBg: 'bg-gradient-to-b from-[#1e1b4b] via-[#1e1b4b] to-[#4c1d95]',
      glowColor: 'rgba(99, 102, 241, 0.25)',
      innerShadow: 'inset 0 0 40px rgba(0,0,0,0.4)',
    },
    {
      id: 3,
      title: 'Nhận thông tin',
      description: 'Xem phân tích chi tiết và nhận gợi ý cá nhân hóa từ AI',
      stepNumber: '03',
      backgroundImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIKin_FasYw0wCQPDU_fTaEstO7Fi7yfZbJmcTYBXTHomcXGb-9J5rHYpusmYeY1GnN5UBM-LBDgbq5PWMnrLPoDyYIu5akKEv-nTJO_0Ky50EbKUFtQ9L1QV3NRIuFNgKW_ZF-7xZCLKpIJ4jtuIcQcYKW05WvdpAhZxGoNNCWud20E5RFqm2nzAiXAUxxdu_KPmdQ0LHd6rhS0Z5MXcBh6QTSLDnJOktcaXVoBCSHYSBqyqoKLq2YZXDzm9nR8qdWRYc9L422V8q',
      phoneContent: (
        <>
          <div className="pt-4 px-5 flex justify-between items-center opacity-60">
            <span className="text-[10px] font-bold text-white">9:41</span>
            <div className="flex space-x-0.5">
              <div className="w-3 h-1.5 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="p-4 flex-1 flex flex-col space-y-4">
            <div className="glass-morphism rounded-2xl p-4 border-white/20">
              <div className="flex items-center space-x-1.5 mb-2">
                <span className="material-symbols-outlined text-white text-lg fill-icon">auto_awesome</span>
                <span className="text-[10px] font-bold text-white uppercase tracking-wider">Gợi ý từ AI</span>
              </div>
              <p className="text-xs text-white/90 leading-relaxed">
                Mức độ tập trung của bạn tăng 20% khi nghe nhạc không lời vào buổi sáng.
              </p>
            </div>
            <div className="flex-1 glass-morphism rounded-2xl p-4 border-white/20 flex flex-col">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h3 className="text-white font-bold text-base">Phân tích</h3>
                  <p className="text-[9px] text-white/60">Xu hướng hàng tuần</p>
                </div>
                <div className="text-right">
                  <span className="text-white font-bold text-lg">84%</span>
                </div>
              </div>
              <div className="flex-1 flex items-end justify-between px-1.5 gap-1.5">
                <div className="chart-bar w-full h-[40%]"></div>
                <div className="chart-bar w-full h-[65%] bg-white/60"></div>
                <div className="chart-bar w-full h-[55%]"></div>
                <div className="chart-bar w-full h-[85%] bg-white/80"></div>
                <div className="chart-bar w-full h-[60%]"></div>
                <div className="chart-bar w-full h-[75%] bg-white/70"></div>
                <div className="chart-bar w-full h-[95%] bg-white"></div>
              </div>
              <div className="flex justify-between px-1 mt-2">
                <span className="text-[7px] text-white/50 uppercase">T2</span>
                <span className="text-[7px] text-white/50 uppercase">T3</span>
                <span className="text-[7px] text-white/50 uppercase">T4</span>
                <span className="text-[7px] text-white/50 uppercase">T5</span>
                <span className="text-[7px] text-white/50 uppercase">T6</span>
                <span className="text-[7px] text-white/50 uppercase">T7</span>
                <span className="text-[7px] text-white font-bold uppercase">CN</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="glass-morphism rounded-xl p-3 border-white/10 flex flex-col items-center">
                <span className="material-symbols-outlined text-white/70 text-base mb-0.5">bolt</span>
                <span className="text-white font-bold text-sm">1200</span>
                <span className="text-[7px] text-white/50">Năng lượng</span>
              </div>
              <div className="glass-morphism rounded-xl p-3 border-white/10 flex flex-col items-center">
                <span className="material-symbols-outlined text-white/70 text-base mb-0.5">bedtime</span>
                <span className="text-white font-bold text-sm">7h 20m</span>
                <span className="text-[7px] text-white/50">Giấc ngủ</span>
              </div>
            </div>
          </div>
          <div className="h-16 glass-morphism border-t border-white/10 flex items-center justify-around px-3">
            <span className="material-symbols-outlined text-white/40 text-lg">home</span>
            <span className="material-symbols-outlined text-white/40 text-lg">assessment</span>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center -mt-5 shadow-lg">
              <span className="material-symbols-outlined text-teal-600 text-sm fill-icon">add</span>
            </div>
            <span className="material-symbols-outlined text-white text-lg fill-icon">insights</span>
            <span className="material-symbols-outlined text-white/40 text-lg">person</span>
          </div>
        </>
      ),
      phoneBg: 'bg-gradient-to-br from-[#115e59] via-[#2dd4bf] to-[#0d9488]',
      glowColor: 'rgba(45, 212, 191, 0.25)',
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    // Load Google Fonts
    const fonts = [
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@400;600;700&display=swap',
      'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200',
    ];

    const links = fonts.map((href) => {
      const link = document.createElement('link');
      link.href = href;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
      return link;
    });

    return () => {
      links.forEach((link) => {
        if (document.head.contains(link)) {
          document.head.removeChild(link);
        }
      });
    };
  }, []);

  const currentSlideData = slides[currentSlide];

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans antialiased overflow-hidden">
      <Navigation />
      <style jsx global>{`
        * {
          font-family: 'Inter', sans-serif;
        }
        .font-display {
          font-family: 'Outfit', sans-serif;
        }
        .glass-morphism {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .phone-inner-shadow {
          box-shadow: ${currentSlideData.innerShadow || 'inset 0 0 20px rgba(0,0,0,0.05)'};
        }
        .phone-glow {
          box-shadow: 0 0 60px ${currentSlideData.glowColor};
        }
        .sleep-glow {
          box-shadow: 0 0 60px rgba(99, 102, 241, 0.25);
        }
        .wave-container {
          mask-image: linear-gradient(to right, transparent, black, transparent);
        }
        .chart-bar {
          background: rgba(255, 255, 255, 0.4);
          border-radius: 4px 4px 0 0;
          transition: all 0.5s;
        }
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .fill-icon {
          font-variation-settings: 'FILL' 1;
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }
        .scroll-indicator {
          animation: bounce 2s infinite;
        }
      `}</style>

      {/* Hero Video Section */}
      <section className="relative h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/images/app/Hero-banner-app.mp4" type="video/mp4" />
        </video>

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Text Content */}
        <div className="relative z-10 text-center px-6 mb-32 max-w-4xl mx-auto">
          <div className="space-y-6">
            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-tight drop-shadow-2xl">
              Trải nghiệm ứng dụng
              <span className="block mt-2 bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
                trên mọi thiết bị
              </span>
            </h1>
            <p className="text-white/60 text-lg md:text-xl lg:text-2xl font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
              Hiện ứng dụng đã có trên mọi thiết bị của bạn
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
          <span className="material-symbols-outlined text-white text-4xl scroll-indicator drop-shadow-lg">
            keyboard_arrow_down
          </span>
        </div>
      </section>

      {/* Download Section - White Background */}
      <section className="relative w-full h-screen bg-white flex items-center justify-center px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Tải ứng dụng ngay
            </h2>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
              Tải ứng dụng và bắt đầu trải nghiệm ngay hôm nay trên mọi thiết bị
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
            {/* App Store */}
            <a
              href="#"
              className="group flex items-center gap-4 bg-black text-white px-8 py-4 rounded-2xl hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="w-12 h-12 flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl">phone_iphone</span>
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-400 mb-0.5">Tải trên</div>
                <div className="text-lg font-bold">App Store</div>
              </div>
            </a>

            {/* Google Play Store (CH Play) */}
            <a
              href="#"
              className="group flex items-center gap-4 bg-black text-white px-8 py-4 rounded-2xl hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="w-12 h-12 flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl">phone_android</span>
              </div>
              <div className="text-left">
                <div className="text-xs text-gray-400 mb-0.5">Tải trên</div>
                <div className="text-lg font-bold">CH Play</div>
              </div>
            </a>

            {/* Desktop/Computer Link */}
            <a
              href="#"
              className="group flex items-center gap-4 bg-black text-white px-8 py-4 rounded-2xl hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="w-12 h-12 flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl">computer</span>
              </div>
              <div className="text-left">
                <div className="text-xs text-white/80 mb-0.5">Tải cho</div>
                <div className="text-lg font-bold">Máy tính</div>
              </div>
            </a>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm md:text-base">
              Ứng dụng miễn phí • Không cần đăng ký • Hoạt động trên mọi thiết bị
            </p>
          </div>
        </div>
      </section>

      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 transition-opacity duration-700 ease-in-out">
          <Image
            src={currentSlideData.backgroundImage}
            alt={currentSlideData.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40 dark:bg-black/60"></div>
        </div>

        {/* Introduction Section */}
        <div className="relative z-10 container mx-auto px-6 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="max-w-xxl">
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 drop-shadow-lg transition-all duration-700 ease-in-out">
              {currentSlideData.title}
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-12 max-w-lg leading-relaxed transition-all duration-700 ease-in-out">
              {currentSlideData.description}
            </p>
            <div className="flex items-center space-x-8 text-white">
              <span className={`text-2xl font-display font-semibold tracking-widest transition-all duration-700 ease-in-out ${currentSlide === 1 ? 'border-b-2 border-white/30 pb-1' : ''
                } ${currentSlide === 2 ? 'text-3xl font-bold tracking-tighter' : ''}`}>
                {currentSlideData.stepNumber}
              </span>
              <div className="flex space-x-4">
                <button
                  onClick={prevSlide}
                  className="w-14 h-14 rounded-full glass-morphism flex items-center justify-center hover:bg-white/20 transition-all duration-300"
                  aria-label="Previous slide"
                >
                  <span className="material-symbols-outlined text-3xl">
                    {currentSlide === 0 ? 'west' : 'chevron_left'}
                  </span>
                </button>
                <button
                  onClick={nextSlide}
                  className="w-14 h-14 rounded-full glass-morphism flex items-center justify-center hover:bg-white/20 transition-all duration-300"
                  aria-label="Next slide"
                >
                  <span className="material-symbols-outlined text-3xl">
                    {currentSlide === 0 ? 'east' : 'chevron_right'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Phone Mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className={`relative w-[240px] h-[480px] p-2 glass-morphism rounded-[2.5rem] phone-glow border-2 transition-all duration-700 ease-in-out ${currentSlide === 1 ? 'border-white/20' : 'border-white/40'
              }`}>
              <div className={`w-full h-full rounded-[2rem] overflow-hidden ${currentSlideData.phoneBg} relative flex flex-col p-5 phone-inner-shadow`}>
                {currentSlideData.phoneContent}
                {currentSlide === 0 && (
                  <div className="absolute top-1 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full"></div>
                )}
                {currentSlide === 1 && (
                  <>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-black/40 rounded-b-xl"></div>
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-white/20 rounded-full"></div>
                  </>
                )}
                {currentSlide === 2 && (
                  <>
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-white/20 rounded-full"></div>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black/10 rounded-b-xl flex justify-center items-start pt-0.5 backdrop-blur-md">
                      <div className="w-8 h-0.5 bg-black/20 rounded-full"></div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/40 hover:bg-white/60'
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <Footer />
    
    </div>
  );
}

export default AppSliderPage;
