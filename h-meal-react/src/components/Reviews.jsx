// Đánh giá sản phẩm: chỉ khách đã đăng nhập và đã mua sản phẩm mới gửi được đánh giá.
import { useCallback, useEffect, useState } from "react";
import * as auth from "../lib/auth.js";

export function useReviews(code, enabled) {
  const [list, setList] = useState(null); // null = đang tải
  const reload = useCallback(async () => {
    try { setList(await auth.loadReviews(code)); }
    catch (err) { console.warn(err); setList((l) => l ?? []); }
  }, [code]);
  useEffect(() => { if (enabled) reload(); }, [enabled, reload]);
  const count = list?.length ?? 0;
  const avg = count ? list.reduce((s, r) => s + r.rating, 0) / count : 0;
  return { list, reload, count, avg };
}

export function Stars({ value }) {
  const n = Math.round(value);
  return (
    <span className="stars" role="img" aria-label={`${value.toFixed(1)} trên 5 sao`}>
      {"★".repeat(n)}<span className="off">{"★".repeat(5 - n)}</span>
    </span>
  );
}

export function RatingSummary({ rv, enabled, onSeeReviews }) {
  if (!enabled) return null;
  if (rv.list === null) return <p className="rate-line">Đang tải đánh giá…</p>;
  if (rv.count === 0) return <p className="rate-line">Chưa có đánh giá</p>;
  return (
    <p className="rate-line">
      <Stars value={rv.avg} /> <b>{rv.avg.toFixed(1)}</b>
      <button className="link" type="button" onClick={onSeeReviews}>({rv.count} đánh giá)</button>
    </p>
  );
}

export function Reviews({ product, authState, rv }) {
  const { enabled, user } = authState;
  const [bought, setBought] = useState(null); // null = đang kiểm tra
  const [editing, setEditing] = useState(false);
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const mine = user ? rv.list?.find((r) => r.uid === user.uid) : null;

  useEffect(() => {
    if (!enabled || !user) { setBought(false); return; }
    let alive = true;
    setBought(null);
    auth.hasPurchased(product).then((v) => alive && setBought(v)).catch(() => alive && setBought(false));
    return () => { alive = false; };
  }, [enabled, user, product]);

  if (!enabled) return null;

  function startEdit() { setRating(mine.rating); setText(mine.text); setMsg(""); setEditing(true); }

  async function submit(e) {
    e.preventDefault();
    if (!rating) { setMsg("Vui lòng chọn số sao."); return; }
    setBusy(true); setMsg("");
    try {
      await auth.saveReview({ productCode: product.code, rating, text });
      await rv.reload();
      setEditing(false); setRating(0); setText("");
    } catch (err) {
      console.warn(err);
      setMsg("Chưa gửi được đánh giá, vui lòng thử lại.");
    } finally { setBusy(false); }
  }

  async function remove() {
    setBusy(true);
    try { await auth.deleteReview(product.code); await rv.reload(); }
    catch (err) { console.warn(err); setMsg("Chưa xóa được đánh giá."); }
    finally { setBusy(false); }
  }

  const showForm = user && bought && (!mine || editing);

  return (
    <section className="reviews" id="reviews" aria-labelledby="reviews-title">
      <h2 id="reviews-title">Đánh giá của khách hàng</h2>

      {!user && (
        <div className="review-note">
          <p>Chỉ khách đã mua sản phẩm này mới có thể gửi đánh giá. Hãy đăng nhập để tiếp tục.</p>
          <button className="btn" type="button" onClick={() => auth.signIn().catch((e) => console.warn(e.code))}>Đăng nhập bằng Google</button>
        </div>
      )}
      {user && bought === null && <p className="review-note">Đang kiểm tra lịch sử mua hàng…</p>}
      {user && bought === false && !mine && (
        <p className="review-note">Chỉ khách đã mua sản phẩm này mới có thể đánh giá. Lưu ý: đơn hàng cần được đặt khi đã đăng nhập thì mới được tính.</p>
      )}

      {showForm && (
        <form className="review-form" onSubmit={submit}>
          <h3>{mine ? "Sửa đánh giá của bạn" : "Viết đánh giá"}</h3>
          <div className="star-pick" role="radiogroup" aria-label="Số sao">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} sao`}
                className={n <= rating ? "on" : ""} onClick={() => setRating(n)}>★</button>
            ))}
          </div>
          <label>Nhận xét (không bắt buộc)
            <textarea rows="3" maxLength="500" value={text} onChange={(e) => setText(e.target.value)} placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm" />
          </label>
          {msg && <p className="form-error" role="alert">{msg}</p>}
          <div className="row">
            <button className="btn" type="submit" disabled={busy}>{busy ? "Đang gửi..." : "Gửi đánh giá"}</button>
            {editing && <button className="btn ghost" type="button" onClick={() => setEditing(false)}>Hủy</button>}
          </div>
        </form>
      )}

      {mine && !editing && (
        <div className="review-note mine">
          <span>Bạn đã đánh giá sản phẩm này.</span>
          <button className="link" type="button" onClick={startEdit}>Sửa</button>
          <button className="link" type="button" onClick={remove} disabled={busy}>Xóa</button>
          {msg && <span className="form-error" role="alert">{msg}</span>}
        </div>
      )}

      {rv.list === null && <p className="empty">Đang tải đánh giá…</p>}
      {rv.list?.length === 0 && <p className="empty">Chưa có đánh giá nào cho sản phẩm này.</p>}
      <div className="review-list">
        {rv.list?.map((r) => (
          <article className="review" key={r.id}>
            <div className="review-head">
              <span className="avatar" aria-hidden="true">{r.name?.[0] ?? "?"}</span>
              <div>
                <b>{r.name}</b> <span className="badge-buyer">Đã mua hàng</span>
                <div><Stars value={r.rating} /> <small>{new Date(r.createdAt).toLocaleDateString("vi-VN")}</small></div>
              </div>
            </div>
            {r.text && <p>{r.text}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
