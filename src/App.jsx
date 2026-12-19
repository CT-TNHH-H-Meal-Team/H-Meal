import { useLayoutEffect, useState } from "react";
import { CartProvider } from "./hooks/CartContext.jsx";
import { useAuth } from "./hooks/useAuth.js";
import { getSavedScroll, useRoute } from "./lib/router.js";
import Header from "./components/Header.jsx";
import Carousel from "./components/Carousel.jsx";
import ProductSection from "./components/ProductSection.jsx";
import ProductPage from "./components/ProductPage.jsx";
import { Everyday, LineStrip } from "./components/HomeExtras.jsx";
import { XmasTopbar, Snow, XmasBand, XmasDivider, XmasScene } from "./components/Christmas.jsx";
import { WhyUs, HowToOrder, Faq, BackToTop } from "./components/HomeSections.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import AccountDrawer from "./components/AccountDrawer.jsx";

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const authState = useAuth();
  const { route, hash, via } = useRoute();

  // Cuộn trang khi đổi trang: sản phẩm luôn về đầu trang; về trang chủ thì quay lại đúng chỗ đang xem
  // (nút Quay lại) hoặc cuộn tới phần vừa bấm (Sản phẩm, Chính sách, Liên hệ).
  useLayoutEffect(() => {
    const jump = (y) => window.scrollTo({ top: y, behavior: "instant" });
    if (route.page === "product") jump(0);
    else if (via === "history") jump(getSavedScroll());
    else if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView();
    else jump(0);
  }, [route.page, route.code]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <CartProvider>
      <BackToTop />
      <XmasTopbar />
      <Snow />
      <Header authState={authState} onOpenCart={() => setCartOpen(true)} onOpenAccount={() => setAccountOpen(true)} />
      <main className="wrap">
        {/* Trang chủ được giữ nguyên (chỉ ẩn) khi xem sản phẩm, nên quay lại vẫn còn ô tìm kiếm và bộ lọc */}
        <div hidden={route.page !== "home"}>
          <Carousel />
          <XmasScene />
          <Everyday />
          <XmasBand />
          <ProductSection />
          <XmasDivider />
          <LineStrip />
          <WhyUs />
          <HowToOrder />
          <Faq />
        </div>
        {route.page === "product" && (
          <ProductPage code={route.code} authState={authState} onOpenCart={() => setCartOpen(true)} />
        )}
      </main>
      <SiteFooter />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} user={authState.user} />
      <AccountDrawer open={accountOpen} onClose={() => setAccountOpen(false)} user={authState.user} />
    </CartProvider>
  );
}
