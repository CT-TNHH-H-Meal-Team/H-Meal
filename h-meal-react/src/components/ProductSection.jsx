// Phần sản phẩm: ô tìm kiếm, lọc theo dòng, danh sách theo nhóm
import { useState } from "react";
import { LINES, PRODUCTS, lineOf } from "../data/products.js";
import ProductCard from "./ProductCard.jsx";

// Bỏ dấu tiếng Việt để tìm "ham nong" vẫn ra "hâm nóng"
const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase();
const INDEX = PRODUCTS.map((p) => ({ p, text: norm([p.name, p.code, p.cap, p.desc, lineOf(p).name, lineOf(p).title].join(" ")) }));
const FILTERS = [{ id: "all", name: "Tất cả" }, ...LINES];

export default function ProductSection() {
  const [query, setQuery] = useState("");
  const [line, setLine] = useState("all");

  const tokens = norm(query).split(/\s+/).filter(Boolean);
  const found = INDEX
    .filter(({ p, text }) => (line === "all" || p.line === line) && tokens.every((t) => text.includes(t)))
    .map((x) => x.p);
  const groups = LINES.map((l) => ({ line: l, items: found.filter((p) => p.line === l.id) })).filter((g) => g.items.length);
  const filtered = query.trim() !== "" || line !== "all";

  return (
    <section id="products" className="section" aria-labelledby="products-title">
      <h2 id="products-title">Sản phẩm</h2>
      <div className="toolbar">
        <label className="search">
          <span className="sr">Tìm kiếm sản phẩm</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên hoặc mã sản phẩm, ví dụ HM-O12" />
        </label>
        <div className="chips" role="group" aria-label="Lọc theo dòng sản phẩm">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className={line === f.id ? "on" : ""} aria-pressed={line === f.id} onClick={() => setLine(f.id)}>{f.name}</button>
          ))}
        </div>
      </div>

      <p className="result-info" aria-live="polite">
        <span>{found.length} sản phẩm</span>
        {filtered && <button className="link" type="button" onClick={() => { setQuery(""); setLine("all"); }}>Xóa bộ lọc</button>}
      </p>

      {groups.length === 0 && <p className="empty">Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác hoặc gọi hotline để được tư vấn.</p>}
      {groups.map((g) => (
        <div className="group" key={g.line.id}>
          <div className="group-head">
            <h3>Hmeal {g.line.name}</h3>
            <p>{g.line.title}</p>
          </div>
          <div className="grid">
            {g.items.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      ))}

    </section>
  );
}
