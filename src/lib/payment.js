// Mã QR chuyển khoản VietQR (ảnh do img.vietqr.io tạo, không cần khóa API).
import { CONFIG } from "../config.js";

export const qrEnabled = () => Boolean(CONFIG.BANK.bankId && CONFIG.BANK.accountNo);

export function vietQrUrl(order) {
  const { bankId, accountNo, accountName } = CONFIG.BANK;
  const params = new URLSearchParams({ amount: order.total, addInfo: order.code, accountName });
  return `https://img.vietqr.io/image/${bankId}-${accountNo}-compact2.png?${params}`;
}
