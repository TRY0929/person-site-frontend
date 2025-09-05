import { useContext } from "react";
// 別のファイルからAuthContextとAuthContextTypeをインポートします
import { AuthContext } from "../contexts/AuthContext";
import type { AuthContextType } from "../types/auth";

// useAuthカスタムフック
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  // contextがundefinedの場合（AuthProviderの外で使われた場合）はエラーをスローします
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
