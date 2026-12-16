// Danh sách sản phẩm H-Meal. Muốn đổi giá, mô tả hay ảnh thì sửa ở file này.
// Mỗi dòng: [mã, tên, dung tích, mô tả, giá bán, giá gốc (0 nếu không giảm), ảnh]
// Lưu ý: id được đánh số theo thứ tự trong file này, không nên đổi thứ tự khi đã có khách đặt hàng.
import lineOffice from "../assets/line-office.jpg";
import lineCordless from "../assets/line-cordless.jpg";
import lineAuto from "../assets/line-auto.jpg";
import lineGlass from "../assets/line-glass.jpg";
import lineCeramic from "../assets/line-ceramic.jpg";
import lineHybrid from "../assets/line-hybrid.jpg";
import officeMini from "../assets/office-mini.jpg";
import officeBasic from "../assets/office-basic.jpg";
import officeDuo from "../assets/office-duo.jpg";

export const LINES = [
  { id: "office",   name: "Office",          title: "Dòng cắm điện 220V văn phòng tiêu chuẩn",   sub: "Gọn nhẹ, hâm nóng nhanh bằng hơi nước tại bàn làm việc." },
  { id: "cordless", name: "Cordless",        title: "Dòng sạc pin không dây di động",             sub: "Cho người hay di chuyển, nơi không có sẵn ổ cắm điện." },
  { id: "auto",     name: "Auto",            title: "Dòng đa nguồn điện 12V / 24V / 220V cho ô tô", sub: "Cho tài xế đường dài, đi công tác và gia đình đi phượt." },
  { id: "ceramic",  name: "Ceramic & Glass", title: "Dòng khay sứ & thủy tinh cao cấp",           sub: "Hạn chế ám mùi, an toàn với món nhiều gia vị." },
  { id: "hybrid",   name: "Hybrid & Combo",  title: "Dòng giữ nhiệt kết hợp & suất ăn gia đình",  sub: "Kết hợp giữ nhiệt chân không và gia nhiệt chủ động." }
];

