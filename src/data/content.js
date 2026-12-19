// Nội dung trang: số hotline, các slide trang chủ, chính sách.
import lineup from "../assets/lineup.jpg";
import promoNoel from "../assets/promo-noel.jpg";
import officeDuo from "../assets/office-duo.jpg";
import officeBasic from "../assets/office-basic.jpg";
import lineAuto from "../assets/line-auto.jpg";

export const CONTACT = { phone: "0987654321", display: "0987 654 321" };

// kind: "hero" (chữ + ảnh), "banner" (ảnh khuyến mãi nguyên khổ), "promo" (thẻ khuyến mãi)
// xmas: true = chỉ hiện trong mùa Giáng Sinh (xem src/lib/season.js)
export const SLIDES = [
  { id: "hero", kind: "hero", image: lineup, alt: "Các dòng hộp cơm hâm nóng Hmeal",
    eyebrow: "Hộp cơm giữ nhiệt & hâm nóng", title: "Eat Smart – Work Better", text: "Hộp cơm hâm nóng cho văn phòng, xe hơi và mọi chuyến đi.", cta: "Xem sản phẩm" },
  { id: "noel", kind: "banner", xmas: true, image: promoNoel,
    alt: "Đại tiệc săn sale Noel Hmeal: giảm đến 50%, giảm 140K cho đơn từ 499K, giảm 200K ngày 24, 25/12, freeship toàn quốc" },
  { id: "v140", kind: "promo", tone: "tone-a", badge: "Giảm 140K", title: "Cho đơn từ 499K",
    text: "Tự động áp dụng khi đặt hàng.", image: officeDuo, alt: "Hmeal Office Duo 1.5L" },
  { id: "v200", kind: "promo", xmas: true, tone: "tone-b", badge: "Giảm 200K", title: "Ngày 24, 25/12 & Noel",
    text: "Cho đơn từ 499K.", image: officeBasic, alt: "Hmeal Office Basic 1.2L" },
  { id: "ship", kind: "promo", tone: "tone-c", badge: "Freeship", title: "Toàn quốc, mọi đơn hàng",
    text: "Không phụ thu phí vận chuyển.", image: lineAuto, alt: "Hmeal Auto" }
];

export const POLICIES = [
  { title: "Bảo hành & đổi trả", items: [
    { lead: "Hộp giữ nhiệt chân không & hộp inox (Vacuum / Office)", text: "Bảo hành 6–12 tháng cho lỗi kỹ thuật từ nhà sản xuất (hở ron silicon làm rò rỉ nước, mất khả năng giữ nhiệt bất thường do lỗi cấu trúc)." },
    { lead: "Hộp cắm điện hâm nóng (Electric)", text: "Bảo hành 12 tháng cho bộ phận làm nóng/mâm nhiệt; không bảo hành nếu sản phẩm bị ngâm nước toàn phần, rơi vỡ hoặc dùng sai nguồn điện." },
    { lead: "Đổi trả trong 7–15 ngày", text: "Áp dụng khi sản phẩm chưa qua sử dụng, còn nguyên tem/bao bì/phụ kiện và phát sinh lỗi vận chuyển, giao sai mẫu hoặc lỗi kỹ thuật. Không áp dụng đổi trả với lý do không còn nhu cầu sau khi đã đựng thực phẩm/sử dụng thực tế." }
  ] },
  { title: "Giao hàng & đóng gói", items: [
    { lead: "Đóng gói chống móp méo", text: "Hộp cứng/inox và thủy tinh được chèn mút/xốp hoặc túi khí riêng để hạn chế va đập trong quá trình vận chuyển." },
    { lead: "Thời gian giao hàng", text: "Dự kiến 1–3 ngày làm việc tại nội thành các thành phố lớn và 3–5 ngày làm việc đối với các tỉnh/thành khác (tùy đơn vị vận chuyển)." },
    { lead: "Kiểm tra khi nhận hàng", text: "Khuyến khích khách hàng quay video mở hộp và kiểm tra ngoại quan/phụ kiện ngay khi nhận để thuận tiện xử lý khiếu nại." }
  ] },
  { title: "Khách sỉ, đại lý & quà tặng doanh nghiệp", items: [
    { lead: "Chiết khấu theo bậc số lượng", text: "Mức chiết khấu tăng dần theo số lượng đặt hàng (ví dụ: từ 20, 50, 100+ sản phẩm) và hỗ trợ xuất hóa đơn VAT theo quy định." },
    { lead: "In/khắc logo thương hiệu", text: "Hỗ trợ in logo hoặc khắc tên doanh nghiệp cho đơn hàng quà tặng sự kiện/nhân viên từ ngưỡng số lượng tối thiểu và có duyệt mẫu trước khi sản xuất hàng loạt." },
    { lead: "Công nợ & đặt cọc", text: "Đơn hàng đặt riêng/số lượng lớn thường áp dụng đặt cọc trước một phần giá trị đơn hàng và thanh toán phần còn lại trước khi giao hàng." }
  ] },
  { title: "An toàn thực phẩm & hướng dẫn sử dụng", items: [
    { lead: "Minh bạch chất liệu", text: "Công bố rõ loại vật liệu từng dòng (inox 304, thủy tinh borosilicate, nhựa PP/silicon an toàn thực phẩm) và khuyến cáo sử dụng đúng công năng (ví dụ: chỉ dùng lò vi sóng với dòng thủy tinh/nhựa ghi rõ hỗ trợ, tháo nắp/van khi hâm)." },
    { lead: "Chăm sóc & vệ sinh", text: "Rửa sạch sau mỗi bữa ăn, không dùng vật sắc nhọn/bùi nhùi kim loại chà xát lòng hộp chống dính hoặc lớp đánh bóng, và để khô ráo trước khi đậy kín nắp." }
  ] }
];

// Chân trang: cam kết, thông tin cửa hàng, thanh toán (sửa cho đúng thông tin thật của bạn)
export const COMMITMENTS = [
  { icon: "🚚", title: "Freeship toàn quốc", text: "Mọi đơn hàng, không phụ thu" },
  { icon: "🛡️", title: "Bảo hành 6–12 tháng", text: "Lỗi kỹ thuật từ nhà sản xuất" },
  { icon: "🔄", title: "Đổi trả 7–15 ngày", text: "Theo chính sách đổi trả" },
  { icon: "📱", title: "Thanh toán QR", text: "Chuyển khoản nhanh, có sẵn số tiền" }
];
export const SHOP_INFO = [
  { label: "Giờ hỗ trợ", text: "8:00 – 21:00 hằng ngày" },
  { label: "Giao hàng", text: "1–3 ngày nội thành, 3–5 ngày các tỉnh khác" },
  { label: "Đơn sỉ & quà tặng", text: "Chiết khấu theo số lượng, in/khắc logo doanh nghiệp" }
];
export const PAYMENTS = ["Chuyển khoản QR", "Thanh toán khi nhận hàng", "MB Bank"];
