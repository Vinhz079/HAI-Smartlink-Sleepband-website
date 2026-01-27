'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import NewsletterForm from './NewsletterForm';

const FAQSection = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "HAI Smartlink là gì và hoạt động như thế nào?",
      answer: "HAI Smartlink là thiết bị theo dõi giấc ngủ thông minh sử dụng công nghệ EMG (điện cơ đồ) và sEMG (điện cơ đồ bề mặt) để theo dõi và phân tích hoạt động cơ bắp trong quá trình ngủ. Thiết bị đeo trên cổ tay hoặc ngón tay để thu thập dữ liệu chính xác về giấc ngủ, giúp bạn hiểu rõ hơn về chất lượng giấc ngủ và các giai đoạn ngủ khác nhau."
    },
    {
      question: "Công nghệ EMG/sEMG có gì đặc biệt?",
      answer: "EMG/sEMG là công nghệ tiên tiến cho phép theo dõi hoạt động cơ bắp với độ chính xác cao. Khác với các thiết bị thông thường chỉ theo dõi chuyển động, EMG/sEMG có thể phát hiện các tín hiệu điện tử nhỏ từ cơ bắp, giúp phân tích chi tiết hơn về các giai đoạn ngủ REM, NREM, và phát hiện các rối loạn ngủ như ngưng thở hoặc cử động chân không kiểm soát."
    },
    {
      question: "Thiết bị có theo dõi nhịp tim và SpO2 không?",
      answer: "Có, HAI Smartlink tích hợp cảm biến nhịp tim và SpO2 để theo dõi toàn diện sức khỏe trong khi ngủ. Thiết bị sẽ cảnh báo nếu phát hiện nhịp tim bất thường hoặc mức oxy trong máu thấp, giúp bạn và người thân yên tâm hơn."
    },
    {
      question: "Thời lượng pin của thiết bị là bao lâu?",
      answer: "HAI Smartlink có thời lượng pin lên đến 7 ngày với việc sử dụng bình thường. Bạn có thể sạc đầy thiết bị chỉ trong 2 giờ thông qua cổng USB-C. Thiết bị cũng có chế độ tiết kiệm pin thông minh."
    },
    {
      question: "Thiết bị có chống nước không?",
      answer: "Có, HAI Smartlink đạt chuẩn chống nước IP68, có thể chịu được độ sâu 1.5 mét nước trong 30 phút. Bạn có thể đeo thiết bị khi tắm hoặc gặp thời tiết mưa mà không lo hỏng hóc."
    },
    {
      question: "Ứng dụng HAI Smartlink có những tính năng gì?",
      answer: "Ứng dụng cung cấp báo cáo chi tiết về giấc ngủ, theo dõi xu hướng theo thời gian, báo thức thông minh theo chu kỳ REM, nhắc nhở uống thuốc, trò chơi huấn luyện não bộ, tư vấn sức khỏe tinh thần với trợ lý AI, và nhiều tính năng khác giúp cải thiện chất lượng giấc ngủ."
    },
    {
      question: "Thiết bị có phù hợp với trẻ em không?",
      answer: "HAI Smartlink phù hợp với người lớn từ 18 tuổi trở lên. Đối với trẻ em, chúng tôi khuyến nghị tham khảo ý kiến bác sĩ trước khi sử dụng. Thiết bị được thiết kế với giao diện thân thiện và dễ sử dụng cho mọi lứa tuổi."
    },
    {
      question: "Dữ liệu cá nhân có được bảo mật không?",
      answer: "Tuyệt đối! Chúng tôi sử dụng mã hóa end-to-end để bảo vệ dữ liệu cá nhân của bạn. Tất cả thông tin sức khỏe được lưu trữ an toàn trên đám mây với các tiêu chuẩn bảo mật cao nhất. Chúng tôi cam kết không chia sẻ dữ liệu với bên thứ ba mà không có sự đồng ý của bạn."
    },
    {
      question: "Tôi có thể xuất dữ liệu để chia sẻ với bác sĩ không?",
      answer: "Có, bạn có thể xuất báo cáo giấc ngủ chi tiết dưới dạng PDF để chia sẻ với bác sĩ hoặc chuyên gia sức khỏe. Báo cáo bao gồm các chỉ số quan trọng như thời gian ngủ, chất lượng ngủ, và các khuyến nghị cải thiện."
    },
    {
      question: "Chính sách bảo hành và đổi trả như thế nào?",
      answer: "HAI Smartlink có chính sách bảo hành 24 tháng và đổi trả trong 30 ngày nếu sản phẩm có lỗi từ nhà sản xuất. Chúng tôi cũng cung cấp hỗ trợ kỹ thuật 24/7 qua ứng dụng và hotline. Ngoài ra, bạn có thể mua thêm gói bảo hiểm mở rộng để bảo vệ thiết bị tốt hơn."
    },
    {
      question: "Thiết bị có tương thích với điện thoại Android không?",
      answer: "Có, HAI Smartlink tương thích với cả iOS và Android từ phiên bản iOS 12+ và Android 8+. Ứng dụng có sẵn trên App Store và Google Play Store. Thiết bị kết nối qua Bluetooth 5.0 với phạm vi lên đến 10 mét."
    },
    {
      question: "Nếu tôi quên đeo thiết bị thì sao?",
      answer: "Ứng dụng sẽ nhắc nhở bạn đeo thiết bị vào giờ ngủ. Nếu quên đeo, bạn vẫn có thể nhập dữ liệu giấc ngủ thủ công hoặc sử dụng tính năng theo dõi qua điện thoại. Tuy nhiên, để có dữ liệu chính xác nhất, chúng tôi khuyến nghị đeo thiết bị hàng đêm."
    },
    {
      question: "Thiết bị có phát hiện ngưng thở khi ngủ không?",
      answer: "Có, HAI Smartlink sử dụng công nghệ EMG kết hợp với cảm biến chuyển động để phát hiện các dấu hiệu ngưng thở khi ngủ. Nếu phát hiện bất thường, thiết bị sẽ cảnh báo bạn và người liên hệ khẩn cấp đã thiết lập trong ứng dụng."
    },
    {
      question: "Tôi có thể theo dõi giấc ngủ của người thân không?",
      answer: "Có, tính năng chia sẻ tài khoản cho phép bạn theo dõi giấc ngủ của người thân (với sự đồng ý của họ). Điều này đặc biệt hữu ích cho việc chăm sóc người lớn tuổi hoặc trẻ em trong gia đình."
    },
    {
      question: "Chi phí sử dụng ứng dụng như thế nào?",
      answer: "Tất cả tính năng cơ bản của ứng dụng hoàn toàn miễn phí. Các tính năng nâng cao như phân tích AI chuyên sâu, tư vấn sức khỏe tinh thần, và báo cáo chi tiết có thể yêu cầu đăng ký gói premium với chi phí hợp lý."
    }
  ];

  return (
    <section id="faq" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Câu hỏi thường gặp
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 px-4">
            Tìm hiểu thêm về HAI Smartlink và cách nó có thể giúp bạn
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl sm:rounded-2xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full text-left p-4 sm:p-5 md:p-6 hover:bg-gray-50 transition-colors duration-200 flex items-center justify-between gap-4"
              >
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 pr-2 sm:pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openItems.includes(index) ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </div>
              </button>

              {openItems.includes(index) && (
                <div className="px-4 sm:px-5 md:px-6 pb-4 sm:pb-5 md:pb-6 border-t border-gray-100">
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed pt-3 sm:pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-8 sm:mt-12 md:mt-16">
          <div
            className="rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 relative overflow-hidden bg-cover bg-center bg-no-repeat mx-auto"
            style={{
              backgroundImage: "url('/images/FAQ-background.jpg')",
              maxWidth: '1200px',
              minHeight: '280px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Background overlay for better text readability */}
            <div className="absolute inset-0 bg-black/30"></div>

            <div className="relative z-10 px-4">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 drop-shadow-lg">
                Vẫn còn những thắc mắc ?
              </h3>
              <p className="text-sm sm:text-base text-white mb-4 sm:mb-6 drop-shadow-md">
                Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giúp đỡ bạn
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
