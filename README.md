# H-Meal (React + Vite)

## Chạy trên máy
1. Cài Node.js bản LTS từ nodejs.org (nếu chưa có), rồi mở lại VS Code.
2. Mở thư mục này bằng VS Code, mở Terminal (`Ctrl+``) và chạy:
   ```
   npm install
   npm run dev
   ```
3. Mở địa chỉ hiện trong Terminal (thường là `http://localhost:5173`). Sửa code và lưu là trang tự cập nhật.

## Đưa lên GitHub Pages
1. Đẩy toàn bộ thư mục này (không gồm `node_modules`, đã có `.gitignore`) lên một repository GitHub, nhánh `main`.
2. Vào **Settings > Pages**, ở mục **Source** chọn **GitHub Actions**.
3. Mỗi lần đẩy code, GitHub tự build và cập nhật trang (xem tiến trình ở tab **Actions**).
   Nếu đăng nhập Firebase, nhớ thêm tên miền `ten-nguoi-dung.github.io` vào Authorized domains.

## Cấu trúc
- `src/data/products.js`: 30 sản phẩm (mã, tên, dung tích, mô tả, giá bán, giá gốc, ảnh). Sửa giá hay thêm/bớt sản phẩm ở đây
- `src/data/content.js`: số hotline, các slide trang chủ, nội dung chính sách
- `src/assets/`: ảnh banner và ảnh dòng sản phẩm (`line-*.jpg`)
- `src/assets/products/`: ảnh giới thiệu riêng cho 27 sản phẩm, tên file là mã sản phẩm viết thường (ví dụ `hm-c09.jpg`). Có ảnh chụp thật thì ghi đè file cùng tên là xong, tỷ lệ ảnh nên là 4:3
- Mỗi sản phẩm có trang riêng, địa chỉ dạng `#/san-pham/HM-O12`
- `src/lib/promo.js`: quy tắc khuyến mãi (giảm 140K đơn từ 499K, giảm 200K ngày 24–25/12, miễn phí vận chuyển)
- `src/components/`: Carousel (trang chủ), ProductSection (tìm kiếm + danh sách), ProductPage (trang sản phẩm), Reviews (đánh giá), SiteFooter (chính sách + liên hệ), CartDrawer, AccountDrawer
- `src/hooks/`: giỏ hàng (CartContext) và đăng nhập (useAuth)
- `src/lib/`: đơn hàng, email, QR, Firebase, điều hướng (router.js)
- `src/styles.css`: màu sắc và kiểu dáng (đổi màu thương hiệu ở đầu file)

## Đánh giá sản phẩm (cần cập nhật Rules)
Phần đánh giá lưu trong Firestore nên **phải dán lại file `firestore.rules` mới** (Firebase > Firestore Database > tab Rules > dán > Publish), nếu không khách sẽ không gửi được đánh giá.
- Chỉ khách đã đăng nhập và có đơn hàng chứa sản phẩm đó (đơn đặt khi đã đăng nhập) mới thấy form đánh giá.
- Trang web tự kiểm tra việc đã mua. Firestore Rules không kiểm tra được điều này, nên người rành kỹ thuật vẫn có thể gửi đánh giá bằng cách gọi trực tiếp. Muốn chặn hoàn toàn thì cần máy chủ riêng.
- Muốn xóa một đánh giá không phù hợp: Firebase > Firestore Database > collection `reviews` > xóa tài liệu đó.

## Giao diện Giáng Sinh tự bật/tắt
Tuyết, quả châu, cây thông, dải thông báo đếm ngược, khối quà tặng, slide Noel và lời chúc ở chân trang chỉ hiện từ **1/12 đến 31/12** mỗi năm, sau đó trang tự về giao diện thường.
- Đổi thời gian: sửa `XMAS_FROM` và `XMAS_TO` trong `src/lib/season.js`.
- Xem thử ngoài mùa lễ: thêm `?xmas=1` (bật) hoặc `?xmas=0` (tắt) vào cuối địa chỉ trang, ví dụ `.../H-Meal/?xmas=1`.
- Slide nào chỉ dành cho mùa lễ thì đánh dấu `xmas: true` trong `src/data/content.js`.

## Cấu hình
Mở `src/config.js`. Mục nào để trống thì tính năng đó tự tắt, trang vẫn chạy.

## 1. Nhận đơn qua Google Sheets (SHEET_URL)
1. Tạo một Google Sheets mới. Vào **Tiện ích mở rộng > Apps Script**.
2. Xóa code mẫu, dán nội dung file `apps-script/Code.gs`, bấm Lưu.
3. Bấm **Triển khai > Tùy chọn triển khai mới > Ứng dụng web**.
   Thực thi bằng: **Tôi**. Ai có quyền truy cập: **Bất kỳ ai**. Bấm Triển khai và cấp quyền.
4. Copy **URL ứng dụng web** dán vào `SHEET_URL`.
5. Khi sửa `Code.gs` sau này, phải **Triển khai > Quản lý > Phiên bản mới** thì mới có hiệu lực.

## 2. Chuyển khoản QR (BANK)
Điền `bankId` (mã ngân hàng viết thường như `vcb`, `mbbank`, `acb`, `tpbank`), `accountNo`, `accountName`.
Khách chọn "Chuyển khoản QR" sẽ thấy mã QR có sẵn số tiền và mã đơn. Bạn tự đối chiếu sao kê ngân hàng với mã đơn.

## 3. Đăng nhập Google + lưu thông tin khách (FIREBASE)
1. Vào console.firebase.google.com, tạo dự án.
2. **Authentication > Sign-in method**: bật **Google**.
3. **Authentication > Settings > Authorized domains**: thêm `127.0.0.1` (để chạy thử bằng Live Server)
   và tên miền trang của bạn (ví dụ `ten-nguoi-dung.github.io`).
4. **Firestore Database**: tạo database, rồi vào tab **Rules**, dán nội dung file `firestore.rules`, bấm Publish.
5. **Project settings > Your apps > Web (</>)**: đăng ký ứng dụng web, copy 4 giá trị
   `apiKey`, `authDomain`, `projectId`, `appId` dán vào `FIREBASE` trong `src/config.js`.
   (Các giá trị này không phải mật khẩu, bảo mật nằm ở file Rules ở bước 4.)

Sau khi cấu hình, nút **Đăng nhập** hiện ở góc trên. Khách đăng nhập sẽ được điền sẵn thông tin ở lần mua sau.

Khách đăng nhập bấm **Tài khoản** để xem **lịch sử đơn hàng** và sửa thông tin giao hàng đã lưu.

Đơn hàng được lưu vào Firestore (collection `orders`) cho **cả khách chưa đăng nhập**. Bạn xem toàn bộ đơn trong Firebase Console > Firestore Database. Mỗi lần sửa `firestore.rules` phải dán lại vào tab **Rules** và bấm **Publish**.

## 4. Nhận email đơn hàng mới (EMAIL – dùng EmailJS)
Email nhận đơn đã điền sẵn trong `src/config.js` (`to`). Bạn cần tạo tài khoản EmailJS để lấy 3 giá trị còn lại:
1. Vào emailjs.com, đăng ký tài khoản.
2. **Email Services > Add New Service**, chọn Gmail và kết nối tài khoản Gmail dùng để gửi.
   Sau khi tạo, copy **Service ID** dán vào `serviceId`.
3. **Email Templates > Create New Template**. Điền:
   - **To Email:** `{{to_email}}`
   - **Subject:** `Đơn hàng mới {{order_code}} - H-Meal`
   - **Content:**
     ```
     Khách: {{customer_name}} - {{customer_phone}}
     Địa chỉ: {{customer_address}}
     Email khách: {{customer_email}}
     Sản phẩm: {{items}}
     Tổng cộng: {{total}}
     Thanh toán: {{payment}}
     Thời gian: {{created_at}}
     ```
   Lưu lại, copy **Template ID** dán vào `templateId`.
4. **Account > General**: copy **Public Key** dán vào `publicKey`.

Gói miễn phí của EmailJS có giới hạn số email mỗi tháng, bạn xem trên trang giá của họ.
