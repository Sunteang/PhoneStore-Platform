import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "sonner";
import { validateUser } from "../utils";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
}

const MOCK_USERS: { email: string; password: string; user: User }[] = [
  {
    email: "admin@stphone.com",
    password: "admin123",
    user: {
      id: "admin-1",
      name: "Admin User",
      email: "admin@stphone.com",
      role: "admin",
    },
  },
  {
    email: "user@stphone.com",
    password: "user123",
    user: {
      id: "user-1",
      name: "SEREY Sunteang",
      email: "user@stphone.com",
      role: "user",
    },
  },
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("auth_user");
    return saved ? validateUser(JSON.parse(saved)) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("auth_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("auth_user");
    }
  }, [user]);

  const login = (email: string, password: string): boolean => {
    const found = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    );
    if (found) {
      setUser(found.user);
      toast.success(`Welcome back, ${found.user.name}!`);
      return true;
    }
    toast.error("Invalid email or password");
    return false;
  };

  const signup = (name: string, email: string, password: string): boolean => {
    if (MOCK_USERS.find((u) => u.email === email)) {
      toast.error("Email already exists");
      return false;
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role: "user",
    };
    setUser(newUser);
    toast.success("Account created successfully!");
    return true;
  };

  const logout = () => {
    setUser(null);
    toast.info("Logged out successfully");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.role === "admin",
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
