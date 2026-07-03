"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Role = 'Admin' | 'Supervisor' | 'Stakeholder';

export interface User {
  id: string;
  name: string;
  role: Role;
}

interface AuthContextType {
  currentUser: User | null;
  login: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Quick persistent login for testing
  useEffect(() => {
    const saved = localStorage.getItem('erp_auth');
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
  }, []);

  const login = (role: Role) => {
    let name = '';
    if (role === 'Admin') name = 'Project Manager';
    if (role === 'Supervisor') name = 'Site Engineer';
    if (role === 'Stakeholder') name = 'Client';

    const user = { id: Date.now().toString(), name, role };
    setCurrentUser(user);
    localStorage.setItem('erp_auth', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('erp_auth');
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
