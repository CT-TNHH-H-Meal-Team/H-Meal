// Giỏ hàng dùng chung cho cả trang (React Context). Giỏ được nhớ lại khi tải lại trang.
import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { byId } from "../data/products.js";
import { getPromo } from "../lib/promo.js";

const KEY = "h-meal-cart-v2"; // đổi khóa khi danh sách sản phẩm đổi, tránh giỏ cũ trỏ sai sản phẩm
const Ctx = createContext(null);

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {};
    return Object.fromEntries(Object.entries(saved).filter(([id, q]) => byId(id) && q > 0));
  } catch {
    return {};
  }
}

function reducer(items, action) {
  switch (action.type) {
    case "add":
      return { ...items, [action.id]: (items[action.id] || 0) + 1 };
    case "change": {
      const qty = (items[action.id] || 0) + action.delta;
      const next = { ...items };
      if (qty <= 0) delete next[action.id];
      else next[action.id] = qty;
      return next;
    }
    case "clear":
      return {};
    default:
      return items;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* bỏ qua */ }
  }, [items]);

  const value = useMemo(() => {
    const lines = Object.entries(items).map(([id, qty]) => ({ product: byId(id), qty }));
    const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
    const promo = getPromo(subtotal);
    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal,
      promo,                          // { amount, label } mức giảm đang áp dụng
      total: subtotal - promo.amount, // số tiền khách phải trả
      add: (id) => dispatch({ type: "add", id }),
      change: (id, delta) => dispatch({ type: "change", id, delta }),
      clear: () => dispatch({ type: "clear" })
    };
  }, [items]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);
