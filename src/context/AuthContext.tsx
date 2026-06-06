import { createContext, useContext, useState, type ReactNode } from 'react';

type Role = 'owner' | 'dealer' | 'mechanic' | 'towing' | null;

type User = {
  name: string;
  email: string;
  role: Role;
} | null;

type AuthContextType = {
  user: User;
  signIn: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  signOut: () => void;
  logout: () => void;
  setRole: (role: Role) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);

  const signIn = (email: string, password: string) => {
    if (!email || !password) return false;
    setUser({ name: 'GearUp User', email, role: null });
    return true;
  };

  const register = (name: string, email: string, password: string) => {
    if (!name || !email || !password) return false;
    setUser({ name, email, role: null });
    return true;
  };

  const signOut = () => setUser(null);
  const logout = () => signOut();

  const setRole = (role: Role) => {
    setUser(current => (current ? { ...current, role } : current));
  };

  return (
    <AuthContext.Provider value={{ user, signIn, register, signOut, logout, setRole }}>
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
