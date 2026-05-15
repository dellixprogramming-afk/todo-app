import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as apiLogin, register as apiRegister, verifyProtected } from '../api/auth';
import { LoginCredentials, RegisterCredentials, User } from '../types';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
  verifyToken: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('access_token'));
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  const verifyToken = async (): Promise<boolean> => {
    if (!token) return false;
    try {
      const data = await verifyProtected();
      // We don't have full user object from /protected, but we can set minimal
      setUser(prev => prev ? prev : { id: data.user_id, username: '', created_at: '' });
      return true;
    } catch {
      logout();
      return false;
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        const isValid = await verifyToken();
        if (!isValid) {
          setToken(null);
          localStorage.removeItem('access_token');
        }
      }
      setLoading(false);
    };
    initAuth();
  }, [token]);

  const login = async (credentials: LoginCredentials) => {
    const response = await apiLogin(credentials);
    localStorage.setItem('access_token', response.access_token);
    setToken(response.access_token);
    await verifyToken();
    navigate('/todos');
  };

  const register = async (credentials: RegisterCredentials) => {
    await apiRegister(credentials);
    // After register, redirect to login
    navigate('/login');
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    setToken(null);
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, verifyToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
