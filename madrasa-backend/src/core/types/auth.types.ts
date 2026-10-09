export interface AuthUser {
  id: string;
  email: string;
  role: string;
  fullName?: string;
}

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}
