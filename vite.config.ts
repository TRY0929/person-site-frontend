import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // 開発サーバーの設定
    host: true, // Dockerコンテナ内からのアクセスを許可
    proxy: {
      // '/api' から始まるリクエストをプロキシする設定
      "/api": {
        // 転送先はdocker-composeで公開しているバックエンドのポート
        target: "http://localhost:8085",
        // オリジンを偽装してCORSエラーを防ぐ
        changeOrigin: true,
      },
    },
  },
});
