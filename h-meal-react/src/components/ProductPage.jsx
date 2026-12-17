// Trang riêng của từng sản phẩm: #/san-pham/<mã>
import { useEffect, useState } from "react";
import { PRODUCTS, byCode, discountPct, lineOf } from "../data/products.js";
import { useCart } from "../hooks/CartContext.jsx";
import { vnd } from "../lib/format.js";
import ProductCard from "./ProductCard.jsx";
import { RatingSummary, Reviews, useReviews } from "./Reviews.jsx";

function Detail({ p, authState, onOpenCart }) {
  const cart = useCart();
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const rv = useReviews(p.code, authState.enabled);
  const line = lineOf(p);
  const pct = discountPct(p);
  const related = PRODUCTS.filter((x) => x.line === p.line && x.id !== p.id).slice(0, 4);

  useEffect(() => {
    const prev = document.title;
    document.title = `${p.name} (${p.code}) – H-Meal`;
    return () => { document.title = prev; };
  }, [p]);

  const setQ = (n) => setQty(Math.min(99, Math.max(1, n)));
  function addToCart() {
    cart.change(p.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }
  function buyNow() { cart.change(p.id, qty); onOpenCart(); }

  return (
    <article className="pp-page" aria-labelledby="pp-title">
      <nav className="crumbs" aria-label="Đường dẫn">
        <a href="#top">Trang chủ</a> › <a href="#products">Sản phẩm</a> › <span>{line.name}</span> › <span aria-current="page">{p.name}</span>
      </nav>

      <div className="pp">
        <div className="gallery">
          <div className="main"><img src={p.gallery[img]} alt={p.name} /></div>
          {p.gallery.length > 1 && (
            <div className="thumbs">
              {p.gallery.map((src, i) => (
                <button key={i} type="button" className={i === img ? "on" : ""} onClick={() => setImg(i)} aria-label={`Xem ảnh ${i + 1}`} aria-pressed={i === img}>
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
          {p.generic && <small className="note">Ảnh minh họa theo dòng {line.name}.</small>}
        </div>

        <div className="pp-info">
          <span className="chip">{line.name}</span>
          <h1 id="pp-title">{p.name}</h1>
          <p className="code">Mã sản phẩm: <b>{p.code}</b></p>
          <RatingSummary rv={rv} enabled={authState.enabled}
            onSeeReviews={() => document.getElementById("reviews")?.scrollIntoView()} />
          <div className="prices">
            <span className="price big">{vnd(p.price)}</span>
            {pct > 0 && <><s className="old">{vnd(p.oldPrice)}</s><span className="sale-badge inline">-{pct}%</span></>}
          </div>
          <p className="pp-desc">{p.desc}</p>

          <div className="buy">
            <div className="qty-box" role="group" aria-label="Số lượng">
              <button type="button" onClick={() => setQ(qty - 1)} aria-label="Giảm số lượng">−</button>
              <span aria-live="polite">{qty}</span>
              <button type="button" onClick={() => setQ(qty + 1)} aria-label="Tăng số lượng">+</button>
            </div>
            <button className="btn ghost" type="button" onClick={addToCart}>{added ? "Đã thêm ✓" : "Thêm vào giỏ"}</button>
            <button className="btn" type="button" onClick={buyNow}>Mua ngay</button>
          </div>

          <dl className="specs">
            <dt>Mã sản phẩm</dt><dd>{p.code}</dd>
            <dt>Dung tích</dt><dd>{p.cap}</dd>
            <dt>Dòng sản phẩm</dt><dd>{line.title}</dd>
            <dt>Phù hợp với</dt><dd>{line.sub}</dd>
            <dt>Vận chuyển</dt><dd>Miễn phí toàn quốc</dd>
          </dl>
          <a className="link" href="#chinh-sach">Xem chính sách bảo hành & đổi trả</a>
        </div>
      </div>

      <Reviews product={p} authState={authState} rv={rv} />

      <section className="related" aria-labelledby="related-title">
        <h2 id="related-title">Cùng dòng {line.name}</h2>
        <div className="grid">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
      </section>
    </article>
  );
}

export default function ProductPage({ code, authState, onOpenCart }) {
  const p = byCode(code);
  if (!p) {
    return (
      <div className="pp-page nf">
        <h1>Không tìm thấy sản phẩm</h1>
        <p>Mã sản phẩm “{code}” không tồn tại hoặc đã ngừng bán.</p>
        <a className="btn" href="#products">Xem tất cả sản phẩm</a>
      </div>
    );
  }
  return <Detail key={p.code} p={p} authState={authState} onOpenCart={onOpenCart} />;
}
