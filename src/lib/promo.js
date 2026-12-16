// Khuyến mãi tự động áp dụng khi tính tiền. Muốn đổi mức giảm hay điều kiện thì sửa ở đây.
import { vnd } from "./format.js";

export const MIN_ORDER = 499000;   // đơn tối thiểu để được giảm
export const BASE_DISCOUNT = 140000;
export const NOEL_DISCOUNT = 200000; // áp dụng ngày 24 và 25/12

const isNoelDay = (d) => d.getMonth() === 11 && (d.getDate() === 24 || d.getDate() === 25);
const current = (now) => (isNoelDay(now)
  ? { amount: NOEL_DISCOUNT, label: "Giảm 200K ngày 24, 25/12 & Noel" }
  : { amount: BASE_DISCOUNT, label: "Giảm 140K cho đơn từ 499K" });

// Mỗi đơn chỉ nhận một mức giảm (không cộng dồn). Miễn phí vận chuyển áp dụng cho mọi đơn.
export function getPromo(subtotal, now = new Date()) {
  return subtotal >= MIN_ORDER ? current(now) : { amount: 0, label: "" };
}

export function nextHint(subtotal, now = new Date()) {
  const { amount } = current(now);
  return `Mua thêm ${vnd(MIN_ORDER - subtotal)} để được giảm ${amount / 1000}K`;
}
