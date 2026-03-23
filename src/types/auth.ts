export type Role = 'ROLE_ADMIN' | 'ROLE_USER' | string;

export type User = {
  id: number;
  username: string;
  email: string;
  role?: Role;
  fullName?: string;
};

export type AuthResponse = {
  token: string;
  tokenType: string;
  user: User;
};

export type LoginPayload = {
  email: string;
  password: string;
};
