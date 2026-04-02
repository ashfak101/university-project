"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { getStorageData, setStorageData, STORAGE_KEYS, initStorage } from "@/lib/storage";

interface User {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "USER";
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isMounted: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    initStorage();
    const storedUser = getStorageData<User | null>(STORAGE_KEYS.USER, null);
    if (storedUser) {
      setUser(storedUser);
    }
    setIsMounted(true);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const users = getStorageData<any[]>(STORAGE_KEYS.USERS, []);
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      const { password: _, ...userNoPass } = foundUser;
      setUser(userNoPass);
      setStorageData(STORAGE_KEYS.USER, userNoPass);
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    const users = getStorageData<any[]>(STORAGE_KEYS.USERS, []);
    
    if (users.some(u => u.email === email)) {
      return false; // Already exists
    }

    const newUser = {
      id: `u-${Date.now()}`,
      name,
      email,
      password,
      role: "USER" as const
    };

    const updatedUsers = [...users, newUser];
    setStorageData(STORAGE_KEYS.USERS, updatedUsers);
    
    // Auto login
    const { password: _, ...userNoPass } = newUser;
    setUser(userNoPass);
    setStorageData(STORAGE_KEYS.USER, userNoPass);
    
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.USER);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, isMounted }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
