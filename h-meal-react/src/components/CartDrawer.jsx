import { useEffect, useState } from "react";
import { useCart } from "../hooks/CartContext.jsx";
import { vnd } from "../lib/format.js";
import { submitOrder } from "../lib/orders.js";
import { qrEnabled, vietQrUrl } from "../lib/payment.js";
import { nextHint } from "../lib/promo.js";
import * as auth from "../lib/auth.js";

const EMPTY = { name: "", phone: "", address: "" };

export default function CartDrawer({ open, onClose, user }) {
  const cart = useCart();
  const [view, setView] = useState("cart"); // "cart" | "checkout" | "done"
  const [form, setForm] = useState(EMPTY);
  const [payment, setPayment] = useState("cod");
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState(null);

  // Điền sẵn thông tin đã lưu khi khách đăng nhập
  useEffect(() => {
    if (!user) { setForm(EMPTY); return; }
    if (!open) return;
    let alive = true;
    auth.loadProfile()
      .then((p) => alive && setForm({ name: p?.name || user.displayName || "", phone: p?.phone || "", address: p?.address || "" }))
      .catch(console.warn);
    return () => { alive = false; };
  }, [user, open]);

  function close() {
    onClose();
    if (view === "done") setView("cart");
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const placed = await submitOrder(form, cart.lines, cart.total, payment, cart.promo);
      cart.clear();
      if (!user) setForm(EMPTY);
      setOrder(placed);
      setView("done");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && <div className="overlay" onClick={close} />}
      <aside className={"drawer" + (open ? " open" : "")} aria-label="Giỏ hàng">
        <div className="drawer-head">
          <h2>{view === "done" ? "Hoàn tất" : "Giỏ hàng"}</h2>
          <button className="close" type="button" onClick={close} aria-label="Đóng giỏ hàng">×</button>
        </div>

        {view === "cart" && (
          <div className="view view-cart">
            <div className="items">
              {cart.lines.length === 0 && <p className="empty">Giỏ hàng đang trống. Hãy chọn một sản phẩm để bắt đầu.</p>}
              {cart.lines.map(({ product: p, qty }) => (
                <div className="item" key={p.id}>
                  <img className="item-img" src={p.image} alt="" />
                  <div className="item-name">{p.name}<small>{vnd(p.price)}</small></div>
                  <div className="qty">
                    <button type="button" onClick={() => cart.change(p.id, -1)} aria-label="Giảm số lượng">−</button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => cart.change(p.id, 1)} aria-label="Tăng số lượng">+</button>
                  </div>
                </div>
              ))}
            </div>
            <Summary cart={cart} />
            <button className="btn full" type="button" disabled={cart.lines.length === 0} onClick={() => setView("checkout")}>Đặt hàng</button>
          </div>
        )}

        {view === "checkout" && (
          <div className="view">
            <form onSubmit={submit}>
              <label>Họ và tên <input value={form.name} onChange={set("name")} required autoComplete="name" /></label>
              <label>Số điện thoại <input type="tel" value={form.phone} onChange={set("phone")} required pattern="[0-9 +]{9,13}" autoComplete="tel" /></label>
              <label>Địa chỉ giao hàng <textarea rows="3" value={form.address} onChange={set("address")} required autoComplete="street-address" /></label>
              <fieldset>
                <legend>Phương thức thanh toán</legend>
                <label className="radio">
                  <input type="radio" name="payment" checked={payment === "cod"} onChange={() => setPayment("cod")} /> Thanh toán khi nhận hàng
                </label>
                {qrEnabled() && (
                  <label className="radio">
                    <input type="radio" name="payment" checked={payment === "qr"} onChange={() => setPayment("qr")} /> Chuyển khoản QR
                  </label>
                )}
              </fieldset>
              <Summary cart={cart} />
              <button className="btn full" type="submit" disabled={busy}>{busy ? "Đang gửi..." : "Xác nhận đặt hàng"}</button>
              <button className="btn ghost full" type="button" onClick={() => setView("cart")}>Quay lại giỏ hàng</button>
            </form>
          </div>
        )}

        {view === "done" && order && (
          <div className="view done">
            <div className="big" aria-hidden="true">✅</div>
            <h2>Đặt hàng thành công</h2>
            <p>
              Cảm ơn {order.customer.name}. Mã đơn của bạn là <strong>{order.code}</strong>.
              {order.payment !== "qr" && " Chúng tôi sẽ gọi xác nhận đơn hàng trong ít phút."}
            </p>
            {order.payment === "qr" && (
              <div className="qr">
                <img src={vietQrUrl(order)} alt="Mã QR chuyển khoản" width="240" />
                <p>Quét mã bằng app ngân hàng để chuyển {vnd(order.total)}. Giữ nguyên nội dung chuyển khoản: {order.code}</p>
              </div>
            )}
            <button className="btn" type="button" onClick={close}>Tiếp tục mua sắm</button>
          </div>
        )}
      </aside>
    </>
  );
}

// Tạm tính, khuyến mãi, phí vận chuyển và tổng tiền
function Summary({ cart }) {
  const { subtotal, promo, total } = cart;
  return (
    <>
      {subtotal > 0 && promo.amount === 0 && <p className="promo-hint">{nextHint(subtotal)}</p>}
      <div className="sum">
        <div><span>Tạm tính</span><span>{vnd(subtotal)}</span></div>
        {promo.amount > 0 && <div className="sum-promo"><span>{promo.label}</span><span>−{vnd(promo.amount)}</span></div>}
        <div><span>Phí vận chuyển</span><span>Miễn phí</span></div>
      </div>
      <div className="total"><span>Tổng cộng</span><span>{vnd(total)}</span></div>
    </>
  );
}
