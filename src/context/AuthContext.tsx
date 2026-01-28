"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { authStore, User, AuthState } from "@/store/authStore";

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => { success: boolean; error?: string };
  register: (email: string, password: string, role: string) => { success: boolean; error?: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({ isAuthenticated: false, user: null });

  useEffect(() => {
    const state = authStore.getAuthState();
    setAuthState(state);
  }, []);

  const login = useCallback((email: string, password: string) => {
    const result = authStore.login(email, password);
    if (result.success && result.user) {
      setAuthState({ isAuthenticated: true, user: result.user });
    }
    return { success: result.success, error: result.error };
  }, []);

  const register = useCallback((email: string, password: string, role: string) => {
    return authStore.register(email, password, role);
  }, []);

  const logout = useCallback(() => {
    authStore.logout();
    setAuthState({ isAuthenticated: false, user: null });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: authState.isAuthenticated,
        user: authState.user,
        login,
        register,
        logout,
      }}
    >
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
