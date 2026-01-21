'use client';

import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  imageAlt: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'HAI Smartlink và Tonino Lamborghini Công bố Đối tác Chiến lược Để Định nghĩa Lại Lối sống Khỏe mạnh Sang trọng',
    excerpt: 'HAI Smartlink, công ty công nghệ thần kinh tiên phong đằng sau thiết bị FRENZ Brainband đoạt giải thưởng, hôm nay công bố đối tác chiến lược với Tonino Lamborghini, thương hiệu lối sống Ý biểu tượng được biết đến với di sản Ý, tiên phong...',
    date: '12 Tháng 1, 2026',
    author: 'HAI Media',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc1tCs6B3qoUvZ5YgTQlZl_NuFQc7IvXZC6y6Ljk1fc8yk7e8JjAsfSPkeazs4IsvWxGiJFk0Bz-M3AXRR4xfiOtJDwUV7C1owWiYyyk-JAV8vKpgC6RZBbXMV403pNvhz2oUcTWCrI3PyH4dbaG25Jo4jH8_NFxFD0zU-cFZyiFh9AecShgrJdFuLpOTJk3xSVOK5R8ZM9xcCrvKdQY-dkK-gV4SPd9cU9qaDirFkKojwdwlXYP6m7kkbSdWBAQJ-o-4k_7zhXfY',
    imageAlt: 'Khái niệm công nghệ tương lai',
    slug: 'hai-smartlink-tonino-lamborghini-partnership'
  },
  {
    id: 2,
    title: 'Giấc ngủ sâu Tăng cường Chức năng Nhận thức: Nghiên cứu Mới với HAI Smartlink',
    excerpt: 'Các thử nghiệm lâm sàng gần đây đã chứng minh rằng kích thích âm thanh được điều khiển bởi AI trong các giai đoạn ngủ sâu có thể cải thiện đáng kể khả năng ghi nhớ và chức năng điều hành vào ngày hôm sau. Nghiên cứu mới nhất của chúng tôi khám phá cách HAI Smartlink...',
    date: '05 Tháng 1, 2026',
    author: 'Đội ngũ Khoa học',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTfkXRUsSlvKizfjC-D696-fYidBu7oFi5E2DolsBn4tAf7a-NMDW-b6aAjuUvVpGWhsSPWivn2qgvM8KfkIus0tEe1fYGQNutXmYfCKzIWS42rkTGP343tJogYCl3toYxUlo0I5Wk4_Q6-f45mzv8t7uZua3NH_RnO77aViMhgDoubMWjPvv-8xBDfK2Zj_CMqcL3-Y_hD6UlOMdaeXwP9HyllYzKYmZ968sknvqw09jRzVbEG-oYDHSwfaTJndnK3y7mWALOF1A',
    imageAlt: 'Mọi người làm việc với dữ liệu thần kinh',
    slug: 'deep-sleep-cognitive-function-research'
  },
  {
    id: 3,
    title: 'Sự Tiến hóa của Công nghệ Não Bộ Đeo được: Từ Phòng thí nghiệm Đến Phòng khách',
    excerpt: 'Neurofeedback từng yêu cầu thiết bị cồng kềnh và giám sát chuyên nghiệp. Ngày nay, công nghệ EEG cấp tiêu dùng đang làm cho việc huấn luyện não tinh vi trở nên dễ tiếp cận với mọi người. Chúng tôi truy tìm lịch sử phát triển EEG và nơi ngành công nghiệp đang...',
    date: '22 Tháng 12, 2025',
    author: 'TS. Alan Chen',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTvymXY6IPrqXdpy14iLiSXckfRpxEGm_j-K7dwEToFoVjbie5YzLKuLCOZ1uTuy8TW5nYlmcRAXRm8F8BQB91WBjkt7Jh6PD-pHiUZSjKHhK4Yi8n7tExCi2nlq2Fz9w-iVIevMecIdGcMoUIZIqbkfip8DXDufSKygq1ZaX0AcnRxDqEPqeqROG2T6po8uAtxAK64rWZ9SC8GdXqWgeC_RxlpKIyY66HuQxRCikp0a29pRrruUzn8H7BCkK7Qa-QXK8hazjQcGw',
    imageAlt: 'Người thiền định với thiết bị đầu sang trọng',
    slug: 'evolution-wearable-brain-tech'
  }
];

const BlogPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 3;
  const totalPages = Math.ceil(blogPosts.length / postsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Hero Banner Image - Full Screen */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/blog/Hero-banner-blog.jpg"
            alt="Hero Banner Blog"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Content */}
        <div className="relative z-20 w-full min-h-screen flex items-center justify-center px-6">
          <div className="max-w-7xl text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Blog
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-8">
              Khám phá những điều mới nhất về công nghệ thần kinh, khoa học giấc ngủ và tương lai của hiệu suất con người đỉnh cao.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#blog-posts"
                className="bg-white text-black py-3 px-8 rounded-xl font-semibold hover:bg-gray-100 transition-all hover:scale-105 whitespace-nowrap inline-flex items-center justify-center"
              >
                Khám phá bài viết
              </Link>
              <Link
                href="/product"
                className="border-2 border-white/30 text-white py-3 px-8 rounded-xl font-semibold hover:bg-white/10 transition-all whitespace-nowrap inline-flex items-center justify-center"
              >
                Xem sản phẩm
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main id="blog-posts" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">

        {/* Blog Posts */}
        <div className="space-y-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg flex flex-col md:flex-row border border-gray-200 dark:border-gray-700 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-300 group"
            >
              {/* Image Section */}
              <div className="md:w-5/12 relative overflow-hidden h-64 md:h-auto">
                <div className="relative w-full h-full min-h-[300px]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Content Section */}
              <div className="md:w-7/12 p-8 md:p-10 flex flex-col justify-center relative">
                {/* Date Badge */}
                <div className="absolute top-8 right-8 text-sm font-medium text-gray-400 dark:text-gray-500">
                  {post.date}
                </div>

                {/* Title */}
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 leading-tight pr-20">
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Author */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mb-8">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 italic">
                    Viết bởi:{' '}
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400 not-italic">
                      {post.author}
                    </span>
                  </p>
                </div>

                {/* Read More Button */}
                <div className="mt-auto">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="bg-white text-black py-3 px-8 rounded-xl font-semibold hover:bg-gray-100 transition-all hover:scale-105 whitespace-nowrap inline-block"
                  >
                    Đọc thêm
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-16 flex justify-center items-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Trang trước"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold transition ${
                currentPage === page
                  ? 'bg-gradient-to-r text-black'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Trang sau"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPage;

