import { User, Plan, Progress, Booking } from './types';

export const users = new Map<string, User & { password: string }>();
export const plans = new Map<string, Plan>();
export const progress = new Map<string, Progress>();
export const bookings = new Map<string, Booking>();

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export function clearAll() {
  users.clear();
  plans.clear();
  progress.clear();
  bookings.clear();
}
