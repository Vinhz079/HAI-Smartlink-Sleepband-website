'use client';

import React, { use, useState, useEffect } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { User, CalendarDays, Clock, ArrowLeft, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  image: string;
  imageAlt: string;
  slug: string;
  readingTime: string;
  tags: string[];
}

// Blog post data - in a real app, this would come from a CMS or API
const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Earable Neuroscience and Tonino Lamborghini Announce Strategic Partnership To Redefine Luxury Healthy Lifestyle',
    excerpt: 'Earable® Neuroscience, the pioneering neurotechnology company behind the award-winning FRENZ Brainband, today announced a strategic partnership with Tonino Lamborghini...',
    content: `
      <p class="lead text-xl md:text-2xl text-gray-700 dark:text-gray-300 font-medium leading-relaxed mb-8">
        Earable® Neuroscience, the pioneering neurotechnology company behind the award-winning FRENZ Brainband, today announced a strategic partnership with Tonino Lamborghini, the iconic Italian lifestyle brand known for its Italian heritage, pioneering spirit, and luxury aesthetics.
      </p>

      <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-12 mb-6">The Convergence of Technology and Luxury</h2>
      <p class="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
        This partnership represents a significant milestone in the evolution of wearable technology. By combining Earable's cutting-edge neuroscientific research with Tonino Lamborghini's legendary design language, the two companies are set to create a new category of "Luxury Wellness Tech."
      </p>
      <p class="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
        The collaboration focuses on integrating advanced EEG (electroencephalogram) sensors into high-end lifestyle accessories, allowing users to monitor and optimize their cognitive states with unprecedented elegance.
      </p>

      <blockquote class="border-l-4 border-cyan-400 italic bg-cyan-50 dark:bg-cyan-900/20 p-6 md:p-8 rounded-r-xl my-8 text-lg text-gray-800 dark:text-gray-200">
        "Our mission has always been to bring the power of neuroscience to everyday life. Partnering with Tonino Lamborghini allows us to reach a community that values both peak performance and exquisite craftsmanship."
      </blockquote>

      <h2 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-12 mb-6">Advancing Sleep Science</h2>
      <p class="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
        A primary focus of this strategic alliance is the enhancement of sleep quality through neuro-responsive audio. The FRENZ Brainband's AI-driven platform will be further refined to provide personalized sleep enhancement programs tailored for high-achievers.
      </p>
      <ul class="list-disc list-inside space-y-3 mb-8 text-lg text-gray-700 dark:text-gray-300 ml-4">
        <li>Real-time brainwave monitoring for precise sleep staging</li>
        <li>Bone-conduction audio delivery for non-intrusive sound stimulation</li>
        <li>Predictive algorithms that anticipate cognitive fatigue</li>
      </ul>

      <h3 class="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-10 mb-6">The Future of Cognitive Performance</h3>
      <p class="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
        Beyond sleep, the partnership aims to address focus and relaxation during high-stress environments. The upcoming "Lamborghini Edition" of the Brainband will feature specialized meditation protocols designed for the modern professional.
      </p>
    `,
    date: 'January 12, 2026',
    author: 'Earable Media',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc1tCs6B3qoUvZ5YgTQlZl_NuFQc7IvXZC6y6Ljk1fc8yk7e8JjAsfSPkeazs4IsvWxGiJFk0Bz-M3AXRR4xfiOtJDwUV7C1owWiYyyk-JAV8vKpgC6RZBbXMV403pNvhz2oUcTWCrI3PyH4dbaG25Jo4jH8_NFxFD0zU-cFZyiFh9AecShgrJdFuLpOTJk3xSVOK5R8ZM9xcCrvKdQY-dkK-gV4SPd9cU9qaDirFkKojwdwlXYP6m7kkbSdWBAQJ-o-4k_7zhXfY',
    imageAlt: 'Futuristic technology concept',
    slug: 'hai-smartlink-tonino-lamborghini-partnership',
    readingTime: '6 min read',
    tags: ['Neurotech', 'Partnership', 'Lifestyle', 'Sleep Science']
  },
  {
    id: 2,
    title: 'How Deep Sleep Enhances Cognitive Function',
    excerpt: 'Recent clinical trials have demonstrated that AI-driven audio stimulation during deep sleep stages can significantly improve memory retention and executive function the following day...',
    content: '<p>Content for post 2...</p>',
    date: 'January 5, 2026',
    author: 'Science Team',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTfkXRUsSlvKizfjC-D696-fYidBu7oFi5E2DolsBn4tAf7a-NMDW-b6aAjuUvVpGWhsSPWivn2qgvM8KfkIus0tEe1fYGQNutXmYfCKzIWS42rkTGP343tJogYCl3toYxUlo0I5Wk4_Q6-f45mzv8t7uZua3NH_RnO77aViMhgDoubMWjPvv-8xBDfK2Zj_CMqcL3-Y_hD6UlOMdaeXwP9HyllYzKYmZ968sknvqw09jRzVbEG-oYDHSwfaTJndnK3y7mWALOF1A',
    imageAlt: 'People working with neural data',
    slug: 'deep-sleep-cognitive-function-research',
    readingTime: '5 min read',
    tags: ['Sleep Science', 'Research', 'Cognitive Function']
  },
  {
    id: 3,
    title: 'The Evolution of Wearable Brain Tech',
    excerpt: 'Neurofeedback once required bulky equipment and professional supervision. Today, consumer-grade EEG technology is making sophisticated brain training accessible to everyone...',
    content: '<p>Content for post 3...</p>',
    date: 'December 22, 2025',
    author: 'Dr. Alan Chen',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTvymXY6IPrqXdpy14iLiSXckfRpxEGm_j-K7dwEToFoVjbie5YzLKuLCOZ1uTuy8TW5nYlmcRAXRm8F8BQB91WBjkt7Jh6PD-pHiUZSjKHhK4Yi8n7tExCi2nlq2Fz9w-iVIevMecIdGcMoUIZIqbkfip8DXDufSKygq1ZaX0AcnRxDqEPqeqROG2T6po8uAtxAK64rWZ9SC8GdXqWgeC_RxlpKIyY66HuQxRCikp0a29pRrruUzn8H7BCkK7Qa-QXK8hazjQcGw',
    imageAlt: 'Person meditating with luxury head device',
    slug: 'evolution-wearable-brain-tech',
    readingTime: '7 min read',
    tags: ['Technology', 'Wearables', 'EEG']
  }
];

