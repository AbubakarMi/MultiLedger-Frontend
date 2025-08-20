"use client";

import { useContext } from "react";
import { AuthContext } from "@/contexts/auth-context";

export type UserRole = 'Super Admin' | 'Admin' | 'Branch Manager' | 'Finance Officer' | 'HR Officer' | 'Auditor';

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
  role: UserRole;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password_unused: string) => Promise<void>;
  logout: () => void;
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