const ROWS = {
  office: [
    ["HM-O08",  "Hmeal Office Mini 0.8L",        "0.8L", "1 tầng, 1 khay Inox 304, dành cho suất ăn nhỏ/eat-clean.", 249000, 499000, officeMini],
    ["HM-O12",  "Hmeal Office Basic 1.2L",       "1.2L", "2 tầng tròn, vỏ nhựa PP cách nhiệt, làm nóng trong 15 phút.", 349000, 449000, officeBasic],
    ["HM-O15",  "Hmeal Office Duo 1.5L",         "1.5L", "2 tầng chữ nhật, 3 khay tách rời (cơm, canh, đồ mặn).", 429000, 549000, officeDuo],
    ["HM-O18",  "Hmeal Office Steam Pro 1.8L",   "1.8L", "Công suất cao 300W, có khay hấp trứng/bánh bao kèm theo.", 579000, 729000, lineOffice],
    ["HM-OT15", "Hmeal Office Timer 1.5L",       "1.5L", "Tích hợp bảng điều khiển cảm ứng, hẹn giờ tự động hâm trước giờ nghỉ trưa.", 649000, 0, lineOffice],
    ["HM-OV12", "Hmeal Office Vacuum 1.2L",      "1.2L", "Kèm bơm hút chân không thủ công giúp giữ độ tươi thực phẩm trước khi hâm.", 559000, 0, lineOffice]
  ],
  cordless: [
    ["HM-C09",   "Hmeal Go Pin 900ml",           "900ml", "Sạc cổng Type-C, hâm nóng khô không cần đổ nước.", 649000, 849000, lineCordless],
    ["HM-C12",   "Hmeal Go Plus 1.2L",           "1.2L",  "Pin dung lượng lớn, hỗ trợ 2 lần hâm nóng trọn vẹn cho một lần sạc đầy.", 799000, 0, lineCordless],
    ["HM-CS10",  "Hmeal Go Smart 1.0L",          "1.0L",  "Điều chỉnh 4 mức nhiệt (45°C – 75°C), màn hình LED báo phần trăm pin.", 899000, 0, lineCordless],
    ["HM-CSP07", "Hmeal Go Soup 700ml",          "700ml", "Dạng trụ đứng chống tràn tuyệt đối, chuyên đựng cháo/súp/phở.", 579000, 729000, lineCordless],
    ["HM-CD12",  "Hmeal Go Dock 1.2L",           "1.2L",  "Dùng đế sạc từ tính rời, thân hộp rửa trực tiếp dưới vòi nước thoải mái.", 849000, 0, lineCordless],
    ["HM-CO15",  "Hmeal Go Solar/Outdoor 1.5L",  "1.5L",  "Vỏ chống sốc, kèm bộ pin dự phòng tháo rời cho dã ngoại/công trường.", 1149000, 0, lineCordless]
  ],
  auto: [
    ["HM-A12",  "Hmeal Car 12V 1.2L",            "1.2L", "Cắm tẩu sạc xe hơi 12V, kích thước vừa hộc để đồ ghế phụ.", 519000, 649000, lineAuto],
    ["HM-A24",  "Hmeal Truck 24V 1.8L",          "1.8L", "Nguồn 24V cho xe tải/xe khách, dung tích lớn cho bữa ăn no.", 629000, 0, lineAuto],
    ["HM-AD15", "Hmeal Dual-Volt 1.5L",          "1.5L", "Tích hợp 2 dây nguồn (tẩu ô tô 12V–24V và ổ cắm nhà 220V).", 679000, 0, lineAuto],
    ["HM-AT16", "Hmeal Trip 3-Compartment 1.6L", "1.6L", "Khay chia 3 ngăn cố định chống xô lệch thức ăn khi xe rung lắc.", 599000, 0, lineAuto],
    ["HM-AE10", "Hmeal Driver Express 1.0L",     "1.0L", "Gia nhiệt trực tiếp đáy hộp (không dùng nước) để tránh đổ nước khi xe chạy.", 559000, 0, lineAuto],
    ["HM-AF25", "Hmeal Family Road 2.5L",        "2.5L", "Dung tích lớn cho 2–3 người dùng chung trên những chuyến đi xa.", 769000, 0, lineAuto]
  ],
  ceramic: [
    ["HM-G10",  "Hmeal Pure Glass 1.0L",         "1.0L",  "Ruột thủy tinh Borosilicate chịu nhiệt, kết hợp đế hâm điện rời.", 679000, 0, lineGlass],
    ["HM-G14",  "Hmeal Pure Glass 2-Tier 1.4L",  "1.4L",  "2 khay thủy tinh riêng biệt, dùng được cả trong lò vi sóng lẫn đế hâm Hmeal.", 829000, 0, lineGlass],
    ["HM-Z11",  "Hmeal Ceramic Zen 1.1L",        "1.1L",  "Khay gốm sứ tráng men trắng nguyên khối, giữ nhiệt lâu sau khi ngắt điện.", 779000, 0, lineCeramic],
    ["HM-ZS13", "Hmeal Ceramic Split 1.3L",      "1.3L",  "Lòng sứ chia 2 ngăn, vỏ ngoài bọc silicone chống trượt và chống bỏng.", 849000, 0, lineCeramic],
    ["HM-ZG12", "Hmeal Gold-Rim Ceramic 1.2L",   "1.2L",  "Phiên bản quà tặng doanh nghiệp, kèm túi vải canvas và bộ muỗng đũa sứ.", 1249000, 0, lineCeramic],
    ["HM-ZB06", "Hmeal Baby Ceramic 600ml",      "600ml", "Dung tích nhỏ chuyên hâm đồ ăn dặm cho bé, kiểm soát nhiệt chuẩn 50°C.", 479000, 599000, lineCeramic]
  ],
  hybrid: [
    ["HM-H12",  "Hmeal Thermo-Heat 1.2L",        "1.2L", "Thân giữ nhiệt chân không 6 tiếng, có cổng cắm điện hâm bổ sung nếu để quá lâu.", 729000, 0, lineHybrid],
    ["HM-HS10", "Hmeal Bento Slim 1.0L",         "1.0L", "Thiết kế siêu mỏng như cuốn sổ, vừa túi xách laptop, hâm nóng đáy phẳng.", 579000, 0, lineHybrid],
    ["HM-HC16", "Hmeal Cook & Warm 1.6L",        "1.6L", "Tích hợp chức năng nấu cơm gạo sống (25 phút) và tự chuyển sang chế độ giữ ấm.", 879000, 0, lineHybrid],
    ["HM-HT21", "Hmeal Stackable 3-Tier 2.1L",   "2.1L", "Thiết kế mô-đun 3 tầng có thể tháo bớt thành 1 hoặc 2 tầng tùy lượng thức ăn.", 949000, 0, lineHybrid],
    ["HM-HG18", "Hmeal Gym Prep 1.8L",           "1.8L", "Chia 4 ngăn định lượng macro (tinh bột, đạm, rau, sốt) cho người tập thể hình.", 699000, 0, lineHybrid],
    ["HM-HE15", "Hmeal Executive Set 1.5L",      "1.5L", "Bộ trọn gói gồm hộp điện 2 tầng, túi giữ nhiệt chống thấm và bình giữ nhiệt mini 350ml.", 1399000, 1799000, lineHybrid]
  ]
};

// Ảnh chụp thật của sản phẩm (ảnh bạn cung cấp); các sản phẩm còn lại dùng ảnh minh họa chung của dòng
const OWN_PHOTO = new Set([officeMini, officeBasic, officeDuo]);
const LINE_TILE = { office: lineOffice, cordless: lineCordless, auto: lineAuto, ceramic: lineCeramic, hybrid: lineHybrid };

// Ảnh giới thiệu riêng từng sản phẩm: src/assets/products/<mã viết thường>.jpg (ví dụ hm-c09.jpg).
// Muốn thay bằng ảnh thật, chỉ cần ghi đè file cùng tên, hoặc thêm ảnh vào cột cuối của dòng sản phẩm ở trên.
const ART = import.meta.glob("../assets/products/*.jpg", { eager: true, import: "default" });
const artOf = (code) => ART[`../assets/products/${code.toLowerCase()}.jpg`];

export const PRODUCTS = LINES.flatMap((l) => ROWS[l.id].map((r) => ({ line: l.id, r }))).map(({ line, r }, i) => ({
  id: i + 1,
  line,
  code: r[0], name: r[1], cap: r[2], desc: r[3],
  price: r[4], oldPrice: r[5],
  image: artOf(r[0]) ?? r[6],                       // ảnh đại diện (thẻ sản phẩm, ảnh lớn đầu tiên)
  gallery: [...new Set([artOf(r[0]) ?? r[6], r[6], OWN_PHOTO.has(r[6]) ? LINE_TILE[line] : null].filter(Boolean))],
  generic: !OWN_PHOTO.has(r[6])                     // true: chưa có ảnh chụp thật của sản phẩm
}));

export const byId = (id) => PRODUCTS.find((p) => p.id === Number(id));
export const byCode = (code) => PRODUCTS.find((p) => p.code.toLowerCase() === String(code).toLowerCase());
export const lineOf = (p) => LINES.find((l) => l.id === p.line);
export const discountPct = (p) => (p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);
