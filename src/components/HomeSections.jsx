// Các mục bổ sung trang chủ: Vì sao chọn H-Meal, Cách đặt hàng, Câu hỏi thường gặp, nút lên đầu trang
import { useEffect, useState } from "react";
import { CONTACT } from "../data/content.js";

const WHY = [
  { icon: "🔥", title: "Giữ nhiệt & hâm nóng", text: "Có dòng cắm điện, dùng trên xe và không dây để cơm luôn nóng đến giờ ăn." },
  { icon: "🥗", title: "Ăn ngon, ăn lành", text: "Tự chuẩn bị bữa ăn mang đi, chủ động nguyên liệu và khẩu phần mỗi ngày." },
  { icon: "🧼", title: "Dễ vệ sinh", text: "Khay tháo rời, bề mặt trơn, rửa nhanh và dùng lâu dài." },
  { icon: "🎒", title: "Gọn nhẹ, mang đi mọi nơi", text: "Phù hợp văn phòng, xe hơi, đi học và những chuyến đi xa." },
  { icon: "💬", title: "Tư vấn tận tâm", text: "Hỗ trợ chọn đúng dòng sản phẩm theo nhu cầu và ngân sách." },
  { icon: "🛡️", title: "Bảo hành rõ ràng", text: "Bảo hành lỗi kỹ thuật từ nhà sản xuất, đổi trả theo chính sách." }
];

export function WhyUs() {
  return (
    <section className="section" id="vi-sao" aria-labelledby="why-title">
      <h2 id="why-title">Vì sao chọn H-Meal?</h2>
      <div className="why-grid">
        {WHY.map((w) => (
          <div className="why" key={w.title}>
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const STEPS = [
  { t: "Chọn sản phẩm", d: "Xem các dòng hộp cơm và chọn mẫu hợp nhu cầu." },
  { t: "Thêm vào giỏ", d: "Kiểm tra giỏ hàng, khuyến mãi đủ điều kiện được tự động trừ vào tổng tiền." },
  { t: "Thanh toán", d: "Điền thông tin giao hàng, chọn thanh toán khi nhận hàng hoặc chuyển khoản QR." },
  { t: "Nhận hàng", d: "Giao tận nơi, freeship toàn quốc." }
];

export function HowToOrder() {
  return (
    <section className="section" id="cach-dat" aria-labelledby="how-title">
      <h2 id="how-title">Đặt hàng chỉ với 4 bước</h2>
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.t}><span className="step-no">{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></li>
        ))}
      </ol>
    </section>
  );
}

const FAQ = [
  { q: "Hộp cơm H-Meal được bảo hành bao lâu?", a: "Hộp giữ nhiệt chân không và hộp inox bảo hành 6–12 tháng, hộp cắm điện hâm nóng bảo hành 12 tháng cho bộ phận làm nóng, áp dụng với lỗi kỹ thuật từ nhà sản xuất." },
  { q: "Thời gian giao hàng là bao lâu?", a: "Dự kiến 1–3 ngày làm việc ở nội thành các thành phố lớn và 3–5 ngày làm việc với các tỉnh/thành khác, tùy đơn vị vận chuyển. Đơn hàng được freeship toàn quốc." },
  { q: "Tôi có thể đổi trả không?", a: "Có. Đổi trả trong 7–15 ngày khi sản phẩm chưa qua sử dụng, còn nguyên tem, bao bì, phụ kiện và gặp lỗi vận chuyển, giao sai mẫu hoặc lỗi kỹ thuật." },
  { q: "Thanh toán bằng cách nào?", a: "Có hai cách: thanh toán khi nhận hàng, hoặc chuyển khoản QR. Nếu chọn chuyển khoản QR, mã QR đã có sẵn số tiền và mã đơn để quét bằng ứng dụng ngân hàng; bạn giữ nguyên nội dung chuyển khoản là mã đơn." },
  { q: "Mua số lượng lớn hoặc làm quà tặng doanh nghiệp được không?", a: "Được. Có chiết khấu theo bậc số lượng, hỗ trợ xuất hóa đơn VAT và in/khắc logo. Vui lòng gọi hotline để được tư vấn." }
];

export function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Câu hỏi thường gặp</h2>
      <div className="faq">
        {FAQ.map((f) => (
          <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </div>
      <p className="faq-more">Cần hỗ trợ thêm? Gọi <a href={`tel:${CONTACT.phone}`}>{CONTACT.display}</a></p>
    </section>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button type="button" className={`to-top ${show ? "show" : ""}`} aria-label="Lên đầu trang" tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
  );
}
