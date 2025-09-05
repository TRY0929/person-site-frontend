// ユーザーの型定義
export type User = {
  id: string;
  name: string;
  isOwner: boolean;
};

// AuthContextが提供する値の型定義
export type AuthContextType = {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
};
