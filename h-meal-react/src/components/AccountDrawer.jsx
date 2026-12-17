import { useEffect, useState } from "react";
import { vnd } from "../lib/format.js";
import * as auth from "../lib/auth.js";

const EMPTY = { name: "", phone: "", address: "" };

export default function AccountDrawer({ open, onClose, user }) {
  const [tab, setTab] = useState("orders"); // "orders" | "info"
  const [orders, setOrders] = useState(null); // null = đang tải
  const [form, setForm] = useState(EMPTY);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // Mỗi lần mở: tải lịch sử đơn và thông tin đã lưu
  useEffect(() => {
    if (!open || !user) return;
    let alive = true;
    setOrders(null); setError(""); setSaved(false);
    auth.loadOrders().then((o) => alive && setOrders(o)).catch((e) => { console.warn(e); alive && (setOrders([]), setError("Chưa tải được lịch sử đơn hàng.")); });
    auth.loadProfile()
      .then((p) => alive && setForm({ name: p?.name || user.displayName || "", phone: p?.phone || "", address: p?.address || "" }))
      .catch(console.warn);
    return () => { alive = false; };
  }, [open, user]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const set = (key) => (e) => { setSaved(false); setForm({ ...form, [key]: e.target.value }); };

  async function save(e) {
    e.preventDefault();
    try { await auth.saveProfile(form); setSaved(true); setError(""); }
    catch (err) { console.warn(err); setError("Chưa lưu được thông tin, vui lòng thử lại."); }
  }

  function logout() { auth.signOut(); onClose(); }

  return (
    <>
      {open && <div className="overlay" onClick={onClose} />}
      <aside className={"drawer" + (open ? " open" : "")} aria-label="Tài khoản">
        <div className="drawer-head">
          <h2>Tài khoản</h2>
          <button className="close" type="button" onClick={onClose} aria-label="Đóng">×</button>
        </div>
        {user && (
          <div className="view">
            <p className="account-mail">{user.displayName ? user.displayName + " · " : ""}{user.email}</p>
            <div className="tabs" role="tablist">
              <button type="button" role="tab" aria-selected={tab === "orders"} className={tab === "orders" ? "on" : ""} onClick={() => setTab("orders")}>Đơn hàng của tôi</button>
              <button type="button" role="tab" aria-selected={tab === "info"} className={tab === "info" ? "on" : ""} onClick={() => setTab("info")}>Thông tin</button>
            </div>
            {error && <p className="empty">{error}</p>}

            {tab === "orders" && (
              <div className="orders">
                {orders === null && <p className="empty">Đang tải...</p>}
                {orders?.length === 0 && !error && <p className="empty">Bạn chưa có đơn hàng nào.</p>}
                {orders?.map((o) => (
                  <div className="order-card" key={o.id}>
                    <div className="order-top">
                      <strong>{o.code}</strong>
                      <small>{new Date(o.createdAt).toLocaleString("vi-VN")}</small>
                    </div>
                    <p>{o.items.map((i) => (i.price < 0 ? i.name : `${i.name} x${i.qty}`)).join(", ")}</p>
                    <div className="order-top">
                      <small>{o.payment === "qr" ? "Chuyển khoản QR" : "Thanh toán khi nhận hàng"}</small>
                      <strong>{vnd(o.total)}</strong>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "info" && (
              <form onSubmit={save}>
                <label>Họ và tên <input value={form.name} onChange={set("name")} required autoComplete="name" /></label>
                <label>Số điện thoại <input type="tel" value={form.phone} onChange={set("phone")} required pattern="[0-9 +]{9,13}" autoComplete="tel" /></label>
                <label>Địa chỉ giao hàng <textarea rows="3" value={form.address} onChange={set("address")} required autoComplete="street-address" /></label>
                <button className="btn full" type="submit">{saved ? "Đã lưu ✓" : "Lưu thông tin"}</button>
              </form>
            )}

            <button className="btn ghost full" type="button" onClick={logout}>Đăng xuất</button>
          </div>
        )}
      </aside>
    </>
  );
}
