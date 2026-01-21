'use client';

import React from 'react';
import { XCircle, ArrowRight, ShoppingCart } from 'lucide-react';


const CancelPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100">

      <div className="pt-32 pb-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          {/* Cancel Icon */}
          <div className="mb-8">
            <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-12 h-12 text-white" />
            </div>
          </div>

          {/* Cancel Message */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Thanh toán đã bị hủy
          </h1>

          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Đơn hàng của bạn chưa được xử lý. Bạn có thể thử lại hoặc tiếp tục mua sắm.
          </p>

          {/* Information */}
          <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Lý do có thể:</h2>
            <div className="space-y-3 text-left">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-700">Bạn đã đóng cửa sổ thanh toán</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-700">Thanh toán không thành công do thông tin thẻ</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-gray-700">Mất kết nối mạng trong quá trình thanh toán</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/"
              className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors inline-flex items-center gap-2"
            >
              Về trang chủ
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/product"
              className="border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-colors inline-flex items-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Tiếp tục mua sắm
            </a>
          </div>

          {/* Help */}
          <div className="mt-12 p-6 bg-gray-50 rounded-xl">
            <p className="text-gray-600 mb-2">Cần hỗ trợ?</p>
            <p className="text-gray-800 font-medium">
              Liên hệ với chúng tôi qua email: support@sleepwell.vn
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default CancelPage;
