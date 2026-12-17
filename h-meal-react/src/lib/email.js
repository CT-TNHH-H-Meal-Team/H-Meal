// Gửi email thông báo đơn mới qua EmailJS (gọi thẳng API, không cần cài thêm thư viện).
import { CONFIG } from "../config.js";
import { vnd } from "./format.js";

export async function sendOrderEmail(order) {
  const { to, serviceId, templateId, publicKey } = CONFIG.EMAIL;
  if (!serviceId || !templateId || !publicKey) return;

  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        to_email: to,
        order_code: order.code,
        customer_name: order.customer.name,
        customer_phone: order.customer.phone,
        customer_address: order.customer.address,
        customer_email: order.email || "(khách không đăng nhập)",
        items: order.items.map((i) => `${i.name} x${i.qty} (${vnd(i.price * i.qty)})`).join("; "),
        total: vnd(order.total),
        payment: order.payment === "qr" ? "Chuyển khoản QR" : "Thanh toán khi nhận hàng",
        created_at: new Date(order.createdAt).toLocaleString("vi-VN")
      }
    })
  });
  if (!res.ok) throw new Error(`EmailJS ${res.status}: ${await res.text()}`);
}
