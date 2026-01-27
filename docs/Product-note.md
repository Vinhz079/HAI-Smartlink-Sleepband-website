#Lưu ý trước khi deploy

1. Thanh toán Stripe
Nhập lại product key, secret key chuẩn trong env
Nhập key webhook
Thêm sản phẩm trên stripe dashboard (Xem lưu ý: docs\Product-note.md)
Nhập price key 

Quy trình thanh toán:
Lấy giá từ stripe theo product id -> Chọn mệnh giá có trong price id -> Tính tổng checkout -> Xử lí tạo csrf, k lấy giá từ client,... nhận webhook từ stripe -> Webhook success mới vào trang success

*Lưu ý: 
Khi thêm sản phẩm stripe cần nhập chuẩn tên, căn chỉnh từng đơn vị tiền tệ trước khi tạo và thêm đơn vị tiền tệ trên cùng 1 sản phẩm (product ID) để chọn được tất cả các đơn vị tiền tệ mà Stripe hỗ trợ (VND/USD/EUR/...). 
Stripe sẽ tự quy đổi USD và lấy phí xử lý trên mỗi giao dịch

2. Mailchimp free tier
Max 500-1000 contacts
500 mails/ months

Nhập các trường trong env

Chức năng: nhận mail đăng kí, quản lý nhập xuất danh sách mail, gửi mail cho người dùng, báo cáo...

3. Bổ sung & chỉnh sửa
Pre-deploy cho marketing:
Ảnh ứng dụng: các bước sử dụng (Ảnh kèm phụ đề 3 bước)
Ảnh sản phẩm: ảnh mua hàng, checkout, Technology
Video: review app
Chỉnh sửa nội dung: thông tin liên lạc, các section, blog, chính sách bảo mật, pháp lí, giới thiệu

Ẩn: review, giới thiệu
Full:
Icon brand
Đổi phần mô tả app: Hợp lí SEO
Link tải app
SEO


