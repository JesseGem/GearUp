import { createContext, useContext, useState, type ReactNode } from 'react';
import { login as apiLogin, register as apiRegister, logout as apiLogout, updateRole as apiUpdateRole } from '../services/api';

type Role = 'owner' | 'dealer' | 'mechanic' | 'towing' | null;

type User = {
  id?: string;
  name: string;
  email: string;
  role: Role;
} | null;

type AuthContextType = {
  user: User;
  token: string | null;
  signIn: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  signOut: () => Promise<void>;
  logout: () => Promise<void>;
  setRole: (role: Role) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);
  const [token, setToken] = useState<string | null>(null);

  const signIn = async (email: string, password: string) => {
    try {
      const resp = await apiLogin(email, password);
      setToken(resp.token);
      setUser(resp.user);
      try { console.log('[Auth] signIn success', resp.token, resp.user); } catch (e) {}
      return true;
    } catch (e) {
      try { console.log('[Auth] signIn failed', e); } catch (e) {}
      return false;
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const resp = await apiRegister(name, email, password);
      setToken(resp.token);
      setUser(resp.user);
      try { console.log('[Auth] register success', resp.token, resp.user); } catch (e) {}
      return true;
    } catch (e) {
      try { console.log('[Auth] register failed', e); } catch (e) {}
      return false;
    }
  };

  const signOut = async () => {
    try {
      if (token) await apiLogout(token);
    } catch (e) {
      // ignore
    }
    setToken(null);
    setUser(null);
  };

  const logout = async () => signOut();

  const setRole = async (role: Role) => {
    if (!token) return;
    try {
      const updated = await apiUpdateRole(token, role);
      setUser(updated);
      try { console.log('[Auth] setRole success', updated); } catch (e) {}
    } catch (e) {
      try { console.log('[Auth] setRole failed', e); } catch (e) {}
      // ignore errors for now
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, signIn, register, signOut, logout, setRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
}
