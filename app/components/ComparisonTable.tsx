'use client';

import { useState } from 'react';

interface Feature {
  name: string;
  frenz: boolean;
  clock: boolean;
  device: boolean;
}

export default function ComparisonTable() {
  const [hoveredCell, setHoveredCell] = useState<string | null>(null);

  const features: Feature[] = [
    {
      name: "Giám sát tín hiệu bằng tần",
      frenz: true,
      clock: false,
      device: true
    },
    {
      name: "Theo dõi chuyển động của mắt và khuôn mặt",
      frenz: true,
      clock: false,
      device: false
    },
    {
      name: "Tự động phát hiện giai đoạn giấc ngủ",
      frenz: true,
      clock: true,
      device: true
    },
    {
      name: "Kích thích ngủ nhanh",
      frenz: true,
      clock: false,
      device: false
    },
    {
      name: "Tăng cường giấc ngủ sâu",
      frenz: true,
      clock: false,
      device: false
    },
    {
      name: "Báo thức thông minh",
      frenz: true,
      clock: false,
      device: false
    },
    {
      name: "Dữ liệu cá nhân hóa",
      frenz: true,
      clock: true,
      device: true
    }
  ];

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 px-32 py-16">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-40">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-200 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-purple-200 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-sans text-slate-900 mb-4 leading-tight">
            HAI Smartlink Là Thiết Bị Tối Ưu <br className="hidden md:block" />
            Hỗ Trợ Giấc Ngủ Tại Nhà
          </h2>
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-6" />
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
          {/* Table Header */}
          <div className="grid grid-cols-4 bg-gradient-to-r from-slate-800 to-slate-900 text-white">
            <div className="p-6 border-r border-slate-700"></div>
            <div className="p-6 text-center border-r border-slate-700">
              <div className="font-bold text-lg">Vòng đeo HAI Smartlink</div>
            </div>
            <div className="p-6 text-center border-r border-slate-700">
              <div className="font-bold text-lg">Đồng hồ/nhẫn thông minh</div>
            </div>
            <div className="p-6 text-center">
              <div className="font-bold text-lg">Thiết bị theo dõi sóng não khác</div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-slate-200">
            {features.map((feature, rowIndex) => (
              <div
                key={rowIndex}
                className="grid grid-cols-4 hover:bg-slate-50 transition-colors duration-200"
              >
                {/* Feature Name */}
                <div className="p-6 font-medium text-slate-900 border-r border-slate-200 flex items-center">
                  {feature.name}
                </div>

                {/* Frenz Column */}
                <div
                  className="p-6 border-r border-slate-200 flex items-center justify-center relative group cursor-pointer"
                  onMouseEnter={() => setHoveredCell(`${rowIndex}-0`)}
                  onMouseLeave={() => setHoveredCell(null)}
                >
                  {feature.frenz && (
                    <div className="relative">
                      <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
                      <svg
                        className="w-8 h-8 text-green-500 transform group-hover:scale-110 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Clock Column */}
                <div
                  className="p-6 border-r border-slate-200 flex items-center justify-center relative group cursor-pointer"
                  onMouseEnter={() => setHoveredCell(`${rowIndex}-1`)}
                  onMouseLeave={() => setHoveredCell(null)}
                >
                  {feature.clock && (
                    <div className="relative">
                      <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
                      <svg
                        className="w-8 h-8 text-green-500 transform group-hover:scale-110 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Device Column */}
                <div
                  className="p-6 flex items-center justify-center relative group cursor-pointer"
                  onMouseEnter={() => setHoveredCell(`${rowIndex}-2`)}
                  onMouseLeave={() => setHoveredCell(null)}
                >
                  {feature.device && (
                    <div className="relative">
                      <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
                      <svg
                        className="w-8 h-8 text-green-500 transform group-hover:scale-110 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-8 text-center">
          <p className="text-slate-600 text-sm">
            * So sánh dựa trên các tính năng tiêu chuẩn của từng loại thiết bị
          </p>
        </div>
      </div>
    </section>
  );
}
