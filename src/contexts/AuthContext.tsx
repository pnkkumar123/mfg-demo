import { createContext, useContext, useState, useEffect } from "react";

export type UserRole = "OPERATOR" | "SUPERVISOR" | "MANAGER";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  tenantId: string;
  tenantName: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, tenantId: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("mfg_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, tenantId: string) => {
    setIsLoading(true);
    
    // Mock authentication - in production, this would call your API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: "user-123",
      email,
      name: "John Doe",
      role: "SUPERVISOR",
      tenantId,
      tenantName: tenantId === "tenant-1" ? "Acme Factory" : "Demo Manufacturing"
    };

    setUser(mockUser);
    localStorage.setItem("mfg_user", JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("mfg_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
