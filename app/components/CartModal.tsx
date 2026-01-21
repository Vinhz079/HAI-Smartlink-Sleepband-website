'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '../contexts/CartContext';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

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

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
  const { state, updateQuantity, removeItem, addItem } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [currency, setCurrency] = useState<string>(''); // Empty initially, will be set from API defaultCurrency
  const [pricing, setPricing] = useState<PriceApiResponse | null>(null);
  const [pricingError, setPricingError] = useState<string>('');

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const controller = new AbortController();
    
    // Debounce API calls to reduce unnecessary requests when user changes quantity rapidly
    // 200ms delay is fast enough for good UX but prevents excessive API calls
    const timeoutId = setTimeout(() => {
      const load = async () => {
        try {
          setPricingError('');
          // Don't clear pricing immediately - keep showing old price while loading
          if (!isOpen) return;
          if (!mounted) return;
          if (totalQuantity <= 0) {
            setPricing(null);
            return;
          }

          const params = new URLSearchParams();
          // Use default currency from API if currency not set yet, otherwise use selected currency
          params.set('currency', currency || 'usd'); // Fallback to 'usd' if currency still empty
          params.set('quantity', String(totalQuantity));

          const res = await fetch(`/api/price?${params.toString()}`, {
            method: 'GET',
            signal: controller.signal,
            // Use cache if available (browser will cache based on Cache-Control headers)
            cache: 'default',
          });
          const data = (await res.json()) as PriceApiResponse | { error?: string };
          if (!res.ok) {
            setPricingError((data as any)?.error || 'Không lấy được giá theo currency.');
            return;
          }

          const parsed = data as PriceApiResponse;
          setPricing(parsed);

          // Set currency to defaultCurrency if not set yet (first load)
          if (!currency && parsed.defaultCurrency) {
            setCurrency(parsed.defaultCurrency);
            return; // Will trigger re-fetch with correct currency
          }

          // If current currency isn't available, auto-fallback to defaultCurrency or first available
          if (
            Array.isArray(parsed.availableCurrencies) &&
            parsed.availableCurrencies.length > 0 &&
            currency &&
            !parsed.availableCurrencies.includes(currency.toUpperCase())
          ) {
            setCurrency(parsed.defaultCurrency || parsed.availableCurrencies[0]);
          }
        } catch (e: any) {
          if (e?.name === 'AbortError') return;
          console.error('Failed to load price:', e);
          setPricingError('Không lấy được giá theo currency.');
        }
      };

      load();
    }, 200); // Debounce 200ms for all changes to reduce API calls

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [currency, isOpen, mounted, totalQuantity]);

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity >= 1) {
      updateQuantity(id, newQuantity);
    }
  };

  const handleCheckout = async () => {
    setIsProcessing(true);
    try {
      const selectedCurrency = currency || pricing?.defaultCurrency || 'USD';
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: state.items,
          currency: selectedCurrency, // Send selected currency to backend
        }),
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Có lỗi xảy ra khi thanh toán. Vui lòng thử lại.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Get first item or use default product for display
  const displayItem = state.items.length > 0 
    ? state.items[0] 
    : {
        id: 'demo-product',
        name: 'HAI Smartlink - Thiết bị theo dõi giấc ngủ',
        price: 2990000,
        quantity: 0,
        image: '/images/cart/Product-app.jpg'
      };

  if (!isOpen || !mounted) return null;

  const modalContent = (
    <div className="fixed inset-0 z-[100] overflow-hidden" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}>
      {/* Blurred Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />

      {/* Modal - Slides in from right */}
      <div 
        className="absolute right-0 top-0 h-full w-full max-w-xl bg-white shadow-2xl transform translate-x-0 transition-transform duration-300 ease-out"
        style={{ position: 'absolute', top: 0, right: 0, height: '100vh', width: '100%', maxWidth: '36rem' }}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 flex-shrink-0">
            <h2 className="text-lg font-semibold text-gray-900">Giỏ hàng của bạn</h2>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto min-h-0">
            <div className="px-5 py-4">
              <div className="space-y-3">
                  {/* Product Image and Info - Side by side */}
                  <div className="flex gap-4">
                    {/* Product Image - Square */}
                    <div className="relative w-64 h-64 flex-shrink-0 rounded-lg overflow-hidden bg-orange-50">
                      <Image
                        src="/images/cart/Product-app.png"
                        alt={displayItem.name}
                        fill
                        className="object-cover"
                        priority
                        sizes="1080px"
                      />
                    </div>

                    {/* Product Info - Price, Name, Quantity */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                       {/* Product Name */}
                      <div>
                        <h3 className="text-base font-semibold text-gray-900">
                          {displayItem.name}
                        </h3>
                      </div>
                      {/* Description - Shorter */}
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Bao gồm thiết bị + gói thành viên 6 tháng. Bảo hành 45 ngày miễn phí. Gói thành viên sẽ tự động gia hạn hàng năm trừ khi bạn hủy ít nhất 24 giờ trước khi kỳ thành viên kết thúc.
                  </p>
                      {/* Price - Dynamic from API based on selected currency */}
                      <div className="text-2xl font-bold text-gray-900">
                        {pricing?.formatted || (
                          totalQuantity > 0 
                            ? 'Đang tải giá...' 
                            : '—'
                        )}
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-2 py-1.5">
                          <button
                            onClick={() => {
                              if (state.items.length > 0) {
                                handleQuantityChange(displayItem.id, displayItem.quantity - 1);
                              }
                            }}
                            disabled={state.items.length === 0}
                            className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4 text-gray-700" />
                          </button>
                          <span className="w-10 text-center font-medium text-gray-900 text-base">
                            {displayItem.quantity}
                          </span>
                          <button
                            onClick={() => {
                              if (state.items.length > 0) {
                                handleQuantityChange(displayItem.id, displayItem.quantity + 1);
                              } else {
                                // Add product to cart if cart is empty
                                addItem({
                                  id: displayItem.id,
                                  name: displayItem.name,
                                  price: displayItem.price,
                                  image: displayItem.image,
                                  quantity: 1
                                });
                              }
                            }}
                            className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 rounded transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4 text-gray-700" />
                          </button>
                        </div>
                        {state.items.length > 0 && (
                          <button
                            onClick={() => removeItem(displayItem.id)}
                            className="p-2 hover:bg-gray-100 rounded transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-5 h-5 text-gray-600" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  

                  {/* HSA/FSA Eligible Section - Compact */}
                  {/* <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                    <div className="flex items-start gap-2.5">
                      <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-xs">HSA/FSA</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-medium text-gray-900 mb-0.5">
                          Đủ điều kiện HSA/FSA
                        </p>
                        <p className="text-xs text-gray-600 leading-snug">
                          Nhận lại tối đa 30% với HSA/FSA của bạn. Sau khi thanh toán, hãy làm khảo sát trên trang xác nhận đơn hàng để xác định đủ điều kiện.
                        </p>
                      </div>
                    </div>
                  </div> */}

                  {/* GOVX ID Discount Section - Compact */}
                  {/* <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <div className="flex items-start gap-2.5">
                      <div className="flex-shrink-0 w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                        <span className="text-gray-700 font-bold text-xs">GOVX</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-medium text-gray-900 mb-0.5">
                          ID GOVX
                        </p>
                        <p className="text-xs text-gray-600 leading-snug">
                          Giảm giá có sẵn cho Quân nhân, Nhân viên Cứu hỏa, Nhân viên Y tế và Giáo viên.
                        </p>
                      </div>
                    </div>
                  </div> */}
                </div>
            </div>
          </div>

          {/* Footer - Total and Checkout Button */}
          <div className="border-t border-gray-200 p-4 bg-white flex-shrink-0 space-y-3">
            {/* Currency Selector */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold text-gray-900">Tiền tệ:</span>
              <select
                value={currency || pricing?.defaultCurrency || 'USD'}
                onChange={(e) => setCurrency(e.target.value)}
                className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-sm font-medium text-gray-900"
                aria-label="Chọn tiền tệ"
                disabled={totalQuantity <= 0 || !pricing?.availableCurrencies?.length}
              >
                {pricing?.availableCurrencies?.length
                  ? pricing.availableCurrencies.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))
                  : (
                      // Fallback while loading
                      <option value={currency || 'USD'}>{currency || 'USD'}</option>
                    )}
              </select>
            </div>

            {/* Total Price */}
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-gray-900">Tổng tiền:</span>
              <span className="text-2xl font-bold text-gray-900">
                {pricing?.formattedTotal || (
                  totalQuantity > 0 
                    ? 'Đang tải...' 
                    : '—'
                )}
              </span>
            </div>
            {pricingError ? (
              <div className="text-xs text-red-600">{pricingError}</div>
            ) : pricing ? (
              <div className="text-xs text-gray-600">
                Đơn giá: <span className="font-medium text-gray-800">{pricing.formatted}</span>
              </div>
            ) : totalQuantity > 0 ? (
              <div className="text-xs text-gray-600">Đang cập nhật giá theo tiền tệ…</div>
            ) : null}
            <button
              onClick={handleCheckout}
              disabled={isProcessing || state.items.length === 0}
              className="w-full bg-black text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Đang xử lý...' : 'Checkout'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default CartModal;
