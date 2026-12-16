// Đăng nhập Google + lưu dữ liệu bằng Firebase. Chỉ tải Firebase khi đã điền CONFIG.FIREBASE.
import { CONFIG } from "../config.js";

const BASE = "https://www.gstatic.com/firebasejs/10.12.2/";
let fb = null;       // { A, F, auth, db }
let starting = null; // lời hứa khởi tạo dùng chung, chỉ tải Firebase một lần

export const enabled = () => Boolean(CONFIG.FIREBASE.apiKey && CONFIG.FIREBASE.projectId);
export const currentUser = () => fb?.auth.currentUser ?? null;

function start() {
  if (!enabled()) return Promise.resolve(null);
  if (!starting) {
    starting = (async () => {
      try {
        const [{ initializeApp }, A, F] = await Promise.all([
          import(/* @vite-ignore */ BASE + "firebase-app.js"),
          import(/* @vite-ignore */ BASE + "firebase-auth.js"),
          import(/* @vite-ignore */ BASE + "firebase-firestore.js")
        ]);
        const app = initializeApp(CONFIG.FIREBASE);
        fb = { A, F, auth: A.getAuth(app), db: F.getFirestore(app) };
        return fb;
      } catch (err) {
        console.warn("Không tải được Firebase:", err);
        starting = null;
        return null;
      }
    })();
  }
  return starting;
}

// Trả về hàm hủy đăng ký (hoặc null nếu Firebase chưa sẵn sàng). onChange(user) chạy mỗi khi đăng nhập / đăng xuất.
export async function initAuth(onChange) {
  const f = await start();
  return f ? f.A.onAuthStateChanged(f.auth, onChange) : null;
}

export const signIn = () => fb.A.signInWithPopup(fb.auth, new fb.A.GoogleAuthProvider());
export const signOut = () => fb.A.signOut(fb.auth);

export async function loadProfile() {
  const user = currentUser();
  if (!user) return null;
  const snap = await fb.F.getDoc(fb.F.doc(fb.db, "users", user.uid));
  return snap.exists() ? snap.data() : null;
}

export async function saveProfile(profile) {
  const user = currentUser();
  if (user) await fb.F.setDoc(fb.F.doc(fb.db, "users", user.uid), profile, { merge: true });
}

// Khách chưa đăng nhập vẫn được lưu đơn (uid = null). Khách đã đăng nhập thì gắn uid để xem lại đơn của mình.
export async function saveOrder(order) {
  if (!enabled()) return;
  const f = await start();
  if (!f) throw new Error("Firebase chưa sẵn sàng, đơn chưa được lưu vào Firestore");
  const user = currentUser();
  await f.F.addDoc(f.F.collection(f.db, "orders"), { ...order, uid: user ? user.uid : null });
}

// Lịch sử đơn của khách đang đăng nhập (mới nhất trước). Sắp xếp ở phía trình duyệt để không cần tạo index Firestore.
export async function loadOrders() {
  const user = currentUser();
  if (!user) return [];
  const q = fb.F.query(fb.F.collection(fb.db, "orders"), fb.F.where("uid", "==", user.uid), fb.F.limit(50));
  const snap = await fb.F.getDocs(q);
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}

// ---------- Đánh giá sản phẩm ----------

// Khách đã đặt hàng (khi đã đăng nhập) có chứa sản phẩm này chưa. Đơn cũ chưa có mã thì so theo tên.
export async function hasPurchased(product) {
  const orders = await loadOrders();
  return orders.some((o) => (o.items || []).some((i) => i.code === product.code || i.name === product.name));
}

// Chỉ hiện tên rút gọn trên đánh giá công khai, ví dụ "Đậu Văn Hào" -> "Hào Đ."
function maskName(full) {
  const w = String(full || "").trim().split(/\s+/).filter(Boolean);
  if (w.length === 0) return "Khách hàng";
  if (w.length === 1) return w[0].slice(0, 40);
  return `${w[w.length - 1]} ${w[0][0].toUpperCase()}.`.slice(0, 60);
}

export async function loadReviews(productCode) {
  const f = await start();
  if (!f) return [];
  const q = f.F.query(f.F.collection(f.db, "reviews"), f.F.where("productCode", "==", productCode), f.F.limit(100));
  const snap = await f.F.getDocs(q);
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
}

// Mỗi khách một đánh giá cho mỗi sản phẩm (mã tài liệu = uid_mãSảnPhẩm); gửi lại sẽ là sửa đánh giá cũ
export async function saveReview({ productCode, rating, text }) {
  const user = currentUser();
  if (!user) throw new Error("Chưa đăng nhập");
  const review = {
    productCode, uid: user.uid, name: maskName(user.displayName),
    rating, text: String(text || "").trim().slice(0, 500), createdAt: new Date().toISOString()
  };
  await fb.F.setDoc(fb.F.doc(fb.db, "reviews", `${user.uid}_${productCode}`), review);
  return review;
}

export async function deleteReview(productCode) {
  const user = currentUser();
  if (user) await fb.F.deleteDoc(fb.F.doc(fb.db, "reviews", `${user.uid}_${productCode}`));
}
