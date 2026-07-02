// ============================================================
// PrintCraft Platform — Auth Store (Zustand)
// Mock authentication state
// ============================================================

import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'customer' | 'admin' | 'manager';
  phone: string;
  company: string;
  joinedAt: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const mockUser: User = {
  id: 'cust-1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: '',
  role: 'customer',
  phone: '+1 (415) 555-0123',
  company: 'PrintCraft Inc.',
  joinedAt: '2024-03-15T00:00:00Z',
};

export const useAuthStore = create<AuthState>()((set) => ({
  user: mockUser,
  isAuthenticated: true,

  login: (_email, _password) => {
    set({ user: mockUser, isAuthenticated: true });
    return true;
  },
  logout: () => {
    set({ user: null, isAuthenticated: false });
  },
  updateProfile: (updates) => set(state => ({
    user: state.user ? { ...state.user, ...updates } : null,
  })),
}));
