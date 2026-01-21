#Lưu ý trước khi deploy

1. Thanh toán Stripe
Nhập lại product key, secret key chuẩn trong env
Nhập key webhook
Thêm sản phẩm trên stripe dashboard (Xem lưu ý: docs\Product-note.md)
Nhập price key theo từng mệnh giá (VND/USD/EUR/...)

Quy trình thanh toán:
Lấy giá từ stripe theo product id -> Chọn mệnh giá có trong price id -> Tính tổng checkout -> Xử lí tạo csrf, k lấy giá từ client,... nhận webhook từ stripe -> Webhook success mới vào trang success

*Lưu ý: 
Khi thêm sản phẩm stripe cần nhập chuẩn tên, căn chỉnh từng đơn vị tiền tệ trước khi tạo và thêm đơn vị tiền tệ trên cùng 1 sản phẩm (product ID) để chọn được tất cả các đơn vị tiền tệ mà Stripe hỗ trợ. 
Stripe sẽ tự quy đổi USD và lấy phí xử lý trên mỗi giao dịch
