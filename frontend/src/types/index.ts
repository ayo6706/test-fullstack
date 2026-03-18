export interface User {
  id: number;
  name: string;
  email: string;
  role: 'superAdmin' | 'admin' | 'staff';
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}
