export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export interface Plan {
  id: string;
  userId: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  status: 'active' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface Progress {
  id: string;
  planId: string;
  userId: string;
  percentage: number;
  notes: string;
  createdAt: Date;
}

export interface Booking {
  id: string;
  planId: string;
  userId: string;
  date: Date;
  duration: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
