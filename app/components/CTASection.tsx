'use client';

import React from 'react';
import { Check, Shield, RefreshCw, Target } from 'lucide-react';

const CTASection = () => {
  const features = [
    'Theo dõi giấc ngủ không giới hạn',
    'Phân tích AI chi tiết và cá nhân hóa',
    'Tất cả tính năng premium',
    'Báo thức thông minh theo chu kỳ REM',
    'Cảnh báo sức khỏe 24/7',
    'Trợ lý AI lên kế hoạch',
    'Game huấn luyện não bộ',
    'Tư vấn sức khỏe tinh thần',
    'Hỗ trợ 24/7',
    'Cập nhật tính năng mới miễn phí'
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Sẵn sàng cải thiện giấc ngủ?
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Tham gia cùng hàng nghìn người dùng đã cải thiện chất lượng cuộc sống của họ
          </p>
        </div>

        {/* Pricing Card */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl mb-12 max-w-2xl mx-auto">
          {/* Popular badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <span>⭐</span>
            <span>Phổ biến nhất</span>
          </div>

          {/* Price */}
          <div className="mb-8">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-5xl md:text-6xl font-bold text-gray-900">299.000đ</span>
              <span className="text-gray-600 text-lg">/tháng</span>
            </div>
            <p className="text-gray-600">Hoặc 2.990.000đ/năm (tiết kiệm 20%)</p>
          </div>

          {/* Features list */}
          <div className="space-y-4 mb-8">
            {features.map((feature, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all hover:scale-105">
            Bắt đầu dùng thử miễn phí 7 ngày
          </button>
          
          <p className="text-sm text-gray-500 mt-4 text-center">
            Không cần thẻ tín dụng • Hủy bất cứ lúc nào
          </p>

          {/* Money back guarantee */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-center gap-3 text-gray-700">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="font-semibold">Đảm bảo hoàn tiền 30 ngày</span>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="grid md:grid-cols-3 gap-6 text-white/90">
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Bảo mật tuyệt đối</p>
              <p className="text-sm text-white/80">Dữ liệu được mã hóa end-to-end</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <RefreshCw className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Hoàn tiền 100%</p>
              <p className="text-sm text-white/80">Nếu không hài lòng trong 30 ngày</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Kết quả rõ ràng</p>
              <p className="text-sm text-white/80">Cải thiện giấc ngủ sau 2 tuần</p>
            </div>
          </div>
        </div>

        {/* FAQ quick links */}
        <div className="mt-12 text-center text-white">
          <p className="mb-4">Còn thắc mắc?</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#faq" className="text-white/90 hover:text-white underline">
              Xem câu hỏi thường gặp
            </a>
            <span className="text-white/50">•</span>
            <a href="#contact" className="text-white/90 hover:text-white underline">
              Liên hệ tư vấn
            </a>
            <span className="text-white/50">•</span>
            <a href="#demo" className="text-white/90 hover:text-white underline">
              Đặt lịch demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
