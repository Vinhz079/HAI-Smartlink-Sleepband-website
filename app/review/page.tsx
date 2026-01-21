'use client';

import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Image from 'next/image';
import { Award, Video, FileText, AlertCircle, Trophy } from 'lucide-react';
import Testimonials from '../components/Testimonials';

// Video Card Component
const VideoCard = ({ videoId }: { videoId: string }) => {
    return (
        <div className="bg-gray-900 rounded-xl overflow-hidden border-2 border-gray-300 hover:border-indigo-400 transition-colors">
            <div className="aspect-video bg-gray-800 relative">
                <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${videoId}`}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
        </div>
    );
};

// Certificate Card Component
const CertificateCard = ({ index }: { index: number }) => {
    const [imageError, setImageError] = useState(false);
    const imagePath = `/images/review/certificate-${index}.jpg`;

    return (
        <div className="bg-gray-100 rounded-xl overflow-hidden border-2 border-dashed border-gray-300 hover:border-indigo-400 transition-colors min-h-[400px]">
            {!imageError ? (
                <div className="relative w-full h-full min-h-[400px]">
                    <Image
                        src={imagePath}
                        alt={`Chứng chỉ kiểm định chất lượng ${index}`}
                        fill
                        className="object-cover"
                        onError={() => setImageError(true)}
                        onLoad={() => setImageError(false)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
                </div>
            ) : (
                <div className="p-8 flex flex-col items-center justify-center min-h-[400px]">
                    <div className="text-center">
                        <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Award className="w-10 h-10 text-gray-500" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">
                            Chứng chỉ #{index}
                        </h3>
                        <p className="text-sm text-gray-500 mb-4">
                            Hình ảnh sẽ được cập nhật
                        </p>
                        <div className="text-xs text-gray-400">
                            {imagePath}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const ReviewPage = () => {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center">
                {/* Hero Banner Image - Full Screen */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/review/Hero-banner-review.jpg"
                        alt="Hero Banner Review"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>

                {/* Content */}
                <div className="relative z-20 w-full min-h-screen flex items-center justify-center px-6">
                    <div className="max-w-7xl text-center">
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                            Chứng nhận & Đánh giá chất lượng
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                            Khám phá các giá trị và sự công nhận của sản phẩm HAI Smartlink đã đem đến cho từng khách hàng
                        </p>
                    </div>
                </div>

            </section>

            {/* Videos Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-3 mb-12">
                        <Video className="w-8 h-8 text-indigo-600" />
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Video minh họa sử dụng sản phẩm
                        </h2>
                    </div>

                    {/* YouTube Videos */}
                    <div className="grid md:grid-cols-2 gap-8">
                        <VideoCard videoId="bY-uQpZ_j4k" />
                        <VideoCard videoId="CW_qPIfsxWo" />
                    </div>

                </div>
            </section>

            <Testimonials />

            {/* Certificates Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-3 mb-12">
                        <Trophy className="w-8 h-8 text-indigo-600" />
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Các giải thưởng đạt được
                        </h2>
                    </div>


                    {/* Certificates Display */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map((item) => (
                            <CertificateCard key={item} index={item} />
                        ))}
                    </div>

                </div>
            </section>
            
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-3 mb-12">
                        <Award className="w-8 h-8 text-indigo-600" />
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Chứng chỉ kiểm định chất lượng
                        </h2>
                    </div>


                    {/* Certificates Display */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map((item) => (
                            <CertificateCard key={item} index={item} />
                        ))}
                    </div>

                </div>
            </section>
            
            {/* Call to Action */}
            {/* <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Đặt hàng ngay để nhận sản phẩm chính thức
                    </h2>
                    <p className="text-xl text-white/90 mb-8">
                        Trải nghiệm công nghệ theo dõi giấc ngủ tiên tiến với HAI Smartlink
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/product"
                            className="bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition hover:scale-105"
                        >
                            Xem sản phẩm
                        </a>
                        <a
                            href="/#pricing"
                            className="bg-indigo-700 text-white px-8 py-4 rounded-full font-semibold hover:bg-indigo-800 transition hover:scale-105 border-2 border-white/20"
                        >
                            Mua ngay
                        </a>
                    </div>
                </div>
            </section> */}

            <Footer />
        </div>
    );
};

export default ReviewPage;

