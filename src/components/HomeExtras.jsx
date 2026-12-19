// Các khối trang trí trang chủ: người dùng thực tế, dòng sản phẩm, cảm nhận khách hàng
import lineOffice from "../assets/line-office.jpg";
import lineAuto from "../assets/line-auto.jpg";
import lineCordless from "../assets/line-cordless.jpg";
import lineGlass from "../assets/line-glass.jpg";
import lineCeramic from "../assets/line-ceramic.jpg";
import lineHybrid from "../assets/line-hybrid.jpg";

// Ảnh thật (nếu có) trong src/assets/people/<khóa>.jpg, xem HUONG-DAN.txt; chưa có thì dùng hình minh họa
const PHOTOS = import.meta.glob("../assets/people/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" });
const photoOf = (key) => Object.entries(PHOTOS).find(([path]) => path.split("/").pop().replace(/\.\w+$/, "") === key)?.[1];

// Hình người: ảnh thật nếu có, không thì SVG minh họa
function Person({ k, name = "", ...rest }) {
  const photo = k && photoOf(k);
  if (photo) return <img className="person photo" src={photo} alt={name} loading="lazy" />;
  return <Avatar {...rest} />;
}

function Avatar({ skin = "#F2C7A5", hair = "#2B2118", shirt = "#173557", bg = "#FFEDE5", long = false, glasses = false, tie = false, cap = false }) {
  return (
    <svg viewBox="0 0 120 120" role="img" aria-hidden="true" className="person">
      <rect width="120" height="120" rx="60" fill={bg} />
      {long && <path d="M30 62c-4-30 12-44 30-44s34 14 30 44l-6 30H36z" fill={hair} />}
      <path d="M18 120c2-22 20-34 42-34s40 12 42 34z" fill={shirt} />
      {tie && <path d="M56 88h8l3 20-7 6-7-6z" fill="#FD5826" />}
      <rect x="53" y="70" width="14" height="18" rx="6" fill={skin} />
      <ellipse cx="60" cy="54" rx="21" ry="24" fill={skin} />
      {!long && <path d="M38 52c-2-20 10-30 23-30 14 0 24 10 21 30-4-9-10-13-21-13s-18 4-23 13z" fill={hair} />}
      {long && <path d="M39 50c4-12 12-16 21-16s17 4 21 16c-8-3-14-8-21-8s-13 5-21 8z" fill={hair} />}
      {cap && <path d="M36 44c2-16 14-22 25-22s22 6 24 22z M60 40h34v6H60z" fill="#FD5826" />}
      <circle cx="52" cy="56" r="2.3" fill="#2B2118" /><circle cx="68" cy="56" r="2.3" fill="#2B2118" />
      {glasses && <g fill="none" stroke="#2B2118" strokeWidth="2"><circle cx="52" cy="56" r="7" /><circle cx="68" cy="56" r="7" /><path d="M59 56h2" /></g>}
      <path d="M53 65q7 6 14 0" fill="none" stroke="#9A4A2E" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

const USERS = [
  { who: { skin: "#F2C7A5", hair: "#2B2118", shirt: "#173557", bg: "#FFEDE5", glasses: true, tie: true }, k: "nhan-vien", role: "Nhân viên văn phòng", text: "Trưa nào cũng có cơm nóng ngay tại bàn làm việc, không cần xếp hàng lò vi sóng.", img: lineOffice, alt: "Dòng hộp cơm Office" },
  { who: { skin: "#E9B48C", hair: "#1C1C1C", shirt: "#FD5826", bg: "#E6F0FF", cap: true }, k: "tai-xe", role: "Tài xế & dân đi đường dài", text: "Cắm nguồn trên xe là có bữa ăn nóng sốt, tiết kiệm hơn ăn quán ven đường.", img: lineAuto, alt: "Dòng hộp cơm Auto dùng trên xe" },
  { who: { skin: "#F6D3B5", hair: "#3A2417", shirt: "#2F7D6B", bg: "#E9F7F0", long: true }, k: "me-be", role: "Mẹ đưa cơm cho con", text: "Đồ ăn của con vẫn ấm đến giờ ăn trưa, mẹ yên tâm hơn nhiều.", img: lineCordless, alt: "Dòng hộp cơm không dây" },
  { who: { skin: "#D9A07A", hair: "#2B2118", shirt: "#6B4EA0", bg: "#F1EBFF", glasses: true, long: true }, k: "sinh-vien", role: "Sinh viên & dân học tập", text: "Tự nấu mang đi học vừa rẻ vừa lành mạnh, hộp gọn nhẹ bỏ vừa balo.", img: lineGlass, alt: "Dòng hộp cơm thủy tinh" }
];

export function Everyday() {
  return (
    <section className="section" id="dung-hang-ngay" aria-labelledby="everyday-title">
      <h2 id="everyday-title">H-Meal đồng hành mỗi ngày</h2>
      <div className="story-grid">
        {USERS.map((u) => (
          <article className="story" key={u.role}>
            <img className="story-photo" src={u.img} alt={u.alt} loading="lazy" />
            <div className="story-body">
              <h3>{u.role}</h3>
              <p>{u.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const LINES = [
  ["Office", lineOffice], ["Auto", lineAuto], ["Không dây", lineCordless],
  ["Thủy tinh", lineGlass], ["Gốm sứ", lineCeramic], ["Hybrid", lineHybrid]
];

export function LineStrip() {
  return (
    <section className="section" aria-labelledby="lines-title">
      <h2 id="lines-title">Chọn dòng hộp cơm hợp với bạn</h2>
      <div className="line-strip">
        {LINES.map(([name, src]) => (
          <figure key={name}><img src={src} alt={`Dòng ${name}`} loading="lazy" /><figcaption>{name}</figcaption></figure>
        ))}
      </div>
    </section>
  );
}

const REVIEWS = [
  { who: { skin: "#F2C7A5", hair: "#2B2118", shirt: "#173557", bg: "#E6F0FF", glasses: true }, k: "khach-1", name: "Anh Minh, kế toán", text: "Giữ nhiệt tốt, 12h trưa mở ra vẫn còn nóng. Giao hàng nhanh, đóng gói kỹ." },
  { who: { skin: "#F6D3B5", hair: "#3A2417", shirt: "#D63E0A", bg: "#FFEDE5", long: true }, k: "khach-2", name: "Chị Lan, nhân viên ngân hàng", text: "Mẫu cắm điện rất tiện, mình mang cơm mỗi ngày và tiết kiệm được khá nhiều." },
  { who: { skin: "#E9B48C", hair: "#1C1C1C", shirt: "#2F7D6B", bg: "#E9F7F0", cap: true }, k: "khach-3", name: "Anh Tuấn, tài xế công nghệ", text: "Dùng trên xe cả ngày, bền và dễ vệ sinh. Shop tư vấn nhiệt tình." }
];

// CHƯA DÙNG trên trang. Đây là nội dung mẫu, KHÔNG phải đánh giá thật: chỉ bật sau khi thay bằng lời của khách thật
// (đánh giá thật của khách đã mua nằm ở trang từng sản phẩm).
export function Testimonials() {
  return (
    <section className="section" aria-labelledby="reviews-title">
      <h2 id="reviews-title">Khách hàng nói gì về H-Meal</h2>
      <div className="quote-grid">
        {REVIEWS.map((r) => (
          <blockquote className="quote" key={r.name}>
            <div className="stars" aria-label="5 sao">★★★★★</div>
            <p>{r.text}</p>
            <footer><Person k={r.k} name={r.name} {...r.who} /><cite>{r.name}</cite></footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
