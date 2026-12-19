// Chân trang: chính sách + liên hệ và hỗ trợ khách hàng
import { CONTACT, POLICIES } from "../data/content.js";
import { COMMITMENTS, SHOP_INFO, PAYMENTS } from "../data/content.js";
import { Pine } from "./Christmas.jsx";
import { isXmas } from "../lib/season.js";
import logoBadge from "../assets/logo-badge.webp";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      {isXmas() && <div className="snow-edge" aria-hidden="true" />}
      <div className="wrap footer-brand">
        <img src={logoBadge} alt="Huy hiệu H-Meal: Hot & Fresh" />
        <div>
          <b>H-Meal</b>
          <span>Hộp cơm giữ nhiệt & hâm nóng · Eat Smart – Work Better</span>
        </div>
      </div>
      <div className="wrap commit-row">
        {COMMITMENTS.map((c) => (
          <div className="commit" key={c.title}><span aria-hidden="true">{c.icon}</span><b>{c.title}</b><small>{c.text}</small></div>
        ))}
      </div>
      <div className="wrap footer-grid">
        <section id="chinh-sach" aria-labelledby="policy-title">
          <h2 id="policy-title">Chính sách</h2>
          {POLICIES.map((pol) => (
            <details className="policy" key={pol.title}>
              <summary>{pol.title}</summary>
              <ul>
                {pol.items.map((it) => <li key={it.lead}><b>{it.lead}:</b> {it.text}</li>)}
              </ul>
            </details>
          ))}
        </section>
        <section id="lien-he" aria-labelledby="contact-title">
          <h2 id="contact-title">Liên hệ & hỗ trợ khách hàng</h2>
          <div className="contact-card">
            <p>Hotline tư vấn & hỗ trợ</p>
            <a className="hotline" href={`tel:${CONTACT.phone}`}>{CONTACT.display}</a>
            <p>Hỗ trợ chọn sản phẩm, đặt hàng, bảo hành – đổi trả, đơn sỉ và quà tặng doanh nghiệp.</p>
            <a className="btn" href={`tel:${CONTACT.phone}`}>Gọi ngay</a>
          </div>
          <ul className="shop-info">
            {SHOP_INFO.map((i) => <li key={i.label}><b>{i.label}:</b> {i.text}</li>)}
          </ul>
          <div className="pay-tags" aria-label="Hình thức thanh toán">
            {PAYMENTS.map((p) => <span key={p}>{p}</span>)}
          </div>
        </section>
      </div>
      {isXmas() && (
        <div className="wrap xmas-greet">
          <Pine />
          <div><b>Merry Christmas & Happy New Year!</b><span>H-Meal chúc bạn và gia đình một mùa Giáng Sinh ấm áp, đủ đầy.</span></div>
          <Pine />
        </div>
      )}
      <div className="wrap copy">© 2026 H-Meal · Eat Smart – Work Better</div>
    </footer>
  );
}
