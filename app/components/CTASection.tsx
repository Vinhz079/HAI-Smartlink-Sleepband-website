'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Check, Shield, RefreshCw, Target, Minus, Plus } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '../contexts/CartContext';

type PriceApiResponse = {
  priceId: string;
  currency: string;
  quantity: number;
  amount: number;
  totalAmount: number;
  formatted: string;
  formattedTotal: string;
  availableCurrencies: string[];
  defaultCurrency: string;
};

const CTASection = () => {
  const [quantity, setQuantity] = useState(1);
  const [pricing, setPricing] = useState<PriceApiResponse | null>(null);
  const [pricingError, setPricingError] = useState<string>('');
  const { addItem } = useCart();
  const headerRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Animate trust badges individually
            if (entry.target === badgesRef.current) {
              const badgeCards = entry.target.querySelectorAll('.flex');
              badgeCards.forEach((badge, index) => {
                setTimeout(() => {
                  (badge as HTMLElement).style.opacity = '1';
                  (badge as HTMLElement).style.transform = 'translateY(0)';
                }, index * 150);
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
    if (productRef.current) {
      productRef.current.classList.add('animate-on-scroll', 'scale');
      observer.observe(productRef.current);
    }
    if (badgesRef.current) {
      observer.observe(badgesRef.current);
    }
    if (faqRef.current) {
      faqRef.current.classList.add('animate-on-scroll', 'fade-up');
      observer.observe(faqRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const product = {
    id: 'hai-smartlink-device',
    name: 'HAI Smartlink - Thiết bị theo dõi giấc ngủ',
    price: 2990000, // Fallback price
    image: `${process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000'}/images/CTA-section-product.png`
  };

  useEffect(() => {
    const controller = new AbortController();
    
    // Debounce API calls to reduce unnecessary requests when user changes quantity rapidly
    const timeoutId = setTimeout(() => {
      const load = async () => {
        try {
          setPricingError('');
          if (quantity <= 0) {
            setPricing(null);
            return;
          }

          const params = new URLSearchParams();
          params.set('currency', 'vnd'); // Default to VND for Vietnamese market
          params.set('quantity', String(quantity));

          const res = await fetch(`/api/price?${params.toString()}`, {
            method: 'GET',
            signal: controller.signal,
            cache: 'default',
          });
          const data = (await res.json()) as PriceApiResponse | { error?: string };
          if (!res.ok) {
            setPricingError((data as any)?.error || 'Không lấy được giá.');
            return;
          }

          const parsed = data as PriceApiResponse;
          setPricing(parsed);
        } catch (e: any) {
          if (e?.name === 'AbortError') return;
          console.error('Failed to load price:', e);
          setPricingError('Không lấy được giá.');
        }
      };

      load();
    }, 200); // Debounce 200ms

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [quantity]);

  const handleAddToCart = () => {
    addItem({
      ...product,
      quantity
    });
    // Reset quantity to 1 after adding
    setQuantity(1);
  };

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
    <section id="pricing" className="py-20 relative overflow-hidden bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('/images/CTA-section-background.jpg')"}}>
      {/* Background overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-32 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 drop-shadow-lg">
            Sẵn sàng cải thiện giấc ngủ?
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/95 max-w-3xl mx-auto drop-shadow-md px-4">
            Tham gia cùng hàng nghìn người dùng đã cải thiện chất lượng cuộc sống của họ
          </p>
        </div>

        {/* Product Introduction Section */}
        <div ref={productRef} className="bg-black/20 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 max-w-5xl mx-auto shadow-2xl border border-white/10">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
            {/* Product Image */}
            <div className="order-2 md:order-1">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r rounded-3xl blur-lg opacity-30"></div>
                <img
                  src="/images/CTA-section-product.png"
                  alt="HAI Smartlink - Giải pháp theo dõi giấc ngủ thông minh"
                  className="relative w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>

            {/* Product Description */}
            <div className="order-1 md:order-2 text-white">
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
                HAI Smartlink - Thiết bị theo dõi giấc ngủ
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-white/90 mb-4 sm:mb-6">
                Thiết bị đeo tiên tiến tích hợp công nghệ EMG/sEMG để theo dõi và phân tích giấc ngủ chi tiết, giúp bạn hiểu rõ hơn về chất lượng giấc ngủ của mình.
              </p>

              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/90">Theo dõi EMG/sEMG 24/7 chính xác</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/90">Phân tích AI cá nhân hóa</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/90">Pin sử dụng lên đến 7 ngày</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/90">Kháng nước IP68</span>
                </div>
              </div>

              <div className="space-y-4">
                {/* Price Display */}
                <div className="text-white">
                  <p className="text-xl sm:text-2xl font-bold">
                    {pricing ? (
                      quantity > 1 ? pricing.formattedTotal : pricing.formatted
                    ) : (
                      quantity > 0 
                        ? 'Đang tải giá...' 
                        : '—'
                    )}
                  </p>
                  {pricing && quantity > 1 && (
                    <p className="text-sm opacity-75">
                      ({pricing.formatted} × {quantity})
                    </p>
                  )}
                  {pricingError && (
                    <p className="text-sm text-red-300">{pricingError}</p>
                  )}
                  {!pricingError && pricing && (
                    <p className="text-sm opacity-90">Giá đã bao gồm thuế</p>
                  )}
                </div>

                {/* Quantity Selector */}
                <div className="flex items-center gap-4">
                  <span className="text-white font-medium">Số lượng:</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-5 h-5 text-white" />
                    </button>
                    <span className="w-12 text-center text-white font-semibold text-lg">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleAddToCart}
                    className="bg-white text-black py-3 px-8 rounded-xl font-semibold hover:bg-gray-100 transition-all hover:scale-105 whitespace-nowrap">
                    Thêm vào giỏ hàng
                  </button>
                  <Link href="/review">
                    <button className="border-2 border-white/30 text-white py-3 px-8 rounded-xl font-semibold hover:bg-white/10 transition-all whitespace-nowrap">
                      Xem video
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div ref={badgesRef} className="mt-8 sm:mt-12 md:mt-16 grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 text-white">
          <div 
            className="flex items-center gap-3 sm:gap-4 bg-white/15 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.6s ease-out, transform 0.6s ease-out' }}
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
              <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            </div>
            <div>
              <p className="font-bold text-white text-base sm:text-lg mb-1">Bảo mật tuyệt đối</p>
              <p className="text-xs sm:text-sm text-white/90">Dữ liệu được mã hóa end-to-end</p>
            </div>
          </div>

          <div 
            className="flex items-center gap-3 sm:gap-4 bg-white/15 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.6s ease-out, transform 0.6s ease-out' }}
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
              <RefreshCw className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            </div>
            <div>
              <p className="font-bold text-white text-base sm:text-lg mb-1">Hoàn tiền 100%</p>
              <p className="text-xs sm:text-sm text-white/90">Nếu không hài lòng trong 30 ngày</p>
            </div>
          </div>

          <div 
            className="flex items-center gap-3 sm:gap-4 bg-white/15 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.6s ease-out, transform 0.6s ease-out' }}
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
              <Target className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            </div>
            <div>
              <p className="font-bold text-white text-base sm:text-lg mb-1">Kết quả rõ ràng</p>
              <p className="text-xs sm:text-sm text-white/90">Cải thiện giấc ngủ sau 2 tuần</p>
            </div>
          </div>
        </div>

        {/* FAQ quick links */}
        <div ref={faqRef} className="mt-12 sm:mt-16 md:mt-20 text-center">
          <p className="text-lg sm:text-xl text-white font-semibold mb-4 sm:mb-6 drop-shadow-md px-4">Bạn có những câu hỏi khác ?</p>
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6 px-4">
            <a href="/product/#faq" className="bg-white/20 backdrop-blur-sm text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium hover:bg-white/30 transition-all duration-300 border border-white/30 hover:border-white/50 text-sm sm:text-base w-full sm:w-auto text-center">
              Xem câu hỏi thường gặp
            </a>
            <a href="mailto:hello@sleepwell.vn" className="bg-white/20 backdrop-blur-sm text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium hover:bg-white/30 transition-all duration-300 border border-white/30 hover:border-white/50 text-sm sm:text-base w-full sm:w-auto text-center">
              Liên hệ tư vấn
            </a>
            <a href="/app" className="bg-white/20 backdrop-blur-sm text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium hover:bg-white/30 transition-all duration-300 border border-white/30 hover:border-white/50 text-sm sm:text-base w-full sm:w-auto text-center">
              Tải ứng dụng
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
