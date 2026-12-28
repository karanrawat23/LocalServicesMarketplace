import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/authApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem('localmarket_token');
      const storedUser = localStorage.getItem('localmarket_user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error('Failed to restore auth from localStorage', e);
      localStorage.removeItem('localmarket_token');
      localStorage.removeItem('localmarket_user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const authData = await authApi.login(email, password);
    // authData contains: { token, user: { id, fullName, email, phone, role } }
    const authToken = authData.token;
    const authUser = authData.user || {
      id: authData.id,
      fullName: authData.fullName,
      email: authData.email,
      role: authData.role
    };

    localStorage.setItem('localmarket_token', authToken);
    localStorage.setItem('localmarket_user', JSON.stringify(authUser));
    setToken(authToken);
    setUser(authUser);
    return authUser;
  };

  const register = async (userData) => {
    const authData = await authApi.register(userData);
    const authToken = authData.token;
    const authUser = authData.user || {
      id: authData.id,
      fullName: authData.fullName,
      email: authData.email,
      role: authData.role
    };

    if (authToken) {
      localStorage.setItem('localmarket_token', authToken);
      localStorage.setItem('localmarket_user', JSON.stringify(authUser));
      setToken(authToken);
      setUser(authUser);
    }
    return authUser;
  };

  const logout = () => {
    localStorage.removeItem('localmarket_token');
    localStorage.removeItem('localmarket_user');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token,
    role: user ? user.role : null,
    loading,
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
