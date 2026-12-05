import React, { createContext, useContext, useEffect, useState } from "react";
import { authAPI } from "../services/api";

const STATIC_ADMIN = {
  id: "static-admin-01",
  email: "3dunity1@gmail.com",
  password: "3DUnity@1",
  role: "admin",
};

type AdminUser = {
  id: string;
  email: string;
  role: string;
};

type AuthContextType = {
  isAuthenticated: boolean;
  admin: AdminUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // On mount: check token or local static session
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("admin_token");
      const storedUser = localStorage.getItem("admin_user");
      const staticAuth = localStorage.getItem("adminAuth");

      if (token) {
        try {
          const res = await authAPI.getMe();
          setAdmin(res.data.admin);
          setIsAuthenticated(true);
          setLoading(false);
          return;
        } catch {
          // If backend is offline or token check fails, check static session fallback
          if (staticAuth === "true" && storedUser) {
            try {
              setAdmin(JSON.parse(storedUser));
              setIsAuthenticated(true);
              setLoading(false);
              return;
            } catch {
              // ignore json parse error
            }
          }
          localStorage.removeItem("admin_token");
          localStorage.removeItem("admin_user");
          localStorage.removeItem("adminAuth");
        }
      } else if (staticAuth === "true" && storedUser) {
        try {
          setAdmin(JSON.parse(storedUser));
          setIsAuthenticated(true);
          setLoading(false);
          return;
        } catch {
          // ignore
        }
      }

      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const cleanEmail = email.trim();
    const cleanPass = password.trim();

    // Direct static check
    const isStaticValid =
      cleanEmail.toLowerCase() === STATIC_ADMIN.email.toLowerCase() && cleanPass === STATIC_ADMIN.password;

    if (!isStaticValid) {
      return { success: false, error: "Invalid email or password" };
    }

    const staticAdminData: AdminUser = {
      id: STATIC_ADMIN.id,
      email: STATIC_ADMIN.email,
      role: STATIC_ADMIN.role,
    };

    try {
      // Attempt backend auth to get signed JWT
      const res = await authAPI.login(cleanEmail, cleanPass);
      const { token, admin: adminData } = res.data;
      localStorage.setItem("admin_token", token);
      localStorage.setItem("admin_user", JSON.stringify(adminData || staticAdminData));
      localStorage.setItem("adminAuth", "true");
      setAdmin(adminData || staticAdminData);
      setIsAuthenticated(true);
      return { success: true };
    } catch {
      // Backend may be offline, still grant static login smoothly
      const fallbackToken = "static-admin-session-token";
      localStorage.setItem("admin_token", fallbackToken);
      localStorage.setItem("admin_user", JSON.stringify(staticAdminData));
      localStorage.setItem("adminAuth", "true");
      setAdmin(staticAdminData);
      setIsAuthenticated(true);
      return { success: true };
    }
  };

  const logout = () => {
    try {
      authAPI.logout().catch(() => {});
    } catch {
      // ignore
    }
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    localStorage.removeItem("adminAuth");
    setAdmin(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, admin, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
