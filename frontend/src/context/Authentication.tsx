import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Applicant, Lecturer } from "../types/types";
import { authApi } from "../services/api";

// The code snippets below have been modelled from week4/activity3 Lab resource 'AuthContext.tsx'

type User = Applicant | Lecturer;

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, userType: "Applicant" | "Lecturer") => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const router = useRouter();

  useEffect(() => {
    // checks if user should be logged in, according to local storage.
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);


  const login = async (username: string, password: string, userType: "Applicant" | "Lecturer"): Promise<boolean> => {
    try {
      const user = await authApi.login(username, password, userType);
      setUser(user);
      localStorage.setItem("currentUser", JSON.stringify(user));
      return true;
    } catch (err) {
      return false;
    }
  };

  // logout current user, user set to null, status removed from local storage
  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
    router.push("/");
  };

  // updates user status of elements within AuthProvider
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
