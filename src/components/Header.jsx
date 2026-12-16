import { useCart } from "../hooks/CartContext.jsx";
import * as auth from "../lib/auth.js";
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
          <a href="#products">Sản phẩm</a>
          <a href="#chinh-sach">Chính sách</a>
          <a href="#lien-he">Liên hệ</a>
        </nav>
        <div className="actions">
          {enabled && (
            <button className="link" type="button" onClick={onAuthClick} title={user ? user.email : "Đăng nhập bằng Google để lưu thông tin và xem lịch sử đơn"}>
              {user ? "Tài khoản" : "Đăng nhập"}
            </button>
          )}
          <button className="cart-btn" type="button" onClick={onOpenCart} aria-label="Mở giỏ hàng">
            Giỏ hàng <span className="badge">{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
