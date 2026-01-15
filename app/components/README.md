# SleepWell - Trang chủ ứng dụng giấc ngủ

Component trang chủ Next.js cho ứng dụng giấc ngủ thông minh với theme màu trắng, được chia thành các component modules.

## Cấu trúc thư mục

```
/
├── page.tsx                      # Main page component
├── components/
│   ├── Navigation.tsx            # Header navigation
│   ├── HeroSection.tsx          # Hero với app screenshot
│   ├── FeaturesSection.tsx      # 10 tính năng với UI mockups
│   ├── HowItWorks.tsx           # 3 bước hoạt động
│   ├── Testimonials.tsx         # Đánh giá người dùng
│   ├── CTASection.tsx           # Pricing & CTA
│   └── Footer.tsx               # Footer với links
└── README.md
```

## Các Section chính

### 1. Navigation
- Fixed header với backdrop blur
- Menu links
- CTA button
- Mobile responsive

### 2. HeroSection
- Tiêu đề lớn với gradient text
- 2 CTA buttons (Tải app, Xem demo)
- **Phone mockup với app screenshot** (placeholder included)
- Floating cards (achievement badges)
- Stats grid (4 metrics)
- Trust indicators

**Placeholder hình ảnh:**
- `/images/app-screenshot-hero.png` - Screenshot ứng dụng chính

### 3. FeaturesSection
10 tính năng với UI mockups tương tác:
1. Vào giấc nhanh - Nhạc 412Hz
2. Tăng cường ngủ sâu - Chu kỳ REM
3. Thức dậy tỉnh táo - Báo thức thông minh
4. Báo động bất thường - Giám sát sức khỏe
5. Chấm điểm giấc ngủ - Nhật ký & điểm số
6. Trợ lý AI - Lên kế hoạch
7. Bài test giấc ngủ
8. Nhắc uống thuốc
9. Game huấn luyện não
10. Tư vấn sức khỏe tinh thần

### 4. HowItWorks
3 bước với:
- Icon minh họa
- **Image placeholders cho mỗi bước**
- Mô tả chi tiết
- Arrow connectors

**Placeholder hình ảnh:**
- `/images/how-it-works-1.png` - Tải & cài đặt
- `/images/how-it-works-2.png` - Theo dõi giấc ngủ
- `/images/how-it-works-3.png` - Nhận insights

### 5. Testimonials
- Overall rating stats
- 6 testimonial cards với avatar
- **Video testimonial section** (3 video placeholders)
- Rating stars

**Placeholder hình ảnh:**
- `/images/avatars/[0-5].jpg` - User avatars
- `/images/video-thumbnails/[1-3].jpg` - Video thumbnails

### 6. CTASection
- Pricing card với features list
- Comparison table (Free vs Premium)
- Trust badges
- Money-back guarantee
- FAQ links

### 7. Footer
- Company info với contact
- **App download badges** (App Store, Google Play)
- Product links
- Company links
- Support links
- Newsletter signup
- Social media icons
- Certifications

## Cài đặt

### 1. Cài đặt dependencies

```bash
npm install lucide-react
# hoặc
yarn add lucide-react
```

### 2. Copy components vào project

Sao chép toàn bộ folder `components/` vào Next.js project của bạn.

### 3. Sử dụng

```tsx
// app/page.tsx hoặc pages/index.tsx
import SleepAppHomepage from './page';

export default function Home() {
  return <SleepAppHomepage />;
}
```

## Thay thế hình ảnh

Các file component đã có placeholders cho hình ảnh. Khi có hình thật, uncomment các dòng `Image` component và comment lại placeholder:

### HeroSection.tsx
```tsx
// Uncomment khi có hình
<Image 
  src="/images/app-screenshot-hero.png" 
  alt="SleepWell App Interface"
  width={400}
  height={600}
  className="rounded-2xl"
/>
```

### HowItWorks.tsx
```tsx
// Uncomment khi có hình
<Image 
  src={`/images/how-it-works-${index + 1}.png`}
  alt={item.title}
  width={400}
  height={300}
  className="rounded-xl"
/>
```

### Testimonials.tsx
```tsx
// Avatar
<Image 
  src={`/images/avatars/${index}.jpg`}
  alt={testimonial.name}
  width={48}
  height={48}
  className="rounded-full"
/>

// Video thumbnails
<Image 
  src={`/images/video-thumbnails/${i}.jpg`}
  alt={`Video testimonial ${i}`}
  width={400}
  height={225}
  className="rounded-2xl"
/>
```

## Danh sách hình ảnh cần chuẩn bị

### Hero Section (1 ảnh)
- `app-screenshot-hero.png` - 400x600px - Screenshot app chính

### How It Works (3 ảnh)
- `how-it-works-1.png` - 400x300px - Màn hình setup
- `how-it-works-2.png` - 400x300px - Màn hình tracking
- `how-it-works-3.png` - 400x300px - Màn hình insights

### Testimonials (9 ảnh)
- `avatars/0-5.jpg` - 48x48px - Avatar người dùng (6 ảnh)
- `video-thumbnails/1-3.jpg` - 400x225px - Thumbnails video (3 ảnh)

**Tổng: 13 hình ảnh**

## Customization

### Màu sắc
Component sử dụng Tailwind gradient classes. Thay đổi trong từng component:

```tsx
// Gradient chính
className="bg-gradient-to-r from-indigo-600 to-purple-600"

// Có thể đổi sang
className="bg-gradient-to-r from-blue-600 to-cyan-600"
```

### Nội dung
Tất cả content được define trong các component tương ứng:
- **Navigation**: Menu items
- **HeroSection**: Title, description, stats
- **FeaturesSection**: Features array
- **HowItWorks**: Steps array
- **Testimonials**: Testimonials array
- **CTASection**: Pricing, features list
- **Footer**: Links, company info

### Thêm/bớt sections
Edit file `page.tsx`:

```tsx
const SleepAppHomepage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      {/* Thêm section mới ở đây */}
      <FeaturesSection />
      {/* hoặc comment để ẩn section */}
      {/* <HowItWorks /> */}
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
};
```

## Responsive Design

Tất cả components responsive với breakpoints:
- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

## Animation & Interactions

- Hover effects trên buttons và cards
- Smooth transitions
- Interactive feature selector trong FeaturesSection
- Floating animations trong HeroSection
- Gradient backgrounds với blur effects

## Performance Tips

1. **Lazy load images**: Sử dụng Next.js Image component
2. **Code splitting**: Components tự động được split
3. **Optimize fonts**: Sử dụng Next.js font optimization
4. **Minimize re-renders**: Các components đã được optimize

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Hỗ trợ

Nếu cần hỗ trợ, vui lòng tạo issue hoặc liên hệ team.
