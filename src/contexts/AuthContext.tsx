'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  isMockMode: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for offline/demo mode
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'admin@hr.com':   { password: 'Admin@123', user: { id: 'user-1', email: 'admin@hr.com',   name: 'مدير النظام',      role: 'admin'      } },
  'hr@hr.com':      { password: 'Admin@123', user: { id: 'user-2', email: 'hr@hr.com',      name: 'مديرة الموارد البشرية', role: 'hr_manager' } },
  'demo@hr.com':    { password: 'Demo@123',  user: { id: 'user-3', email: 'demo@hr.com',    name: 'مستخدم تجريبي',    role: 'employee'   } },
};

axios.interceptors.request.use(config => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('hr-token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]       = useState<User | null>(null);
  const [token, setToken]     = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMockMode, setIsMockMode] = useState(false);

  useEffect(() => {
    const savedToken = localStorage.getItem('hr-token');
    const savedUser  = localStorage.getItem('hr-user');
    const savedMock  = localStorage.getItem('hr-mock-mode');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      if (savedMock === 'true') setIsMockMode(true);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Try real API first
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { email, password }, { timeout: 4000 });
      const { access_token, user: userData } = res.data;
      setToken(access_token);
      setUser(userData);
      setIsMockMode(false);
      localStorage.setItem('hr-token', access_token);
      localStorage.setItem('hr-user', JSON.stringify(userData));
      localStorage.setItem('hr-mock-mode', 'false');
      return;
    } catch {
      // API failed — try mock login
      const mockEntry = MOCK_USERS[email.toLowerCase()];
      if (mockEntry && mockEntry.password === password) {
        const fakeToken = `mock-token-${Date.now()}`;
        setToken(fakeToken);
        setUser(mockEntry.user);
        setIsMockMode(true);
        localStorage.setItem('hr-token', fakeToken);
        localStorage.setItem('hr-user', JSON.stringify(mockEntry.user));
        localStorage.setItem('hr-mock-mode', 'true');
        return;
      }
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setIsMockMode(false);
    localStorage.removeItem('hr-token');
    localStorage.removeItem('hr-user');
    localStorage.removeItem('hr-mock-mode');
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isLoading, isMockMode }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export { API_URL };
