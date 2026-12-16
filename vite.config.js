import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" giúp trang chạy được ở mọi đường dẫn (GitHub Pages, Netlify...)
export default defineConfig({ plugins: [react()], base: "./" });
