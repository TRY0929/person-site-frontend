import React, { createContext, useState, type ReactNode } from "react";
// 型定義を別のファイルからインポートします
import type { User, AuthContextType } from "../types/auth";

// AuthContextを作成します。この時点ではundefinedを許容します
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// AuthProviderコンポーネント。アプリケーション全体をラップします
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (u: User) => setUser(u);
  const logout = () => setUser(null);

  // valueプロパティに、user, login, logoutを渡します
  return React.createElement(AuthContext.Provider, { value: { user, login, logout } }, children);
};
