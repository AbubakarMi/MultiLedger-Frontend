"use client";

import {
  createContext,
  useState,
  useEffect,
  ReactNode,
  useMemo,
} from "react";
import { useRouter } from "next/navigation";
import { User, UserRole, AuthContextType } from "@/hooks/use-auth";

// Mock users with different roles
const mockUsers: { [key: string]: User } = {
  "super@clarity.com": {
    uid: "0",
    email: "super@clarity.com",
    displayName: "Super Admin",
    role: "Super Admin",
  },
  "admin@clarity.com": {
    uid: "1",
    email: "admin@clarity.com",
    displayName: "Admin User",
    role: "Admin",
  },
  "manager@clarity.com": {
    uid: "2",
    email: "manager@clarity.com",
    displayName: "Branch Manager",
    role: "Branch Manager",
  },
  "finance@clarity.com": {
    uid: "3",
    email: "finance@clarity.com",
    displayName: "Finance Officer",
    role: "Finance Officer",
  },
   "hr@clarity.com": {
    uid: "4",
    email: "hr@clarity.com",
    displayName: "HR Officer",
    role: "HR Officer",
  },
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate checking for a logged-in user in localStorage
    const storedUserEmail = localStorage.getItem("clarity_user");
    if (storedUserEmail && mockUsers[storedUserEmail]) {
      setUser(mockUsers[storedUserEmail]);
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password_unused: string) => {
    setLoading(true);
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (mockUsers[email]) {
          const loggedInUser = mockUsers[email];
          setUser(loggedInUser);
          localStorage.setItem("clarity_user", email);
          resolve();
        } else {
          reject(new Error("Invalid credentials. Try super@clarity.com, admin@clarity.com or manager@clarity.com"));
        }
        setLoading(false);
      }, 1000);
    });
  };

  const logout = async () => {
    setLoading(true);
    setUser(null);
    localStorage.removeItem("clarity_user");
    router.push("/login");
    setLoading(false);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      logout,
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
