import React, { useEffect, useState, createContext, useContext, ReactNode } from 'react';
import { apiUrl } from '../../utils/api';
interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
}
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
  error: string | null;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
interface AuthProviderProps {
  children: ReactNode;
}
export const AuthProvider: React.FC<AuthProviderProps> = ({
  children
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);
  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(apiUrl('/api/users/login'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        const userData = {
          id: data._id,
          name: data.name,
          email: data.email,
          isAdmin: data.isAdmin
        };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', data.token);
      } else {
        const message = data.message || 'Login failed';
        setError(message);
        throw new Error(message);
      }
    } catch (err) {
      if (err instanceof TypeError) {
        setError('Network error. Please try again.');
      }
      console.error('Login error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };
  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(apiUrl('/api/users/register'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        const userData = {
          id: data._id,
          name: data.name,
          email: data.email,
          isAdmin: data.isAdmin
        };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', data.token);
      } else {
        const message = data.message || 'Registration failed';
        setError(message);
        throw new Error(message);
      }
    } catch (err) {
      if (err instanceof TypeError) {
        setError('Network error. Please try again.');
      }
      console.error('Registration error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };
  const value = {
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    loading,
    error
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
