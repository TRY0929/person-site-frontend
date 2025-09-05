# ===== ステージ1: Node.jsフロントエンドのビルド =====
FROM node:22-slim AS builder
WORKDIR /app

# 依存関係を先に解決してキャッシュを活用
COPY package*.json ./
RUN npm install

# ソースコードをコピーしてビルド
COPY . .
RUN npm run build


# ===== ステージ2: 最終的な実行イメージ =====
FROM nginx:1.27-alpine-slim

# Nginxのデフォルト設定を削除
RUN rm /etc/nginx/conf.d/default.conf

# カスタムNginx設定ファイルをコピー
COPY src/config/nginx.conf /etc/nginx/conf.d/default.conf

# ステージ1からビルド済みの静的ファイルをNginxの公開ディレクトリにコピー
COPY --from=builder /app/dist /usr/share/nginx/html

# コンテナが公開するポート
EXPOSE 80

# Nginxをフォアグラウンドで起動
CMD ["nginx", "-g", "daemon off;"]
