'use client';

import React from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-12 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Chính sách Bảo mật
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

          {/* Introduction */}
          <div className="prose prose-lg max-w-none mb-16">
            <p className="text-gray-700 leading-relaxed text-lg">
              Tại đây, chúng tôi hiểu rằng dữ liệu sức khỏe và lối sống là những
              thông tin cực kỳ cá nhân. Chúng tôi cam kết bảo vệ quyền riêng tư
              của bạn bằng cách chỉ thu thập những gì thực sự cần thiết để cải
              thiện sức khỏe của bạn và luôn minh bạch về cách dữ liệu đó được
              sử dụng.
            </p>
          </div>

          {/* Section 1 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              1. Thông tin chúng tôi thu thập
            </h2>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Thông tin tài khoản
                </h3>
                <p>
                  Bao gồm tên, địa chỉ email, ngày sinh và giới tính khi bạn đăng
                  ký tài khoản.
                </p>
              </div>

              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Thông tin thể chất
                </h3>
                <p>
                  Chiều cao, cân nặng và mục tiêu sức khỏe để tính toán các chỉ
                  số như BMI và lượng calo tiêu thụ.
                </p>
              </div>

              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Dữ liệu từ thiết bị đeo
                </h3>
                <p>
                  Bao gồm số bước chân, dữ liệu giấc ngủ, nhịp tim và mức độ hoạt
                  động thể chất.
                </p>
              </div>

              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Dữ liệu giao dịch
                </h3>
                <p>
                  Nếu bạn mua hàng, chúng tôi thu thập địa chỉ giao hàng và thông
                  tin thanh toán (được xử lý bảo mật thông qua bên thứ ba).
                </p>
              </div>

              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Dữ liệu kỹ thuật
                </h3>
                <p>
                  Địa chỉ IP, loại thiết bị, hệ điều hành và nhật ký lỗi nhằm đảm
                  bảo an toàn hệ thống.
                </p>
              </div>
            </div>

            <div className="mt-6 border-l-4 border-gray-400 pl-6">
              <p className="text-gray-700">
                <strong>Lưu ý:</strong> Sản phẩm của chúng tôi là công cụ hỗ trợ
                lối sống, không phải thiết bị y tế. Chúng tôi không thu thập hồ
                sơ bệnh án hoặc dữ liệu chẩn đoán lâm sàng.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              2. Cách chúng tôi sử dụng thông tin
            </h2>

            <ul className="space-y-4 text-gray-700 list-disc list-inside ml-4">
              <li>
                <strong>Cung cấp dịch vụ:</strong> Hiển thị biểu đồ sức khỏe,
                thống kê và theo dõi tiến trình.
              </li>
              <li>
                <strong>Cá nhân hóa:</strong> Đề xuất bài tập và chế độ dinh
                dưỡng phù hợp với thể trạng của bạn.
              </li>
              <li>
                <strong>Cải thiện sản phẩm:</strong> Phân tích dữ liệu ẩn danh
                để sửa lỗi và phát triển tính năng mới.
              </li>
              <li>
                <strong>Giao tiếp:</strong> Gửi thông báo, bản tin và cập nhật
                bảo mật (nếu bạn đăng ký).
              </li>
              <li>
                <strong>Bảo mật:</strong> Ngăn chặn gian lận và truy cập trái
                phép.
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              3. Chia sẻ dữ liệu với bên thứ ba
            </h2>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                Chúng tôi <strong>không bán</strong> dữ liệu cá nhân của bạn.
                Thông tin chỉ được chia sẻ trong các trường hợp cần thiết:
              </p>

              <ul className="space-y-3 list-disc list-inside ml-4">
                <li>
                  <strong>Nhà cung cấp dịch vụ:</strong> Lưu trữ đám mây, gửi
                  email hoặc phân tích dữ liệu theo hướng dẫn nghiêm ngặt.
                </li>
                <li>
                  <strong>Tuân thủ pháp luật:</strong> Khi có yêu cầu hợp pháp
                  từ cơ quan chức năng.
                </li>
                <li>
                  <strong>Chuyển nhượng kinh doanh:</strong> Trong trường hợp
                  sáp nhập hoặc bán công ty với cam kết bảo mật tương đương.
                </li>
              </ul>
            </div>
          </div>

          {/* Section 4 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              4. Cơ sở pháp lý xử lý dữ liệu
            </h2>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              <div className="border-l-4 border-gray-300 pl-6">
                <p>
                  <strong>Sự đồng ý của bạn:</strong> Khi bạn đăng ký và đồng bộ
                  dữ liệu sức khỏe.
                </p>
              </div>
              <div className="border-l-4 border-gray-300 pl-6">
                <p>
                  <strong>Thực hiện hợp đồng:</strong> Để cung cấp các tính năng
                  bạn sử dụng.
                </p>
              </div>
              <div className="border-l-4 border-gray-300 pl-6">
                <p>
                  <strong>Lợi ích hợp pháp:</strong> Đảm bảo an ninh mạng và cải
                  thiện dịch vụ.
                </p>
              </div>
            </div>
          </div>

          {/* Section 5 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              5. Quyền của bạn đối với dữ liệu
            </h2>

            <ul className="space-y-4 text-gray-700 list-disc list-inside ml-4">
              <li>Quyền truy cập và tải xuống dữ liệu cá nhân.</li>
              <li>Quyền chỉnh sửa thông tin không chính xác.</li>
              <li>Quyền xóa tài khoản và dữ liệu liên quan.</li>
              <li>
                Quyền từ chối theo dõi hoặc nhận thông báo marketing.
              </li>
            </ul>
          </div>

          {/* Section 6 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              6. Bảo mật và lưu trữ dữ liệu
            </h2>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Chúng tôi sử dụng mã hóa <strong>AES-256</strong> cho dữ liệu tĩnh
                và <strong>TLS</strong> cho dữ liệu truyền tải.
              </p>
              <p>
                Dữ liệu được lưu trữ trong thời gian tài khoản còn hoạt động. Nếu
                bạn không hoạt động trong 24 tháng, dữ liệu sẽ được ẩn danh hoặc
                xóa.
              </p>
            </div>
          </div>

          {/* Section 7 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              7. Chuyển dữ liệu quốc tế
            </h2>

            <p className="text-gray-700 leading-relaxed">
              Dữ liệu có thể được xử lý tại Hoa Kỳ, Châu Âu hoặc các quốc gia khác.
              Chúng tôi áp dụng các biện pháp bảo vệ hợp pháp như Điều khoản Hợp
              đồng Tiêu chuẩn (SCCs).
            </p>
          </div>

          {/* Section 8 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              8. Bảo vệ trẻ em
            </h2>

            <p className="text-gray-700 leading-relaxed">
              Dịch vụ không dành cho trẻ em dưới 16 tuổi. Nếu phát hiện thu thập
              dữ liệu trẻ em trái phép, chúng tôi sẽ xóa ngay lập tức.
            </p>
          </div>

          {/* Section 9 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              9. Liên hệ và khiếu nại
            </h2>

            <div className="border border-gray-300 p-8">
              <p className="text-gray-700 mb-4">
                Mọi thắc mắc về quyền riêng tư vui lòng liên hệ:
              </p>
              <a
                href="mailto:support@haismartlink.com"
                className="text-gray-900 underline"
              >
                support@haismartlink.com
              </a>
            </div>
          </div>

          {/* Section 10 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              10. Thay đổi chính sách
            </h2>

            <p className="text-gray-700 leading-relaxed">
              Chúng tôi có thể cập nhật chính sách này để phù hợp với quy định
              pháp luật và tính năng mới. Việc tiếp tục sử dụng dịch vụ đồng
              nghĩa với việc bạn chấp nhận chính sách mới.
            </p>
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

export default PrivacyPolicyPage;