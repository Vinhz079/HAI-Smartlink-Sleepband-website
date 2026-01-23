NHỮNG LƯU Ý QUAN TRỌNG KHI TẠO PRODUCT (STRIPE)

Tóm tắt: Stripe tạo sản phẩm k cho xóa khi đã có giao dịch, chỉ cho tạo giá mới gắn với sản phẩm nên lưu ý khi đặt tên tránh làm rối danh sách sản phẩm.

1️⃣ Product = danh tính sản phẩm (đặt càng “bền” càng tốt)

👉 KHÔNG đặt tên theo giá / chương trình / thời gian

❌ Sai:

Sleep Band 2.990.000

Sleep Band Sale Tết

Sleep Band v1

✅ Đúng:

Sleep Band

Sleep Band Pro

📌 Giá & campaign → để ở Price, không phải Product

2️⃣ 1 sản phẩm thật = 1 Product

❌ Đừng tạo:

Sleep Band Jan

Sleep Band Feb

👉 Điều này làm:

loạn dashboard

khó quản lý

không xóa được

3️⃣ Image & description nên set sớm

Vì:

Checkout Stripe sẽ hiển thị

Invoice / email Stripe dùng luôn

📌 Nên:

1 ảnh đại diện chuẩn

Không cần nhiều ảnh

4️⃣ Metadata – CỨ DÙNG NGAY TỪ ĐẦU (rất giá trị về sau)

Ví dụ:

metadata:
  internal_code: SLEEPBAND
  category: wearable
  version: v1


👉 Sau này:

webhook

báo cáo

export data
→ cực kỳ tiện

5️⃣ KHÔNG tạo Product trong lúc đang test linh tinh

Khi test:

dùng Test mode

đặt tên có prefix rõ ràng

Ví dụ:

[TEST] Sleep Band


👉 Đỡ rác Live mode

6️⃣ Currency không thuộc Product → thuộc Price

❌ Đừng nghĩ:

“Product này bán VND”

👉 Sai
✔ Product không có currency

Currency → quyết định ở Price

7️⃣ Product không ảnh hưởng bảo mật giá

Nhiều người hiểu nhầm:

“Product ID có quan trọng cho bảo mật không?”

👉 KHÔNG

Bảo mật giá nằm ở Price ID

Product chỉ là mô tả

8️⃣ Product nên được tái sử dụng lâu dài

Best practice:

Product tồn tại nhiều năm

Price thay đổi theo thời gian

9️⃣ KHÔNG cần tạo Product bằng code nếu không cần automation

Dashboard là đủ cho:

landing page

MVP

bán 1 sản phẩm

10️⃣ Checklist nhanh trước khi bấm “Save Product”

Trước khi tạo Product, tự hỏi:

 Tên này dùng được vài năm không?

 Có dính giá / campaign không?

 Có cần đổi tên sau này không?

 Có nên thêm metadata không?

Nếu trả lời OK → tạo

🎯 KẾT LUẬN (1 câu nhớ)

Product tạo 1 lần – dùng lâu dài – đừng gắn giá hay campaign vào tên


*Những thứ BẮT BUỘC để tránh Stripe khóa

Cái này cực quan trọng ⚠️

Trên landing page phải có:

Business name

Email support

Refund / return policy

Shipping policy (thời gian, quốc gia)

Không nói mập mờ kiểu “instant delivery” cho hàng vật lý

👉 80% case Stripe bị khóa là do landing page thiếu thông tin, không phải do code.