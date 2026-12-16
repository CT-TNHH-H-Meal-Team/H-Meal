import { useState } from "react";
import { useCart } from "../hooks/CartContext.jsx";
import { discountPct } from "../data/products.js";
import { vnd } from "../lib/format.js";
import { productPath } from "../lib/router.js";

export default function ProductCard({ p }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const pct = discountPct(p);
  const href = productPath(p.code);

  function onAdd() {
    add(p.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  }

  return (
    <article className="card">
      <a className="pic" href={href} aria-label={`Xem chi tiết ${p.name}`}>
        <img src={p.image} alt={p.name} loading="lazy" />
        {pct > 0 && <span className="sale-badge">-{pct}%</span>}
      </a>
      <div className="card-body">
        <small className="code">Mã: {p.code}</small>
        <h3><a className="name-btn" href={href}>{p.name}</a></h3>
        <p className="desc">{p.desc}</p>
        <div className="prices">
          <span className="price">{vnd(p.price)}</span>
          {pct > 0 && <s className="old">{vnd(p.oldPrice)}</s>}
        </div>
        <button className="add" type="button" onClick={onAdd}>{added ? "Đã thêm ✓" : "Thêm vào giỏ"}</button>
      </div>
    </article>
  );
}
