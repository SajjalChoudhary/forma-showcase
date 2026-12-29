import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages par site /forma-showcase/ par chalti hai, is liye wahan base path lagta hai.
// Local dev aur preview me base "/" hi rehta hai.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? "/forma-showcase/" : "/",
});