import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";


export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@shared": path.resolve(__dirname, "src/shared"),
      "@entities": path.resolve(__dirname, "src/entities"),
      "@features": path.resolve(__dirname, "src/features"),
      "@pages": path.resolve(__dirname, "src/pages"),
      "@app": path.resolve(__dirname, "src/app"),
      "@widgets": path.resolve(__dirname, "src/widgets"),
    },
  },
  server: {
    proxy: {
      "/pragmatic": {
        target: "https://belparyaj.com",
        changeOrigin: true,
        cookieDomainRewrite: "localhost",
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: ["src/app/styles"],
      },
    },
  },
});
