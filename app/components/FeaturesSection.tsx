'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Moon, Heart, Brain, Bell, Trophy, Sparkles, TestTube, Pill, Gamepad2, MessageCircleHeart, Play } from 'lucide-react';

const FeaturesSection = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const featuresListRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (headerRef.current) {
      headerRef.current.classList.add('animate-on-scroll', 'fade-up');
      observer.observe(headerRef.current);
    }
    if (featuresListRef.current) {
      featuresListRef.current.classList.add('animate-on-scroll', 'fade-left');
      observer.observe(featuresListRef.current);
    }
    if (mockupRef.current) {
      mockupRef.current.classList.add('animate-on-scroll', 'fade-right');
      observer.observe(mockupRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const features = [
    {
      icon: <Moon className="w-6 h-6" />,
      title: "Vào giấc nhanh",
      description: "Nghe nhạc 412Hz, Postcad và nhiều tính năng khác giúp bạn dễ dàng chìm vào giấc ngủ",
      mockup: (
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 shadow-lg">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Nhạc thư giãn</h3>
              <div className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm font-medium">412Hz</div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl">
                <div className="w-12 h-12 bg-indigo-200 rounded-lg flex items-center justify-center">
                  <Moon className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">Sóng Delta</p>
                  <p className="text-sm text-gray-500">15 phút</p>
                </div>
                <Play className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl opacity-70">
                <div className="w-12 h-12 bg-purple-200 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">Postcad Meditation</p>
                  <p className="text-sm text-gray-500">10 phút</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Tăng cường ngủ sâu",
      description: "Phân tích chu kỳ REM và tự động tắt nhạc khi vào giấc ngủ sâu",
      mockup: (
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 shadow-lg">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Chu kỳ giấc ngủ</h3>
            <div className="space-y-6">
              <div className="relative h-32 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 rounded-xl p-4">
                <div className="absolute inset-0 flex items-end justify-around px-4">
                  <div className="w-8 h-12 bg-blue-400 rounded-t-lg opacity-50"></div>
                  <div className="w-8 h-20 bg-indigo-500 rounded-t-lg"></div>
                  <div className="w-8 h-24 bg-purple-600 rounded-t-lg"></div>
                  <div className="w-8 h-16 bg-indigo-500 rounded-t-lg"></div>
                  <div className="w-8 h-10 bg-blue-400 rounded-t-lg opacity-50"></div>
                </div>
                <div className="relative z-10 text-xs text-gray-600">REM Sleep Cycle</div>
              </div>
              <div className="flex items-center justify-between bg-purple-50 p-4 rounded-xl">
                <span className="text-sm font-medium text-gray-700">Tự động tắt nhạc</span>
                <div className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                  Đã bật
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Thức dậy tỉnh táo",
      description: "Báo thức đúng chu kỳ REM để giảm mệt mỏi khi thức dậy",
      mockup: (
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 shadow-lg">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Báo thức thông minh</h3>
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-orange-600 mb-2">06:45</div>
              <p className="text-sm text-gray-500">Chu kỳ REM tối ưu</p>
            </div>
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Thời gian đặt</span>
                <span className="text-sm font-semibold text-gray-800">07:00</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Điều chỉnh tự động</span>
                <span className="text-sm font-semibold text-orange-600">-15 phút</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mt-4">
                <Brain className="w-4 h-4" />
                <span>Đảm bảo thức dậy tỉnh táo nhất</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: "Báo động bất thường",
      description: "Cảnh báo người thân khi phát hiện bất thường về nhịp tim, hơi thở, SpO2",
      mockup: (
        <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-3xl p-8 shadow-lg">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Giám sát sức khỏe</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-200 rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Nhịp tim</p>
                    <p className="text-sm text-gray-500">62 bpm</p>
                  </div>
                </div>
                <span className="text-green-600 font-semibold">Bình thường</span>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-gray-700">Người liên hệ khẩn cấp</span>
                  <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">Đã kích hoạt</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Bell className="w-4 h-4" />
                  <span>Mẹ, Ba - Sẽ được thông báo nếu có bất thường</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Chấm điểm giấc ngủ",
      description: "Nhật ký và chấm điểm giấc ngủ theo tuần, tháng, năm",
      mockup: (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-lg">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Điểm giấc ngủ</h3>
            <div className="text-center mb-6">
              <div className="text-6xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                85
              </div>
              <p className="text-sm text-gray-500">Điểm trung bình tuần này</p>
            </div>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((day, i) => (
                <div key={day} className="text-center">
                  <div className={`w-full h-12 rounded-lg mb-1 ${
                    i < 5 ? 'bg-green-400' : i === 5 ? 'bg-green-300' : 'bg-gray-200'
                  }`}></div>
                  <span className="text-xs text-gray-500">{day}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Mục tiêu: 90 điểm</span>
              <span className="text-green-600 font-semibold">+5 điểm</span>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Trợ lý AI",
      description: "Ghi mục tiêu công việc, AI giúp lên kế hoạch để bạn yên tâm ngủ",
      mockup: (
        <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-3xl p-8 shadow-lg">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Kế hoạch ngày mai</h3>
            <div className="space-y-3 mb-4">
              <div className="flex items-start gap-3 p-3 bg-violet-50 rounded-lg">
                <div className="w-5 h-5 bg-violet-200 rounded mt-0.5"></div>
                <div>
                  <p className="font-medium text-gray-800 text-sm">Họp team lúc 9h</p>
                  <p className="text-xs text-gray-500">Chuẩn bị: slide báo cáo</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-violet-50 rounded-lg">
                <div className="w-5 h-5 bg-violet-200 rounded mt-0.5"></div>
                <div>
                  <p className="font-medium text-gray-800 text-sm">Hoàn thành báo cáo Q1</p>
                  <p className="text-xs text-gray-500">Thời gian: 2-3 tiếng</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-violet-100 to-purple-100 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-semibold text-purple-900">Gợi ý của AI</span>
              </div>
              <p className="text-xs text-purple-700">Dành 30 phút sáng mai để chuẩn bị slide trước họp</p>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <TestTube className="w-6 h-6" />,
      title: "Bài test giấc ngủ",
      description: "Đánh giá tổng quan chất lượng giấc ngủ của bạn",
      mockup: (
        <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-3xl p-8 shadow-lg">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Bài test giấc ngủ</h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-xl">
                <p className="text-sm font-medium text-gray-800 mb-3">Bạn thường mất bao lâu để ngủ?</p>
                <div className="space-y-2">
                  {['Dưới 10 phút', '10-30 phút', '30-60 phút', 'Trên 1 giờ'].map((option, i) => (
                    <div key={i} className={`p-3 rounded-lg cursor-pointer ${
                      i === 1 ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-200'
                    }`}>
                      <span className="text-sm">{option}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Câu hỏi 3/10</span>
                <div className="flex gap-1">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className={`w-6 h-1 rounded ${i < 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Pill className="w-6 h-6" />,
      title: "Nhắc uống thuốc",
      description: "Nhắc nhở và theo dõi việc uống thuốc đều đặn",
      mockup: (
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-3xl p-8 shadow-lg">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Lịch uống thuốc</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-teal-50 rounded-xl border-2 border-teal-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-200 rounded-full flex items-center justify-center">
                    <Pill className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Melatonin 5mg</p>
                    <p className="text-sm text-gray-500">Trước khi ngủ 30 phút</p>
                  </div>
                </div>
                <div className="bg-teal-600 text-white w-6 h-6 rounded-full flex items-center justify-center">
                  ✓
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <Pill className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Vitamin D</p>
                    <p className="text-sm text-gray-500">8:00 AM</p>
                  </div>
                </div>
                <div className="border-2 border-gray-300 w-6 h-6 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Gamepad2 className="w-6 h-6" />,
      title: "Game huấn luyện não",
      description: "Các trò chơi giúp cải thiện trí nhớ và khả năng tập trung",
      mockup: (
        <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl p-8 shadow-lg">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Huấn luyện não bộ</h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { name: 'Trí nhớ', icon: '🧠', color: 'from-pink-400 to-rose-400' },
                { name: 'Tập trung', icon: '🎯', color: 'from-purple-400 to-pink-400' },
                { name: 'Tư duy', icon: '🧩', color: 'from-blue-400 to-cyan-400' },
                { name: 'Phản xạ', icon: '⚡', color: 'from-orange-400 to-yellow-400' }
              ].map((game, i) => (
                <div key={i} className={`bg-gradient-to-br ${game.color} rounded-xl p-4 text-center text-white`}>
                  <div className="text-3xl mb-2">{game.icon}</div>
                  <p className="text-sm font-semibold">{game.name}</p>
                </div>
              ))}
            </div>
            <div className="bg-rose-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Streak hiện tại</span>
                <span className="text-lg font-bold text-rose-600">7 ngày 🔥</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <MessageCircleHeart className="w-6 h-6" />,
      title: "Tư vấn sức khỏe tinh thần",
      description: "Trợ lý AI hỗ trợ sức khỏe tinh thần và giảm stress",
      mockup: (
        <div className="bg-gradient-to-br from-fuchsia-50 to-pink-50 rounded-3xl p-8 shadow-lg">
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Trò chuyện với trợ lý</h3>
            <div className="space-y-3">
              <div className="flex justify-end">
                <div className="bg-fuchsia-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]">
                  <p className="text-sm">Hôm nay mình thấy stress quá</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%]">
                  <p className="text-sm">Mình hiểu cảm giác của bạn. Bạn có muốn thử bài thở thư giãn 5 phút không? Nó có thể giúp bạn cảm thấy tốt hơn.</p>
                </div>
              </div>
              <div className="flex justify-center">
                <button className="bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                  Bắt đầu ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="features" ref={sectionRef} className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-32">
        <div ref={headerRef} className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Tính năng vượt trội
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 px-4">
            Mọi thứ bạn cần cho một giấc ngủ hoàn hảo
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-start">
          {/* Feature List */}
          <div ref={featuresListRef} className="space-y-2 sm:space-y-3 lg:sticky lg:top-24">
            {features.map((feature, index) => (
              <button
                key={index}
                onClick={() => setActiveFeature(index)}
                className={`w-full text-left p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl transition-all duration-300 transform hover:scale-[1.02] ${
                  activeFeature === index
                    ? 'bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 shadow-lg scale-[1.02]'
                    : 'bg-white border border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl transition-all duration-300 flex-shrink-0 ${
                    activeFeature === index
                      ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white scale-110'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    <div className="w-5 h-5 sm:w-6 sm:h-6">{feature.icon}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-base sm:text-lg font-semibold mb-1 sm:mb-2 transition-colors ${
                      activeFeature === index ? 'text-gray-900' : 'text-gray-700'
                    }`}>
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Feature Mockup */}
          <div ref={mockupRef} className="lg:sticky lg:top-24 mt-6 lg:mt-0">
            <div className="transition-all duration-500 transform hover:scale-[1.02]">
              <div className="scale-90 sm:scale-95 md:scale-100">
                {features[activeFeature].mockup}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
