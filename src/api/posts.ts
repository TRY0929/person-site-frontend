import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8085", // バックエンドのURL
  headers: {
    "Content-Type": "application/json",
  },
});

export type Post = {
  id: string;
  title: string;
  path: string;
};

// 投稿一覧取得
export async function fetchPosts(): Promise<Post[]> {
  const res = await api.get("/posts");
  return res.data;
}

// 投稿本文取得
export async function fetchPostContent(id: string): Promise<string> {
  const res = await api.get(`/posts/${id}`, {
    responseType: "text",
  });
  return res.data;
}

// ファイルアップロード
export async function uploadPost(file: File): Promise<void> {
  const formData = new FormData();
  formData.append("file", file);
  await api.post("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}
