export interface Staff {
  id: number;
  name: string;
  email: string;
  role: 'superAdmin' | 'admin' | 'staff';
  password?: string;
}

export interface Applicant {
  name: string;
  email: string;
  telephone: string;
  totalLoan?: string;
}

export interface Loan {
  id: string;
  amount: string;
  maturityDate: string;
  status: 'active' | 'pending';
  applicant: Applicant;
  createdAt: string;
}

export interface JwtPayload {
  sub: number;
  name: string;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
}

export interface LoginResponse {
  accessToken: string;
  user: Omit<Staff, 'password'>;
}

export interface LoansResponse {
  loans: Loan[];
}

export interface MessageResponse {
  message: string;
}
