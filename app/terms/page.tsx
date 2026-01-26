'use client';

import React from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const TermsOfServicePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-12 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Điều khoản Dịch vụ
          </h1>
          <p className="text-lg text-gray-600">
            Ngày hiệu lực:{' '}
            <span className="font-semibold">26 tháng 01, 2026</span>
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">

          {/* Section 1 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              1. Chấp nhận Điều khoản và Điều kiện
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Bằng việc tải xuống, cài đặt hoặc sử dụng Dịch vụ, bạn xác nhận đã
              đọc, hiểu và đồng ý bị ràng buộc bởi thỏa thuận này. Nếu bạn sử
              dụng Dịch vụ thay mặt cho một tổ chức, bạn cam kết có đầy đủ thẩm
              quyền để ràng buộc tổ chức đó với các điều khoản này.
            </p>
          </div>

          {/* Section 2 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              2. Miễn trừ trách nhiệm Y tế & Chấp nhận rủi ro
            </h2>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <div className="border-l-4 border-gray-300 pl-6">
                <p>
                  <strong>Không phải lời khuyên y tế:</strong> Dịch vụ (bao gồm dữ
                  liệu từ thiết bị đeo và ứng dụng) chỉ nhằm mục đích cung cấp
                  thông tin chung về lối sống và thể chất. Chúng tôi không cung
                  cấp chẩn đoán y khoa, điều trị hoặc tư vấn sức khỏe chuyên
                  nghiệp.
                </p>
              </div>

              <div className="border-l-4 border-gray-300 pl-6">
                <p>
                  <strong>Sự tự nguyện và chấp nhận rủi ro:</strong> Bạn thừa
                  nhận rằng các hoạt động thể chất luôn tiềm ẩn nguy cơ chấn
                  thương hoặc tử vong. Bạn tự chịu trách nhiệm đánh giá tình
                  trạng sức khỏe của mình hoặc tham khảo ý kiến bác sĩ trước khi
                  làm theo bất kỳ gợi ý nào từ Dịch vụ.
                </p>
              </div>

              <div className="border-l-4 border-gray-300 pl-6">
                <p>
                  <strong>Độ chính xác của dữ liệu:</strong> Dữ liệu từ cảm biến
                  (nhịp tim, nồng độ oxy, v.v.) có thể có sai số do yếu tố môi
                  trường hoặc kỹ thuật. Chúng tôi không đảm bảo tính chính xác
                  tuyệt đối của các chỉ số này.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              3. Giới hạn trách nhiệm tối đa (Liability Cap)
            </h2>

            <ul className="space-y-4 text-gray-700 list-disc list-inside ml-4">
              <li>
                <strong>Loại trừ thiệt hại:</strong> Chúng tôi không chịu trách
                nhiệm cho bất kỳ thiệt hại gián tiếp, đặc biệt, vô ý hoặc mang
                tính trừng phạt nào, bao gồm mất lợi nhuận, mất dữ liệu hoặc gián
                đoạn kinh doanh.
              </li>
              <li>
                <strong>Giới hạn bồi thường:</strong> Tổng trách nhiệm pháp lý
                tối đa của Chúng tôi sẽ không vượt quá số tiền bạn đã thanh toán
                trong mười hai (12) tháng trước khi phát sinh khiếu nại hoặc
                100 USD, tùy theo số nào lớn hơn.
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              4. Quyền sở hữu trí tuệ và Giấy phép
            </h2>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                <strong>Quyền sở hữu:</strong> Chúng tôi giữ toàn bộ quyền, quyền
                sở hữu và lợi ích liên quan đến Dịch vụ, bao gồm thuật toán phân
                tích dữ liệu và phần mềm.
              </p>
              <p>
                <strong>Giấy phép hạn chế:</strong> Bạn được cấp một giấy phép cá
                nhân, toàn cầu, không thể chuyển nhượng để sử dụng Dịch vụ. Bạn
                không được sao chép, sửa đổi, dịch ngược hoặc trích xuất mã
                nguồn.
              </p>
            </div>
          </div>

          {/* Section 5 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              5. Bảo mật dữ liệu và Rủi ro Internet
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Mặc dù chúng tôi áp dụng các biện pháp bảo mật tiêu chuẩn công
              nghiệp (TLS/AES), bạn thừa nhận rằng không có phương thức truyền
              tải qua Internet nào an toàn tuyệt đối. Chúng tôi không chịu trách
              nhiệm đối với các sự cố ngoài khả năng kiểm soát hợp lý.
            </p>
          </div>

          {/* Section 6 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              6. Đăng ký và Thanh toán
            </h2>

            <ul className="space-y-4 text-gray-700 list-disc list-inside ml-4">
              <li>
                <strong>Tự động gia hạn:</strong> Gói Premium sẽ tự động gia hạn
                trừ khi bạn hủy ít nhất 24 giờ trước khi kết thúc chu kỳ hiện
                tại.
              </li>
              <li>
                <strong>Thay đổi giá:</strong> Chúng tôi có thể điều chỉnh phí
                dịch vụ và sẽ thông báo trước ít nhất 30 ngày.
              </li>
            </ul>
          </div>

          {/* Section 7 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              7. Bồi thường (Indemnification)
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Bạn đồng ý bồi thường, bảo vệ và giữ cho Chúng tôi không bị tổn
              hại trước mọi khiếu nại, tổn thất hoặc chi phí phát sinh từ việc
              bạn vi phạm Điều khoản này hoặc quyền của bên thứ ba.
            </p>
          </div>

          {/* Section 8 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              8. Chấm dứt Dịch vụ
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Chúng tôi có quyền tạm ngừng hoặc chấm dứt Dịch vụ ngay lập tức nếu
              bạn vi phạm Điều khoản, có yêu cầu từ cơ quan pháp luật hoặc xảy ra
              sự cố kỹ thuật nghiêm trọng.
            </p>
          </div>

          {/* Section 9 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              9. Giải quyết tranh chấp và Từ bỏ kiện tập thể
            </h2>

            <ul className="space-y-4 text-gray-700 list-disc list-inside ml-4">
              <li>
                Mọi tranh chấp sẽ được giải quyết bằng trọng tài ràng buộc thay
                vì tại tòa án, trừ các khiếu nại nhỏ theo quy định pháp luật.
              </li>
              <li>
                Các bên đồng ý từ bỏ quyền khởi kiện tập thể dưới mọi hình thức.
              </li>
            </ul>
          </div>

          {/* Section 10 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              10. Luật áp dụng
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Điều khoản này được điều chỉnh và giải thích theo pháp luật của
              Việt Nam.
            </p>
          </div>

          {/* Section 11 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              11. Liên hệ
            </h2>

            <div className="border border-gray-300 p-8">
              <p className="text-gray-700 mb-4">
                Mọi thông báo pháp lý vui lòng liên hệ:
              </p>
              <p className="text-gray-700">
                Email:{' '}
                <a
                  href="mailto:support@haismartlink.com"
                  className="underline text-gray-900"
                >
                  support@haismartlink.com
                </a>
              </p>
              {/* <p className="text-gray-700 mt-2">
                Địa chỉ: [Địa chỉ trụ sở chính]
              </p> */}
            </div>
          </div>

          {/* Closing */}
          <div className="border-t border-gray-300 pt-8 text-center">
            <p className="text-lg text-gray-700">
            Cảm ơn bạn đã tin tưởng và đồng hành cùng chúng tôi.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsOfServicePage;