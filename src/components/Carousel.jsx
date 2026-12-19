// Khung trang chủ: giới thiệu + khuyến mãi trong một khung, tự động chuyển slide.
import { useCallback, useEffect, useRef, useState } from "react";
import { CONTACT, SLIDES } from "../data/content.js";
import { PRODUCTS } from "../data/products.js";
import { isXmas } from "../lib/season.js";
import { Ornaments, Pine } from "./Christmas.jsx";
import logoBadge from "../assets/logo-badge.webp";

const DELAY = 5000; // 5 giây mỗi slide

function Slide({ s, active, label }) {
  const tab = active ? 0 : -1; // slide đang ẩn thì không cho Tab vào
  return (
    <div className={`slide ${s.kind} ${s.tone || ""}`} role="group" aria-roledescription="slide" aria-label={label} aria-hidden={!active}>
      {s.kind === "banner" && (
        <a href="#products" tabIndex={tab} aria-label="Xem sản phẩm khuyến mãi">
          <img src={s.image} alt={s.alt} />
        </a>
      )}
      {s.kind === "hero" && (
        <>
          <div className="slide-text">
            <img className="stamp" src={logoBadge} alt="Huy hiệu H-Meal: Hot & Fresh" />
            <span className="eyebrow">{s.eyebrow}</span>
            <h1>{s.title}</h1>
            <p>{s.text}</p>
            <div className="hero-cta">
              <a className="btn" href="#products" tabIndex={tab}>{s.cta}</a>
              <a className="btn ghost" href={`tel:${CONTACT.phone}`} tabIndex={tab}>Tư vấn {CONTACT.display}</a>
            </div>
            <ul className="hero-stats">
              <li><b>{PRODUCTS.length}</b><span>mẫu hộp cơm</span></li>
              <li><b>6–12 tháng</b><span>bảo hành</span></li>
              <li><b>0đ</b><span>phí vận chuyển</span></li>
            </ul>
          </div>
          <img src={s.image} alt={s.alt} />
        </>
      )}
      {s.kind === "promo" && (
        <>
          <div className="slide-text">
            <span className="promo-badge">{s.badge}</span>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <a className="btn light" href="#products" tabIndex={tab}>Mua ngay</a>
          </div>
          <img src={s.image} alt={s.alt} />
        </>
      )}
    </div>
  );
}

export default function Carousel() {
  // Slide Noel (đánh dấu xmas: true) chỉ hiện trong mùa lễ
  const [slides] = useState(() => SLIDES.filter((s) => !s.xmas || isXmas()));
  const n = slides.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const go = useCallback((k) => setI((k + n) % n), [n]);

  // Tự chuyển slide; đặt lại đồng hồ mỗi khi slide đổi, tạm dừng khi rê chuột / đang focus
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((c) => (c + 1) % n), DELAY);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  function onTouchEnd(e) {
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
  }

  return (
    <>
    <section
      className="carousel" id="top" aria-roledescription="carousel" aria-label="Giới thiệu và khuyến mãi"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <div className="slides" style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((s, k) => <Slide key={s.id} s={s} active={k === i} label={`${k + 1} / ${n}`} />)}
      </div>
      <button className="car-btn prev" type="button" onClick={() => go(i - 1)} aria-label="Slide trước">‹</button>
      <button className="car-btn next" type="button" onClick={() => go(i + 1)} aria-label="Slide sau">›</button>
      <Ornaments />
      <Pine className="car-pine" />
      <div className="car-count" aria-hidden="true">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</div>
      <div className="car-progress" aria-hidden="true"><i key={`${i}-${paused}`} className={paused ? "paused" : ""} style={{ animationDuration: `${DELAY}ms` }} /></div>
      <div className="dots">
        {slides.map((s, k) => (
          <button key={s.id} type="button" className={k === i ? "on" : ""} onClick={() => go(k)}
            aria-label={`Chuyển đến slide ${k + 1}`} aria-current={k === i} />
        ))}
      </div>
    </section>
    </>
  );
}
