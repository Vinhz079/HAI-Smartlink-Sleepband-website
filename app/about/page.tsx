'use client';

import React from 'react';
import Image from 'next/image';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <div>
    <Navigation />

    <div className="about-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-image-wrapper">
          {/* HÌNH ẢNH HERO: Ảnh chất lượng cao, kích thước khuyến nghị 1920x1080px */}
          <Image
            src="/images/about/hero-background.jpg"
            alt="Hero Background"
            fill
            className="hero-image"
            priority
          />
        </div>
        <div className="hero-content">
          <h1>Về Chúng Tôi</h1>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-image-wrapper">
              {/* HÌNH ẢNH SỨ MỆNH: Ảnh thể hiện tầm nhìn công ty, kích thước 800x1000px */}
              <Image
                src="/images/CTA-section-product.png"
                alt="Our Mission"
                width={800}
                height={1000}
                className="mission-image"
              />
            </div>
            <div className="mission-content">
              <h2>Sứ mệnh của chúng tôi là mang đến những giá trị đích thực và bền vững</h2>
              <p>Chúng tôi tin rằng mỗi sản phẩm đều mang trong mình một câu chuyện, một tâm huyết và sự cống hiến không ngừng nghỉ. Từ những ngày đầu khởi nghiệp, chúng tôi đã đặt chất lượng và sự hài lòng của khách hàng lên hàng đầu.</p>
              <p>Với đội ngũ chuyên gia giàu kinh nghiệm và niềm đam mê bất tận, chúng tôi không ngừng sáng tạo và phát triển để mang đến những trải nghiệm tuyệt vời nhất cho khách hàng của mình.</p>
              <p>Hành trình của chúng tôi là hành trình của sự tận tâm, chất lượng và niềm tin - những giá trị cốt lõi luôn định hướng mọi quyết định và hành động của chúng tôi.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">10+</div>
              <div className="stat-label">Năm Kinh Nghiệm</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5000+</div>
              <div className="stat-label">Khách Hàng Tin Tưởng</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Chuyên Gia Tận Tâm</div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <h2>Câu chuyện của chúng tôi bắt đầu từ một ước mơ giản đơn về giấc ngủ vàng</h2>
            
            <div className="story-images">
              {/* HÌNH ẢNH CÂU CHUYỆN 1: Ảnh workspace/studio, kích thước 600x500px */}
              <Image
                src="/images/about/story-image-1.jpg"
                alt="Our Story 1"
                width={600}
                height={500}
                className="story-image"
              />
              
              {/* HÌNH ẢNH CÂU CHUYỆN 2: Ảnh sản phẩm/team work, kích thước 600x500px */}
              <Image
                src="/images/about/story-image-2.jpg"
                alt="Our Story 2"
                width={600}
                height={500}
                className="story-image"
              />
            </div>
            
            <p>Từ một xưởng nhỏ với vài người, chúng tôi đã phát triển thành một đội ngũ chuyên nghiệp với hơn 50 chuyên gia. Mỗi thành viên đều được đào tạo bài bản và có niềm đam mê mãnh liệt với công việc.</p>
            <p>Chúng tôi không chỉ tạo ra sản phẩm, mà còn xây dựng những mối quan hệ bền vững, mang lại giá trị thực sự cho cộng đồng và xã hội.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="team-header">
            <h2>Đội Ngũ Chuyên Gia</h2>
          </div>
          <div className="team-grid">
            {/* Team Member 1 */}
            <div className="team-member">
              <div className="member-image-wrapper">
                {/* HÌNH ẢNH THÀNH VIÊN 1: Ảnh chân dung chuyên nghiệp, kích thước 400x500px */}
                <Image
                  src="/images/about/team-member-1.jpg"
                  alt="Team Member 1"
                  width={400}
                  height={500}
                  className="member-image"
                />
              </div>
              <h3 className="member-name">Nguyễn Văn A</h3>
              <p className="member-title">Giám Đốc Điều Hành</p>
              <p className="member-bio">Với hơn 15 năm kinh nghiệm trong ngành, anh A đã dẫn dắt công ty vượt qua nhiều thử thách và đạt được những thành tựu đáng kể.</p>
            </div>

            {/* Team Member 2 */}
            <div className="team-member">
              <div className="member-image-wrapper">
                {/* HÌNH ẢNH THÀNH VIÊN 2: Ảnh chân dung chuyên nghiệp, kích thước 400x500px */}
                <Image
                  src="/images/about/team-member-1.jpg"
                  alt="Team Member 2"
                  width={400}
                  height={500}
                  className="member-image"
                />
              </div>
              <h3 className="member-name">Trần Thị B</h3>
              <p className="member-title">Giám Đốc Sáng Tạo</p>
              <p className="member-bio">Chị B là người truyền cảm hứng sáng tạo cho toàn bộ đội ngũ với tầm nhìn độc đáo và khả năng đổi mới không ngừng.</p>
            </div>

            {/* Team Member 3 */}
            <div className="team-member">
              <div className="member-image-wrapper">
                {/* HÌNH ẢNH THÀNH VIÊN 3: Ảnh chân dung chuyên nghiệp, kích thước 400x500px */}
                <Image
                  src="/images/about/team-member-1.jpg"
                  alt="Team Member 3"
                  width={400}
                  height={500}
                  className="member-image"
                />
              </div>
              <h3 className="member-name">Lê Văn C</h3>
              <p className="member-title">Trưởng Phòng Kỹ Thuật</p>
              <p className="member-bio">Anh C đảm bảo mọi sản phẩm đều đạt tiêu chuẩn cao nhất về chất lượng và độ bền với kinh nghiệm kỹ thuật sâu rộng.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="values-header">
            <h2>Giá Trị Cốt Lõi</h2>
          </div>
          <div className="values-grid">
            <div className="value-item">
              <h3 className="value-title">Chất Lượng Tuyệt Đối</h3>
              <p className="value-description">Chúng tôi cam kết mang đến những sản phẩm và dịch vụ chất lượng cao nhất, được kiểm định nghiêm ngặt qua từng công đoạn.</p>
            </div>

            <div className="value-item">
              <h3 className="value-title">Sáng Tạo Không Ngừng</h3>
              <p className="value-description">Đổi mới và sáng tạo là DNA của chúng tôi. Chúng tôi luôn tìm kiếm những giải pháp mới mẻ và độc đáo.</p>
            </div>

            <div className="value-item">
              <h3 className="value-title">Khách Hàng Là Trung Tâm</h3>
              <p className="value-description">Sự hài lòng của khách hàng là thành công của chúng tôi. Chúng tôi lắng nghe và thấu hiểu từng nhu cầu.</p>
            </div>

            <div className="value-item">
              <h3 className="value-title">Trách Nhiệm Xã Hội</h3>
              <p className="value-description">Chúng tôi cam kết hoạt động bền vững, tôn trọng môi trường và đóng góp tích cực cho cộng đồng.</p>
            </div>

            <div className="value-item">
              <h3 className="value-title">Đạo Đức Nghề Nghiệp</h3>
              <p className="value-description">Trung thực, minh bạch và công bằng là những giá trị chúng tôi đề cao trong mọi giao dịch và quan hệ đối tác.</p>
            </div>

            <div className="value-item">
              <h3 className="value-title">Tinh Thần Đồng Đội</h3>
              <p className="value-description">Chúng tôi xây dựng môi trường làm việc tích cực, nơi mỗi thành viên đều được trân trọng và phát triển.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-background-wrapper">
          {/* HÌNH ẢNH CTA BACKGROUND: Ảnh nền cho section kêu gọi hành động, kích thước 1920x600px */}
          <Image
            src="/images/about/starfall-gif-46.gif"
            alt="Join Us"
            fill
            unoptimized
            className="cta-background"
          />
        </div>
        <div className="cta-content">
          <h2>Tham Gia Cùng Chúng Tôi Trong Hành Trình Tạo Nên Sự Khác Biệt</h2>
          <p>Chúng tôi luôn tìm kiếm những tài năng đam mê, sáng tạo và muốn cống hiến để cùng nhau xây dựng tương lai tốt đẹp hơn.</p>
          <a href="#" className="cta-button">Liên Hệ Ngay</a>
        </div>
      </section>

      <style jsx>{`
        .about-page {
          --primary-color: #111827;
          --secondary-color: #3b82f6;
          --accent-color: #06b6d4;
          --text-dark: #111827;
          --text-light: #6b7280;
          --bg-light: #f9fafb;
          --white: #ffffff;
          --gradient-primary: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
          --gradient-secondary: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%);
          width: 100%;
          overflow-x: hidden;
        }

        /* Hero Section */
        .hero {
          position: relative;
          width: 100%;
          height: 800vh;
          min-height: 700px;
          max-height: 900px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;

        }

        .hero-image-wrapper {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .hero :global(.hero-image) {
          object-fit: cover;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: var(--white);
          max-width: 900px;
          padding: 0 20px;
          animation: fadeInUp 1s ease-out;
        }

        .hero h1 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(2.5rem, 6vw, 5rem);
          font-weight: 700;
          margin-bottom: 20px;
          letter-spacing: -0.5px;
        }

        /* Mission Section */
        .mission-section {
          padding: 120px 20px;
          background: var(--white);
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .mission-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .mission-image-wrapper {
          position: relative;
          animation: fadeIn 1.2s ease-out;
        }

        .mission-image-wrapper :global(.mission-image) {
          width: 100%;
          height: auto;
          border-radius: 2px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.15);
        }

        .mission-content h2 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          color: var(--primary-color);
          margin-bottom: 30px;
          line-height: 1.2;
          letter-spacing: -0.3px;
        }

        .mission-content p {
          font-size: 1.05rem;
          color: var(--text-light);
          margin-bottom: 20px;
          font-weight: 400;
          line-height: 1.7;
        }

        /* Stats Section */
        .stats-section {
          padding: 100px 20px;
          background: var(--bg-light);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 50px;
          text-align: center;
        }

        .stat-item {
          animation: fadeInUp 1s ease-out;
          animation-fill-mode: both;
        }

        .stat-item:nth-child(1) { animation-delay: 0.1s; }
        .stat-item:nth-child(2) { animation-delay: 0.2s; }
        .stat-item:nth-child(3) { animation-delay: 0.3s; }

        .stat-number {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 4rem;
          font-weight: 800;
          color: var(--secondary-color);
          line-height: 1;
          margin-bottom: 10px;
        }

        .stat-label {
          font-size: 1rem;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 500;
        }

        /* Story Section */
        .story-section {
          padding: 120px 20px;
          background: var(--white);
        }

        .story-content {
          max-width: 900px;
          margin: 0 auto;
          text-align: center;
        }

        .story-content h2 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          color: var(--primary-color);
          margin-bottom: 50px;
          letter-spacing: -0.3px;
        }

        .story-images {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin: 60px 0;
        }

        .story-images :global(.story-image) {
          width: 100%;
          height: auto;
          border-radius: 2px;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .story-images :global(.story-image):hover {
          transform: scale(1.03);
        }

        .story-content p {
          font-size: 1.05rem;
          color: var(--text-light);
          margin-bottom: 20px;
          font-weight: 400;
          line-height: 1.7;
        }

        /* Team Section */
        .team-section {
          padding: 120px 20px;
          background: var(--bg-light);
        }

        .team-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .team-header h2 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          color: var(--primary-color);
          margin-bottom: 20px;
          letter-spacing: -0.3px;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 50px;
        }

        .team-member {
          text-align: center;
          animation: fadeInUp 1s ease-out;
          animation-fill-mode: both;
        }

        .team-member:nth-child(1) { animation-delay: 0.1s; }
        .team-member:nth-child(2) { animation-delay: 0.2s; }
        .team-member:nth-child(3) { animation-delay: 0.3s; }
        .team-member:nth-child(4) { animation-delay: 0.4s; }

        .member-image-wrapper {
          position: relative;
          margin-bottom: 25px;
          overflow: hidden;
          border-radius: 2px;
        }

        .member-image-wrapper :global(.member-image) {
          width: 100%;
          height: auto;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .team-member:hover .member-image-wrapper :global(.member-image) {
          transform: scale(1.05);
        }

        .member-name {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 1.8rem;
          font-weight: 600;
          color: var(--primary-color);
          margin-bottom: 8px;
          letter-spacing: -0.2px;
        }

        .member-title {
          font-size: 0.95rem;
          color: var(--text-light);
          margin-bottom: 15px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 500;
        }

        .member-bio {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.6;
          font-weight: 300;
        }

        /* Values Section */
        .values-section {
          padding: 120px 20px;
          background: var(--white);
        }

        .values-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .values-header h2 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          color: var(--primary-color);
          letter-spacing: -0.3px;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 60px;
        }

        .value-item {
          text-align: center;
          padding: 40px 30px;
          background: var(--bg-light);
          border-radius: 2px;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          animation: fadeInUp 1s ease-out;
          animation-fill-mode: both;
        }

        .value-item:nth-child(1) { animation-delay: 0.1s; }
        .value-item:nth-child(2) { animation-delay: 0.2s; }
        .value-item:nth-child(3) { animation-delay: 0.3s; }
        .value-item:nth-child(4) { animation-delay: 0.4s; }
        .value-item:nth-child(5) { animation-delay: 0.5s; }
        .value-item:nth-child(6) { animation-delay: 0.6s; }

        .value-item:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }

        .value-title {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 1.6rem;
          font-weight: 600;
          color: var(--primary-color);
          margin-bottom: 15px;
          letter-spacing: -0.2px;
        }

        .value-description {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.7;
          font-weight: 400;
        }

        /* CTA Section */
        .cta-section {
          padding: 120px 20px;
          background: var(--gradient-secondary);
          position: relative;
          overflow: hidden;
        }

        .cta-background-wrapper {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .cta-background-wrapper :global(.cta-background) {
          object-fit: cover;
        }

        .cta-content {
          position: relative;
          z-index: 2;
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
          color: var(--white);
        }

        .cta-content h2 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 700;
          margin-bottom: 30px;
          line-height: 1.3;
          letter-spacing: -0.3px;
        }

        .cta-content p {
          font-size: 1.1rem;
          margin-bottom: 40px;
          font-weight: 300;
          opacity: 0.95;
        }

        .cta-button {
          display: inline-block;
          padding: 18px 50px;
          background: var(--white);
          color: var(--primary-color);
          text-decoration: none;
          font-weight: 600;
          font-size: 1rem;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          border-radius: 2px;
          transition: all 0.4s ease;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(14, 1, 1, 0.3);
          background: var(--black);
          color: var(--white);
        }

        /* Animations */
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive Design */
        @media (max-width: 968px) {
          .mission-grid,
          .story-images {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .values-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .team-grid {
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 40px;
          }
        }

        @media (max-width: 640px) {
          .hero {
            height: 40vh;
            min-height: 250px;
          }

          .mission-section,
          .story-section,
          .team-section,
          .values-section,
          .cta-section {
            padding: 80px 20px;
          }

          .stats-section {
            padding: 60px 20px;
          }

          .stat-number {
            font-size: 3rem;
          }
        }
      `}</style>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

        body {
          font-family: 'Inter', sans-serif;
          margin: 0;
          padding: 0;
          line-height: 1.6;
          color: var(--text-dark);
        }
      `}</style>
    </div>
    <Footer />
    </div>
  );
}