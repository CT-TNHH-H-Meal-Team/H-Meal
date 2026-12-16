// Chân trang: chính sách + liên hệ và hỗ trợ khách hàng
import { CONTACT, POLICIES } from "../data/content.js";
import logoBadge from "../assets/logo-badge.webp";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-brand">
        <img src={logoBadge} alt="Huy hiệu H-Meal: Hot & Fresh" />
        <div>
          <b>H-Meal</b>
          <span>Hộp cơm giữ nhiệt & hâm nóng · Eat Smart – Work Better</span>
        </div>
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
        </section>
      </div>
      <div className="wrap copy">© 2026 H-Meal · Eat Smart – Work Better</div>
    </footer>
  );
}
