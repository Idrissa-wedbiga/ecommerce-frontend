

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: 'USER' | 'ADMIN';
}
export interface RegisterRequest {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role?: 'client' | 'vendeur' | 'livreur';
}
export interface LoginRequest {
  email: string;
  password: string;
}