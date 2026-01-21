'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';

type VerificationStatus = 'loading' | 'verified' | 'invalid' | 'error';

interface SessionData {
  valid: boolean;
  payment_status?: string;
  session_id?: string;
  amount_total?: number;
  currency?: string;
  customer_email?: string;
  message?: string;
}

const SuccessPage = () => {
  const [verificationStatus, setVerificationStatus] = useState<VerificationStatus>('loading');
  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    // Lấy session_id từ URL params
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session_id');

    if (!sessionId) {
      setVerificationStatus('invalid');
      setErrorMessage('Thiếu thông tin session_id. Vui lòng quay lại trang thanh toán.');
      return;
    }

    // Verify session với server API (KHÔNG trust client-side session_id)
    const verifySession = async () => {
      try {
        const response = await fetch(`/api/verify-session?session_id=${encodeURIComponent(sessionId)}`);
        const data = await response.json();

        if (response.ok && data.valid === true && data.payment_status === 'paid') {
          // Session hợp lệ và đã thanh toán
          setSessionData(data);
          setVerificationStatus('verified');
        } else if (response.status === 404 || data.valid === false) {
          // Session không tồn tại hoặc chưa thanh toán
          setVerificationStatus('invalid');
          setErrorMessage(
            data.message || 
            'Session không hợp lệ hoặc chưa thanh toán. Vui lòng kiểm tra lại.'
          );
        } else {
          // Lỗi server
          setVerificationStatus('error');
          setErrorMessage(data.message || 'Có lỗi xảy ra khi xác thực thanh toán.');
        }
      } catch (error) {
        console.error('Error verifying session:', error);
        setVerificationStatus('error');
        setErrorMessage('Có lỗi xảy ra khi kết nối với server. Vui lòng thử lại sau.');
      }
    };

    verifySession();
  }, []);

  // Loading state
  if (verificationStatus === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <div className="pt-32 pb-20">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <div className="mb-8">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <Loader2 className="w-12 h-12 text-gray-500 animate-spin" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Đang xác thực thanh toán...
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Vui lòng đợi trong giây lát
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Invalid or error state
  if (verificationStatus === 'invalid' || verificationStatus === 'error') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100">
        <div className="pt-32 pb-20">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <div className="mb-8">
              <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Không thể xác thực thanh toán
            </h1>
            <p className="text-xl text-red-600 mb-8 leading-relaxed">
              {errorMessage}
            </p>
            {sessionData && sessionData.payment_status && (
              <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
                <p className="text-gray-700">
                  <strong>Trạng thái thanh toán:</strong> {sessionData.payment_status}
                </p>
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/"
                className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors inline-flex items-center gap-2"
              >
                Về trang chủ
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Verified and paid - only show success if verified
  if (verificationStatus === 'verified' && sessionData?.valid === true) {
    // Stripe "zero-decimal" currencies (amounts are already in the major unit).
    // For these, you must NOT divide by 100 when formatting.
    // Ref: Stripe docs (currencies like VND, JPY, KRW).
    const ZERO_DECIMAL_CURRENCIES = new Set<string>([
      'bif',
      'clp',
      'djf',
      'gnf',
      'jpy',
      'kmf',
      'krw',
      'mga',
      'pyg',
      'rwf',
      'ugx',
      'vnd',
      'vuv',
      'xaf',
      'xof',
      'xpf',
    ]);

    const formatAmount = (amount: number | undefined, currency: string | undefined) => {
      if (!amount || !currency) return 'N/A';
      const currencyLower = currency.toLowerCase();
      // Zero-decimal currencies don't need division by 100
      const divisor = ZERO_DECIMAL_CURRENCIES.has(currencyLower) ? 1 : 100;
      const locale = currencyLower === 'vnd' ? 'vi-VN' : 'en-US';
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency.toUpperCase(),
      }).format(amount / divisor);
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <div className="pt-32 pb-20">
          <div className="max-w-2xl mx-auto px-6 text-center">
            {/* Success Icon */}
            <div className="mb-8">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
            </div>

            {/* Success Message */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Thanh toán thành công!
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Cảm ơn bạn đã mua HAI Smartlink. Đơn hàng của bạn đã được xử lý thành công
              và chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất để giao hàng.
            </p>

            {/* Order Details */}
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8 text-left">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Thông tin đơn hàng</h2>
              <div className="space-y-3">
                {sessionData.session_id && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Mã đơn hàng:</span>
                    <span className="font-medium">{sessionData.session_id.slice(-8)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Trạng thái:</span>
                  <span className="font-medium text-green-600">Đã thanh toán</span>
                </div>
                {sessionData.amount_total && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tổng tiền:</span>
                    <span className="font-medium">
                      {formatAmount(sessionData.amount_total, sessionData.currency)}
                    </span>
                  </div>
                )}
                {sessionData.customer_email && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium">{sessionData.customer_email}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Phương thức thanh toán:</span>
                  <span className="font-medium">Stripe</span>
                </div>
              </div>
            </div>

            {/* Important Note */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mb-8 text-left">
              <p className="text-sm text-yellow-800">
                <strong>Lưu ý:</strong> Xác nhận đơn hàng và fulfillment sẽ được xử lý tự động 
                thông qua webhook của Stripe. Bạn sẽ nhận được email xác nhận trong thời gian sớm nhất.
              </p>
            </div>

            {/* Next Steps */}
            <div className="bg-blue-50 rounded-2xl p-8 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Các bước tiếp theo:</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm font-medium">1</span>
                  </div>
                  <p className="text-gray-700">Chúng tôi sẽ xác nhận đơn hàng qua email trong vòng 24 giờ</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm font-medium">2</span>
                  </div>
                  <p className="text-gray-700">Sản phẩm sẽ được giao trong 3-5 ngày làm việc</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm font-medium">3</span>
                  </div>
                  <p className="text-gray-700">Hỗ trợ kỹ thuật 24/7 sau khi nhận hàng</p>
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
                className="border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-colors"
              >
                Xem thêm sản phẩm
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Fallback (should not reach here)
  return null;
};

export default SuccessPage;
