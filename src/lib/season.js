// Giao diện Giáng Sinh (tuyết, quả cầu, cây thông, dải thông báo, slide Noel...) chỉ hiện trong khoảng ngày này mỗi năm.
// Hết ngày kết thúc, trang tự trở về giao diện thường. Muốn đổi thời gian, sửa hai dòng dưới đây.
export const XMAS_FROM = [12, 1];   // [tháng, ngày] bắt đầu hiện
export const XMAS_TO = [12, 31];    // [tháng, ngày] kết thúc (hết ngày này thì tắt)

const key = (m, d) => m * 100 + d;

export function isXmas(now = new Date()) {
  // Để xem thử hoặc giới thiệu ngoài mùa lễ: thêm ?xmas=1 (bật) hoặc ?xmas=0 (tắt) vào địa chỉ trang
  if (typeof location !== "undefined") {
    const o = new URLSearchParams(location.search).get("xmas");
    if (o === "1") return true;
    if (o === "0") return false;
  }
  const k = key(now.getMonth() + 1, now.getDate());
  return k >= key(...XMAS_FROM) && k <= key(...XMAS_TO);
}
