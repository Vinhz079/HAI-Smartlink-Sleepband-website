'use client';

import React from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const CookiePolicyPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Chính sách Cookie và Công nghệ Theo dõi
          </h1>
          <p className="text-lg text-gray-600">
            Ngày hiệu lực: <span className="font-semibold">26 tháng 01, 2026</span>
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Introduction */}
          <div className="prose prose-lg max-w-none mb-16">
            <p className="text-gray-700 leading-relaxed text-lg">
              Chào mừng bạn đến với cộng đồng của chúng tôi! Khi bạn sử dụng website và ứng dụng di động 
              (sau đây gọi chung là <strong>"Dịch vụ"</strong>) của chúng tôi để theo dõi sức khỏe và lối sống, 
              chúng tôi muốn đảm bảo trải nghiệm của bạn luôn mượt mà, cá nhân hóa và an toàn.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              Để làm được điều đó, chúng tôi sử dụng cookie và các công nghệ theo dõi tương tự. Chính sách này 
              giải thích rõ ràng các công nghệ này là gì, tại sao chúng tôi sử dụng chúng và quan trọng nhất là 
              quyền kiểm soát của bạn đối với dữ liệu cá nhân.
            </p>
          </div>

          {/* Section 1 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              1. Cookie và các công nghệ tương tự là gì?
            </h2>
            
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Cookie
                </h3>
                <p>
                  Là những tệp văn bản nhỏ được lưu trữ trên trình duyệt hoặc thiết bị của bạn khi bạn truy cập 
                  một trang web. Chúng giúp website "nhớ" các hành động hoặc tùy chọn của bạn (như đăng nhập, 
                  ngôn ngữ) trong một khoảng thời gian.
                </p>
              </div>

              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Công nghệ trong ứng dụng (SDK & Local Storage)
                </h3>
                <p>
                  Trên ứng dụng di động, chúng tôi không sử dụng cookie truyền thống. Thay vào đó, chúng tôi 
                  sử dụng các Công cụ Phát triển Phần mềm (SDK) và bộ nhớ cục bộ. Chúng hoạt động tương tự như 
                  cookie, giúp ứng dụng ghi nhớ cài đặt của bạn và hiểu cách bạn tương tác với các tính năng sức khỏe.
                </p>
              </div>

              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Điểm chung</h3>
                <p>
                  Tất cả các công nghệ này đều nhằm mục đích giúp Dịch vụ hoạt động ổn định và hiểu rõ hơn nhu cầu 
                  của người dùng.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2 - Cookie Types Table */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              2. Các loại Cookie chúng tôi sử dụng
            </h2>
            
            <p className="text-gray-700 mb-6 leading-relaxed">
              Chúng tôi phân loại các công nghệ theo dõi thành 4 nhóm chính để bạn dễ dàng quản lý:
            </p>

            {/* Cookie Types Table */}
            <div className="overflow-x-auto mb-8">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-6 py-4 text-left font-semibold border border-gray-300">Loại Cookie</th>
                    <th className="px-6 py-4 text-left font-semibold border border-gray-300">Mục đích</th>
                    <th className="px-6 py-4 text-left font-semibold border border-gray-300">Ví dụ nhà cung cấp</th>
                    <th className="px-6 py-4 text-left font-semibold border border-gray-300">Thời gian lưu trữ</th>
                    <th className="px-6 py-4 text-left font-semibold border border-gray-300">Dữ liệu cá nhân</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="border-b border-gray-300">
                    <td className="px-6 py-4 font-semibold border border-gray-300">Thiết yếu<br/>(Strictly Necessary)</td>
                    <td className="px-6 py-4 border border-gray-300">Bắt buộc để website hoạt động. Giúp bạn đăng nhập an toàn, sử dụng giỏ hàng và bảo mật phiên làm việc.</td>
                    <td className="px-6 py-4 border border-gray-300">Hệ thống nội bộ</td>
                    <td className="px-6 py-4 border border-gray-300">Từ vài giờ đến 1 năm</td>
                    <td className="px-6 py-4 border border-gray-300">Có<br/>(ID phiên, thông tin đăng nhập)</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="px-6 py-4 font-semibold border border-gray-300">Chức năng<br/>(Preference)</td>
                    <td className="px-6 py-4 border border-gray-300">Ghi nhớ các lựa chọn của bạn như ngôn ngữ, chế độ sáng/tối, đơn vị đo lường (kg/lb, cm/inch).</td>
                    <td className="px-6 py-4 border border-gray-300">Hệ thống nội bộ</td>
                    <td className="px-6 py-4 border border-gray-300">Thường là 1 năm</td>
                    <td className="px-6 py-4 border border-gray-300">Có<br/>(Tùy chọn cá nhân)</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <td className="px-6 py-4 font-semibold border border-gray-300">Phân tích<br/>(Analytics)</td>
                    <td className="px-6 py-4 border border-gray-300">Hiểu cách người dùng tương tác với website/app (trang nào được xem nhiều nhất, lỗi xảy ra ở đâu) để cải thiện sản phẩm.</td>
                    <td className="px-6 py-4 border border-gray-300">Google Analytics 4<br/>(IP ẩn danh)</td>
                    <td className="px-6 py-4 border border-gray-300">Từ 24 giờ đến 2 năm</td>
                    <td className="px-6 py-4 border border-gray-300">Không<br/>(Dữ liệu ẩn danh/tổng hợp)</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-semibold border border-gray-300">Quảng cáo<br/>(Targeting)</td>
                    <td className="px-6 py-4 border border-gray-300">Hiển thị quảng cáo liên quan đến sản phẩm của chúng tôi trên các trang web khác mà bạn truy cập (Remarketing).</td>
                    <td className="px-6 py-4 border border-gray-300">Google Ads, Meta Pixel</td>
                    <td className="px-6 py-4 border border-gray-300">Thường là 30 - 90 ngày</td>
                    <td className="px-6 py-4 border border-gray-300">Có<br/>(ID quảng cáo, hành vi xem hàng)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 3 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              3. Công nghệ theo dõi trong ứng dụng di động
            </h2>
            
            <div className="mb-6">
              <p className="text-gray-700 leading-relaxed mb-4">
                Trên ứng dụng iOS và Android, chúng tôi sử dụng các công cụ như Firebase Analytics hoặc Appsflyer. 
                Các công cụ này giúp chúng tôi:
              </p>
              <ul className="space-y-3 text-gray-700 list-disc list-inside ml-4">
                <li>Theo dõi hiệu suất của ứng dụng (ví dụ: ứng dụng có bị treo khi bạn đồng bộ dữ liệu từ thiết bị đeo không?).</li>
                <li>Hiểu các tính năng nào được yêu thích nhất để ưu tiên phát triển.</li>
                <li>Gửi thông báo đẩy (push notifications) phù hợp với tiến trình tập luyện của bạn.</li>
              </ul>
            </div>
            
            <div className="border-l-4 border-gray-400 pl-6">
              <p className="text-gray-700 leading-relaxed">
                <strong>Lưu ý quan trọng:</strong> Chúng tôi không truy cập vào các dữ liệu nhạy cảm trên điện thoại 
                của bạn (như danh bạ hay tin nhắn) trừ khi bạn cấp quyền rõ ràng thông qua hệ thống của hệ điều hành.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              4. Cơ sở pháp lý để xử lý dữ liệu
            </h2>
            
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Sự cần thiết mang tính hợp đồng/Lợi ích hợp pháp</h3>
                <p>
                  Đối với các cookie <strong>Thiết yếu</strong>. Chúng tôi cần chúng để cung cấp dịch vụ mà bạn đã đăng ký.
                </p>
              </div>
              
              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-2">Sự đồng ý của bạn (Consent)</h3>
                <p>
                  Đối với các cookie <strong>Chức năng</strong>, <strong>Phân tích</strong> và <strong>Quảng cáo</strong>. 
                  Chúng tôi chỉ kích hoạt các loại này khi bạn nhấn nút "Đồng ý" trên biểu ngữ cookie (cookie banner) 
                  hoặc trong cài đặt ứng dụng.
                </p>
              </div>
            </div>
          </div>

          {/* Section 5 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              5. Quyền kiểm soát của bạn (Cách quản lý và từ chối)
            </h2>
            
            <p className="text-gray-700 mb-6 leading-relaxed">
              Chúng tôi tôn trọng quyền riêng tư của bạn. Bạn có toàn quyền quyết định việc chia sẻ dữ liệu:
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Đối với Website:</h3>
                <ul className="space-y-3 text-gray-700 list-disc list-inside ml-4">
                  <li>
                    <strong>Trình quản lý sự đồng ý:</strong> Bạn có thể thay đổi lựa chọn bất kỳ lúc nào thông qua 
                    biểu ngữ cookie hoặc biểu tượng "Cài đặt cookie" ở góc màn hình.
                  </li>
                  <li>
                    <strong>Cài đặt trình duyệt:</strong> Bạn có thể thiết lập trình duyệt để chặn hoặc cảnh báo về cookie. 
                    Vui lòng tham khảo hướng dẫn của: 
                    <a href="https://support.google.com/chrome" target="_blank" rel="noopener noreferrer" className="text-gray-900 underline ml-1">Google Chrome</a>, 
                    <a href="https://support.apple.com/safari" target="_blank" rel="noopener noreferrer" className="text-gray-900 underline ml-1">Safari</a>, 
                    <a href="https://support.mozilla.org/firefox" target="_blank" rel="noopener noreferrer" className="text-gray-900 underline ml-1">Firefox</a>, 
                    <a href="https://support.microsoft.com/edge" target="_blank" rel="noopener noreferrer" className="text-gray-900 underline ml-1">Microsoft Edge</a>.
                  </li>
                  <li>
                    <strong>Từ chối quảng cáo:</strong> Bạn có thể sử dụng các công cụ quốc tế như 
                    <a href="https://youradchoices.com" target="_blank" rel="noopener noreferrer" className="text-gray-900 underline ml-1">YourAdChoices</a> hoặc 
                    <a href="https://www.networkadvertising.org" target="_blank" rel="noopener noreferrer" className="text-gray-900 underline ml-1">Network Advertising Initiative</a>.
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Đối với Ứng dụng di động:</h3>
                <ul className="space-y-3 text-gray-700 list-disc list-inside ml-4">
                  <li>
                    <strong>Trong Cài đặt ứng dụng:</strong> Bạn có thể vào mục "Quyền riêng tư" hoặc "Cài đặt" trong app 
                    để bật/tắt các công cụ phân tích.
                  </li>
                  <li>
                    <strong>Cài đặt thiết bị:</strong> Sử dụng tính năng "Yêu cầu ứng dụng không theo dõi" trên iOS hoặc 
                    "Tắt cá nhân hóa quảng cáo" trên Android.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Section 6 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              6. Lưu ý quan trọng cho người dùng quốc tế
            </h2>
            
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Dù bạn ở đâu, chúng tôi nỗ lực tuân thủ các tiêu chuẩn bảo vệ dữ liệu cao nhất như 
                <strong> GDPR (Châu Âu)</strong>, <strong>CCPA/CPRA (California)</strong>, và <strong>LGPD (Brazil)</strong>:
              </p>
              
              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-3">Không bán dữ liệu</h3>
                <p>
                  Chúng tôi khẳng định không bán thông tin cá nhân của bạn cho bất kỳ bên thứ ba nào vì mục đích 
                  lợi nhuận tài chính.
                </p>
              </div>
              
              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-3">Quyền của bạn</h3>
                <p>
                  Bạn có quyền yêu cầu truy cập, chỉnh sửa hoặc xóa dữ liệu mà cookie đã thu thập.
                </p>
              </div>
              
              <div className="border-l-4 border-gray-300 pl-6">
                <h3 className="font-semibold text-gray-900 mb-3">Phạm vi sản phẩm</h3>
                <p>
                  Xin lưu ý rằng các sản phẩm công nghệ của chúng tôi là thiết bị/ứng dụng hỗ trợ lối sống và sức khỏe 
                  thông thường, không phải là thiết bị y tế chuyên dụng và không thay thế cho lời khuyên từ bác sĩ chuyên khoa.
                </p>
              </div>
            </div>
          </div>

          {/* Section 7 */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              7. Cập nhật Chính sách
            </h2>
            
            <p className="text-gray-700 leading-relaxed">
              Chúng tôi có thể cập nhật Chính sách Cookie này định kỳ để phản ánh những thay đổi về công nghệ hoặc 
              quy định pháp luật. Khi có thay đổi quan trọng, chúng tôi sẽ thông báo qua website hoặc ứng dụng. 
              Chúng tôi khuyến khích bạn kiểm tra trang này thường xuyên để cập nhật thông tin mới nhất.
            </p>
          </div>

          {/* Section 8 - Contact */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              8. Liên hệ với chúng tôi
            </h2>
            
            <div className="border border-gray-300 p-8">
              <p className="text-gray-700 mb-6 leading-relaxed">
                Nếu bạn có bất kỳ câu hỏi nào về cách chúng tôi sử dụng cookie hoặc muốn thực thi quyền riêng tư của mình, 
                vui lòng liên hệ với Bộ phận Bảo vệ Dữ liệu của chúng tôi tại:
              </p>
              
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-900 mb-1">Email:</p>
                  <a href="mailto:support@haismartlink.com" className="text-gray-900 underline">
                    support@haismartlink.com
                  </a>
                </div>
                
                {/* <div>
                  <p className="font-semibold text-gray-900 mb-1">Địa chỉ:</p>
                  <p className="text-gray-700">[Địa chỉ văn phòng nếu có]</p>
                </div> */}
              </div>
            </div>
          </div>

          {/* Closing Message */}
          <div className="border-t border-gray-300 pt-8 text-center">
            <p className="text-lg text-gray-700">
              Cảm ơn bạn đã tin tưởng và đồng hành cùng chúng tôi trong hành trình chăm sóc sức khỏe!
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CookiePolicyPage;

