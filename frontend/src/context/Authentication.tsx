import React, { createContext, useContext, useEffect, useState } from "react";
import { User, USERS_DATA } from "../types/user";
import { useRouter } from "next/router";
//import { useRouter } from 'next/navigation';
// The code snippets below have been modelled from week4/activity3 Lab resource 'AuthContext.tsx'

//defines elements within context
interface AuthContextType {
  user: User | null;
  users: User[];
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const router = useRouter();

  useEffect(() => {
    // updates local storage with USERS_DATA if difference in data stored in localStorage
    const storedUsers = localStorage.getItem("users");
    if (storedUsers != JSON.stringify(USERS_DATA)) {
      localStorage.setItem("users", JSON.stringify(USERS_DATA));
      setUsers(USERS_DATA);
    } else {
      setUsers(JSON.parse(storedUsers));
    }

    // checks if user should be logged in, according to local storage.
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);

  //checks input arguments, if match in Users[], sets to current user
  const login = (username: string, password: string): boolean => {
    const foundUser = users.find(
      (u) => u.username === username && u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  // logout current user, user set to null, status removed from local storage
  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
    router.push("/");
  };

  // updates user status of elements within AuthProvider
  return (
    <AuthContext.Provider value={{ user, users, login, logout }}>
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
