interface SpecItem {
  label: string;
  values: string[];
  category?: string;
}

export default function TechnicalSpecs() {
  const specs: SpecItem[] = [
    {
      label: "Kết nối không dây",
      values: ["Bluetooth v5.2"]
    },
    {
      label: "Các kênh điện não đồ",
      values: ["6 kênh, 125Hz, 24 bits/mẫu"]
    },
    {
      label: "Bộ vi xử lý",
      values: ["Qualcomm QCC5141"]
    },
    {
      label: "Cảm biến",
      values: ["EEG", "PPG", "EMG", "EOG", "Gyroscope", "Accelerometer"]
    },
    {
      label: "Loa truyền âm qua xương",
      values: ["80+15% @1000Hz 1V 25°C", "100Hz~19000Hz", "0.8W"]
    },
    {
      label: "Microphone",
      values: ["Micro MEMS đa hướng"]
    },
    {
      label: "LED",
      values: ["RGB"]
    },
    {
      label: "Pin",
      values: ["360mAh Li-ion"]
    },
    {
      label: "Tuổi thọ pin",
      values: ["8 giờ sử dụng liên tục"]
    },
    {
      label: "Thời gian sạc",
      values: ["30 phút để sạc được 80% pin", "60 phút để sạc đầy"]
    },
    {
      label: "Cảm biến trước trán",
      values: ["Mạ vàng"]
    },
    {
      label: "Cảm biến trên tai",
      values: ["Cảm biến khô chứa các hạt nano và bạch kim"]
    },
    {
      label: "Khối lượng",
      values: ["3.17 ounces (90 grams)"]
    },
    {
      label: "Kích thước",
      values: [
        "6.5 inches (166 mm)",
        "6.2 inches (158 mm)",
        "0.68 inches (22mm)",
        "0.83 inches (21 mm)"
      ]
    }
  ];

  // Chia specs thành 2 cột để hiển thị rộng
  const leftColumnSpecs = specs.slice(0, Math.ceil(specs.length / 2));
  const rightColumnSpecs = specs.slice(Math.ceil(specs.length / 2));

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-32 py-8 sm:py-12 md:py-16">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden opacity-40">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-200 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-purple-200 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold font-sans text-slate-900 mb-3 sm:mb-4 leading-tight px-4">
            Thông Số Kỹ Thuật <br className="hidden md:block" />
            HAI Smartlink
          </h2>
          <div className="h-1 w-16 sm:w-20 md:w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-4 sm:mt-6" />
        </div>

        {/* Technical Specs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          {/* Left Column */}
          <div className="bg-white rounded-xl sm:rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
            <div className="divide-y divide-slate-200">
              {leftColumnSpecs.map((spec, index) => (
                <div
                  key={`left-${spec.label.replace(/\s+/g, '-').toLowerCase()}-${index}`}
                  className="hover:bg-slate-50 transition-colors duration-200"
                >
                  <div className="p-4 sm:p-5 md:p-6">
                    <div className="flex flex-col gap-2 sm:gap-3">
                      <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                        {spec.label}
                      </h3>
                      <div className="space-y-1 sm:space-y-2">
                        {spec.values.map((value, valueIndex) => (
                          <div
                            key={valueIndex}
                            className="text-sm sm:text-base text-slate-600 leading-relaxed"
                          >
                            {value}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="bg-white rounded-xl sm:rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
            <div className="divide-y divide-slate-200">
              {rightColumnSpecs.map((spec, index) => (
                <div
                  key={`right-${spec.label.replace(/\s+/g, '-').toLowerCase()}-${index}`}
                  className="hover:bg-slate-50 transition-colors duration-200"
                >
                  <div className="p-4 sm:p-5 md:p-6">
                    <div className="flex flex-col gap-2 sm:gap-3">
                      <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                        {spec.label}
                      </h3>
                      <div className="space-y-1 sm:space-y-2">
                        {spec.values.map((value, valueIndex) => (
                          <div
                            key={valueIndex}
                            className="text-sm sm:text-base text-slate-600 leading-relaxed"
                          >
                            {value}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-6 sm:mt-8 text-center px-4">
          <p className="text-slate-600 text-xs sm:text-sm">
            * Thông số kỹ thuật có thể thay đổi theo phiên bản phần mềm
          </p>
        </div>
      </div>
    </section>
  );
}