const relatedPosts = [
  {
    id: 2,
    title: 'How Deep Sleep Enhances Cognitive Function',
    date: 'Jan 05, 2026',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTfkXRUsSlvKizfjC-D696-fYidBu7oFi5E2DolsBn4tAf7a-NMDW-b6aAjuUvVpGWhsSPWivn2qgvM8KfkIus0tEe1fYGQNutXmYfCKzIWS42rkTGP343tJogYCl3toYxUlo0I5Wk4_Q6-f45mzv8t7uZua3NH_RnO77aViMhgDoubMWjPvv-8xBDfK2Zj_CMqcL3-Y_hD6UlOMdaeXwP9HyllYzKYmZ968sknvqw09jRzVbEG-oYDHSwfaTJndnK3y7mWALOF1A',
    slug: 'deep-sleep-cognitive-function-research'
  },
  {
    id: 3,
    title: 'The Evolution of Wearable Brain Tech',
    date: 'Dec 22, 2025',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTvymXY6IPrqXdpy14iLiSXckfRpxEGm_j-K7dwEToFoVjbie5YzLKuLCOZ1uTuy8TW5nYlmcRAXRm8F8BQB91WBjkt7Jh6PD-pHiUZSjKHhK4Yi8n7tExCi2nlq2Fz9w-iVIevMecIdGcMoUIZIqbkfip8DXDufSKygq1ZaX0AcnRxDqEPqeqROG2T6po8uAtxAK64rWZ9SC8GdXqWgeC_RxlpKIyY66HuQxRCikp0a29pRrruUzn8H7BCkK7Qa-QXK8hazjQcGw',
    slug: 'evolution-wearable-brain-tech'
  },
  {
    id: 1,
    title: 'AI in Neurofeedback: A New Era',
    date: 'Nov 15, 2025',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc1tCs6B3qoUvZ5YgTQlZl_NuFQc7IvXZC6y6Ljk1fc8yk7e8JjAsfSPkeazs4IsvWxGiJFk0Bz-M3AXRR4xfiOtJDwUV7C1owWiYyyk-JAV8vKpgC6RZBbXMV403pNvhz2oUcTWCrI3PyH4dbaG25Jo4jH8_NFxFD0zU-cFZyiFh9AecShgrJdFuLpOTJk3xSVOK5R8ZM9xcCrvKdQY-dkK-gV4SPd9cU9qaDirFkKojwdwlXYP6m7kkbSdWBAQJ-o-4k_7zhXfY',
    slug: 'ai-neurofeedback-new-era'
  }
];

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const BlogPostPage = ({ params }: BlogPostPageProps) => {
  const { slug } = use(params);
  const post = blogPosts.find(p => p.slug === slug);
  
  // Newsletter form state
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Tự động ẩn thông báo sau 5 giây
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setMessage({ type: 'error', text: 'Vui lòng nhập email hợp lệ' });
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: data.message || 'Đăng ký thành công!' });
        setEmail('');
      } else {
        setMessage({ type: 'error', text: data.error || 'Có lỗi xảy ra. Vui lòng thử lại.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Có lỗi xảy ra. Vui lòng thử lại sau.' });
    } finally {
      setIsLoading(false);
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navigation />
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Post Not Found</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link href="/blog" className="text-indigo-600 dark:text-indigo-400 hover:underline">
            ← Back to Blog
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navigation />

      {/* Hero Image - Full Screen */}
      <div className="relative w-full h-screen">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          className="object-cover"
          priority
        />
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* Header */}
        <header className="mb-12">
          {/* Back Button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Back to Blog</span>
          </Link>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-8 leading-tight">
            {post.title}
          </h1>

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-6 py-6 border-y border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">Author</p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">{post.author}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400">
                <CalendarDays className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">Date</p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">{post.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold">Reading Time</p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">{post.readingTime}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <article
              className="prose prose-lg lg:prose-xl dark:prose-invert max-w-none prose-headings:text-gray-900 dark:prose-headings:text-white prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-strong:text-gray-900 dark:prose-strong:text-white prose-ul:text-gray-700 dark:prose-ul:text-gray-300 prose-li:text-gray-700 dark:prose-li:text-gray-300 prose-blockquote:border-l-4 prose-blockquote:border-cyan-400 prose-blockquote:italic prose-blockquote:bg-cyan-50 dark:prose-blockquote:bg-cyan-900/20 prose-blockquote:p-6 prose-blockquote:rounded-r-xl prose-blockquote:text-gray-800 dark:prose-blockquote:text-gray-200"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Related Posts */}
            <div className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-2xl border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Related Posts</h3>
              <div className="space-y-6">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.id}
                    href={`/blog/${relatedPost.slug}`}
                    className="group flex gap-4"
                  >
                    <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden">
                      <Image
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2 leading-snug">
                        {relatedPost.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{relatedPost.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
                <Link
                  href="/blog"
                  className="w-full py-3 rounded-full border-2 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 font-bold text-sm hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-400 dark:hover:text-white transition-all flex items-center justify-center"
                >
                  View all posts
                </Link>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-gradient-to-r from-cyan-400 to-indigo-600 p-8 rounded-2xl text-white">
              <h3 className="text-xl font-bold mb-3">Bắt kịp thông tin</h3>
              <p className="text-white/90 text-sm mb-6 leading-relaxed">
              Nhận xu hướng mới nhất về neurotech qua email của bạn.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <input
                  type="email"
                  value={email || ''}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email của bạn"
                  disabled={isLoading}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 placeholder-white/60 focus:ring-2 focus:ring-white outline-none transition-all text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  required
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-white text-indigo-600 font-bold py-3 rounded-xl hover:bg-opacity-90 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Đang xử lý...</span>
                    </>
                  ) : (
                    'Đăng ký'
                  )}
                </button>
                {message && (
                  <div
                    className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg ${
                      message.type === 'success'
                        ? 'bg-green-500/20 text-green-100 border border-green-400/30'
                        : 'bg-red-500/20 text-red-100 border border-red-400/30'
                    }`}
                  >
                    {message.type === 'success' ? (
                      <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    )}
                    <span>{message.text}</span>
                  </div>
                )}
              </form>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPostPage;

