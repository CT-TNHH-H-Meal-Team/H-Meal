// Điều hướng nhẹ bằng phần "#" của địa chỉ (phù hợp GitHub Pages, không cần máy chủ).
//   trang chủ: (không có gì) hoặc #products, #chinh-sach...   |   trang sản phẩm: #/san-pham/HM-O12
import { useEffect, useState } from "react";

const parse = (hash) => {
  const m = /^#\/san-pham\/([^/?#]+)/.exec(hash);
  return m ? { page: "product", code: decodeURIComponent(m[1]) } : { page: "home", code: "" };
};
export const productPath = (code) => `#/san-pham/${encodeURIComponent(code)}`;

const initialHash = typeof location !== "undefined" ? location.hash : "";
let lastPage = parse(initialHash).page;
let savedY = 0;           // vị trí cuộn của trang chủ trước khi mở sản phẩm, để quay lại đúng chỗ
let linkClicked = false;  // phân biệt bấm liên kết với nút Quay lại của trình duyệt

if (typeof document !== "undefined") {
  document.addEventListener("click", (e) => {
    if (e.target.closest?.('a[href^="#"]')) {
      linkClicked = true;
      setTimeout(() => { linkClicked = false; }, 200);
    }
  }, true);
}

export const getSavedScroll = () => savedY;

export function useRoute() {
  const [state, setState] = useState({ hash: initialHash, via: "load" });

  useEffect(() => {
    const onHash = () => {
      const via = linkClicked ? "link" : "history";
      linkClicked = false;
      const next = parse(location.hash);
      if (lastPage === "home" && next.page === "product") savedY = window.scrollY;
      lastPage = next.page;
      setState({ hash: location.hash, via });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return { ...state, route: parse(state.hash) };
}
