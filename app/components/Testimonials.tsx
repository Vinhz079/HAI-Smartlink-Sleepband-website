'use client';

import React from 'react';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Nguyễn Minh Anh',
      role: 'Product Manager',
      avatar: '👩‍💼',
      rating: 5,
      comment: 'SleepWell đã thay đổi hoàn toàn cách tôi ngủ. Tính năng phân tích chu kỳ REM giúp tôi thức dậy tỉnh táo hơn rất nhiều. Không còn cảm giác mệt mỏi buổi sáng nữa!',
      sleepImprovement: '+35%'
    },
    {
      name: 'Trần Quốc Bảo',
      role: 'Software Engineer',
      avatar: '👨‍💻',
      rating: 5,
      comment: 'Trợ lý AI thật sự hữu ích. Giờ tôi không còn lo lắng về công việc trước khi ngủ nữa. App giúp tôi lên kế hoạch cho ngày mai và yên tâm nghỉ ngơi.',
      sleepImprovement: '+42%'
    },
    {
      name: 'Lê Thị Mai',
      role: 'Giáo viên',
      avatar: '👩‍🏫',
      rating: 5,
      comment: 'Tính năng nhạc thư giãn 412Hz tuyệt vời! Tôi vào giấc ngủ nhanh hơn nhiều. Và việc theo dõi điểm số giúp tôi có động lực cải thiện giấc ngủ mỗi ngày.',
      sleepImprovement: '+28%'
    },
    {
      name: 'Phạm Văn Hùng',
      role: 'Doanh nhân',
      avatar: '👨‍💼',
      rating: 5,
      comment: 'Tôi đặc biệt thích tính năng cảnh báo sức khỏe. An tâm khi biết có người thân sẽ được thông báo nếu có vấn đề. Đầu tư xứng đáng cho sức khỏe!',
      sleepImprovement: '+38%'
    },
    {
      name: 'Hoàng Thu Hà',
      role: 'Marketing Manager',
      avatar: '👩‍💻',
      rating: 5,
      comment: 'Game huấn luyện não rất thú vị và hữu ích. Vừa giải trí vừa cải thiện trí nhớ. App này có mọi thứ tôi cần cho một giấc ngủ hoàn hảo.',
      sleepImprovement: '+31%'
    },
    {
      name: 'Đỗ Minh Tuấn',
      role: 'Designer',
      avatar: '👨‍🎨',
      rating: 5,
      comment: 'UI/UX tuyệt đẹp và dễ sử dụng. Báo cáo phân tích rất chi tiết và dễ hiểu. Tôi recommend cho tất cả bạn bè của mình!',
      sleepImprovement: '+45%'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Người dùng nói gì về chúng tôi
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Hàng nghìn người đã cải thiện giấc ngủ của họ
          </p>
          
          {/* Overall stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mb-12">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-3xl font-bold text-gray-900">4.9/5</p>
              <p className="text-sm text-gray-600">Trung bình đánh giá</p>
            </div>
            <div className="w-px h-16 bg-gray-300"></div>
            <div className="text-center">
              <p className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                15,000+
              </p>
              <p className="text-sm text-gray-600">Đánh giá 5 sao</p>
            </div>
            <div className="w-px h-16 bg-gray-300"></div>
            <div className="text-center">
              <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                +35%
              </p>
              <p className="text-sm text-gray-600">Cải thiện giấc ngủ TB</p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 group"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-indigo-200 mb-4" />

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.comment}"
              </p>

              {/* User info */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                    {/* Replace with Image when you have real photos */}
                    {/* <Image 
                      src={`/images/avatars/${index}.jpg`}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="rounded-full"
                    /> */}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">{testimonial.sleepImprovement}</p>
                  <p className="text-xs text-gray-500">cải thiện</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video testimonials placeholder */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Xem video review từ người dùng</h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Nghe trực tiếp những câu chuyện thành công từ cộng đồng người dùng SleepWell
          </p>
          
          {/* Video thumbnails placeholder */}
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm rounded-2xl aspect-video flex items-center justify-center cursor-pointer hover:bg-white/20 transition group"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition">
                    <svg className="w-6 h-6 text-indigo-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium">Video Review #{i}</p>
                </div>
                {/* Replace with actual video thumbnails */}
                {/* <Image 
                  src={`/images/video-thumbnails/${i}.jpg`}
                  alt={`Video testimonial ${i}`}
                  width={400}
                  height={225}
                  className="rounded-2xl"
                /> */}
              </div>
            ))}
          </div>

          <button className="mt-8 bg-white text-indigo-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition">
            Xem tất cả video
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
