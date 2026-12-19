import { useCart } from "../hooks/CartContext.jsx";
import * as auth from "../lib/auth.js";
import { isXmas } from "../lib/season.js";
import logoMain from "../assets/logo-main.webp";

export default function Header({ authState, onOpenCart, onOpenAccount }) {
  const { count } = useCart();
  const { enabled, user } = authState;

  function onAuthClick() {
    if (user) onOpenAccount();
    else auth.signIn().catch((err) => console.warn("Đăng nhập chưa thành công:", err.code));
  }

  return (
    <header className="site-header">
      <div className="wrap bar">
        <a className="brand" href="#top" aria-label="H-Meal – Trang chủ">
          <img src={logoMain} alt="H-Meal – Hộp cơm giữ nhiệt & hâm nóng" width="97" height="54" />
        </a>
        <nav className="nav" aria-label="Điều hướng">
          <a href="#top">Trang chủ</a>
          {isXmas() && <a href="#khuyen-mai">Khuyến mãi</a>}
          <a href="#products">Sản phẩm</a>
          <a href="#cach-dat">Đặt hàng</a>
          <a href="#faq">Hỏi đáp</a>
          <a href="#chinh-sach">Chính sách</a>
          <a href="#lien-he">Liên hệ</a>
        </nav>
        <div className="actions">
          {enabled && (
            <button className="link" type="button" onClick={onAuthClick} title={user ? user.email : "Đăng nhập bằng Google để lưu thông tin và xem lịch sử đơn"}>
              {user ? "Tài khoản" : "Đăng nhập"}
            </button>
          )}
          <button className="cart-btn" type="button" onClick={onOpenCart} aria-label={`Mở giỏ hàng, ${count} sản phẩm`} title="Giỏ hàng">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 3h3l2.4 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21 8H6" />
              <circle cx="10" cy="20.5" r="1.3" /><circle cx="18" cy="20.5" r="1.3" />
            </svg>
            <span className="badge">{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
