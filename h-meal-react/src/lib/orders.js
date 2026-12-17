// Tạo đơn hàng và gửi đi: Google Sheets + email + Firestore (nếu có cấu hình). Hồ sơ khách chỉ lưu khi đã đăng nhập.
import { CONFIG } from "../config.js";
import * as auth from "./auth.js";
import { sendOrderEmail } from "./email.js";

const makeCode = () => "HM" + Date.now().toString().slice(-8);

async function sendToSheet(order) {
  if (!CONFIG.SHEET_URL) return;
  // no-cors + text/plain để trình duyệt không chặn khi gửi tới Apps Script
  await fetch(CONFIG.SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(order)
  });
}

// payment: "cod" (thanh toán khi nhận hàng) hoặc "qr" (chuyển khoản)
export async function submitOrder(customer, lines, total, payment, promo) {
  const user = auth.currentUser();
  const items = lines.map((l) => ({ id: l.product.id, code: l.product.code, name: l.product.name, qty: l.qty, price: l.product.price }));
  // Khuyến mãi được ghi như một dòng giá âm để tổng các dòng luôn khớp với `total`
  // (không thêm trường mới nên không cần sửa Firestore Rules, Apps Script hay mẫu email).
  if (promo?.amount > 0) items.push({ id: "KM", name: `Khuyến mãi: ${promo.label}`, qty: 1, price: -promo.amount });

  const order = {
    code: makeCode(),
    customer,
    payment,
    total,
    items,
    email: user?.email || "",
    createdAt: new Date().toISOString()
  };

  // Đơn luôn được lưu vào Firestore (kể cả khách chưa đăng nhập); hồ sơ khách chỉ lưu khi đã đăng nhập
  const jobs = [sendToSheet(order), sendOrderEmail(order), auth.saveOrder(order)];
  if (user) jobs.push(auth.saveProfile(customer));

  const results = await Promise.allSettled(jobs);
  results.forEach((r) => r.status === "rejected" && console.warn("Lưu đơn chưa thành công:", r.reason));
  console.log("Đơn hàng mới:", order);
  return order;
}
